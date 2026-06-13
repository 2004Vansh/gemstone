// components/Navbar.js - Navigation Bar Component
// Shows navigation links at the top of every page

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Navbar functional component
function Navbar() {
  // useLocation gives us the current URL path
  // We use it to highlight the active navigation link
  const location = useLocation();

  // Helper function to check if a link is currently active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      {/* App brand/logo on the left */}
      <Link to="/" className="navbar-brand">
        <span>💎</span> Gemstone Advisor
      </Link>

      {/* Navigation links on the right */}
      <div className="navbar-links">
        {/* className="active" highlights the current page */}
        <Link to="/" className={isActive('/') ? 'active' : ''}>
          Home
        </Link>

        <Link to="/form" className={isActive('/form') ? 'active' : ''}>
          Get Recommendation
        </Link>

        <Link to="/history" className={isActive('/history') ? 'active' : ''}>
          History
        </Link>

        <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>
          Admin
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
