import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="#home" className="navbar-logo">
          Vaishnavi<span></span>
        </a>

        {/* Navigation Links */}
        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#learning">Learning Journey</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Mobile Menu Button */}
        <button className="menu-button" aria-label="Open navigation menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;