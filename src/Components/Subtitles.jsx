import React from "react";
import { assets } from "../assets/assets";

function Subtitles() {
  const subtitle = [
    { name: "Science-Backed Training" },
    { name: "Passionate Coaching" },
    { name: "Sustainable Results" },
    { name: "Body Transformation" },
  ];

  return (
    <div className="bg-[#FF3131] text-white flex flex-wrap justify-center gap-6 md:gap-12 p-6">
      {subtitle.map((item, index) => (
        <div
          key={index}
          className="flex items-center space-x-3 text-center sm:text-left"
        >
          <img
            src={assets.weights}
            alt="weight pic"
            className="w-6 h-6 sm:w-8 sm:h-8"
          />
          <h3 className="text-sm sm:text-base md:text-lg font-medium">
            {item.name}
          </h3>
        </div>
      ))}
    </div>
  );
}

export default Subtitles;
