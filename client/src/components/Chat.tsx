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
  const [inCall, setInCall] = useState(false);
  const [incomingCall, setIncomingCall] = useState<any>(null);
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

    socket.on("incoming-call", (data: any) => {
      setIncomingCall(data);
    });

    socket.on("call-accepted", (data: any) => {
      setInCall(true);
    });

    socket.on("call-rejected", (data: any) => {
      setIncomingCall(null);
    });

    socket.on("call-ended", (data: any) => {
      setInCall(false);
      setIncomingCall(null);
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

  function initiateCall(callType: "audio" | "video") {
    if (users.length === 0) {
      alert("No users in this room to call");
      return;
    }
    socketRef.current.emit("call-initiate", { callType });
    setInCall(true);
  }

  function acceptCall() {
    if (incomingCall) {
      socketRef.current.emit("call-accept", { fromId: incomingCall.fromId });
      setInCall(true);
      setIncomingCall(null);
    }
  }

  function rejectCall() {
    if (incomingCall) {
      socketRef.current.emit("call-reject", { fromId: incomingCall.fromId });
      setIncomingCall(null);
    }
  }

  function endCall() {
    socketRef.current.emit("call-end");
    setInCall(false);
    setIncomingCall(null);
  }

  const [pickerFor, setPickerFor] = useState<string | null>(null);
  const emojiList = ["👍", "❤️", "😂", "🔥", "🎉"];

  function sendReaction(messageId: string | undefined, emoji: string) {
    if (!messageId) return;
    socketRef.current.emit("reaction", { messageId, emoji });
    setPickerFor(null);
  }

  return (
    <div style={{ display: "flex", gap: 0, flex: 1 }}>
      <div style={{ width: 360, display: "flex", flexDirection: "column" }} className="sidebar">
        {/* Stories Section */}
        <div className="stories-section">
          <label className="stories-label">Stories</label>
          <div className="stories-scroll">
            <div className="story-avatar" title="Add story">
              You
            </div>
            {users.slice(0, 4).map((u) => (
              <div key={u.id} className="story-avatar no-add" title={`${u.username}'s story`}>
                {u.username?.[0]?.toUpperCase() || "?"}
              </div>
            ))}
          </div>
        </div>

        <RoomsList selected={room} onSelect={changeRoom} />
        <div style={{ marginTop: 8 }}>
          <UsersList users={users} />
        </div>
      </div>

      <div
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        className="main"
      >
        <div className="topbar">
          <div className="brand">
            <div className="logo">{room?.[0]?.toUpperCase() || "R"}</div>
            <div>
              <h1>{room}</h1>
              <div className="muted">{users.length} online</div>
            </div>
          </div>
          <div className="topbar-actions">
            <button className={`call-btn ${inCall ? "active-call" : ""}`} title="Audio call" onClick={() => inCall ? endCall() : initiateCall("audio")}>
              <i className="fas fa-phone"></i>
            </button>
            <button className={`call-btn ${inCall ? "active-call" : ""}`} title="Video call" onClick={() => inCall ? endCall() : initiateCall("video")}>
              <i className="fas fa-video"></i>
            </button>
          </div>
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
          <button style={{ background: "transparent", border: "none", color: "var(--muted)", fontSize: 20, cursor: "pointer" }}><i className="fas fa-paperclip"></i></button>
          <button style={{ background: "transparent", border: "none", color: "var(--muted)", fontSize: 20, cursor: "pointer" }}><i className="fas fa-smile"></i></button>
          <input value={text} onChange={onTyping} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message" className="input" />
          <button onClick={send} className="send-btn"><i className="fas fa-arrow-right"></i></button>
        </div>

        {/* Incoming Call Modal */}
        {incomingCall && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
            <div style={{ background: "var(--sidebar-bg)", padding: 40, borderRadius: 16, textAlign: "center", minWidth: 320 }}>
              <h2 style={{ margin: "0 0 8px 0", color: "var(--text-light)" }}>{incomingCall.from}</h2>
              <p style={{ margin: "0 0 24px 0", color: "var(--text-muted)" }}>Calling... {incomingCall.callType === "video" ? "📹" : "☎️"}</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button onClick={acceptCall} style={{ background: "var(--green)", color: "#042028", border: "none", padding: "12px 24px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
                  Accept
                </button>
                <button onClick={rejectCall} style={{ background: "rgba(255,255,255,0.1)", color: "var(--text-light)", border: "none", padding: "12px 24px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active Call Indicator */}
        {inCall && (
          <div style={{ position: "fixed", top: 20, right: 20, background: "var(--green)", color: "#042028", padding: "12px 16px", borderRadius: 8, fontWeight: 600, display: "flex", gap: 8, alignItems: "center", zIndex: 999 }}>
            <span>Call in progress...</span>
            <button onClick={endCall} style={{ background: "#042028", color: "var(--green)", border: "none", padding: "6px 12px", borderRadius: 4, cursor: "pointer", fontWeight: 600, fontSize: 12 }}>
              End
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
