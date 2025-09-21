import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      {/* Background Image */}
      <div className="hero-image">
        {/* Overlay Content Box */}
        <div className="hero-content">
          <p className="subtitle">New Arrival</p>
          <h1 className="title">Discover Our New Collection</h1>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
          </p>
          <button className="btn">BUY NOW</button>
        </div>
      </div>
    </section>
  );
}
