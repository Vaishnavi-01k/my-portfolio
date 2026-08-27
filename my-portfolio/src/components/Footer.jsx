import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="site-footer-container">

        {/* Name */}
        <h3 className="site-footer-name">
          VK
        </h3>

        {/* Description */}
        <p className="site-footer-description">
          MERN Stack Developer • AI Enthusiast • M.Tech CSE Student
        </p>

        {/* Links */}
        <div className="site-footer-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a href="mailto:yourmail@gmail.com">
            Email
          </a>
        </div>

        {/* Copyright */}
        <div className="site-footer-bottom">
          <p>
            © 2026 VK. All rights reserved.
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;