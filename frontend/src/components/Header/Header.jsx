import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header-fullscreen">
      <div className="header-overlay">
        <div className="header-contents">
          <h1>Discover & Enjoy Amazing Flavors</h1>
          <p>
            Unleash your appetite with vibrant dishes and creative drinks. Browse the menu, find your new favorite, and satisfy every craving—morning to midnight!
          </p>
          <button className="btn-explore">Explore Now</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
