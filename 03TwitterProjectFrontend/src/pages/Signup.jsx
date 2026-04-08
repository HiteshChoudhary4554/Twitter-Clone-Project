import React from "react";
import SignupCom from "../components/Signup";
import TwitterBackLog from "../assets/TwitterBackLog.jpg";

function Signup() {
  return (
    <div
      style={{
        backgroundImage: `url(${TwitterBackLog})`,
      }}
      className="flex flex-col justify-center items-center h-full bg-cover bg-center bg-no-repeat"
    >
      <div className="rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10  bg-white/60">
        <SignupCom />
      </div>
    </div>
  );
}

export default Signup;
