import React from "react";
import { useSelector } from "react-redux";
import Dashboard from "../components/Dashboard.jsx";
import { NavLink } from "react-router-dom";
import TwitterBackLog from "../assets/Premiumbg.avif";

function Home() {
  const authStatus = useSelector((state) => state.auth.authStatus);

  if (!authStatus) {
    return (
      <div
        style={{
          backgroundImage: `url(${TwitterBackLog})`,
        }}
        className="bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center bg-linear-to-br from-sky-50 to-gray-100 px-4"
      >
        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10 w-100  bg-white/80">
          {/* Public Image */}
          <div className="flex justify-center mb-6">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=400&q=80"
              alt="Login required illustration"
              className="w-40 h-40 object-cover rounded-full"
            />
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold text-gray-800">Login Required</h1>

          {/* Message */}
          <p className="text-gray-500 mt-2">
            Please login to continue and access this content.
          </p>

          {/* Button */}
          <div className="mt-6">
            <NavLink to={"/signin"}>
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition">
                Go to Login
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard />;
}

export default Home;
