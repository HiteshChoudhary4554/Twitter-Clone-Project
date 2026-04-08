import React from "react";

function LinkTag({ text, className = "", ...props }) {
  return (
    // <NavLink
    // to="",
    // className={className}
    // >
    <span
      className={`text-[#169bed] font-normal ${className} `}
      {...props}
    >
      {text}
    </span>
    // </NavLink>
  );
}

export default LinkTag;
