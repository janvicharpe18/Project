import React from "react";
import "./Products.css";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Syltherine",
      description: "Stylish cafe chair",
      price: "Rp 2.500.000",
      oldPrice: "Rp 3.500.000",
      discount: "-30%",
      image: "/images/syltherine.png",
    },
    {
      id: 2,
      name: "Leviosa",
      description: "Stylish cafe chair",
      price: "Rp 2.500.000",
      image: "/images/leviosa.png",
    },
    {
      id: 3,
      name: "Lolito",
      description: "Luxury big sofa",
      price: "Rp 7.000.000",
      oldPrice: "Rp 14.000.000",
      discount: "-50%",
      image: "https://images.woodenstreet.de/image/data/fabric-sofa/Fabric-Sofa-Combination/renato-fabric-sofa-combination-with-2-pouffes/updated/3.jpg",
    },
    {
      id: 4,
      name: "Respira",
      description: "Outdoor bar table and stool",
      price: "Rp 500.000",
      tag: "New",
      image: "/images/respira.png",
    },
  ];

  return (
    <div className="products-container">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <div className="product-image">
            <img src={product.image} alt={product.name} />
            {product.discount && <span className="badge discount">{product.discount}</span>}
            {product.tag && <span className="badge new">{product.tag}</span>}
            <div className="overlay">
              <button className="add-to-cart">Add to cart</button>
              <div className="actions">
                <span>Share</span>
                <span>Compare</span>
                <span>Like</span>
              </div>
            </div>
          </div>
          <div className="product-info">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">
              <span className="new-price">{product.price}</span>
              {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
