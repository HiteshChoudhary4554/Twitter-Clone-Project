import React, { useId } from "react";

function Select({
  label = "Choose a pet",
  options = [],
  divClassName,
  className,
  text = "Choose option",
}) {
  const id = useId();
  return (
    <div className={divClassName}>
      <label
        for={id}
        className={`font-roboto font-bold text-[18px] [word-spacing:-1px]`}
      >
        {label}
      </label>
      <br />
      <select
        name="pets"
        id={id}
        className={`w-full mt-2 border-[1.5px] border-black/20 h-14 rounded pl-5 text-[17px] ${className}`}
      >
        <option key={text} value="">
          {text}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
