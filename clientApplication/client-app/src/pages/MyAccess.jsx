import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MyAccess.css'; 

export default function MyAccess({ user }) {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetch = async () => {
      if (!user) {
        setError('❌ Please log in to view your access.');
        return;
      }
      try {
        const res = await axios.get(`http://localhost:63436/api/items/accessible?userId=${user.Id}`);
        setBooks(res.data);
      } catch {
        setError('❌ Could not load books.');
      }
    };
    fetch();
  }, [user]);

  return (
    <div className="my-access-container">
      <h2>📚 My Accessible Collection</h2>
      {error && <p className="error">{error}</p>}

      {books.length === 0 ? (
        <p>No accessible items found.</p>
      ) : (
        <div className="access-list">
          {books.map(item => (
            <div key={item.Id} className="book-card">
              <h3>{item.Title}</h3>
              <p><strong>Author:</strong> {item.Authors}</p>
              <p><strong>Category:</strong> {item.Category}</p>
              <p><strong>Year:</strong> {item.Year}</p>
              <p><strong>Public:</strong> {item.IsPublic ? 'Yes' : 'No'}</p>
              <p><strong>Rare:</strong> {item.IsRare ? 'Yes' : 'No'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
