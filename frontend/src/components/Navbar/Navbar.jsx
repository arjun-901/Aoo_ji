import React, { useContext, useState } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { toast } from "react-toastify";

const iconStyle = { width: "27px", height: "27px", verticalAlign: "middle" };

const icons = {
  search: "https://img.icons8.com/ios-filled/24/search--v1.png",
  cart:   "https://img.icons8.com/ios-filled/24/shopping-bag.png",
  user:   "https://img.icons8.com/fluency-systems-regular/48/user.png",
  logout: "https://img.icons8.com/ios-glyphs/30/logout-rounded-left.png",
  bag:    "https://img.icons8.com/ios-glyphs/30/shopping-bag--v2.png",
};

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    toast.success("Logout Successfully");
    navigate("/");
  };

  const handleMenuClick = (name) => {
    setMenu(name);
    setMobileMenu(false);
  };

  return (
    <nav className="navbar-modern">
      {/* Hamburger */}
      <div className="nav-hamburger" onClick={() => setMobileMenu(!mobileMenu)}>
        <span className={mobileMenu ? "nav-bar open" : "nav-bar"}></span>
        <span className={mobileMenu ? "nav-bar open" : "nav-bar"}></span>
        <span className={mobileMenu ? "nav-bar open" : "nav-bar"}></span>
      </div>

      {/* Modern Logo */}
      <Link to="/" className="nav-logo">
        <span className="nav-logo-accent">A</span>
        <span className="nav-logo-main">oo</span>
        <span className="nav-logo-ji"> Ji</span>
        <div className="nav-logo-underline"></div>
      </Link>

      <ul className={mobileMenu ? "navbar-menu show-mobile" : "navbar-menu"}>
        <li>
          <Link to="/" onClick={() => handleMenuClick("home")} className={menu === "home" ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <a href="#explore-menu" onClick={() => handleMenuClick("menu")} className={menu === "menu" ? "active" : ""}>
            Menu
          </a>
        </li>
        <li>
          <a href="#app-download" onClick={() => handleMenuClick("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>
            Mobile App
          </a>
        </li>
        <li>
          <a href="#footer" onClick={() => handleMenuClick("contact-us")} className={menu === "contact-us" ? "active" : ""}>
            Contact Us
          </a>
        </li>
      </ul>

      <div className="navbar-right">
        <span className="nav-icon">
          <img src={icons.search} alt="search" style={iconStyle} />
        </span>
        <div className="nav-cart">
          <Link to="/cart">
            <img src={icons.cart} alt="cart" style={iconStyle} />
            <div className={getTotalCartAmount() === 0 ? "" : "nav-dot"}></div>
          </Link>
        </div>
        {!token ? (
          <button className="nav-signin" onClick={() => setShowLogin(true)}>
            Sign In
          </button>
        ) : (
          <div className="navbar-profile">
            <span className="icon-user-custom">
              {/* Always visible SVG for user (profile) */}
              <svg width="36" height="36" viewBox="0 0 24 24" fill="#6139e2">
                <circle cx="12" cy="8" r="4" fill="#6139e2"/>
                <ellipse cx="12" cy="17" rx="7" ry="4" fill="#eceaff"/>
                <ellipse cx="12" cy="17" rx="6" ry="3.2" fill="#6139e2" opacity="0.16"/>
              </svg>
            </span>
            <ul className="nav-profile-dropdown">
              <li onClick={() => navigate("/myorders")}>
                <img src={icons.bag} alt="orders" style={{ width: "18px", height: "18px" }} />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={icons.logout} alt="logout" style={{ width: "18px", height: "18px" }} />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
