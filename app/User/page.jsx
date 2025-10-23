"use client"; // Enables interactivity

import { useState } from "react";

export default function User() {
  const [name, setName] = useState("Subhashree");
  const [email, setEmail] = useState("subhashree@example.com");
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="page">
      <h1>User Profile</h1>
      <p>Welcome, dear user! View and manage your details here.</p>

      <div className="user-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="User avatar"
          className="user-avatar"
        />

        {isEditing ? (
          <>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="edit-input"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="edit-input"
            />
            <button onClick={handleSave}>Save</button>
          </>
        ) : (
          <>
            <h3>{name}</h3>
            <p>Email: {email}</p>
            <button onClick={() => setIsEditing(true)}>Edit Profile</button>
          </>
        )}
      </div>
    </div>
  );
}
