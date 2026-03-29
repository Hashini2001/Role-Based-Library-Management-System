import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    nationality: '',
    role: 'Member', // default role
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:63436/api/users/register', form);
      localStorage.setItem("user", JSON.stringify(res.data));
      setMessage(`✅ Registered ${res.data.Name} (ID: ${res.data.Id}). ${res.data.Approved ? 'You are approved!' : 'Awaiting approval'}`);
      setForm({ name: '', nationality: '', role: 'Member' });
    } catch (err) {
      setMessage('❌ Registration failed.');
      console.error(err);
    }
  };

  return (
    <div className="register-container">
      <h2>📝 Register as a Member</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>Nationality:
          <select name="nationality" value={form.nationality} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Sri Lankan">Sri Lankan</option>
            <option value="Foreigner">Foreigner</option>
          </select>
        </label>

        <label>Role:
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="Member">Member</option>
            <option value="Librarian">Librarian</option>
          </select>
        </label>

        <button type="submit">Register</button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}
