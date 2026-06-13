// server.js - Main entry point for the backend server
// This file sets up the Express server, connects to MongoDB, and loads all routes

// Fix for Windows DNS issue with MongoDB Atlas SRV lookup
// Forces IPv4 for DNS resolution (fixes querySrv ECONNREFUSED on Windows)
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Load environment variables from .env file

// Create Express app
const app = express();

// --- MIDDLEWARE ---
// Allow requests from the React frontend (CORS)
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());

// --- ROUTES ---
// Import route files
const userRoutes = require('./routes/userRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Register routes with their base paths
app.use('/api/users', userRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/admin', adminRoutes);

// --- HOME ROUTE (Just to test server is running) ---
app.get('/', (req, res) => {
  res.json({ message: 'Gemstone Recommendation API is running!' });
});

// --- CONNECT TO MONGODB AND START SERVER ---
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI, {
    // force IPv4 for the TCP connection to MongoDB Atlas
    family: 4,
    serverSelectionTimeoutMS: 10000, // timeout after 10s instead of 30s
  })
  .then(() => {
    console.log('Connected to MongoDB successfully!');
    // Start the server only after DB is connected
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    console.error('\nPossible fixes:');
    console.error('1. Go to https://cloud.mongodb.com and check if your cluster is PAUSED (free tier pauses after inactivity)');
    console.error('2. Check Network Access in Atlas - add your current IP address: 0.0.0.0/0 (allow all)');
    console.error('3. Verify username/password in .env file');
  });
