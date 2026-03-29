import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookForm.css';

export default function BookForm({ user, onSaved , initialData}) {
  const [form, setForm] = useState({
    Title: '',
    Authors: '',
    Category: '',
    ISBN: '',
    Year: '',
    Price: '',
    Publisher: '',
    IsPublic: false,
    IsRare: false
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) {
        // Update
        await axios.put(`http://localhost:63436/api/items/${initialData.Id}?userId=${user.Id}`, form);
        alert("✅ Item updated!");
      } else {
        // Add
        await axios.post(`http://localhost:63436/api/items/add?userId=${user.Id}`, form);
        alert("✅ Item added!");
      }
      onSaved();
      setForm({
        Title: '', Authors: '', Category: '', ISBN: '',
        Year: '', Price: '', Publisher: '', IsPublic: false, IsRare: false
      });
    } catch (err) {
      alert("❌ Failed to save item.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{initialData ? '✏️ Update Item' : '➕ Add New Item'}</h3>
      <input placeholder="Title" value={form.Title} onChange={e => setForm({ ...form, Title: e.target.value })} required />
      <input placeholder="Authors" value={form.Authors} onChange={e => setForm({ ...form, Authors: e.target.value })} required />
      <input placeholder="Category" value={form.Category} onChange={e => setForm({ ...form, Category: e.target.value })} />
      <input placeholder="Year" type="number" value={form.Year} onChange={e => setForm({ ...form, Year: e.target.value })} />
      <input placeholder="ISBN" value={form.ISBN} onChange={e => setForm({ ...form, ISBN: e.target.value })} />
      <input placeholder="Publisher" value={form.Publisher} onChange={e => setForm({ ...form, Publisher: e.target.value })} />
      <input placeholder="Price" type="number" value={form.Price} onChange={e => setForm({ ...form, Price: e.target.value })} />
      
      {user.Role === "PrincipalLibrarian" && (
        <>
          <label><input type="checkbox" checked={form.IsPublic} onChange={e => setForm({ ...form, IsPublic: e.target.checked })} /> Is Public</label>
          <label><input type="checkbox" checked={form.IsRare} onChange={e => setForm({ ...form, IsRare: e.target.checked })} /> Is Rare</label>
        </>
      )}

      <button type="submit">{initialData ? 'Update' : 'Add Item'}</button>
    </form>
  );
}
