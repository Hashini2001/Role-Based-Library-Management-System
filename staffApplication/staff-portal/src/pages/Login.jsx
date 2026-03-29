import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login({ onLogin }) {
  const [id, setId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`http://localhost:63436/api/users/${id}`);
      const user = res.data;

      if (!['librarian', 'principallibrarian'].includes(user.Role.toLowerCase()))
        return setError("Access denied. Not staff.");

      onLogin(user);
      localStorage.setItem("user", JSON.stringify(user));
      navigate('/dashboard');
    } catch {
      setError('Invalid ID or user not found.');
    }
  };

  return (
    <div className="login-container">
      <h2>📚 Staff Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter Staff ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
