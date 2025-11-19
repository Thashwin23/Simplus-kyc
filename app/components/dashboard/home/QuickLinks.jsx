"use client";
import {
  ArrowRight2,
  CalendarTick,
  CardCoin,
  DollarCircle,
  MoneyRecive,
  MoneySend,
  StatusUp,
} from "iconsax-react";
import { useRouter } from "next/navigation";

const QuickLinks = () => {
  const router = useRouter();

  const links = [
    {
      title: "Networth",
      description: "See how much of your income you actually keep every month.",
      href: "/dashboard/calculator?type=net-worth",
      icon: <DollarCircle size={88} color="#07BC55" variant="Linear" />,
    },
    {
      title: "Monthly cashflow",
      description: "Calculate your real financial snapshot.",
      href: "/dashboard/calculator?type=monthly-cash-flow",
      icon: <CardCoin size={88} color="#1772D4" variant="Linear" />,
    },
    {
      title: "Monthly expense ratio",
      description:
        "Break down your income and expenses to spot where money moves.",
      href: "/dashboard/calculator?type=monthly-expense-ratio",
      icon: <MoneySend size={88} color="#E77131" variant="Linear" />,
    },
    {
      title: "Monthly Loans EMI Ratio",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/dashboard/calculator?type=monthly-emi-ratio",
      icon: <CalendarTick size={88} color="#862EBE" variant="Linear" />,
    },
    {
      title: "Monthly Savings Ratio",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/dashboard/calculator?type=monthly-savings-ratio",
      icon: <MoneyRecive size={88} color="#02BA5D" variant="Linear" />,
    },
    {
      title: "Monthly Investments Ratio",
      description:
        "Placeholder for future tools or upcoming financial insights.",
      href: "/dashboard/calculator?type=monthly-investment-ratio",
      icon: <StatusUp size={88} color="#1772D4" variant="Linear" />,
    },
  ];

  console.log("hiii");
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 sm gap-4 border- border-black rounded-3xl p-4">
      {links.map((link) => (
        <div
          key={link.title}
          onClick={() => router.push(link.href)}
          className="relative bg-[#EFF1FE] rounded-2xl p-5 cursor-pointer  transition-all overflow-hidden"
        >
          {/* TOP ROW */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-[#32323E]">
              {link.title}
            </h3>
            <ArrowRight2 size={22} color="#32323E" />
          </div>

          {/* Description */}
          <p className="text-sm font-medium text-[#6A7878] mt-1 mb-10 w-[80%]">
            {link.description}
          </p>

          {/* LARGE ICON (BOTTOM-RIGHT) */}
          <div className="absolute -bottom-2 -right-2 opacity-90 ">
            {link.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickLinks;
