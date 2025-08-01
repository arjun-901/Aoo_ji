import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="footer-logo">
            <span className="logo-accent">A</span>
            <span className="logo-main">oo</span>
            <span className="logo-ji"> Ji</span>
          </div>
          <p className="footer-description">
            Serving you with passion and dedication, Aoo Ji brings delicious flavors straight to your table. Quality ingredients and genuine care for your satisfaction remain our commitment.
          </p>
          <div className="footer-social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <img src="https://img.icons8.com/ios-filled/28/ffffff/facebook-new.png" alt="Facebook" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <img src="https://img.icons8.com/ios-filled/28/ffffff/twitter.png" alt="Twitter" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src="https://img.icons8.com/ios-filled/28/ffffff/linkedin.png" alt="LinkedIn" />
            </a>
          </div>
        </div>

        <div className="footer-center">
          <h3>Company</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#delivery">Delivery</a></li>
            <li><a href="#privacy-policy">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-right">
          <h3>Contact Us</h3>
          <ul>
            <li><a href="tel:+923084900522">+92-308-4900522</a></li>
            <li><a href="mailto:contact@aooji.com">contact@aooji.com</a></li>
            <li>123 Flavor Street, Food City</li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />

      <p className="footer-copy">
        &copy; 2024 Aoo Ji. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
