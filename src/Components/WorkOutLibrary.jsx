import React from "react";
import { assets } from "../assets/assets";
import Button from "./Button";
import Card from "./Card";

function WorkOutLibrary() {
  const library = [
    {
      allowed: "For members only",
      title: "Coaching Video 1",
      image: assets.L1,
      desc: "Tone and define your chest, back, shoulders, and arms with this effective upper body training session.",
    },
    {
      allowed: "For members only",
      title: "Coaching Video 2",
      image: assets.L2,
      desc: "A balanced workout targeting all major muscle groups to build strength, endurance, and improve overall fitness.",
    },
    {
      allowed: "For members only",
      title: "Coaching Video 3",
      image: assets.L3,
      desc: "Activate and strengthen your glutes and core with focused exercises designed for stability and shape.",
    },
  ];
  return (
    <div className="flex justify-center items-center flex-col bg-black text-white py-20 max-sm:py-10">
      <div className="text-center">
        <h1 className="text-2xl font-bold my-4">
          Our Coaching <span className="text-[#FF3131]"> Workout Library</span>
        </h1>
        <p>
          Access our Coaching Workout Library for a wide range of
          expert-designed training programs. From <br /> beginner to advanced,
          each workout is tailored to support your goals with structured,
          effective routines
        </p>
      </div>
      <div className="flex justify-around items-center flex-wrap my-10">
        {library.map((data) => (
          <Card data={data} />
        ))}
      </div>
      <Button
        className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
        text={"Read More"}
      />
    </div>
  );
}

export default WorkOutLibrary;
