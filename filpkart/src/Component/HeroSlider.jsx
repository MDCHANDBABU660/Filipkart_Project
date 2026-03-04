import React, { useEffect, useState } from "react";
import shofa from "../assets/Sliderimg/shofa.jpg";
import Bed from "../assets/Sliderimg/Bed.jpg";
import clavin from "../assets/Sliderimg/calvin klein.webp";
import chair from "../assets/Sliderimg/chair.jpg";
import eye from "../assets/Sliderimg/eyeshadow.webp";
import nail from "../assets/Sliderimg/Nail.jpg";

const images = [shofa, Bed, clavin, chair, eye, nail];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto Slide Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-180 h-[80px], ml-60 overflow-hidden  mt-5">
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <div key={index} className="min-w-full h-100 object-cover mt-15 p-7 ">
            <img
              src={img}
              alt="banner"
              className=" h-80 w-full object-cover  "
            />
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 h-8 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-1 w-3 rounded-full ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default HeroSlider;
