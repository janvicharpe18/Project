import React from "react";
import "./SingleProduct.css";

export default function SingleProduct() {
  return (
    <div className="single-product-page">
      {/* Breadcrumb Section */}
      <div className="breadcrumb-section">
        <h2>Single Product</h2>
      </div>

      <div className="breadcrumb-nav">
        <span>Home</span>
        <span className="separator">›</span>
        <span>Shop</span>
        <span className="separator">|</span>
        <span className="active">Asgaard sofa</span>
      </div>

      {/* Product Details Section */}
      <div className="product-details">
        <div className="product-image">
          <img
            src="https://i.ibb.co/2Mgd0zV/sofa.png" 
            alt="Asgaard Sofa"
          />
        </div>
        <div className="product-info">
          <h1>Asgaard Sofa</h1>
          <p className="price">Rs. 250,000.00</p>
          <p className="desc">
            A blend of modern design and unmatched comfort, the Asgaard Sofa is
            crafted to transform your living room into a stylish retreat.
          </p>

          <div className="product-actions">
            <label>Quantity: </label>
            <input type="number" min="1" defaultValue="1" />
            <button className="btn-add">Add to Cart</button>
          </div>

          <div className="product-meta">
            <p><strong>Category:</strong> Sofa</p>
            <p><strong>Tags:</strong> Living, Furniture, Modern</p>
          </div>
        </div>
      </div>
    </div>
  );
}
