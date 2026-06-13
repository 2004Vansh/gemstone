// routes/recommendationRoutes.js - API routes for recommendations
// Handles creating recommendations and fetching recommendation history

const express = require('express');
const router = express.Router();

// Import models
const User = require('../models/User');
const Recommendation = require('../models/Recommendation');

// Import the recommendation logic function
const { getGemstoneRecommendation } = require('../utils/gemstoneLogic');

// --- POST /api/recommendations ---
// Create a new recommendation for a user
// This route: saves user, runs recommendation logic, saves recommendation
router.post('/', async (req, res) => {
  try {
    const { name, gender, age, zodiacSign, profession, goal } = req.body;

    // Validate required fields
    if (!name || !gender || !age || !zodiacSign || !profession || !goal) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Step 1: Save the user to MongoDB
    const newUser = new User({ name, gender, age, zodiacSign, profession, goal });
    const savedUser = await newUser.save();

    // Step 2: Get gemstone recommendation based on zodiac sign
    const recommendation = getGemstoneRecommendation({ zodiacSign });

    if (!recommendation) {
      return res.status(400).json({ message: 'Could not determine gemstone recommendation' });
    }

    // Step 3: Save the recommendation to MongoDB
    const newRecommendation = new Recommendation({
      userId: savedUser._id,        // Link to the user
      userName: savedUser.name,     // Store name for easy history display
      zodiacSign: savedUser.zodiacSign,
      gemstone: recommendation.gemstone,
      description: recommendation.description,
      benefits: recommendation.benefits,
      usageSuggestions: recommendation.usageSuggestions,
    });

    const savedRecommendation = await newRecommendation.save();

    // Step 4: Send back the full recommendation result to the frontend
    res.status(201).json({
      user: savedUser,
      recommendation: savedRecommendation,
      image: recommendation.image,
    });
  } catch (error) {
    console.error('Error creating recommendation:', error.message);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// --- GET /api/recommendations ---
// Get all recommendations (for history page)
// Supports search by ?name=, ?zodiacSign=, or ?gemstone= query parameters
router.get('/', async (req, res) => {
  try {
    // Get search filters from query parameters (e.g., ?name=John)
    const { name, zodiacSign, gemstone } = req.query;

    // Build a filter object for MongoDB query
    let filter = {};

    if (name) {
      // 'i' flag makes it case-insensitive search
      filter.userName = { $regex: name, $options: 'i' };
    }
    if (zodiacSign) {
      filter.zodiacSign = { $regex: zodiacSign, $options: 'i' };
    }
    if (gemstone) {
      filter.gemstone = { $regex: gemstone, $options: 'i' };
    }

    // Find recommendations matching the filter, sort by newest first
    const recommendations = await Recommendation.find(filter).sort({ date: -1 });

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// --- GET /api/recommendations/:id ---
// Get a single recommendation by its ID
router.get('/:id', async (req, res) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id);

    if (!recommendation) {
      return res.status(404).json({ message: 'Recommendation not found' });
    }

    res.json(recommendation);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

module.exports = router;
