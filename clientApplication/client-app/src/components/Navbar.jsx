import './Navbar.css';
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">📚 NL Sri Lanka</div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/myaccess">My Access</Link>
        <Link to="/profile">My Profile</Link>
      </div>
    </nav>
  );
}
