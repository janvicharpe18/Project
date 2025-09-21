import React from "react";
import "./ContactPages.css";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Banner */}
      <div className="contact-banner">
        <h1>Contact</h1>
        <p>Home &gt; Contact</p>
      </div>

      {/* Content */}
      <div className="contact-container">
        <h2>Get In Touch With Us</h2>
        <p className="subtitle">
          For more information about our product & services, please feel free to
          drop us an email. Our staff will always be there to help you out. Do
          not hesitate!
        </p>

        <div className="contact-content">
          {/* Left Info */}
          <div className="contact-info">
            <div className="info-item">
              <MapPin size={24} />
              <div>
                <h3>Address</h3>
                <p>236 5th SE Avenue, New York NY10000, United States</p>
              </div>
            </div>

            <div className="info-item">
              <Phone size={24} />
              <div>
                <h3>Phone</h3>
                <p>Mobile: (+84) 546-6789</p>
                <p>Hotline: (+84) 456-6789</p>
              </div>
            </div>

            <div className="info-item">
              <Clock size={24} />
              <div>
                <h3>Working Time</h3>
                <p>Monday–Friday: 9:00 – 22:00</p>
                <p>Saturday–Sunday: 9:00 – 21:00</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form className="contact-form">
            <label>Your name</label>
            <input type="text" placeholder="Abc" required />

            <label>Email address</label>
            <input type="email" placeholder="abc@def.com" required />

            <label>Subject</label>
            <input type="text" placeholder="This is optional" />

            <label>Message</label>
            <textarea placeholder="Hi! I’d like to ask about..." rows="5" />

            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}
