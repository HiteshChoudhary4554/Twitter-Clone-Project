import React from "react";

function Error({ error = "something went wrong..", className = "", ...props }) {
  return (
    <div className="w-full">
      <p className={`text-red-600 ${className}`} {...props}>
        {error}
      </p>
    </div>
  );
}

export default Error;
