// src/pages/ItemReview.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ItemReview.css';

export default function ItemReview({ user }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:63436/api/items/all?userId=${user.Id}`)
      .then(res => setItems(res.data.data || res.data))
      .catch(() => alert("Failed to load items"));
  }, [user.Id]);

  const toggleStatus = async (id, field) => {
    const item = items.find(i => i.Id === id);
    const updated = { ...item, [field]: !item[field] };

    try {
      await axios.put(`http://localhost:63436/api/items/${id}?userId=${user.Id}`, updated);
      setItems(items.map(i => i.Id === id ? updated : i));
    } catch {
      alert("Failed to update item");
    }
  };

  return (
    <div className="item-review">
      <h2>📖 Review Items (Principal Only)</h2>
      {items.map(item => (
        <div key={item.Id} className="review-card">
          <strong>{item.Title}</strong> ({item.Category})
          <div>
            <label>
              <input
                type="checkbox"
                checked={item.IsPublic}
                onChange={() => toggleStatus(item.Id, "IsPublic")}
              />
              Public
            </label>
            <label>
              <input
                type="checkbox"
                checked={item.IsRare}
                onChange={() => toggleStatus(item.Id, "IsRare")}
              />
              Rare
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}
