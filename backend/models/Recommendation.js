// models/Recommendation.js - MongoDB model for storing recommendations
// Each recommendation links a user to their suggested gemstone

const mongoose = require('mongoose');

// Define the Recommendation schema
const recommendationSchema = new mongoose.Schema(
  {
    // Reference to the User document (stores user's MongoDB ID)
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the User model
      required: true,
    },
    // The user's name (stored here too for easy display in history)
    userName: {
      type: String,
      required: true,
    },
    // The zodiac sign used for recommendation
    zodiacSign: {
      type: String,
      required: true,
    },
    // The gemstone recommended
    gemstone: {
      type: String,
      required: true,
    },
    // Short description about the gemstone
    description: {
      type: String,
      required: true,
    },
    // Benefits of using this gemstone
    benefits: {
      type: [String], // Array of strings
      default: [],
    },
    // How to use/wear the gemstone
    usageSuggestions: {
      type: [String], // Array of strings
      default: [],
    },
    // Date the recommendation was made (auto-set)
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Create and export the Recommendation model
const Recommendation = mongoose.model('Recommendation', recommendationSchema);

module.exports = Recommendation;
