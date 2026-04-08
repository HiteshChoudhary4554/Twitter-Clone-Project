import React, { useEffect, useState } from "react";
import { Tweet } from "../db/tweetClass.js";
import ViewTweet from "./ViewTweet.jsx";
import FullProfile from "./Profile/FullProfile.jsx";
import { Outlet } from "react-router-dom";


function ProfileUser({ user = {} }) {
  const [loading, setLoading] = useState(true);
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    async function fetchTweet(id, page = 1, limit = 3) {
      const response = await Tweet.allTweetByUserId({ id, page, limit });
      setTweets(response.data);
      setLoading(false);
    }
    fetchTweet(user._id);
  }, [user]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full h-screen overflow-y-auto border-x border-gray-200">
       <Outlet />
      <div className=" border-y border-gray-400/40 flex justify-around text-sm font-semibold text-gray-500">
        <span className="py-3 cursor-pointer hover:text-black border-b-2 border-black">
          Tweet
        </span>
        <span className="py-3 cursor-pointer hover:text-black">Comment</span>
        <span className="py-3 cursor-pointer hover:text-black">Tweet post</span>
      </div>
      <div className="mt-2 h-full divide-y">
        {tweets.map((tweet) => (
          <div key={tweet._id} className="border-gray-400/40 border-b py-3">
            <ViewTweet tweet={tweet} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileUser;
