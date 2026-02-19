import React from "react";

export default function UsersList({
  users,
}: {
  users: Array<{ id: string; username: string }>;
}) {
  return (
    <div>
      <h3>Online</h3>
      <div style={{ marginTop: 8 }}>
        {users.map((u) => (
          <div key={u.id} className="user-row">
            <div className="avatar">{u.username?.[0]?.toUpperCase() || "?"}</div>
            <div>
              <div className="user-name">{u.username}</div>
              <div className="user-status">online</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
