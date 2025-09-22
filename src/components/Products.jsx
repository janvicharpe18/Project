import React from "react";
import "./Products.css";

export default function Products() {
  const products = [
    {
      name: "Syltherine",
      desc: "Stylish cafe chair",
      price: "Rp 2.500.000",
      oldPrice: "Rp 3.500.000",
      discount: "-30%",
      image: "https://img.freepik.com/premium-photo/discover-beautiful-elegant-wood-furniture-stunning-furniture-images-included_629704-1400.jpg",
    },
    {
      name: "Leviosa",
      desc: "Stylish cafe chair",
      price: "Rp 2.500.000",
      image: "https://www.urbanwood.in/image/catalog/blogs/1260h-teak-wood-living-room-furniture-1051780.jpg",
    },
    {
      name: "Lolito",
      desc: "Luxury big sofa",
      price: "Rp 7.000.000",
      oldPrice: "Rp 14.000.000",
      discount: "-50%",
      image: "https://www.qualityfurniturerental.com/wp-content/uploads/2015/03/K39520fandturqRMS1.jpg",
    },
    {
      name: "Respira",
      desc: "Outdoor bar table and stool",
      price: "Rp 500.000",
      tag: "New",
      image: "https://tse2.mm.bing.net/th/id/OIP.dUqnfbouDI8t0UEthIReUQHaE8?pid=Api&P=0&h=180",
    },
    {
      name: "Grifo",
      desc: "Night lamp",
      price: "Rp 1.500.000",
      image: "https://tse3.mm.bing.net/th/id/OIP.4DFHyIuIg9veQbdaDlLQwAHaE8?pid=Api&P=0&h=180",
    },
    {
      name: "Muggo",
      desc: "Small mug",
      price: "Rp 150.000",
      tag: "New",
      image: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?cs=srgb&dl=pexels-pixabay-276528.jpg&fm=jpg",
    },
    {
      name: "Pingky",
      desc: "Cute bed set",
      price: "Rp 7.000.000",
      oldPrice: "Rp 14.000.000",
      discount: "-50%",
      image: "https://tse1.mm.bing.net/th/id/OIP.hyW4wxvFUlopJWp9NFd5jwHaE9?pid=Api&P=0&h=180",
    },
    {
      name: "Potty",
      desc: "Minimalist flower pot",
      price: "Rp 500.000",
      tag: "New",
      image: "https://tse4.mm.bing.net/th/id/OIP.DDHiezGZomKBi5OHMjguogHaEo?pid=Api&P=0&h=180",
    },
  ];

  return (
    <section className="products">
      <h2 className="section-title">Our Products</h2>

      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <div className="image-container">
              <img src={product.image} alt={product.name} />
              {/* Badge */}
              {product.discount && <span className="badge discount">{product.discount}</span>}
              {product.tag && <span className="badge new">{product.tag}</span>}

              {/* Hover Overlay */}
              <div className="overlay">
                <button className="add-to-cart">Add to cart</button>
                <div className="overlay-links">
                  <span>Share</span> | <span>Compare</span> | <span>Like</span>
                </div>
              </div>
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.desc}</p>
              <div className="price">
                <span className="current">{product.price}</span>
                {product.oldPrice && <span className="old">{product.oldPrice}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="show-more">
        <button>Show More</button>
      </div>
    </section>
  );
}
