import React, { useState } from "react";
import { User, Search, Heart, ShoppingCart, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <span className="logo-icon">🅜</span> {/* replace with actual logo image if available */}
        <span className="logo-text">Furniro</span>
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><a href="/">Home</a></li>
        <li><a href="./Shop.jsx">Shop</a></li>
        <li><a href="./about">About</a></li>
        <li><a href="./contact">Contact</a></li>
      </ul>

      {/* Icons */}
      <div className="icons">
        <User size={20} />
        <Search size={20} />
        <Heart size={20} />
        <ShoppingCart size={20} />
      </div>

      {/* Hamburger Menu */}
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </div>
    </nav>
  );
}
