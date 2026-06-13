// pages/Home.js - Home Page Component
// This is the landing page of the application

import React from 'react';
import { Link } from 'react-router-dom'; // For navigation button

// Home functional component
function Home() {
  return (
    <div className="container">

      {/* Hero Section - Main welcome section */}
      <div className="home-hero">
        <h1>💎 Find Your Perfect Gemstone</h1>
        <p>
          Discover the gemstone best suited for you based on your zodiac sign and personal goals.
          Our simple recommendation system helps you find a stone that aligns with your energy.
        </p>

        {/* Button to go to the recommendation form */}
        <Link to="/form" className="btn btn-primary">
          Get My Recommendation
        </Link>
      </div>

      {/* Features Section - Shows what the app can do */}
      <div className="features-section">
        <h2>What This App Does</h2>

        <div className="features-grid">
          {/* Feature 1 */}
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Fill a Simple Form</h3>
            <p>Tell us your name, zodiac sign, age, and personal goals.</p>
          </div>

          {/* Feature 2 */}
          <div className="feature-card">
            <div className="feature-icon">🔮</div>
            <h3>Get a Recommendation</h3>
            <p>Our rule-based system suggests the perfect gemstone for you.</p>
          </div>

          {/* Feature 3 */}
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3>Learn About Your Stone</h3>
            <p>See detailed benefits, description, and how to use your gemstone.</p>
          </div>

          {/* Feature 4 */}
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>View History</h3>
            <p>Browse all past recommendations and search by name or zodiac sign.</p>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="features-section">
        <h2>Supported Gemstones</h2>
        <div className="features-grid">
          <div className="feature-card"><div className="feature-icon">🔴</div><h3>Ruby</h3><p>For Aries & Leo</p></div>
          <div className="feature-card"><div className="feature-icon">💚</div><h3>Emerald</h3><p>For Taurus, Gemini & Virgo</p></div>
          <div className="feature-card"><div className="feature-icon">⚪</div><h3>Pearl</h3><p>For Cancer</p></div>
          <div className="feature-card"><div className="feature-icon">💎</div><h3>Diamond</h3><p>For Libra</p></div>
          <div className="feature-card"><div className="feature-icon">🟠</div><h3>Coral</h3><p>For Scorpio</p></div>
          <div className="feature-card"><div className="feature-icon">💛</div><h3>Yellow Sapphire</h3><p>For Sagittarius & Pisces</p></div>
          <div className="feature-card"><div className="feature-icon">🔵</div><h3>Blue Sapphire</h3><p>For Capricorn & Aquarius</p></div>
        </div>
      </div>

    </div>
  );
}

export default Home;
