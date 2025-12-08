"use client";
import { Card } from "antd";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const YourPortfolio = () => {
  const router = useRouter();
  // [GEMINI] Split items into groups based on the design
  const group1Items = [
    {
      id: "A",
      label: "Investment",
      value: "10,08,000.00",
      link: "/dashboard/report?type=investment",
    },
    {
      id: "B",
      label: "Switch In",
      value: "0.00",
      link: "/dashboard/report?type=switch-In",
    },
    {
      id: "C",
      label: "Switch Out",
      value: "0.00",
      link: "/dashboard/report?type=switch-out",
    },
    {
      id: "D",
      label: "Redemption",
      value: "9,40,585.84",
      link: "/dashboard/report?type=redemption",
    },
    {
      id: "E",
      label: "Div. Payout",
      value: "0.00",
      link: "/dashboard/report?type=payout",
    },
  ];

  const group2Items = [
    {
      id: "F",
      label: "Net Investment",
      value: "67,414.16",
      sublabel: "(A+B-C-D-E)",
      link: "/dashboard/report?type=net-investment",
    },
    {
      id: "G",
      label: "Market Value",
      value: "1,26,341.93",
      link: "/dashboard/report?type=market-value",
    },
  ];

  const group3Items = [
    {
      id: "H",
      label: "Net Gain",
      value: "58,927.77",
      sublabel: "(G-F)",
      link: "/dashboard/report?type=net-gain",
    },
  ];

  const xirr = { label: "XIRR(%)", value: "10.23" };

  // Helper function to render each item
  const renderItem = (item) => (
    // [GEMINI] Changed div to <a> tag to make the whole row clickable
    <div
      key={item.id}
      onClick={() => router.push(item.link)} // 👈 navigate to link
      className="flex justify-between items-center text-sm cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition"
    >
      <div>
        <span className="text-[#324CEA] font-semibold text-base">
          {item.id}. <span className="underline">{item.label}</span>
        </span>
        {item.sublabel && (
          <p className="text-xs text-[#707175] mt-1">{item.sublabel}</p>
        )}
      </div>
      <span className="font-bold text-base text-[#454E63]">₹{item.value}</span>
    </div>
  );

  return (
    <Card className=" rounded-3xl! 	bg-white w-full mb-4! ">
      {/* [GEMINI] Using your updated h2 style */}
      <h2 className="text-base font-extrabold font-stretch-50% text-[#32323E] mb-4">
        YOUR PORTFOLIO
      </h2>
      <div className="p-0">
        {/* [GEMINI] Render Group 1 */}
        {group1Items.map(renderItem)}
        {/* [GEMINI] Added hr tag */}
        <hr className="text-gray-300 my-2" />

        {/* [GEMINI] Render Group 2 with a top padding to create the gap */}
        <div className="">{group2Items.map(renderItem)}</div>
        <hr className="text-gray-300 my-2" />

        {/* [GEMINI] Render Group 3 */}
        <div className="">{group3Items.map(renderItem)}</div>

        {/* XIRR row */}
        {/* [GEMINI] Added gap and changed to solid border */}
        <div className="flex justify-between ml-2 items-center text-sm pt-3.5 border-t border-solid border-gray-200">
          <span className="text-[#324CEA] font-semibold text-base">
            {xirr.label}
          </span>
          <span className="font-bold text-base text-[#454E63]">
            {xirr.value}
          </span>
        </div>
        {/* [GEMINI] Added hr tag */}
        <hr className="text-gray-300 mt-3 ml-2" />
      </div>
      <p className="text-xs text-gray-500 mt-4">
        Above snapshot indicates all your transactions and redemption throughout
        your investment journey and the overall returns
      </p>
    </Card>
  );
};
export default dynamic(() => Promise.resolve(YourPortfolio), { ssr: false });
