"use client";
import { ArrowDown, ArrowRight2 } from "iconsax-react";

const QuickLinks = () => {
  // [GEMINI] Updated data to match the new screenshot
  const links = [
    {
      title: "Saving Ratio",
      description: "See how much of your income you actually keep every month.",
      href: "/reports", // Placeholder link
      bgColor: "bg-green-100",
      textColor: "text-green-800",
    },
    {
      title: "Networth calc",
      description: "Calculate your real financial snapshot.",
      href: "/analytics", // Placeholder link
      bgColor: "bg-purple-100",
      textColor: "text-purple-800",
    },
    {
      title: "Cashflow Statement",
      description:
        "Break down your income and expenses to spot where money moves.",
      href: "/transactions", // Placeholder link
      bgColor: "bg-blue-100",
      textColor: "text-blue-800",
    },
    {
      title: "Lorem Ipsum",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/funds", // Placeholder link
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
    {
      title: "Lorem Ipsums",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/fundss", // Placeholder link
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
    {
      title: "Lorem Ipsumss",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/fundsss", // Placeholder link
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
  ];

  return (
    // [GEMINI] Updated grid to be 2-column on mobile AND desktop
    <div className="grid grid-cols-2 gap-4 mt-6 lg:-my-3!">
      {links.map((link) => (
        <a
          key={link.title}
          href={link.href}
          onClick={(e) => e.preventDefault()} // For preview
          // [GEMINI] Updated styling to match the new screenshot
          className={` rounded-2xl p-4 flex flex-col justify-start text-left space-y-2 	 ${link.bgColor}`}
        >
          <div className="flex justify-between items-start w-full">
            <h3 className={`text-lg font-semibold text-[#32323E] `}>
              {link.title}
            </h3>
            {/* [GEMINI] Using the real icon import */}
            <ArrowRight2 size={24} color="black" />
          </div>
          <p className="text-sm font-semibold text-[#6A7878]">
            {link.description}
          </p>
        </a>
      ))}
    </div>
  );
};

export default QuickLinks;
