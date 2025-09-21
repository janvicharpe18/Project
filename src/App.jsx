import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer";

// Import extra pages
import Shop from "./Shop";
import About from "./About";
import Contact from "./Contact";

import Hero from "./components/Hero"; 
import BrowseRange from "./components/BrowseRange"; 
import Products from "./components/Products"; 
import Inspiration from "./components/Inspiration"; 
import Gallery from "./components/Gallery";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />

        <Routes>
          {/* Home page (App itself is the home layout) */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <BrowseRange />
                <Products />
                <Inspiration />
                <Gallery />
              </>
            }
          />

          {/* Other pages */}
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
