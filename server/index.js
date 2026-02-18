const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const PORT = process.env.PORT || 3000;

// In-memory stores
const users = {}; // socketId -> { username, room }
const rooms = {}; // room -> Set(socketId)

app.get('/', (req, res) => res.send('Chat server running'));

io.on('connection', (socket) => {
  socket.on('join', ({ username, room }, cb) => {
    users[socket.id] = { username, room };
    socket.join(room);
    rooms[room] = rooms[room] || new Set();
    rooms[room].add(socket.id);

    // Notify room
    io.to(room).emit('users', Array.from(rooms[room]).map(id => ({ id, ...users[id] })));
    io.to(room).emit('message', {
      system: true,
      text: `${username} joined the room`,
      time: Date.now()
    });

    if (cb) cb({ ok: true });
  });

  socket.on('message', (text, cb) => {
    const u = users[socket.id];
    if (!u) return;
    const message = { id: socket.id, username: u.username, text, time: Date.now() };
    io.to(u.room).emit('message', message);
    if (cb) cb({ ok: true });
  });

  socket.on('typing', (isTyping) => {
    const u = users[socket.id];
    if (!u) return;
    socket.to(u.room).emit('typing', { username: u.username, isTyping });
  });

  socket.on('disconnect', () => {
    const u = users[socket.id];
    if (!u) return;
    const { username, room } = u;
    delete users[socket.id];
    if (rooms[room]) {
      rooms[room].delete(socket.id);
      if (rooms[room].size === 0) delete rooms[room];
      else io.to(room).emit('users', Array.from(rooms[room]).map(id => ({ id, ...users[id] })));
    }
    io.to(room).emit('message', { system: true, text: `${username} left the room`, time: Date.now() });
  });
});

server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
