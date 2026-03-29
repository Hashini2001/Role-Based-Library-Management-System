import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import BookForm from '../components/BookForm';
import BookCard from '../components/BookCard'; 
import './BookManager.css';

export default function BookManager({ user }) {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  const fetchBooks = useCallback(() => {
    axios
      .get(`http://localhost:63436/api/items/all?userId=${user.Id}`)
      .then(res => setBooks(res.data.data || res.data))
      .catch(err => console.error("Failed to load items", err));
  }, [user.Id]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleEdit = (item) => {
    setSelectedBook(item);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // optional scroll to form
  };

  return (
    <div className="book-manager-container">
      <h2>📘 Manage Books</h2>
      <BookForm
        user={user}
        onSaved={() => {
          fetchBooks();
          setSelectedBook(null);
        }}
        initialData={selectedBook}
      />
      
      <div className="book-list">
        {books.map(item => (
          <BookCard key={item.Id} item={item} onEdit={() => handleEdit(item)} />
        ))}
      </div>
    </div>
  );
}
