// pages/Result.js - Gemstone Result Page
// Displays the recommended gemstone after the form is submitted

import React from 'react';
import { useLocation, Link } from 'react-router-dom';

// Emoji icons for each gemstone (used as fallback if no image)
const gemstoneEmojis = {
  Ruby: '🔴',
  Emerald: '💚',
  Pearl: '⚪',
  Diamond: '💎',
  Coral: '🟠',
  'Yellow Sapphire': '💛',
  'Blue Sapphire': '🔵',
};

// Result component
function Result() {
  // useLocation retrieves data passed from the form page
  const location = useLocation();

  // Get the result data that was passed via navigate('/result', { state: { result: data } })
  const resultData = location.state?.result;

  // If no data found (user navigated directly to /result without filling the form)
  if (!resultData) {
    return (
      <div className="container">
        <div className="error">
          <p>No recommendation found.</p>
          <br />
          <Link to="/form" className="btn btn-primary">
            Go Back to Form
          </Link>
        </div>
      </div>
    );
  }

  // Destructure the data for easier use
  const { user, recommendation } = resultData;

  // Get emoji for the gemstone
  const emoji = gemstoneEmojis[recommendation.gemstone] || '💎';

  return (
    <div className="container">
      <div className="result-container">
        <div className="result-card">

          {/* Page Title */}
          <h1>Your Gemstone Recommendation</h1>
          <p className="subtitle">Based on your zodiac sign and personal details</p>

          {/* User Information Summary */}
          <div className="user-info">
            <div className="user-info-item">
              <strong>Name:</strong> {user.name}
            </div>
            <div className="user-info-item">
              <strong>Age:</strong> {user.age}
            </div>
            <div className="user-info-item">
              <strong>Zodiac:</strong> {user.zodiacSign}
            </div>
            <div className="user-info-item">
              <strong>Goal:</strong> {user.goal}
            </div>
          </div>

          {/* Main Gemstone Section */}
          <div className="gemstone-section">
            {/* Show emoji as placeholder since we don't have real images */}
            <div className="gemstone-image-placeholder">
              {emoji}
            </div>

            <div className="gemstone-details">
              <h2>{recommendation.gemstone}</h2>
              <p>{recommendation.description}</p>
            </div>
          </div>

          {/* Benefits List */}
          <div className="info-section">
            <h3>✨ Benefits</h3>
            <ul className="info-list">
              {/* Loop through each benefit and display it */}
              {recommendation.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>

          {/* Usage Suggestions List */}
          <div className="info-section">
            <h3>📌 How to Use</h3>
            <ul className="info-list usage-list">
              {/* Loop through each usage suggestion */}
              {recommendation.usageSuggestions.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="result-actions">
            {/* Go back to form for another recommendation */}
            <Link to="/form" className="btn btn-primary">
              Get Another Recommendation
            </Link>

            {/* Go to history page */}
            <Link to="/history" className="btn btn-secondary">
              View History
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Result;
