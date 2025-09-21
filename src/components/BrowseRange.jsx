import React from "react";
import "./BrowseRange.css";

export default function BrowseRange() {
  const categories = [
    {
      name: "Dining",
      image: "https://dukaan.b-cdn.net/700x700/webp/upload_file_service/9f0f7af4-79fb-4fc9-b344-1d5015ee0cc9/9cfc688ca2ab0a791a4287ba7cd6ab84.jpg",
    },
    {
      name: "Living",
      image: "https://s3.ap-south-1.amazonaws.com/images.woodenstreet.de/image/data%2FLooks%2F1.jpg",
    },
    {
      name: "Bedroom",
      image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVkcm9vbSUyMGludGVyaW9yfGVufDB8fDB8fHww",
    },
  ];

  return (
    <section className="browse-range">
      <div className="text-center">
        <h2 className="section-title">Browse The Range</h2>
        <p className="section-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="categories">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            <img src={cat.image} alt={cat.name} className="category-image" />
            <h3 className="category-name">{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
