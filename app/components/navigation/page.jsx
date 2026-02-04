"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home2, TrendUp, ProfileCircle } from "iconsax-react";

const SimplusLogo = () => (
  <div className="flex items-center justify-center  ">
    <img
      src="/assets/logo-2.png" // Assumes you have a logo in /public
      alt="Simplus Logo"
      className="h-10 w-auto"
    />
  </div>
);

const Navbar = () => {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", path: "/dashboard/home", icon: Home2 },
    { label: "Investments", path: "/dashboard/investments", icon: TrendUp },
    { label: "Profile", path: "/dashboard/profile", icon: ProfileCircle },
  ];

  const activeColor = "#5A71FE";
  const inactiveColor = "#646464";

  return (
    <>
      {/* --- DESKTOP NAVBAR --- */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 px-14 items-center z-[100] relative">
        <div className="flex items-center">
          <SimplusLogo />
        </div>

        <div className=" absolute left-1/2 -translate-x-1/2 flex gap-4 h-full">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`relative flex items-center gap-2 px-4 h-full transition-all duration-200 font-medium text-base group ${
                  isActive
                    ? "text-[#5A71FE] font-semibold"
                    : "text-[#646464] hover:bg-gray-50"
                }`}
              >
                <item.icon
                  size="24"
                  variant={isActive ? "Bold" : "Linear"}
                  color={isActive ? activeColor : inactiveColor}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>{item.label}</span>

                {/* Desktop-only Underline */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#5A71FE] rounded-t-full" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* --- MOBILE NAVBAR --- */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-3 flex justify-between items-center z-[100] pb-safe">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className="flex flex-col items-center gap-1 min-w-[60px]"
            >
              <item.icon
                size="26"
                variant={isActive ? "Bold" : "Linear"}
                color={isActive ? activeColor : inactiveColor}
              />
              <span
                className={`text-[12px]! ${
                  isActive
                    ? "text-[#5A71FE] font-semibold"
                    : "text-[#646464] font-medium "
                }`}
              >
                {item.label}
              </span>
              {/* Note: No underline div here for mobile */}
            </Link>
          );
        })}
      </nav>
    </>
  );
};

export default Navbar;
