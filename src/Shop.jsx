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
          <img src="https://www.hurdleysofficefurniture.co.nz/cdn/shop/files/ClassicRoundTableWhiteSnow.jpg?v=1695594062" alt="Syltherine" />
          <h3>Syltherine</h3>
          <p>Stylish cafe chair</p>
          <span className="price">Rp 2.500.000</span>
          <span className="old-price">Rp 3.500.000</span>
        </div>

        <div className="product-card">
          <img src="https://hurriaj.co.za/wp-content/uploads/2023/09/cafe-chair-white.jpg" alt="Leviosa" />
          <h3>Leviosa</h3>
          <p>Stylish cafe chair</p>
          <span className="price">Rp 2.500.000</span>
        </div>

        <div className="product-card">
          <img src="https://urbanrhythm.com.au/cdn/shop/files/AlbertoSofa_1Front_UrbanRhythm.png?v=1710634785&width=740" alt="Lolito" />
          <h3>Lolito</h3>
          <p>Luxury big sofa</p>
          <span className="price">Rp 7.000.000</span>
          <span className="old-price">Rp 14.000.000</span>
        </div>

        <div className="product-card">
          <img src="https://coshliving.com.au/cdn/shop/files/Aus_Sofas_Image_Banner_2000x970_ae139f4f-eeb0-4296-b07d-488aa3fb2e31.jpg?v=1713308509&width=2000" alt="Respira" />
          <h3>Respira</h3>
          <p>Outdoor bar table and stool</p>
          <span className="price">Rp 500.000</span>
        </div>
      </div>
    </div>
  );
}
