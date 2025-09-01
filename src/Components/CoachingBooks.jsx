import React from "react";
import { assets } from "../assets/assets";
import Button from "./Button";

function CoachingBooks() {
  const ebookCard = [
    {
      allowed: "For all",
      title: "Coaching E-book 1",
      image: assets.forAllEbook,
      price: "5000",
    },
    {
      allowed: "For Memeber",
      title: "Coaching E-book 2",
      image: assets.forMemeberEbook,
      price: "5000",
    },
    {
      allowed: "For Member",
      title: "Coaching E-book 3",
      image: assets.forMemeberEbook,
      price: "5000",
    },
    {
      allowed: "For Member",
      title: "Coaching E-book 4",
      image: assets.forMemeberEbook,
      price: "5000",
    },
  ];
  return (
    <div className="flex justify-center items-center flex-col bg-black text-white py-20 max-sm:py-10">
      <div className="text-center">
        <h1 className="text-2xl font-bold my-4">
          Our Coaching <span className="text-[#FF3131]">E-BOOKS </span>
        </h1>
        <p>
          Explore our curated collection of fitness eBooks designed to support
          your health and training goals. <br /> Enjoy exclusive free content
          for subscribed clients and access premium eBooks
        </p>
      </div>
      <div className="flex justify-around items-center flex-wrap ">
        {ebookCard.map((ebook) => (
          <div className="card bg-black w-60 shadow-sm my-20 mx-8 max-sm:4 max-sm:my-10">
            <figure>
              <img src={ebook.image} alt={ebook.name} className="w-full h-70" />
            </figure>
            <div className="">
              <div className="flex justify-between items-center my-2">
                <p>{ebook.allowed}</p>
                <img src={assets.download} alt="download" className="w-5 h-5" />
              </div>
              <div className="flex justify-between items-center">
                <p className="">{ebook.title}</p>
                <p>€ {ebook.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Button
        className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
        text={"Read More"}
      />
    </div>
  );
}

export default CoachingBooks;
