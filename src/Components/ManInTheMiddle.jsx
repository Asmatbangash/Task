import React from "react";
import { assets } from "../assets/assets";

function ManInTheMiddle() {
  const RightItems = [
    {
      title: "Tailored programs based on individual needs",
      img: assets.report,
    },
    {
      title: "Combines sports science, and technology",
      img: assets.muscle,
    },
    {
      title: "Specialized support for women at all life stages",
      img: assets.gymChatting,
    },
  ];

  return (
    <div className="bg-black text-white flex flex-col md:flex-row justify-center items-center w-full px-6 md:px-16 lg:px-24 gap-10 py-10">
      {/* Left Text Section */}
      <div className="w-full md:w-1/3 text-center md:text-left">
        <h1 className="text-xl md:text-2xl lg:text-3xl  leading-snug">
          Keep Your Body Fit with{" "}
          <span className="text-[#FF3131]">Passion Physique </span>
        </h1>
        <p className="text-sm md:text-base mt-4 text-gray-300">
          Petros Pasiollari and Eirini Stergia Kanonidou lead The Passion
          Physique, offering personalized, science-based coaching. Petros blends
          fitness, tech, and blockchain, while Eirini specializes in women’s
          health and fitness. Together, they help clients achieve lasting
          balance and strength.
        </p>
      </div>

      {/* Middle Image */}
      <div className="flex justify-center items-center">
        <img
          src={assets.man}
          alt="mobile"
          className="w-48 h-64 sm:w-56 sm:h-72 md:w-60 md:h-80 lg:w-72 lg:h-96 object-contain"
        />
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/3">
        {RightItems.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 my-6 p-2 rounded-lg hover:bg-gray-800 transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <p className="text-sm sm:text-base text-gray-300">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManInTheMiddle;
