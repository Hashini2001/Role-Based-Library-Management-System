import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Search from './pages/Search';
import Register from './pages/Register';
import Login from './pages/Login';
import MyAccess from './pages/MyAccess';
import MyProfile from './pages/MyProfile';
import ItemCard from './pages/ItemCard';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={setLoggedInUser}/>} />
        <Route path="/myaccess" element={<MyAccess user={loggedInUser}/>} />
        <Route path="/profile" element={<MyProfile/>} />
        <Route path="/catalog" element={<ItemCard />} />
      </Routes>
    </Router>
  );
}

export default App;

