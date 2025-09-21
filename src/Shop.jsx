import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default function Shop() {
  return (
    <div className="shop-page">
      {/* Shop Header Banner */}
      <div className="shop-banner">
        <h1>Shop</h1>
        <p>Home &gt; Shop</p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="shop-controls">
        <div className="left-controls">
          <button className="filter-btn">☰ Filter</button>
          <button className="grid-btn">⬛⬛</button>
          <span>Showing 1–16 of 32 results</span>
        </div>
        <div className="right-controls">
          <label>
            Show
            <input type="number" defaultValue={16} />
          </label>
          <label>
            Short by
            <select>
              <option>Default</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Products Grid */}
      <div className="shop-products">
        <div className="product-card">
          <img src="/images/chair1.jpg" alt="Syltherine" />
          <h3>Syltherine</h3>
          <p>Stylish cafe chair</p>
          <span className="price">Rp 2.500.000</span>
          <span className="old-price">Rp 3.500.000</span>
        </div>

        <div className="product-card">
          <img src="/images/chair2.jpg" alt="Leviosa" />
          <h3>Leviosa</h3>
          <p>Stylish cafe chair</p>
          <span className="price">Rp 2.500.000</span>
        </div>

        <div className="product-card">
          <img src="/images/sofa1.jpg" alt="Lolito" />
          <h3>Lolito</h3>
          <p>Luxury big sofa</p>
          <span className="price">Rp 7.000.000</span>
          <span className="old-price">Rp 14.000.000</span>
        </div>

        <div className="product-card">
          <img src="/images/sofa2.jpg" alt="Respira" />
          <h3>Respira</h3>
          <p>Outdoor bar table and stool</p>
          <span className="price">Rp 500.000</span>
        </div>
      </div>
    </div>
  );
}
