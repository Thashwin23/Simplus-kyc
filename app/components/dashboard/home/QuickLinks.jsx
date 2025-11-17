"use client";
import { useRouter } from "next/navigation";
import { ArrowRight2 } from "iconsax-react";

const QuickLinks = () => {
  const router = useRouter();

  const links = [
    {
      title: "Assets",
      description: "See how much of your income you actually keep every month.",
      href: "/dashboard/calculator?type=asset",
      bgColor: "bg-green-100",
      textColor: "text-green-800",
    },
    {
      title: "Liabilities",
      description: "Calculate your real financial snapshot.",
      href: "/dashboard/calculator?type=liability",
      bgColor: "bg-purple-100",
      textColor: "text-purple-800",
    },
    {
      title: "Monthly Income",
      description:
        "Break down your income and expenses to spot where money moves.",
      href: "/dashboard/calculator?type=monthly income",
      bgColor: "bg-blue-100",
      textColor: "text-blue-800",
    },
    {
      title: "Monthly Expenses",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/dashboard/calculator?type=monthly expense",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
    {
      title: "Lorem Ipsums",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/fundss",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
    {
      title: "Lorem Ipsumss",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/fundsss",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mt-6 lg:-my-3!">
      {links.map((link) => (
        <div
          key={link.title}
          onClick={() => router.push(link.href)} // ✅ navigate with router
          className={`rounded-2xl p-4 flex flex-col justify-start text-left space-y-2 cursor-pointer transition hover:shadow-md ${link.bgColor}`}
        >
          <div className="flex justify-between items-start w-full">
            <h3 className="text-lg font-semibold text-[#32323E]">
              {link.title}
            </h3>
            <ArrowRight2 size={24} color="black" />
          </div>
          <p className="text-sm font-semibold text-[#6A7878]">
            {link.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default QuickLinks;
