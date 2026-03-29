// src/pages/MyProfile.jsx
import React from 'react';
import './MyProfile.css';

export default function MyProfile() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
        return <div className="profile-container"><p>❌ Please log in to view your profile.</p></div>;
    }

    return (
        <div className="profile-container">
        <h2>👤 My Profile</h2>
        <div className="profile-card">
            <div className="profile-row"><span className="label">🆔 ID:</span> {user.Id}</div>
            <div className="profile-row"><span className="label">👤 Name:</span> {user.Name}</div>
            <div className="profile-row"><span className="label">🎓 Role:</span> {user.Role}</div>
            <div className="profile-row"><span className="label">🌍 Nationality:</span> {user.Nationality}</div>
            <div className="profile-row">
               <span className="label">✅ Approved:</span> {user.Approved ? <span className="yes">Yes</span> : <span className="no">No</span>}
            </div>
        </div>
        </div>
  );
}
