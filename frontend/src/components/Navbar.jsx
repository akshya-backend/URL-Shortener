// components/Navbar.js (updated)
import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';


const Navbar = ({ isAuthenticated,onLogout,role }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Sho.<span>rt</span>
        </Link>
        <ul className="nav-menu">
          {isAuthenticated  && role === "user" ? (
            <>
              <li className="nav-item">
                <button   onClick={onLogout} className="nav-link logout-btn">Logout</button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/signup" className="nav-link signup-btn">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;