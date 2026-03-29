import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard({ user }) {
  if (!user) return <p>❌ Not logged in</p>;

  return (
    <div className="dashboard">
      <h2>Welcome, {user.Name} ({user.Role})</h2>
      <ul>
        <li><Link to="/users">🔍 View & Approve Users</Link></li>
        <li><Link to="/books">📘 Manage Items</Link></li>
        {user.Role === "PrincipalLibrarian" && (
            <li><Link to="/item-review">🛠 Review Items</Link></li>
        )}
      </ul>
    </div>
  );
}
