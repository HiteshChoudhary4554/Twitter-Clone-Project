import React from "react";

function Heading({ className = "", text = "text", ...props }) {
  return (
    <h1
      className={`w-full font-roboto font-bold text-[24px] [word-spacing:-1px] ${className}`}
      {...props}
    >
      {text}
    </h1>
  );
}

export default Heading;
