// BookCard.jsx
import React from 'react';
import './BookCard.css';

export default function BookCard({ item , onEdit}) {
  return (
    <div className="book-card">
      <h3>{item.Title}</h3>
      <p><strong>Author:</strong> {item.Authors}</p>
      <p><strong>Category:</strong> {item.Category}</p>
      <p><strong>Year:</strong> {item.Year}</p>
      <p><strong>Publisher:</strong> {item.Publisher}</p>
      <p><strong>Public:</strong> {item.IsPublic ? '✅ Yes' : '🔒 No'}</p>
      <p><strong>Rare:</strong> {item.IsRare ? '📜 Yes' : 'No'}</p>
      <button onClick={onEdit}>✏️ Edit</button>
    </div>
  );
}
