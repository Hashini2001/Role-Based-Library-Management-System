import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import BookManager from './pages/BookManager';
import ItemReview from './pages/ItemReview';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login onLogin={setUser} />} />
        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route path="/users" element={<Users user={user} />} />
        <Route path="/books" element={<BookManager user={user} />} />
        <Route path="/item-review" element={<ItemReview user={user} />} />
      </Routes>
    </Router>
  );
}
