import React, { useEffect, useState } from "react";

export default function RoomsList({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect?: (r: string) => void;
}) {
  const [rooms, setRooms] = useState<string[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/rooms")
      .then((r) => r.json())
      .then((list) => setRooms(list || []))
      .catch(() => {});
    const iv = setInterval(() => {
      fetch("http://localhost:3000/rooms")
        .then((r) => r.json())
        .then((list) => setRooms(list || []))
        .catch(() => {});
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div>
      <h3>Chats</h3>
      <div style={{ marginTop: 8 }}>
        {rooms.map((r) => (
          <div
            key={r}
            onClick={() => onSelect?.(r)}
            className={`room-item ${r === selected ? "active" : ""}`}
          >
            <div className="conv-left">
              <div className="avatar">{r?.[0]?.toUpperCase() || "#"}</div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontWeight: 600, color: "#e6eef6" }}>{r}</div>
                <div className="last-msg">Tap to join</div>
              </div>
            </div>
            <div className="conv-right">
              <div className="muted" style={{ fontSize: 12 }}>now</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
