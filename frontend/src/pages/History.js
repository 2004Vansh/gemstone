// pages/History.js - Recommendation History Page
// Displays all past recommendations in a table
// Supports searching by name, zodiac sign, or gemstone

import React, { useState, useEffect } from 'react';

// Backend API URL - reads from .env file
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// History component
function History() {
  // State to hold the list of recommendations from the database
  const [recommendations, setRecommendations] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search input states
  const [searchName, setSearchName] = useState('');
  const [searchZodiac, setSearchZodiac] = useState('');
  const [searchGemstone, setSearchGemstone] = useState('');

  // --- FETCH RECOMMENDATIONS FROM BACKEND ---
  // This function fetches data with optional search filters
  const fetchRecommendations = async () => {
    setLoading(true);
    setError('');

    try {
      // Build the URL with search query parameters
      // Example: /api/recommendations?name=John&zodiacSign=Aries
      let url = `${API_URL}/api/recommendations`;
      const params = [];

      if (searchName) params.push(`name=${encodeURIComponent(searchName)}`);
      if (searchZodiac) params.push(`zodiacSign=${encodeURIComponent(searchZodiac)}`);
      if (searchGemstone) params.push(`gemstone=${encodeURIComponent(searchGemstone)}`);

      // Only add ? if there are query params
      if (params.length > 0) {
        url += '?' + params.join('&');
      }

      // Make the GET request to the backend
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        setError('Failed to fetch recommendations.');
        return;
      }

      setRecommendations(data);
    } catch (err) {
      setError('Cannot connect to the server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // --- useEffect: Fetch data when the component first loads ---
  // The empty array [] means this runs only once (on mount)
  useEffect(() => {
    fetchRecommendations();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // --- HANDLE SEARCH ---
  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecommendations(); // Re-fetch with current search filters
  };

  // --- HANDLE RESET ---
  const handleReset = () => {
    setSearchName('');
    setSearchZodiac('');
    setSearchGemstone('');
    // Re-fetch all data after a short delay (state updates are async)
    setTimeout(() => {
      fetchRecommendations();
    }, 100);
  };

  // --- FORMAT DATE ---
  // Converts ISO date string to a readable format like "Jan 15, 2024"
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="container">
      <div className="history-container">
        <h1 className="page-title">Recommendation History</h1>
        <p className="page-subtitle">
          Browse all past gemstone recommendations. Use the search below to filter results.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="search-bar">
          {/* Search by name */}
          <input
            type="text"
            placeholder="Search by name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />

          {/* Filter by zodiac sign */}
          <select
            value={searchZodiac}
            onChange={(e) => setSearchZodiac(e.target.value)}
          >
            <option value="">All Zodiac Signs</option>
            <option value="Aries">Aries</option>
            <option value="Taurus">Taurus</option>
            <option value="Gemini">Gemini</option>
            <option value="Cancer">Cancer</option>
            <option value="Leo">Leo</option>
            <option value="Virgo">Virgo</option>
            <option value="Libra">Libra</option>
            <option value="Scorpio">Scorpio</option>
            <option value="Sagittarius">Sagittarius</option>
            <option value="Capricorn">Capricorn</option>
            <option value="Aquarius">Aquarius</option>
            <option value="Pisces">Pisces</option>
          </select>

          {/* Filter by gemstone */}
          <select
            value={searchGemstone}
            onChange={(e) => setSearchGemstone(e.target.value)}
          >
            <option value="">All Gemstones</option>
            <option value="Ruby">Ruby</option>
            <option value="Emerald">Emerald</option>
            <option value="Pearl">Pearl</option>
            <option value="Diamond">Diamond</option>
            <option value="Coral">Coral</option>
            <option value="Yellow Sapphire">Yellow Sapphire</option>
            <option value="Blue Sapphire">Blue Sapphire</option>
          </select>

          {/* Search button */}
          <button type="submit" className="btn btn-primary">Search</button>

          {/* Reset button */}
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </form>

        {/* Loading State */}
        {loading && <div className="loading">Loading recommendations...</div>}

        {/* Error State */}
        {error && <div className="error">{error}</div>}

        {/* Data Table - Only show when not loading */}
        {!loading && !error && (
          <>
            {/* Show how many results found */}
            <p style={{ marginBottom: '10px', color: '#666', fontSize: '14px' }}>
              Showing {recommendations.length} record(s)
            </p>

            {/* If no records found */}
            {recommendations.length === 0 ? (
              <div className="empty-state">
                <p>No recommendations found.</p>
                <p style={{ marginTop: '8px', fontSize: '14px' }}>
                  Try filling the form to get your first gemstone recommendation!
                </p>
              </div>
            ) : (
              /* History Table */
              <table className="history-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Zodiac Sign</th>
                    <th>Recommended Gemstone</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Loop through each recommendation and create a table row */}
                  {recommendations.map((rec, index) => (
                    <tr key={rec._id}> {/* _id is MongoDB's unique ID */}
                      <td>{index + 1}</td>
                      <td>{rec.userName}</td>
                      <td>{rec.zodiacSign}</td>
                      <td>
                        {/* Display gemstone with a styled badge */}
                        <span className="gemstone-badge">{rec.gemstone}</span>
                      </td>
                      <td>{formatDate(rec.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default History;
