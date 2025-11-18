"use client";
import { useRouter } from "next/navigation";
import { ArrowRight2 } from "iconsax-react";

const QuickLinks = () => {
  const router = useRouter();

  const links = [
    {
      title: "Net Worth",
      description: "Get a complete picture of your overall financial health.",
      href: "/dashboard/calculator?type=net-worth",
      bgColor: "bg-green-100",
      textColor: "text-green-800",
    },
    {
      title: "Monthly Cash Flow",
      description:
        "Measure how much money comes in versus goes out every month.",
      href: "/dashboard/calculator?type=monthly-cash-flow",
      bgColor: "bg-blue-100",
      textColor: "text-blue-800",
    },
    {
      title: "Monthly Expense Ratio",
      description:
        "Understand what percentage of your income is spent monthly.",
      href: "/dashboard/calculator?type=monthly-expense-ratio",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-800",
    },
    {
      title: "Monthly Loans EMI Ratio",
      description: "Check how much of your income goes toward loan repayments.",
      href: "/dashboard/calculator?type=monthly-emi-ratio",
      bgColor: "bg-purple-100",
      textColor: "text-purple-800",
    },
    {
      title: "Monthly Savings Ratio",
      description:
        "See how much of your income you are able to save every month.",
      href: "/dashboard/calculator?type=monthly-savings-ratio",
      bgColor: "bg-pink-100",
      textColor: "text-pink-800",
    },
    {
      title: "Monthly Investment Ratio",
      description:
        "Track how much of your monthly income you invest consistently.",
      href: "/dashboard/calculator?type=monthly-investment-ratio",
      bgColor: "bg-indigo-100",
      textColor: "text-indigo-800",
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
