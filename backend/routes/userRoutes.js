// routes/userRoutes.js - API routes for managing users
// Handles creating new users

const express = require('express');
const router = express.Router();

// Import the User model
const User = require('../models/User');

// --- POST /api/users ---
// Create a new user (called when form is submitted)
router.post('/', async (req, res) => {
  try {
    // Extract user data from the request body (sent by the frontend)
    const { name, gender, age, zodiacSign, profession, goal } = req.body;

    // Validate that all required fields are provided
    if (!name || !gender || !age || !zodiacSign || !profession || !goal) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Create a new User document in MongoDB
    const newUser = new User({
      name,
      gender,
      age,
      zodiacSign,
      profession,
      goal,
    });

    // Save the user to the database
    const savedUser = await newUser.save();

    // Send back the saved user with a 201 Created status
    res.status(201).json(savedUser);
  } catch (error) {
    // If something goes wrong, send a 500 error
    console.error('Error creating user:', error.message);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// --- GET /api/users ---
// Get all users (for admin/testing purposes)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }); // Newest first
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

module.exports = router;
