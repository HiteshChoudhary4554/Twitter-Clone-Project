import React from "react";
import HemburgerMenu from "../components/HemburgerMenu.jsx";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="flex w-full h-screen">
      <div className="w-[25%] px-2 py-1 border-r border-gray-400/40 bg-gray-100">
        <HemburgerMenu />
      </div>
      <div className="grow w-[75%]">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
