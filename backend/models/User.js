// models/User.js - MongoDB model for storing user information
// Mongoose Schema defines the structure of documents in the 'users' collection

const mongoose = require('mongoose');

// Define the User schema (structure of each user document)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Name is required
      trim: true,     // Remove extra spaces
    },
    gender: {
      type: String,
      required: true,
      enum: ['Male', 'Female', 'Other'], // Only these values are allowed
    },
    age: {
      type: Number,
      required: true,
      min: 1,   // Minimum age
      max: 120, // Maximum age
    },
    zodiacSign: {
      type: String,
      required: true,
      // Only valid zodiac signs are accepted
      enum: [
        'Aries', 'Taurus', 'Gemini', 'Cancer',
        'Leo', 'Virgo', 'Libra', 'Scorpio',
        'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
      ],
    },
    profession: {
      type: String,
      required: true,
      trim: true,
    },
    goal: {
      type: String,
      required: true,
      // Only valid goal options are accepted
      enum: [
        'Career Growth',
        'Financial Stability',
        'Education',
        'Confidence',
        'Relationships',
        'Health',
        'Peace of Mind',
      ],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

// Create and export the User model
// Mongoose will create a 'users' collection in MongoDB automatically
const User = mongoose.model('User', userSchema);

module.exports = User;
