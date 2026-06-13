// pages/Admin.js - Admin Dashboard Page
// Shows statistics about all recommendations made so far

import React, { useState, useEffect } from 'react';

// Backend API URL - reads from .env file
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Admin component
function Admin() {
  // State to hold all admin statistics
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // --- FETCH ADMIN STATS FROM BACKEND ---
  // useEffect runs this once when the component loads
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Call the admin stats API
        const response = await fetch(`${API_URL}/api/admin/stats`);
        const data = await response.json();

        if (!response.ok) {
          setError('Failed to fetch admin statistics.');
          return;
        }

        setStats(data); // Save the stats data to state
      } catch (err) {
        setError('Cannot connect to the server. Make sure backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []); // [] means run only once on mount

  // --- FORMAT DATE ---
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Calculate the max count for the distribution bar (for percentage calculation)
  const maxCount = stats?.gemstoneDistribution?.[0]?.count || 1;

  return (
    <div className="container">

      {/* Page Header */}
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-subtitle">Overview of all gemstone recommendations</p>

      {/* Loading State */}
      {loading && <div className="loading">Loading statistics...</div>}

      {/* Error State */}
      {error && <div className="error">{error}</div>}

      {/* Dashboard Content - Only show when data is loaded */}
      {!loading && !error && stats && (
        <>
          {/* Stats Cards Row */}
          <div className="admin-stats-grid">

            {/* Total Recommendations Card */}
            <div className="stat-card">
              <div className="stat-number">{stats.totalRecommendations}</div>
              <div className="stat-label">Total Recommendations</div>
            </div>

            {/* Most Popular Gemstone Card */}
            <div className="stat-card">
              <div className="stat-value">{stats.mostRecommended}</div>
              <div className="stat-label">Most Recommended Gemstone</div>
            </div>

            {/* Unique Gemstones Card */}
            <div className="stat-card">
              <div className="stat-number">{stats.gemstoneDistribution.length}</div>
              <div className="stat-label">Different Gemstones Given</div>
            </div>

          </div>

          {/* Gemstone Distribution Table */}
          <h2 className="section-title">Gemstone Distribution</h2>
          {stats.gemstoneDistribution.length === 0 ? (
            <div className="empty-state">No data yet. Submit a recommendation first!</div>
          ) : (
            <table className="distribution-table">
              <thead>
                <tr>
                  <th>Gemstone</th>
                  <th>Count</th>
                  <th>Popularity</th>
                </tr>
              </thead>
              <tbody>
                {/* Loop through each gemstone's count */}
                {stats.gemstoneDistribution.map((item) => {
                  // Calculate percentage for the progress bar
                  const percentage = Math.round((item.count / maxCount) * 100);
                  return (
                    <tr key={item._id}>
                      <td>{item._id}</td>
                      <td>{item.count}</td>
                      <td style={{ minWidth: '150px' }}>
                        {/* Simple visual bar showing relative popularity */}
                        <div className="progress-bar-container">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* Recent Recommendations Table */}
          <h2 className="section-title">Recent Recommendations (Last 5)</h2>
          {stats.recentRecommendations.length === 0 ? (
            <div className="empty-state">No recommendations yet.</div>
          ) : (
            <table className="history-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Zodiac Sign</th>
                  <th>Gemstone</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentRecommendations.map((rec) => (
                  <tr key={rec._id}>
                    <td>{rec.userName}</td>
                    <td>{rec.zodiacSign}</td>
                    <td>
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
  );
}

export default Admin;
