"use client";
import { Button } from "antd";
import { Profile, User } from "iconsax-react";

const DashboardHeader = ({ userData }) => {
  console.log(userData, "user");

  return (
    <div className="max-md:absolute max-md:h-48 fixed w-full top-0 h-56 left-0 rounded-b-3xl lg:rounded-b-none text-white pb-28 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#111B22] to-[#2437b4]" />

      {/* Logo */}
      <div className="absolute inset-0 flex justify-end items-start">
        <img
          src="/assets/LOGO_B.png"
          alt="logo"
          className="object-contain w-[55%] h-auto opacity-90 -translate-y-[55px] translate-x-[10px] md:w-[30%] md:-translate-y-[90px] md:translate-x-[20px]"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>

      {/* Foreground content */}
      <div className="relative flex justify-between items-center z-10 lg:px-0 px-6  max-w-7xl mx-auto">
        <div className="mt-8">
          <h1 className="text-2xl font-semibold">
            {userData?.full_name || "Micheal Scott"}
          </h1>
          <p className="text-sm font-normal text-[#EBEBF0]">
            {userData?.pan_number || "EDPJD93843"}
          </p>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <div
            onClick={() => console.log("Profile clicked")}
            className="flex items-center justify-center w-12 h-12 bg-white rounded-xl hover:bg-white/30 cursor-pointer transition-all duration-200"
          >
            <User size={30} color="black" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
