import React, { useId } from "react";

function Textarea({
  placeholder = "Write you...",
  height = "20",
  className = "",
  ...props
}) {
  const id = useId();
  return (
    <textarea
      name="bio"
      id={id}
      {...props}
      placeholder={placeholder}
      className={` w-full border-[1.5px] border-black/20 h-${height} roundedplaceholder-black/60 p-1 ${className}`}
    ></textarea>
  );
}

export default Textarea;
