import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

import UsersList from "./UsersList";
import RoomsList from "./RoomsList";

type Message = {
  id?: string;
  username?: string;
  text: string;
  time: number;
  system?: boolean;
  reactions?: Record<string, number>;
};

export default function Chat({
  username,
  room,
  onRoomChange,
}: {
  username: string;
  room: string;
  onRoomChange?: (r: string) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<Array<{ id: string; username: string }>>(
    [],
  );
  const [rooms, setRooms] = useState<string[]>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const [text, setText] = useState("");
  const socketRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const socket = io("http://localhost:3000");
    socketRef.current = socket;

    socket.emit("join", { username, room });

    socket.on("message", (m: Message) => setMessages((prev) => [...prev, m]));
    socket.on("users", (list: any[]) =>
      setUsers(list.map((u) => ({ id: u.id, username: u.username }))),
    );
    socket.on("typing", ({ username: who, isTyping }: any) =>
      setTyping(isTyping ? who : null),
    );
    socket.on("rooms", (list: string[]) => setRooms(list || []));
    socket.on("reaction", ({ messageId, counts }: any) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, reactions: counts } : m)),
      );
    });

    return () => {
      socket.disconnect();
    };
  }, [username, room]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 99999 });
  }, [messages]);

  function send() {
    if (!text) return;
    socketRef.current.emit("message", text);
    setText("");
  }

  function onTyping(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
    socketRef.current.emit("typing", !!e.target.value);
  }

  function changeRoom(newRoom: string) {
    if (!newRoom || newRoom === room) return;
    onRoomChange?.(newRoom);
    setMessages([]);
  }

  const [pickerFor, setPickerFor] = useState<string | null>(null);
  const emojiList = ["👍", "❤️", "😂", "🔥", "🎉"];

  function sendReaction(messageId: string | undefined, emoji: string) {
    if (!messageId) return;
    socketRef.current.emit("reaction", { messageId, emoji });
    setPickerFor(null);
  }

  return (
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      <div style={{ width: 320 }} className="sidebar">
        <RoomsList selected={room} onSelect={changeRoom} />
        <div style={{ marginTop: 14 }}>
          <UsersList users={users} />
        </div>
      </div>

      <div
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        className="main"
      >
        <div
          style={{
            padding: "10px 12px",
            borderBottom: "1px solid rgba(255,255,255,0.02)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="logo">{room?.[0]?.toUpperCase() || "R"}</div>
            <div style={{ color: "#e6eef6" }}>
              <div style={{ fontWeight: 600 }}>{room}</div>
              <div className="muted">You: {username}</div>
            </div>
          </div>
          <div className="muted">{users.length} online</div>
        </div>

        <div className="messages" ref={scrollRef}>
          {messages.map((m, i) => {
            if (m.system)
              return (
                <div
                  key={m.id || i}
                  style={{
                    textAlign: "center",
                    color: "var(--muted)",
                    fontStyle: "italic",
                  }}
                  className="animate-fade-in"
                >
                  {m.text}
                </div>
              );

            const isMe = m.username === username;
            const prev = messages[i - 1];
            const showMeta = !(
              prev &&
              prev.username === m.username &&
              m.time - prev.time < 3 * 60 * 1000
            );

            return (
              <div key={m.id || i} className={`message-row ${isMe ? "me" : ""}`}>
                {!isMe && <div className="avatar">{m.username?.[0]?.toUpperCase() || "?"}</div>}

                <div style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
                  <div className={`bubble ${isMe ? "me" : "other"} animate-fade-in`}>
                    {showMeta && <div className="meta">{!isMe ? m.username : "You"}</div>}
                    <div>{m.text}</div>

                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <div className="time">{new Date(m.time).toLocaleTimeString()}</div>

                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        {m.reactions &&
                          Object.keys(m.reactions).length > 0 &&
                          Object.entries(m.reactions).map(([emo, cnt]) => (
                            <div
                              key={emo}
                              style={{ background: "rgba(255,255,255,0.03)", padding: "4px 8px", borderRadius: 12, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 }}
                            >
                              {emo} <span style={{ fontSize: 12, opacity: 0.9 }}>{cnt}</span>
                            </div>
                          ))}

                        <button onClick={() => setPickerFor(m.id ?? null)} style={{ background: "transparent", border: "none", color: "var(--muted)", cursor: "pointer" }}>
                          😊
                        </button>

                        {isMe && (
                          <span className="ticks">
                            <span className="tick double" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {pickerFor === m.id && (
                    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                      {emojiList.map((e) => (
                        <button key={e} onClick={() => sendReaction(m.id, e)} style={{ padding: 8, borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "none", cursor: "pointer" }}>
                          {e}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {isMe && <div style={{ width: 40 }} />}
              </div>
            );
          })}
        </div>

        <div className="composer">
          <button style={{ background: "transparent", border: "none", color: "var(--muted)", fontSize: 20, cursor: "pointer" }}>📎</button>
          <button style={{ background: "transparent", border: "none", color: "var(--muted)", fontSize: 20, cursor: "pointer" }}>😊</button>
          <input value={text} onChange={onTyping} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message" className="input" />
          <button onClick={send} className="send-btn">➤</button>
        </div>
      </div>
    </div>
  );
}
