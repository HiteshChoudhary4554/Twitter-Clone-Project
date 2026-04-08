import React, { useId } from "react";

function Button({ text = "Button", className = "", ...props }) {
  const id = useId();
  return (
    <button
      id={id}
      type="submit"
      className={`border h-10 text-white text-base font-semibold w-full rounded-[76px] bg-[#1DA1F2] hover:bg-[#178cd5] active:bg-[#37a9ef] ${className}`}
      {...props}
    >
      {text}
    </button>
  );
}

export default Button;
