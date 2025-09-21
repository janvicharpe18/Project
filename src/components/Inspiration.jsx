import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Inspiration.css";

export default function Inspiration() {
  const rooms = [
    {
      id: 1,
      title: "Inner Peace",
      category: "Bed Room",
      image: "https://plus.unsplash.com/premium_photo-1661877303180-19a028c21048?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhdXRpZnVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      title: "Cozy Dining",
      category: "Dining Room",
      image: "https://plus.unsplash.com/premium_photo-1661877303180-19a028c21048?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhdXRpZnVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      title: "Modern Living",
      category: "Living Room",
      image: "https://plus.unsplash.com/premium_photo-1661877303180-19a028c21048?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhdXRpZnVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  return (
    <section className="inspiration">
      <div className="inspiration-left">
        <h2>50+ Beautiful rooms inspiration</h2>
        <p>
          Our designer already made a lot of beautiful prototype of rooms that inspire you
        </p>
        <button className="btn">Explore More</button>
      </div>

      <div className="inspiration-right">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={2}
          navigation
          pagination={{ clickable: true }}
        >
          {rooms.map((room) => (
            <SwiperSlide key={room.id}>
              <div className="room-card">
                <img src={room.image} alt={room.title} />
                <div className="room-info">
                  <span>{`0${room.id} — ${room.category}`}</span>
                  <h3>{room.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
