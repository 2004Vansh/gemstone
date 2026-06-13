// index.js - Entry point for the React application
// This file renders the root App component into the HTML page

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Global CSS styles
import App from './App'; // Main App component

// Find the div with id="root" in public/index.html and render the app there
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
