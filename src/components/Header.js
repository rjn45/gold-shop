import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import "../App.css";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="topbar-inner container">
          <div className="top-left">
            <span className="store-name">RTK Gold Shop</span>
            <span className="top-contact">Call: +91 98765 43210</span>
          </div>
          <div className="top-right">
            <a href="#blogs" className="top-link">Blogs</a>
            <a href="#contact" className="top-link">Contact</a>
          </div>
        </div>
      </div>

      <div className="nav-main container">
        <div className="brand">
          <Link to="/">
            {/* Use an svg or img in assets */}
            <img src="/assets/logo.svg" alt="RTK Gold Shop" className="logo" />
          </Link>
        </div>

        <nav className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="#about">About</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#trending">Trending</a></li>
            <li><a href="#blogs">Blogs</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="search-btn" aria-label="Search">
              <FiSearch />
            </button>
          </div>

          <button className="cart-btn" aria-label="Cart">
            <FiShoppingCart />
            <span className="cart-count">0</span>
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
