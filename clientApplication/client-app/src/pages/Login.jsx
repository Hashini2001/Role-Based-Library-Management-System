// src/pages/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

export default function Login({ onLogin }) {
  const [userId, setUserId] = useState('');
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.get(`http://localhost:63436/api/users/${userId}`);
      if (!res.data.Approved) {
        setError('❌ Your membership is pending approval.');
        return;
      }
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      onLogin(res.data); // pass user back to parent (e.g. App)
    } catch (err) {
      setError('❌ Invalid ID or user not found.');
      console.error(err);
    }
  };

  return (
    <div className="login-container">
      <h2>🔐 Login</h2>
      <form onSubmit={handleLogin}>
        <label>
          Enter Your User ID:
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />
        </label>
        <button type="submit">Login</button>
      </form>

      {error && <p className="error">{error}</p>}
      {user && (
        <div className="login-success">
          ✅ Welcome, <strong>{user.Name}</strong>! Role: <em>{user.Role}</em>
        </div>
      )}
    </div>
  );
}
