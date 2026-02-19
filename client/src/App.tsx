import React, { useEffect, useState } from "react";
import Chat from "./components/Chat";
import RoomsList from "./components/RoomsList";
import UsersList from "./components/UsersList";

export default function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("main");
  const [joined, setJoined] = useState(false);
  const [rooms, setRooms] = useState<string[]>(["main"]);

  useEffect(() => {
    fetch("http://localhost:3000/rooms")
      .then((r) => r.json())
      .then((list) => setRooms(list || ["main"]))
      .catch(() => {});
  }, []);

  if (!joined) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          background: "var(--bg)",
        }}
      >
        <div className="join-panel">
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div className="logo">C</div>
            <div>
              <h2 style={{ margin: 0 }}>Welcome to Chat</h2>
              <div className="muted">Fast • Private • Real-time</div>
            </div>
          </div>

          <div className="field">
            <div className="label">Your name</div>
            <input
              className="control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. Alex"
            />
          </div>

          <div className="field">
            <div className="label">Room</div>
            <select
              className="control"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
            >
              {rooms.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
              <option value="new">Create new...</option>
            </select>
            {room === "new" && (
              <input
                className="control"
                placeholder="New room name"
                onChange={(e) => setRoom(e.target.value)}
              />
            )}
          </div>

          <button
            className="send-btn"
            style={{ width: "100%", marginTop: 6 }}
            onClick={() => username && setJoined(true)}
          >
            Enter Chat
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="sidebar">
        <div className="brand">
          <div className="logo">W</div>
          <h1>MyChat</h1>
        </div>

        <div style={{ padding: 8 }}>
          <input
            placeholder="Search or start new chat"
            className="control"
            style={{ width: "100%" }}
            onChange={() => {}}
          />
        </div>

        <div style={{ overflow: "auto", maxHeight: "calc(100vh - 200px)" }}>
          <RoomsList selected={room} onSelect={setRoom} />
        </div>

        <div style={{ padding: 8 }}>
          <UsersList users={[]} />
        </div>
      </div>

      <div className="main">
        <Chat username={username} room={room} onRoomChange={setRoom} />
      </div>
    </div>
  );
}
