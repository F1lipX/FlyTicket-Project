import Booking from './pages/Booking';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home'; 
import './App.css';
import Admin from './pages/Admin';


// Placeholder components in English

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="logo">
            <Link to="/">✈️ FlyTicket</Link>
          </div>
          <div className="nav-links">
            <Link to="/">Search Flights</Link>
            <Link to="/admin" className="admin-link">Admin Panel</Link>
          </div>
        </nav>

        {/* Route Management */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/admin" element={<Admin />} />
            <Route path="/book/:flightId" element={<Booking />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;