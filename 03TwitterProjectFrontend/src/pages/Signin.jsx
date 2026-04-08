import React from "react";
import SigninCom from "../components/Signin";
import TwitterBackLog from "../assets/TwitterBackLog4P.jpg";

function Signin() {
  return (
    <div
      style={{
        backgroundImage: `url(${TwitterBackLog})`,
      }}
      className="flex flex-col justify-center items-center h-full bg-cover bg-center bg-no-repeat"
    >
      <div className="rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10 w-100  bg-white/80">
        <SigninCom />
      </div>
    </div>
  );
}

export default Signin;
