import React from "react";
import "./Cart.css";

export default function Cart() {
  return (
    <div className="cart-page">
      {/* Hero Banner */}
      <div className="cart-hero">
        <h1>Cart</h1>
        <p>
          Home <span>&gt;</span> Cart
        </p>
      </div>

      {/* Cart Content Placeholder */}
      <div className="cart-content">
        <p>Your shopping cart is empty.</p>
      </div>
    </div>
  );
}
