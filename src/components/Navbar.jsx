import { useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="logo">
        <span className="logo-icon">⧉</span>
        Chewata
      </div>

      {/* Desktop Navigation Links */}
      <ul className={`nav-links ${isMenuOpen ? "open" : ""}`}>
        <li className="active" onClick={closeMenu}>
          <a href="#">Home</a>
        </li>
        <li onClick={closeMenu}>
          <a href="#events">Events</a>
        </li>
        <li onClick={closeMenu}>
          <a href="#news">News</a>
        </li>
        <li onClick={closeMenu}>
          <a href="#artists">Artists</a>
        </li>
        <li onClick={closeMenu}>
          <a href="#venues">Venues</a>
        </li>
      </ul>

      {/* Desktop Actions */}
      <div className="nav-actions">
        <button className="search-btn">
          <i class="uil uil-search"></i>
        </button>
        <button className="ticket-btn">Get Ticket</button>
      </div>

      {/* Mobile Hamburger Menu */}
      <button
        className={`hamburger ${isMenuOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu}></div>
      )}
    </nav>
  );
}
