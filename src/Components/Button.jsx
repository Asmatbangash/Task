import React from "react";

function Button({ className, text }) {
  return <button className={`cursor-pointer ${className}`}>{text}</button>;
}

export default Button;
