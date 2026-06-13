// App.js - Main application component
// Sets up routing (navigation between pages) using React Router

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'; // Import global styles

// Import all page components
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecommendationForm from './pages/RecommendationForm';
import Result from './pages/Result';
import History from './pages/History';
import Admin from './pages/Admin';

// App component - This is the root component that wraps everything
function App() {
  return (
    // BrowserRouter enables URL-based navigation
    <BrowserRouter>
      {/* Navbar appears on every page */}
      <Navbar />

      {/* Routes define which component to show for each URL path */}
      <Routes>
        {/* Home page - shown at / */}
        <Route path="/" element={<Home />} />

        {/* Form page - shown at /form */}
        <Route path="/form" element={<RecommendationForm />} />

        {/* Result page - shown at /result with state data passed from form */}
        <Route path="/result" element={<Result />} />

        {/* History page - shown at /history */}
        <Route path="/history" element={<History />} />

        {/* Admin page - shown at /admin */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
