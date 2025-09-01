import React from "react";

function Card({ data }) {
  return (
    <div className="card bg-black w-92 shadow-sm mx-4">
      <figure>
        <img src={data.image} alt={data.ttle} />
      </figure>
      <div className="card-body">
        <p>{data.allowed}</p>
        <h2 className="card-title">{data.title}</h2>
        <p>{data.desc}</p>
      </div>
    </div>
  );
}

export default Card;
