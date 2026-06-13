// pages/RecommendationForm.js - The Recommendation Form Page
// Users fill in their details here to get a gemstone recommendation

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // For navigation after form submission

// Backend API URL - reads from .env file
// Locally: http://localhost:5000
// On Vercel: set REACT_APP_API_URL in Vercel environment variables
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// RecommendationForm component
function RecommendationForm() {
  // useNavigate lets us redirect to another page
  const navigate = useNavigate();

  // --- FORM STATE ---
  // useState manages the form data. Each field starts empty.
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    age: '',
    zodiacSign: '',
    profession: '',
    goal: '',
  });

  // State for showing errors
  const [error, setError] = useState('');

  // State to show a loading message while waiting for the API response
  const [loading, setLoading] = useState(false);

  // --- HANDLE INPUT CHANGES ---
  // This function runs every time the user types in a field or selects an option
  const handleChange = (e) => {
    // Update only the specific field that changed
    // We use the 'name' attribute of the input to know which field to update
    setFormData({
      ...formData,         // Keep all other fields the same
      [e.target.name]: e.target.value, // Update the changed field
    });
  };

  // --- HANDLE FORM SUBMISSION ---
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    // Simple validation - check all fields are filled
    if (!formData.name || !formData.gender || !formData.age ||
        !formData.zodiacSign || !formData.profession || !formData.goal) {
      setError('Please fill in all fields.');
      return;
    }

    // Age must be a positive number
    if (formData.age <= 0 || formData.age > 120) {
      setError('Please enter a valid age (1-120).');
      return;
    }

    setError('');    // Clear previous errors
    setLoading(true); // Show loading message

    try {
      // Send a POST request to the backend API with the form data
      const response = await fetch(`${API_URL}/api/recommendations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Tell the server we're sending JSON
        },
        body: JSON.stringify(formData), // Convert form data to JSON string
      });

      const data = await response.json(); // Parse the response

      if (!response.ok) {
        // If the server returned an error
        setError(data.message || 'Something went wrong. Please try again.');
        setLoading(false);
        return;
      }

      // Success! Navigate to the result page and pass the data
      // We use 'state' to pass data to the next page without using localStorage
      navigate('/result', { state: { result: data } });

    } catch (err) {
      // Network error or server is not running
      setError('Could not connect to the server. Make sure the backend is running on port 5000.');
      setLoading(false);
    }
  };

  // --- RENDER THE FORM ---
  return (
    <div className="container">
      <div className="form-container">
        <h1>Get Your Gemstone</h1>
        <p>Fill in your details below to receive a personalized gemstone recommendation.</p>

        {/* Show error message if any */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* The form */}
        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"              /* Must match the key in formData */
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">-- Select Gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Age */}
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g. 25"
              min="1"
              max="120"
            />
          </div>

          {/* Zodiac Sign */}
          <div className="form-group">
            <label htmlFor="zodiacSign">Zodiac Sign</label>
            <select
              id="zodiacSign"
              name="zodiacSign"
              value={formData.zodiacSign}
              onChange={handleChange}
            >
              <option value="">-- Select Zodiac Sign --</option>
              <option value="Aries">Aries (March 21 - April 19)</option>
              <option value="Taurus">Taurus (April 20 - May 20)</option>
              <option value="Gemini">Gemini (May 21 - June 20)</option>
              <option value="Cancer">Cancer (June 21 - July 22)</option>
              <option value="Leo">Leo (July 23 - August 22)</option>
              <option value="Virgo">Virgo (August 23 - September 22)</option>
              <option value="Libra">Libra (September 23 - October 22)</option>
              <option value="Scorpio">Scorpio (October 23 - November 21)</option>
              <option value="Sagittarius">Sagittarius (November 22 - December 21)</option>
              <option value="Capricorn">Capricorn (December 22 - January 19)</option>
              <option value="Aquarius">Aquarius (January 20 - February 18)</option>
              <option value="Pisces">Pisces (February 19 - March 20)</option>
            </select>
          </div>

          {/* Profession */}
          <div className="form-group">
            <label htmlFor="profession">Profession</label>
            <input
              type="text"
              id="profession"
              name="profession"
              value={formData.profession}
              onChange={handleChange}
              placeholder="e.g. Software Engineer, Student, Teacher"
            />
          </div>

          {/* Main Goal */}
          <div className="form-group">
            <label htmlFor="goal">Main Goal</label>
            <select
              id="goal"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
            >
              <option value="">-- Select Your Main Goal --</option>
              <option value="Career Growth">Career Growth</option>
              <option value="Financial Stability">Financial Stability</option>
              <option value="Education">Education</option>
              <option value="Confidence">Confidence</option>
              <option value="Relationships">Relationships</option>
              <option value="Health">Health</option>
              <option value="Peace of Mind">Peace of Mind</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading} /* Disable button while loading */
            style={{ width: '100%', marginTop: '10px' }}
          >
            {loading ? 'Getting Recommendation...' : 'Get My Gemstone'}
          </button>

        </form>
      </div>
    </div>
  );
}

export default RecommendationForm;
