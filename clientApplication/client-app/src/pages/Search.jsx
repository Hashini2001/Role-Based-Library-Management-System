import React, { useState } from 'react';
import axios from 'axios';
import './Search.css'; // create this next

export default function Search() {
  const [filters, setFilters] = useState({
    title: '',
    author: '',
    category: '',
    year: ''
  });
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const params = new URLSearchParams();
      for (const key in filters) {
        if (filters[key]) {
          params.append(key, filters[key].trim());
        }
      }

      const res = await axios.get(`http://localhost:63436/api/items/search?${params.toString()}`);
      console.log('Search results:', res.data);
      console.log('Request URL:', `http://localhost:63436/api/items/search?${params.toString()}`);
      setResults(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError('❌ Failed to fetch books. Try again.');
    }
  };

  return (
    <div className="search-container">
      <h2>🔍 Search Library Collection</h2>
      <form onSubmit={handleSearch}>
        <input name="title" value={filters.title} onChange={handleChange} placeholder="Title" />
        <input name="author" value={filters.author} onChange={handleChange} placeholder="Author" />
        <input name="category" value={filters.category} onChange={handleChange} placeholder="Category" />
        <input name="year" type="number" value={filters.year} onChange={handleChange} placeholder="Year" />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="search-results">
        {results.length === 0 && <p>No results yet. Search above.</p>}
        {results.map(item => (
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
    </div>
  );
}
