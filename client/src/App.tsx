import React, { useEffect, useState } from "react";
import Chat from "./components/Chat";
import CallsSection from "./components/CallsSection";
import ContactsSection from "./components/ContactsSection";
import SettingsSection from "./components/SettingsSection";

type Tab = "messages" | "calls" | "contacts" | "settings";

export default function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("main");
  const [joined, setJoined] = useState(false);
  const [rooms, setRooms] = useState<string[]>(["main"]);
  const [activeTab, setActiveTab] = useState<Tab>("messages");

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
            <div className="logo">M</div>
            <div>
              <h2 style={{ margin: 0 }}>Welcome to MyChat</h2>
              <div className="muted">Connect instantly • Stay private</div>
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
          <div className="logo">M</div>
          <h1>MyChat</h1>
        </div>

        {/* Navigation Tabs */}
        <div className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => setActiveTab("messages")}
            title="Messages"
          >
            <i className="fas fa-comments"></i>
            <span>Messages</span>
          </button>
          <button
            className={`nav-tab ${activeTab === "calls" ? "active" : ""}`}
            onClick={() => setActiveTab("calls")}
            title="Calls"
          >
            <i className="fas fa-phone"></i>
            <span>Calls</span>
          </button>
          <button
            className={`nav-tab ${activeTab === "contacts" ? "active" : ""}`}
            onClick={() => setActiveTab("contacts")}
            title="Contacts"
          >
            <i className="fas fa-users"></i>
            <span>Contacts</span>
          </button>
          <button
            className={`nav-tab ${activeTab === "settings" ? "active" : ""}`}
            onClick={() => setActiveTab("settings")}
            title="Settings"
          >
            <i className="fas fa-cog"></i>
            <span>Settings</span>
          </button>
        </div>

        {/* Messages content */}
        {activeTab === "messages" && (
          <>
            <div style={{ padding: 8 }}>
              <input
                placeholder="Search conversations"
                className="control"
                style={{ width: "100%" }}
                onChange={() => {}}
              />
            </div>
            <div style={{ overflow: "auto", flex: 1 }}>
              {/* RoomsList would go here in real app */}
            </div>
          </>
        )}

        {/* Settings/Info footer */}
        {activeTab !== "settings" && (
          <div style={{ padding: 8, borderTop: "1px solid var(--border-lighter)" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
              Logged in as <strong>{username}</strong>
            </div>
          </div>
        )}
      </div>

      <div className="main">
        {activeTab === "messages" && <Chat username={username} room={room} onRoomChange={setRoom} />}
        {activeTab === "calls" && <CallsSection username={username} />}
        {activeTab === "contacts" && <ContactsSection />}
        {activeTab === "settings" && <SettingsSection username={username} setUsername={setUsername} />}
      </div>
    </div>
  );
}
