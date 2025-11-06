import React from "react";
import "../styles/header.css";
import { FaShoppingCart, FaBell, FaUser, FaShopify } from "react-icons/fa";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo-section">
        <FaShopify className="appicon" title="Main Icon" />
        <div className="logo-text">
          <span className="logo">ShopKart</span>
          <span className="tagline">Your style, your store</span>
        </div>
      </div>
      
      <div className="icons">
        <Link to='/'>
        <FaShoppingCart className="icon" title="Cart" /></Link>
        <FaBell className="icon" title="Notifications" />
        <FaUser className="icon" title="Profile" />
      </div>
    </header>
  );
}

export default Header;
