import React, { useState } from "react";

export default function CallsSection({ username }: { username: string }) {
  const [callHistory, setCallHistory] = useState([
    { id: 1, name: "Alice", time: "10:30 AM", type: "incoming", duration: "12 min" },
    { id: 2, name: "Bob", time: "9:15 AM", type: "outgoing", duration: "5 min" },
    { id: 3, name: "Charlie", time: "Yesterday", type: "missed", duration: "-" },
  ]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--bg)" }}>
      {/* Header */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-lighter)", background: "var(--header-bg)" }}>
        <h2 style={{ margin: 0, color: "var(--text-light)", fontSize: 20 }}>Calls</h2>
      </div>

      {/* Call History */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
        {callHistory.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
            <i className="fas fa-phone-slash" style={{ fontSize: 48, opacity: 0.3, marginBottom: 16 }}></i>
            <p>No calls yet</p>
          </div>
        ) : (
          callHistory.map((call) => (
            <div
              key={call.id}
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid var(--border-lighter)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                transition: "background 0.15s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--accent), var(--teal))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#012226",
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {call.name[0]}
                </div>
                <div>
                  <div style={{ color: "var(--text-light)", fontWeight: 500 }}>{call.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                    <i className={`fas fa-arrow-${call.type === "incoming" ? "down" : call.type === "outgoing" ? "up" : "times"}`} style={{ marginRight: 6, color: call.type === "missed" ? "#f87171" : "var(--accent)" }} />
                    {call.type === "incoming" && "Incoming"}
                    {call.type === "outgoing" && "Outgoing"}
                    {call.type === "missed" && "Missed"}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{call.time}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{call.duration}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
