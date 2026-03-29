import './Home.css';
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const backgroundStyle = {
    backgroundImage: 'url("/background.jpeg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh'
  };

  return (
    <div className="home-container" style={backgroundStyle}>
      <h1>📚 Welcome to the National Library of Sri Lanka</h1>
      <p>Access our public book collection, search rare manuscripts, and explore knowledge.</p>
      
      <div className="home-buttons">
          <Link to="/catalog" className="button-link">📖 Browse Collection</Link>
          <Link to="/register" className="button-link">📝 Register as a Member</Link>
        </div>
      </div>
  );
} 