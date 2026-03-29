import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ItemCard.css';

export default function ItemCard() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:63436/api/items');
        const publicBooks = res.data.data.filter(item => item.IsPublic === true || item.IsPublic === 'True');
        setItems(publicBooks);
      } catch {
        setError('❌ Failed to load items.');
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="item-card-container">
      <h2>📚 Public Collection</h2>
      {error && <p className="error">{error}</p>}

      {items.length === 0 ? (
        <p>No public items available.</p>
      ) : (
        <div className="card-grid">
          {items.map(item => (
            <div key={item.Id} className="card">
              <h3>{item.Title}</h3>
              <p><strong>Author:</strong> {item.Authors}</p>
              <p><strong>Category:</strong> {item.Category}</p>
              <p><strong>Year:</strong> {item.Year}</p>
              <p><strong>Publisher:</strong> {item.Publisher}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
