import React  , { useState }from 'react';
import { BrowserRouter as Router, Route, Routes, Link, NavLink } from 'react-router-dom';
import './index.css';
import { FaBars, FaTimes } from 'react-icons/fa';

// --- Page Components (We will create these files next) ---
import HomePage from './HomePage';
import TemplesPage from './TemplesPage';
import EventsPage from './EventsPage';
import HowToReachPage from './HowToReachPage';
import TrustPage from './TrustPage';       // --- 1. Import the Trust page ---
import DonatePage from './DonatePage';
// --- Header Component ---
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when a link is clicked
  const closeMenu = () => {
    setIsMenuOpen(false);
  }

  return (
    <header className="header">
      <Link to="/" className="header-title" onClick={closeMenu}>Nagzira Devsthan</Link>
      
      {/* --- Hamburger Icon --- */}
      <div className="mobile-menu-icon" onClick={toggleMenu}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>
      
      {/* --- Navigation Links --- */}
      <nav>
        <ul className={isMenuOpen ? "nav-links active" : "nav-links"}>
          <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/temples" onClick={closeMenu}>Temples</NavLink></li>
          <li><NavLink to="/events" onClick={closeMenu}>Events</NavLink></li>
          <li><NavLink to="/trust" onClick={closeMenu}>Trust</NavLink></li>
          <li><NavLink to="/donate" onClick={closeMenu}>Donate</NavLink></li>
          <li><NavLink to="/how-to-reach" onClick={closeMenu}>How to Reach</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

// --- Footer Component ---
function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2025 Nagzira Devsthan, Gobarwahi. All Rights Reserved.</p>
    </footer>
  );
}


// --- Main App Component ---
function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/temples" element={<TemplesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/trust" element={<TrustPage />} />         {/* --- 4. Add route for Trust page --- */}
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/how-to-reach" element={<HowToReachPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;