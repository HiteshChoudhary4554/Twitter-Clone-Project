import React, { useEffect, useState } from "react";
import comment from "../assets/Reaction/comment.svg";
import share from "../assets/Reaction/share.svg";
import retweet from "../assets/Reaction/retweet.svg";
import statistics from "../assets/Reaction/statistics.svg";
import tdot from "../assets/Reaction/tdot.svg";
import { Like } from "../db/likeClass.js";
import { useSelector } from "react-redux";
import parse from "html-react-parser";
import { Link } from "react-router-dom";
import { Tweet } from "../db/tweetClass.js";
import { useNavigate } from "react-router-dom";

function ViewTweet({ tweet }) {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const [likeCount, setLikeCount] = useState(0);
  const [like, setLike] = useState(false);
  const [likeCounterFunc, setlikeCounterFunc] = useState(false);
  const [createdAt, setCreatedAt] = useState("few time ago..");
  const [threedot, setthreedot] = useState(false);  
  const userEdit = userData._id === tweet?.owner?._id ? true : false;

  const threeDotMenu = [
    {
      icon: "Share",
      auth: !userEdit,
      path: "/share/tweet",
    },
    {
      icon: "Edit",
      auth: userEdit,
      path: `/edit/tweet/${tweet._id}`,
    },
    {
      icon: "Report",
      auth: !userEdit,
      path: "/report/tweet",
    },
    {
      icon: "Insight",
      auth: userEdit,
      path: "/insight/tweet",
    },
    {
      icon: "view",
      auth: !userEdit,
      path: "/view/tweet",
    },
  ];

  useEffect(() => {
    function timeMonitor(time) {
      const createdTime = new Date(time);
      const nowTime = new Date();
      const diff = nowTime - createdTime;

      const minuteTime = 60 * 1000;
      const hourTime = 60 * minuteTime;
      const dayTime = 24 * hourTime;
      const monthTime = 30 * dayTime;
      const yearTime = 12 * monthTime;
      let result = "few time ago..";

      if (diff < hourTime) {
        const minu = Math.floor(diff / minuteTime);
        result = minu <= 1 ? "1 minute ago" : `${minu} minute ago`;
      } else if (diff < dayTime) {
        const hour = Math.floor(diff / hourTime);
        result = hour <= 1 ? "1 hour ago" : `${hour} hour ago`;
      } else if (diff < monthTime) {
        const day = Math.floor(diff / dayTime);
        result = day <= 1 ? "1 day ago" : `${day} day ago`;
      } else if (diff < yearTime) {
        const month = Math.floor(diff / monthTime);
        result = month <= 1 ? "1 month ago" : `${month} month ago`;
      } else {
        const year = Math.floor(diff / yearTime);
        result = year <= 1 ? "1 year ago" : `${year} year ago`;
      }
      setCreatedAt(result);
    }
    timeMonitor(tweet.createdAt);
  }, [tweet]);

  useEffect(() => {
    async function likeTweet(id) {
      const response = await Like.isLiked({ id });
      setLike(response);
      setlikeCounterFunc(response);
    }
    likeTweet(tweet._id);
  }, [tweet]);

  const handleLike = async () => {
    const newLike = !like;
    setLike(newLike);
    if (newLike) {
      await Like.like({ id: tweet._id });
      setlikeCounterFunc(true);
    } else {
      await Like.unLike({ id: tweet._id });
      setlikeCounterFunc(false);
    }
  };

  useEffect(() => {
    async function fetchLike() {
      const response = await Like.likeCount({ id: tweet._id });
      setLikeCount(response?.data?.likeCount || 0);
    }
    ``;
    fetchLike();
  }, [like, tweet, likeCounterFunc]);

  return (
    <div className=" w-full flex flex-col p-2 ">
      <div className="flex">
        <div className="px-2 ">
          <div
            onClick={() => {
              navigate(`/profile/user/${tweet?.owner?.username || "hkumar12"}`);
            }}
            className="w-11.25 h-11.25 rounded-full overflow-hidden "
          >
            <img
              width="45"
              src={tweet?.owner?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="w-full ">
          <div className="flex gap-2 ">
            <div className="flex grow gap-2">
              <h2 className="font-bold pb-px">{tweet?.owner?.fullname || "Hitesh Kumar"}</h2>
              <span className="text-gray-700">{tweet?.owner?.username || "hkumar12"}</span>
              <p>: {createdAt}</p>
            </div>
            <div className="relative">
              <img
                width="20"
                src={tdot}
                onClick={() => {
                  setthreedot(!threedot);
                }}
                alt="setting img"
                className="cursor-pointer"
              />
              <div
                className={`absolute right-1 bg-gray-800 rounded text-white px-2 py-1 -mr-2 border-2 ${
                  threedot ? "opacity-100" : "opacity-0"
                }`}
              >
                <ul>
                  {threeDotMenu.map(
                    (item) =>
                      item.auth && (
                        <li
                          key={item.icon}
                          className="cursor-pointer hover:text-blue-500"
                        >
                          <Link to={item.path}>{item.icon}</Link>
                        </li>
                      )
                  )}
                  {userEdit && (
                    <li
                      key="Delete"
                      className="cursor-pointer hover:text-blue-500"
                      onClick={async () => {
                        await Tweet.deleteTweet({ id: tweet._id });
                        window.location.reload();
                      }}
                    >
                      <Link>Delete</Link>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
          <div className="mr-13">{parse(tweet.content)}</div>
        </div>
      </div>
      <div className="pl-15">
        {tweet?.image && (
          <div className="mt-2 ">
            <img
              width="60%"
              src={tweet.image}
              alt="tweetImage"
              className="rounded-[10px]"
            />
          </div>
        )}
        <div className="flex w-[60%] mt-3 px-2 justify-between">
          <div className="flex">
            <img src={comment} alt="comment" />
            <span className="ml-0.5">1</span>
          </div>
          <div className="flex">
            <img src={retweet} alt="retweet" />
            <span className="ml-0.5">2</span>
          </div>
          <div className="flex">
            <button className="w-7.5" onClick={handleLike}>
              {like ? "❤️" : "🤍"}
            </button>
            <span className="ml-0.5">{likeCount}</span>
          </div>
          <div>
            <img src={share} alt="share" />
          </div>
          <div>
            <img src={statistics} alt="statistics" />
          </div>
        </div>
      </div>
    </div>
  );
}
export default ViewTweet;
