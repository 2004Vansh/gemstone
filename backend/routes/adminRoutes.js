// routes/adminRoutes.js - API routes for admin dashboard
// Returns statistics about recommendations

const express = require('express');
const router = express.Router();

const Recommendation = require('../models/Recommendation');

// --- GET /api/admin/stats ---
// Returns overall statistics for the admin dashboard
router.get('/stats', async (req, res) => {
  try {
    // Count total number of recommendations in the database
    const totalRecommendations = await Recommendation.countDocuments();

    // Find the most recommended gemstone using MongoDB aggregation
    // Aggregation groups documents and counts them
    const gemstoneStats = await Recommendation.aggregate([
      {
        $group: {
          _id: '$gemstone',           // Group by gemstone name
          count: { $sum: 1 },         // Count each group
        },
      },
      { $sort: { count: -1 } },       // Sort by count descending
      { $limit: 1 },                  // Take only the top 1
    ]);

    // Get the name of the most recommended gemstone
    const mostRecommended = gemstoneStats.length > 0 ? gemstoneStats[0]._id : 'N/A';

    // Get the 5 most recent recommendations
    const recentRecommendations = await Recommendation.find()
      .sort({ date: -1 })
      .limit(5);

    // Get gemstone distribution (count for each gemstone)
    const gemstoneDistribution = await Recommendation.aggregate([
      {
        $group: {
          _id: '$gemstone',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Send all stats back to the frontend
    res.json({
      totalRecommendations,
      mostRecommended,
      recentRecommendations,
      gemstoneDistribution,
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error.message);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

module.exports = router;
