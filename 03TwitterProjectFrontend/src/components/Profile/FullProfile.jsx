import React from "react";
import Heading from "../Heading.jsx";
import Button from "../Button.jsx";
import { Subscription } from "../../db/subscriptionClass.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { User } from "../../db/userClass.js";

function FullProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({});
  const [createdDate, setCreatedDate] = useState("");
  const [updatedDate, setUpdatedDate] = useState("");
  const username = useSelector((state) => state.username.usernameData);
  
  useEffect(() => {
    async function fetchUser(username) {
      const response = await User.getProfile({ username });
      setUser(response.data);
      setLoading(false);
      setCreatedDate(user?.createdAt.slice(0, 10));
      setUpdatedDate(user?.updatedAt.slice(0, 10));
    }
    fetchUser(username);
  }, [username,user]);
  
  
  const [isFollowed, setIsFollowed] = useState(false);
  const [editProfile, setEditProfile] = useState(false);
  const loggedInUser = useSelector((state) => state.auth.userData._id);

  useEffect(() => {
    async function fetchData(id) {
      const response = await Subscription.isFollowed({ userId: id });
      setIsFollowed(response.data.isFollowed);
    }
    fetchData(user._id);
  }, [user]);

  useEffect(() => {
    setEditProfile(user._id === loggedInUser);
  }, [loggedInUser, user]);

  if (loading) {  
    return <div>Loading...</div>;
  }
  return (
    <div>
      <div className="flex justify-between items-center py-3 px-4 sticky top-0 bg-white z-30">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-full overflow-hidden">
            <img
              src={user?.avatar}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="pl-4">
            <Heading text={user?.fullname} />
            <span className="font-medium text-sm text-gray-500">
              {user?.username}
            </span>
          </div>
        </div>

        {editProfile && (
          <div className="w-30">
            <Button
              onClick={() => {
                navigate("edit/profile");
              }}
              text="Edit profile"
            />
          </div>
        )}

        {!editProfile && (
          <div className="w-30">
            <Button
              onClick={async () => {
                if (isFollowed) {
                  await Subscription.unfollowBtn({ userId: user._id });
                  setIsFollowed(false);
                } else {
                  await Subscription.followBtn({ userId: user._id });
                  setIsFollowed(true);
                }
              }}
              text={`${isFollowed ? "Following" : "Follow"}`}
            />
          </div>
        )}
      </div>

      <div className="px-4 py-3 bg-gray-50 space-y-2">
        <div className="text-sm text-[18px] text-gray-800">{user?.bio}</div>

        <div className="text-sm my-5 text-[16px] text-gray-500 ">
          <div className="mb-1">
            <span className="inline-block font-semibold text-black">
              CreatedAt :
            </span>
            <span className="inline-block ml-2 ">{createdDate}</span>
          </div>
          <div>
            <span className="inline-block font-semibold text-black">
              Updated At :
            </span>
            <span className="inline-block ml-2">{updatedDate}</span>
          </div>
        </div>

        <div className="flex gap-20 text-sm text-[20px] my-3">
          <span className="font-semibold">
            Following : {user?.followingCount}
          </span>
          <span className="font-semibold">
            Followers : {user?.followersCount}
          </span>
        </div>
      </div>
    </div>
  );
}

export default FullProfile;
