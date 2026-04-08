import React, { useEffect, useState } from "react";
import tdot from "../assets/Reaction/tdot.svg";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { Subscription } from '../db/subscriptionClass.js';

function UserProfile({ user = true, userData }) {
  const [isFollowed, setIsFollowed] = useState(false);

  useEffect(()=>{
    async function fetchData (id) {
      const response = await Subscription.isFollowed({userId:id})
      setIsFollowed(response.data.isFollowed);
    }
    fetchData(userData._id);
  },[userData])
  
  const navigate = useNavigate();  
  return (
    <div className="w-full flex">
      <div 
      onClick={() =>{
        navigate(`/profile/user/${userData.username}`)
      }}
      className="w-11.25 h-11.25 rounded-full overflow-hidden cursor-pointer">
        <img
          width="45"
          src={userData?.avatar}
          alt="avatar"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="grow pl-3">
        <h2 className="font-bold">{userData?.fullname}</h2>
        <span className="text-gray-700">{userData?.username}</span>
      </div>
      {user && (
        <div className="flex items-center">
          <img width="25" src={tdot} alt="setting img" />
        </div>
      )}
      {!user && (
        <div className="w-25 flex items-center">
          <Button onClick={async() => {
            if (isFollowed) {
              await Subscription.unfollowBtn({userId: userData._id})
              setIsFollowed(false)
            }else{
              await Subscription.followBtn({userId: userData._id})
              setIsFollowed(true)
            }
          }} text={`${isFollowed ? "Following" : "Follow"}`} className="" />
        </div>
      )}
    </div>
  );
}

export default UserProfile;
