import React from "react";
import "./Features.css";
import { Trophy, ShieldCheck, Package, Headphones } from "lucide-react";

export default function Features() {
  return (
    <div className="features">
      <div className="feature-item">
        <Trophy size={40} />
        <div>
          <h3>High Quality</h3>
          <p>crafted from top materials</p>
        </div>
      </div>

      <div className="feature-item">
        <ShieldCheck size={40} />
        <div>
          <h3>Warranty Protection</h3>
          <p>Over 2 years</p>
        </div>
      </div>

      <div className="feature-item">
        <Package size={40} />
        <div>
          <h3>Free Shipping</h3>
          <p>Order over 150 $</p>
        </div>
      </div>

      <div className="feature-item">
        <Headphones size={40} />
        <div>
          <h3>24 / 7 Support</h3>
          <p>Dedicated support</p>
        </div>
      </div>
    </div>
  );
}
