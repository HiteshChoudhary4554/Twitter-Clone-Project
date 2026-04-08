import React from "react";
import TwitterBackLog from "../assets/Premiumbg1.avif";

function ContactUs() {
  return (
    <div
      style={{
        backgroundImage: `url(${TwitterBackLog})`,
      }}
      className="bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center bg-gray-50"
    >
      <div className="w-full max-w-lg bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Contact Us</h1>

        <div className="space-y-4 text-gray-700">
          <div className="flex justify-between">
            <span className="font-semibold">Name:</span>
            <span>Hitesh Kumar</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Email:</span>
            <span>hitesh@example.com</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Phone:</span>
            <span>+91 9XXXXXXXXX</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Location:</span>
            <span>Jodhpur, Rajasthan</span>
          </div>

          <div className="pt-3 border-t text-sm text-gray-600">
            Feel free to reach out for any queries or collaboration.
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
