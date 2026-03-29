import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Users.css';

export default function Users({ user }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:63436/api/users')
      .then(res => setUsers(res.data.data || res.data))
      .catch(() => alert("Error loading users"));
  }, []);

  const approve = async (id) => {
    try {
      await axios.post(`http://localhost:63436/api/users/approve/${id}?approverRole=${user.Role}`);
      setUsers(users.map(u => u.Id === id ? { ...u, Approved: true } : u));
    } catch {
      alert("Approval failed");
    }
  };

  return (
    <div>
      <h2>Members List</h2>
      {users.map(u => (
        <div key={u.Id} className="user-card">
          {u.Name} ({u.Nationality}) — {u.Approved ? '✅ Approved' : '❌ Pending'}
          {!u.Approved && u.Nationality.toLowerCase() === 'foreigner' && user.Role === "PrincipalLibrarian" && (
            <button onClick={() => approve(u.Id)}>Approve</button>
          )}
        </div>
      ))}
    </div>
  );
}
