import React, { useState } from "react";

export default function SettingsSection({
  username,
  setUsername,
}: {
  username: string;
  setUsername: (name: string) => void;
}) {
  const [editMode, setEditMode] = useState(false);
  const [tempUsername, setTempUsername] = useState(username);

  const handleSave = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername);
      setEditMode(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--bg)" }}>
      {/* Header */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-lighter)", background: "var(--header-bg)" }}>
        <h2 style={{ margin: 0, color: "var(--text-light)", fontSize: 20 }}>Settings</h2>
      </div>

      {/* Settings Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        {/* Profile Section */}
        <div style={{ marginBottom: 32 }}>
          <h3 style={{ color: "var(--text-light)", marginTop: 0, marginBottom: 16, fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)" }}>
            Profile
          </h3>

          <div style={{ background: "rgba(255,255,255,0.02)", padding: 16, borderRadius: 8, border: "1px solid var(--border-light)" }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, color: "var(--text-muted)", marginBottom: 8, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Username
              </label>
              {editMode ? (
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    className="control"
                    value={tempUsername}
                    onChange={(e) => setTempUsername(e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <button
                    onClick={handleSave}
                    style={{
                      background: "var(--green)",
                      color: "#042028",
                      border: "none",
                      padding: "10px 16px",
                      borderRadius: 6,
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    <i className="fas fa-check"></i>
                  </button>
                  <button
                    onClick={() => {
                      setEditMode(false);
                      setTempUsername(username);
                    }}
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      color: "var(--text-light)",
                      border: "none",
                      padding: "10px 16px",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-light)", fontWeight: 500 }}>{username}</span>
                  <button
                    onClick={() => setEditMode(true)}
                    style={{
                      background: "var(--accent)",
                      color: "#012226",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: 6,
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    <i className="fas fa-edit" style={{ marginRight: 6 }}></i>
                    Edit
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Privacy Section */}
        <div style={{ marginBottom: 32 }}>
          <h3 style={{ margin: "0 0 16px 0", fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)" }}>
            Privacy
          </h3>

          <div style={{ background: "rgba(255,255,255,0.02)", padding: 16, borderRadius: 8, border: "1px solid var(--border-light)" }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <label style={{ color: "var(--text-light)", fontWeight: 500 }}>Read receipts</label>
                <input type="checkbox" defaultChecked style={{ cursor: "pointer", width: 18, height: 18 }} />
              </div>
              <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "6px 0 0 0" }}>Let others see when you've read messages</p>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <label style={{ color: "var(--text-light)", fontWeight: 500 }}>Typing indicators</label>
                <input type="checkbox" defaultChecked style={{ cursor: "pointer", width: 18, height: 18 }} />
              </div>
              <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "6px 0 0 0" }}>Let others see when you're typing</p>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div style={{ marginBottom: 32 }}>
          <h3 style={{ margin: "0 0 16px 0", fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)" }}>
            Notifications
          </h3>

          <div style={{ background: "rgba(255,255,255,0.02)", padding: 16, borderRadius: 8, border: "1px solid var(--border-light)" }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <label style={{ color: "var(--text-light)", fontWeight: 500 }}>Message notifications</label>
                <input type="checkbox" defaultChecked style={{ cursor: "pointer", width: 18, height: 18 }} />
              </div>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <label style={{ color: "var(--text-light)", fontWeight: 500 }}>Call notifications</label>
                <input type="checkbox" defaultChecked style={{ cursor: "pointer", width: 18, height: 18 }} />
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div>
          <h3 style={{ margin: "0 0 16px 0", fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)" }}>
            About
          </h3>

          <div style={{ background: "rgba(255,255,255,0.02)", padding: 16, borderRadius: 8, border: "1px solid var(--border-light)" }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>App Version</div>
              <div style={{ color: "var(--text-light)" }}>1.0.0</div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Built with</div>
              <div style={{ color: "var(--text-light)", fontSize: 13 }}>React • Socket.IO • Node.js</div>
            </div>
            <div>
              <button
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.1)",
                  color: "var(--text-light)",
                  border: "none",
                  padding: "10px",
                  borderRadius: 6,
                  cursor: "pointer",
                  marginTop: 8,
                }}
              >
                <i className="fas fa-external-link-alt" style={{ marginRight: 6 }}></i>
                Check for updates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
