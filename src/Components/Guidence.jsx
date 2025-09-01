import React from "react";
import { assets } from "../assets/assets";
import Button from "./Button";

function Guidence() {
  const suplements = [
    { name: "Nutrition" },
    { name: "Program analysis" },
    { name: "Digestion" },
    { name: "Training strategy" },
    { name: "Supplementation" },
    { name: "And more" },
  ];

  const guide = [
    { name: "Each ingredient" },
    { name: "Synergy" },
    { name: "Overhyped products " },
    { name: "Timing" },
    { name: "Unnecessary products" },
    { name: "Recommendations" },
  ];

  return (
    <div className="bg-black text-white">
      {/* Section 1 */}
      <section className="bg-[#2D2D2D] hero px-6 sm:px-10 lg:px-20 py-8">
        <div className="hero-content flex flex-col lg:flex-row items-center gap-10">
          {/* Text Content */}
          <div className="bg-[#2D2D2D] text-center lg:text-left w-full lg:w-1/2">
            <h1 className="text-2xl sm:text-3xl font-bold mt-4">
              1-on-1 Session{" "}
              <span className="text-[#FF3131]">Q&A Video Call</span>
            </h1>

            <p className="py-4 text-sm sm:text-base leading-relaxed">
              This is a professional, science-based consultation designed to
              provide real clarity and practical direction for your fitness
              journey.
            </p>

            {/* Supplement list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
              {suplements.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center lg:justify-start gap-2"
                >
                  <img src={assets.arrowSymbol} alt="" className="w-5 h-5" />
                  <h1 className="text-base sm:text-lg font-medium">
                    {item.name}
                  </h1>
                </div>
              ))}
            </div>
            <Button
              className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
              text={"Read More"}
            />
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={assets.logo}
              alt="logo"
              className="w-full max-w-md h-auto object-cover rounded-lg"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-[#2D2D2D]  hero px-6 sm:px-10 lg:px-20 py-8">
        <div className="hero-content flex flex-col lg:flex-row-reverse items-center gap-10">
          {/* Text Content */}
          <div className=" text-center lg:text-left w-full lg:w-1/2">
            <h1 className="text-2xl sm:text-3xl font-bold mt-4">
              Our Supplement <span className="text-[#FF3131]">Guidance </span>
            </h1>

            <p className="py-4 text-sm sm:text-base leading-relaxed">
              This is not a list of products — it’s a science-based consultation
              tailored to your individual needs. We break down:
            </p>

            {/* Guide list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
              {guide.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center lg:justify-start gap-2"
                >
                  <img src={assets.arrowSymbol} alt="" className="w-5 h-5" />
                  <h1 className="text-base sm:text-lg font-medium">
                    {item.name}
                  </h1>
                </div>
              ))}
            </div>
            <Button
              className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
              text={"Read More"}
            />
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={assets.suplement}
              alt="logo"
              className="w-full max-w-md h-auto object-cover rounded-lg"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Guidence;
