import React from "react";
import twitterLogo from "../assets/twitterLogo.svg";
import homeFill from "../assets/Menu/home fill.svg";
import explore from "../assets/Menu/explore.svg";
import notifications from "../assets/Menu/notification.svg";
import messages from "../assets/Menu/messages.svg";
import bookmarks from "../assets/Menu/bookmarks.svg";
import profile from "../assets/Menu/profile outline.svg";
import more from "../assets/Menu/more.svg";
import CreateTweet from "../assets/Menu/CreateTweet.svg";
import signin from "../assets/Menu/signin.svg";
import signup from "../assets/Menu/signup.svg";
import Contact from "../assets/Menu/Contact.svg";
import Logout from "../assets/Menu/Logout.svg";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Button from "./Button";
import UserProfile from "./UserProfile";
import { User } from "../db/userClass";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

function HemburgerMenu() {
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.authStatus);
  const userData = useSelector((state) => state.auth.userData);
  const dispatch = useDispatch();

  const menuItems = [
    {
      icon: homeFill,
      text: "Home",
      auth: authStatus ? true : true,
      path: "/",
    },
    {
      icon: explore,
      text: "All Tweets",
      auth: authStatus,
      path: "/all-tweets",
    },
    {
      icon: notifications,
      text: "Notifications",
      auth: authStatus,
      path: "/notifications",
    },
    {
      icon: messages,
      text: "Messages",
      auth: authStatus,
      path: "/messages",
    },
    {
      icon: bookmarks,
      text: "Bookmarks",
      auth: authStatus,
      path: "/bookmarks",
    },
    {
      icon: more,
      text: "More",
      auth: authStatus,
      path: "/more",
    },
    {
      icon: CreateTweet,
      text: "Create",
      auth: authStatus,
      path: "/create/tweet",
    },
    {
      icon: signin,
      text: "Sign In",
      auth: !authStatus,
      path: "/signin",
    },
    {
      icon: signup,
      text: "Sign Up",
      auth: !authStatus,
      path: "/signup",
    },
    {
      icon: Contact,
      text: "Contact Us",
      auth: !authStatus,
      path: "/contact-us",
    },
  ];

  return (
    <div className={`flex flex-col h-full w-full`}>
      <div className="pb-1">
        <img width="35" src={twitterLogo} alt="Twitter Logo" />
      </div>
      <div>
        <ul>
          {menuItems.map(
            (item) =>
              item.auth && (
                <li key={item.text} className="w-fit">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex my-4 items-center cursor-pointer ${
                        isActive ? "text-blue-600" : "text-gray-500"
                      }`
                    }
                  >
                    <img
                      width="20"
                      src={item.icon}
                      id={item.text}
                      alt={item.text}
                    />
                    <span id={item.text} className="ml-4 font-semibold ">
                      {item.text}
                    </span>
                  </NavLink>
                </li>
              )
          )}
          {authStatus && (
            <li key="Profile" className="w-fit">
              <NavLink
                to={`/profile/user/${userData.username}`}
                className={({ isActive }) =>
                  `flex my-4 items-center cursor-pointer ${
                    isActive ? "text-blue-600" : "text-gray-500"
                  }`
                }
              >
                <img width="20" src={profile} id="Profile" alt="Profile" />
                <span id="Profile" className="ml-4 font-semibold">
                  Profile
                </span>
              </NavLink>
            </li>
          )}
          {authStatus && (
            <li
              className="flex my-4  text-gray-500 cursor-pointer items-center active:text-red-600 hover:text-amber-500"
              onClick={async () => {
                await User.logout();
                dispatch(logout());
              }}
            >
              <img width="20" src={Logout} id="Logout" alt="Logout" />
              <span id="Logout" className="ml-4 font-semibold">
                Logout
              </span>
            </li>
          )}
        </ul>
      </div>
      {authStatus && (
        <div className="grow flex flex-col justify-between">
          <div 
          onClick={() =>{
            navigate("/create/tweet")
          }}
          className="w-[50%] rounded-2xl">
            <Button text="Tweet" className="" />
          </div>
          <div className="">
            <UserProfile userData={userData} />
          </div>
        </div>
      )}
    </div>
  );
}

export default HemburgerMenu;
