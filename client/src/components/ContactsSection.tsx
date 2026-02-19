import React, { useState } from "react";

type Contact = {
  id: string;
  name: string;
  phone: string;
  status?: string;
};

export default function ContactsSection() {
  const [contacts, setContacts] = useState<Contact[]>([
    { id: "1", name: "Alice Johnson", phone: "+1 234 567 8901", status: "Available" },
    { id: "2", name: "Bob Smith", phone: "+1 234 567 8902", status: "Away" },
    { id: "3", name: "Charlie Brown", phone: "+1 234 567 8903", status: "Busy" },
  ]);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");

  const addContact = () => {
    if (newName && newPhone) {
      setContacts([
        ...contacts,
        {
          id: String(contacts.length + 1),
          name: newName,
          phone: newPhone,
          status: "Available",
        },
      ]);
      setNewName("");
      setNewPhone("");
      setShowAddContact(false);
    }
  };

  const deleteContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "var(--bg)" }}>
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid var(--border-lighter)",
          background: "var(--header-bg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2 style={{ margin: 0, color: "var(--text-light)", fontSize: 20 }}>Contacts</h2>
        <button
          onClick={() => setShowAddContact(!showAddContact)}
          style={{
            background: "var(--accent)",
            border: "none",
            color: "#012226",
            width: 36,
            height: 36,
            borderRadius: "50%",
            cursor: "pointer",
            fontSize: 18,
            fontWeight: 600,
            transition: "transform 0.1s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <i className="fas fa-plus"></i>
        </button>
      </div>

      {/* Add Contact Form */}
      {showAddContact && (
        <div style={{ padding: "16px", borderBottom: "1px solid var(--border-lighter)", background: "rgba(255,255,255,0.02)" }}>
          <div style={{ marginBottom: 12 }}>
            <input
              placeholder="Name"
              className="control"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addContact()}
              style={{ width: "100%", marginBottom: 8 }}
            />
            <input
              placeholder="Phone number"
              className="control"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addContact()}
              style={{ width: "100%" }}
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={addContact}
              style={{
                flex: 1,
                background: "var(--green)",
                color: "#042028",
                border: "none",
                padding: "10px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              Add
            </button>
            <button
              onClick={() => {
                setShowAddContact(false);
                setNewName("");
                setNewPhone("");
              }}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.1)",
                color: "var(--text-light)",
                border: "none",
                padding: "10px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Contacts List */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {contacts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
            <i className="fas fa-address-book" style={{ fontSize: 48, opacity: 0.3, marginBottom: 16 }}></i>
            <p>No contacts yet</p>
          </div>
        ) : (
          contacts.map((contact) => (
            <div
              key={contact.id}
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid var(--border-lighter)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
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
                  {contact.name[0]}
                </div>
                <div>
                  <div style={{ color: "var(--text-light)", fontWeight: 500 }}>{contact.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                    <i className="fas fa-phone" style={{ marginRight: 6 }} />
                    {contact.phone}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  style={{
                    background: "var(--accent)",
                    border: "none",
                    color: "#012226",
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    cursor: "pointer",
                    transition: "transform 0.1s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <i className="fas fa-phone-alt" style={{ fontSize: 14 }}></i>
                </button>
                <button
                  onClick={() => deleteContact(contact.id)}
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    border: "none",
                    color: "var(--text-light)",
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    cursor: "pointer",
                    transition: "transform 0.1s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <i className="fas fa-trash-alt" style={{ fontSize: 14 }}></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
