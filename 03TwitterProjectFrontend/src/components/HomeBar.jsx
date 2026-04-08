import React from "react";
import vector7 from "../assets/addTweet.svg";
import { useNavigate } from "react-router-dom";

function HomeBar() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex justify-between items-center px-3">
      <div className="font-bold text-[18px]">Home</div>
      <div>
        <img onClick={() => {
          navigate("/create/tweet");
        }} width="25" src={vector7} alt="aiAssistant" className="cursor-pointer"/>
      </div>
    </div>
  );
}

export default HomeBar;
 