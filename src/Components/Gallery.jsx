import React from "react";
import { assets } from "../assets/assets"; // replace with your image imports

function Gallery() {
  // Example images – replace with your own from assets
  const images = [assets.g1, assets.g2, assets.g3, assets.g4, assets.g5];

  return (
    <div className="bg-[#2D2D2D] py-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
        {images.map((img, index) => (
          <div
            key={index}
            className={`overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300
              ${index === 0 ? "col-span-2 row-span-2" : ""}`}
          >
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
