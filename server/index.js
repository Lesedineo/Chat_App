const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
// Allow configuring the allowed client origin via env var for deployment
const CLIENT_URL = process.env.CLIENT_URL || "*";
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

// Auth routes
const auth = require("./auth");
app.use("/api", auth);

const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const PORT = process.env.PORT || 3000;

// In-memory stores
const users = {}; // socketId -> { username, room }
const rooms = {}; // room -> Set(socketId)
const reactions = {}; // messageId -> { emoji: { socketId: true, ... }, ... }

app.get("/", (req, res) => res.send("Chat server running"));

// Authenticate socket connections using handshake auth token (JWT)
io.use((socket, next) => {
  const token = socket.handshake.auth && socket.handshake.auth.token;
  if (!token) return next();
  try {
    const user = jwt.verify(token, JWT_SECRET);
    socket.user = user;
  } catch (err) {
    // ignore invalid token; allow guest connections
  }
  next();
});

io.on("connection", (socket) => {
  socket.on("join", ({ username, room }, cb) => {
    // If already in a room, leave first
    const prev = users[socket.id];
    if (prev && prev.room && prev.room !== room) {
      socket.leave(prev.room);
      rooms[prev.room]?.delete(socket.id);
      if (rooms[prev.room] && rooms[prev.room].size === 0)
        delete rooms[prev.room];
      else
        io.to(prev.room).emit(
          "users",
          Array.from(rooms[prev.room]).map((id) => ({ id, ...users[id] })),
        );
      io.to(prev.room).emit("message", {
        system: true,
        text: `${prev.username} left the room`,
        time: Date.now(),
      });
    }

    // prefer authenticated username if available
    const finalUsername = socket.user?.username || username;
    users[socket.id] = { username: finalUsername, room };
    socket.join(room);
    rooms[room] = rooms[room] || new Set();
    rooms[room].add(socket.id);

    // Emit available rooms to everyone
    io.emit("rooms", Object.keys(rooms));

    // Notify room
    io.to(room).emit(
      "users",
      Array.from(rooms[room]).map((id) => ({ id, ...users[id] })),
    );
    io.to(room).emit("message", {
      system: true,
      text: `${finalUsername} joined the room`,
      time: Date.now(),
    });

    if (cb) cb({ ok: true });
  });

  socket.on("leave", (cb) => {
    const u = users[socket.id];
    if (!u) return;
    const { username, room } = u;
    socket.leave(room);
    rooms[room]?.delete(socket.id);
    delete users[socket.id];
    if (rooms[room] && rooms[room].size === 0) delete rooms[room];
    else
      io.to(room).emit(
        "users",
        Array.from(rooms[room]).map((id) => ({ id, ...users[id] })),
      );
    io.to(room).emit("message", {
      system: true,
      text: `${username} left the room`,
      time: Date.now(),
    });
    io.emit("rooms", Object.keys(rooms));
    if (cb) cb({ ok: true });
  });

  socket.on("message", (text, cb) => {
    const u = users[socket.id];
    if (!u) return;
    const messageId = `${socket.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const message = {
      id: messageId,
      username: u.username,
      text,
      time: Date.now(),
      reactions: {},
    };
    io.to(u.room).emit("message", message);
    if (cb) cb({ ok: true });
  });

  socket.on("typing", (isTyping) => {
    const u = users[socket.id];
    if (!u) return;
    socket.to(u.room).emit("typing", { username: u.username, isTyping });
  });

  socket.on("disconnect", () => {
    const u = users[socket.id];
    if (!u) return;
    const { username, room } = u;
    delete users[socket.id];
    if (rooms[room]) {
      rooms[room].delete(socket.id);
      if (rooms[room].size === 0) delete rooms[room];
      else
        io.to(room).emit(
          "users",
          Array.from(rooms[room]).map((id) => ({ id, ...users[id] })),
        );
    }
    io.to(room).emit("message", {
      system: true,
      text: `${username} left the room`,
      time: Date.now(),
    });
    io.emit("rooms", Object.keys(rooms));
  });

  socket.on("reaction", ({ messageId, emoji }, cb) => {
    const u = users[socket.id];
    if (!u) return;
    reactions[messageId] = reactions[messageId] || {};
    reactions[messageId][emoji] = reactions[messageId][emoji] || {};
    if (reactions[messageId][emoji][socket.id]) {
      delete reactions[messageId][emoji][socket.id];
      // cleanup empty
      if (Object.keys(reactions[messageId][emoji]).length === 0)
        delete reactions[messageId][emoji];
    } else {
      reactions[messageId][emoji][socket.id] = true;
    }

    const counts = Object.fromEntries(
      Object.entries(reactions[messageId] || {}).map(([emo, usersMap]) => [
        emo,
        Object.keys(usersMap).length,
      ]),
    );
    io.to(u.room).emit("reaction", { messageId, counts });
    if (cb) cb({ ok: true });
  });

  // Call event handlers
  socket.on("call-initiate", ({ targetUsername, callType }, cb) => {
    const u = users[socket.id];
    if (!u) return;
    // Broadcast call initiation to all users in the room
    socket.to(u.room).emit("incoming-call", {
      from: u.username,
      fromId: socket.id,
      callType, // "audio" or "video"
    });
    if (cb) cb({ ok: true });
  });

  socket.on("call-accept", ({ fromId }, cb) => {
    const u = users[socket.id];
    if (!u) return;
    io.to(fromId).emit("call-accepted", {
      from: u.username,
      fromId: socket.id,
    });
    if (cb) cb({ ok: true });
  });

  socket.on("call-reject", ({ fromId }, cb) => {
    const u = users[socket.id];
    if (!u) return;
    io.to(fromId).emit("call-rejected", {
      from: u.username,
    });
    if (cb) cb({ ok: true });
  });

  socket.on("call-end", (cb) => {
    const u = users[socket.id];
    if (!u) return;
    io.to(u.room).emit("call-ended", {
      from: u.username,
    });
    if (cb) cb({ ok: true });
  });

  // WebRTC signaling
  socket.on("offer", ({ to, offer }, cb) => {
    io.to(to).emit("offer", { from: socket.id, offer });
    if (cb) cb({ ok: true });
  });

  socket.on("answer", ({ to, answer }, cb) => {
    io.to(to).emit("answer", { from: socket.id, answer });
    if (cb) cb({ ok: true });
  });

  socket.on("ice-candidate", ({ to, candidate }, cb) => {
    io.to(to).emit("ice-candidate", { from: socket.id, candidate });
    if (cb) cb({ ok: true });
  });
});

// Simple endpoint to list rooms (for client UI)
app.get("/rooms", (req, res) => {
  res.json(Object.keys(rooms));
});

module.exports = { server, io };

server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
