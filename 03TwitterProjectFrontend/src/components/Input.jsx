import React, { useId } from "react";

function Input({
  label,
  height = "14",
  type = "text",
  placeholder = "",
  className = "",
  divClassName = "",
  ...props
}) {
  const id = useId();
  return (
    <div className={divClassName}>
      {label && (
        <label
          htmlFor={id}
          className="text-zinc-600 font-medium text-[20px] font-sans ml-1"
        >
          {label}
        </label>
      )}{" "}
      <input
        id={id}
        type={type}
        className={`w-full border-[1.5px] border-black/20 h-${height} rounded pl-5 text-[17px] placeholder-black/60 ${className}`}
        placeholder={placeholder}
        {...props}
      />
      <br />
    </div>
  );
}

export default Input;
