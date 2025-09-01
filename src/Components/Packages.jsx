import React from "react";
import Button from "./Button";

function Packages() {
  return (
    <div className="plansBgImg flex justify-center items-center bg-base-200 py-12 px-6 md:px-20 ">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 max-w-7xl w-full">
        {/* Left Content (Wider) */}
        <div className="w-full lg:w-2/3 text-white text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
            Choose Your Best &{" "}
            <span className="text-[#FF3131]"> Suitable Package </span>
          </h1>
          <p className="mt-4 text-sm md:text-base">
            Our coaching plans offer fully personalized training and nutrition
            programs tailored to your goals, lifestyle, and body needs. Each
            plan includes expert guidance, regular check-ins, and ongoing
            support to ensure sustainable results and long-term success— whether
            you're aiming for fat loss, muscle gain, or overall health.
          </p>
          <Button
            className="bg-[#FF3131] text-white mt-6 py-2 px-6 text-sm sm:text-base md:text-lg  hover:bg-red-600 transition"
            text={"VIEW ALL PLANS"}
          />
        </div>

        {/* Right Cards (Smaller) */}
        <div className="w-full text-[#FFFFFF] lg:w-1/1 flex justify-center items-center flex-col gap-6">
          <div className="card  bg-[#2E2E2E] shadow-sm">
            <div className="card-body">
              <div className="flex justify-between">
                <h2 className="text-3xl font-bold">BASIC 12 M</h2>
                <span className="text-xl">€300/mo</span>
              </div>
              <div>
                <p>
                  A comprehensive program with custom training and nutrition,
                  bi-weekly reviews, 1-on-1 consultations, priority support, and
                  full access to premium resources for lasting transformation.
                </p>
              </div>

              <div className="mt-6">
                <Button
                  className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
                  text={"Join Now"}
                />
              </div>
            </div>
          </div>

          <div className="card  bg-black text-white shadow-sm">
            <div className="card-body">
              <div className="flex justify-between">
                <h2 className="text-3xl font-bold">FULL 12 M</h2>
                <span className="text-xl">€4800/mo</span>
              </div>
              <div>
                <p>
                  A personalized training plan with monthly check-ins, basic
                  nutrition guidance, and access to free eBooks and workouts to
                  build consistency and progress.
                </p>
              </div>

              <div className="mt-6">
                <Button
                  className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
                  text={"Join Now"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Packages;
