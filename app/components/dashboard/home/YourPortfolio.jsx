import { Card } from "antd";

const YourPortfolio = () => {
  // [GEMINI] Split items into groups based on the design
  const group1Items = [
    {
      id: "A",
      label: "Investment",
      value: "10,08,000.00",
      link: "dashboard/reports?type=investment",
    },
    { id: "B", label: "Switch In", value: "0.00", link: "/reports/switch-in" },
    {
      id: "C",
      label: "Switch Out",
      value: "0.00",
      link: "fdashboard/reports?type=switch-out",
    },
    {
      id: "D",
      label: "Redemption",
      value: "9,40,585.84",
      link: "dashboard/reports?type=redemption",
    },
    { id: "E", label: "Div. Payout", value: "0.00", link: "/reports/payout" },
  ];

  const group2Items = [
    {
      id: "F",
      label: "Net Investment",
      value: "67,414.16",
      sublabel: "(A+B-C-D-E)",
      link: "/reports/net-investment",
    },
    {
      id: "G",
      label: "Market Value",
      value: "1,26,341.93",
      link: "/reports/market-value",
    },
  ];

  const group3Items = [
    {
      id: "H",
      label: "Net Gain",
      value: "58,927.77",
      sublabel: "(G-F)",
      link: "/reports/net-gain",
    },
  ];

  const xirr = { label: "XIRR(%)", value: "10.23" };

  // Helper function to render each item
  const renderItem = (item) => (
    // [GEMINI] Changed div to <a> tag to make the whole row clickable
    <a
      key={item.id}
      href={item.link}
      onClick={(e) => e.preventDefault()} // Keep this for preview compatibility
      className="flex justify-between items-center text-sm cursor-pointer" // Added cursor-pointer
    >
      <div>
        {/* [GEMINI] Removed nested <a> tag */}
        <span className="text-[#324CEA] font-semibold text-base ">
          {item.id}. <span className="underline">{item.label}</span>
        </span>
        {item.sublabel && (
          <p className="text-xs text-[#707175]">{item.sublabel}</p>
        )}
      </div>
      <span className="font-bold text-base text-[#454E63]">₹{item.value}</span>
    </a>
  );

  return (
    <Card className=" rounded-2xl!  bg-white w-full mb-4! ">
      {/* [GEMINI] Using your updated h2 style */}
      <h2 className="text-base font-extrabold font-stretch-50% text-[#32323E] mb-4">
        YOUR PORTFOLIO
      </h2>
      <div className="space-y-3.5">
        {/* [GEMINI] Render Group 1 */}
        {group1Items.map(renderItem)}
        {/* [GEMINI] Added hr tag */}
        <hr className="text-gray-300" />

        {/* [GEMINI] Render Group 2 with a top padding to create the gap */}
        <div className="space-y-3.5 ">{group2Items.map(renderItem)}</div>
        <hr className="text-gray-300" />

        {/* [GEMINI] Render Group 3 */}
        <div className="space-y-3.5 ">{group3Items.map(renderItem)}</div>

        {/* XIRR row */}
        {/* [GEMINI] Added gap and changed to solid border */}
        <div className="flex justify-between items-center text-sm pt-3.5 border-t border-solid border-gray-200">
          <span className="text-[#324CEA] font-semibold text-base">
            {xirr.label}
          </span>
          <span className="font-bold text-base text-[#454E63]">
            {xirr.value}
          </span>
        </div>
        {/* [GEMINI] Added hr tag */}
        <hr className="text-gray-300" />
      </div>
      <p className="text-xs text-gray-500 mt-4">
        Above snapshot indicates all your transactions and redemption throughout
        your investment journey and the overall returns
      </p>
    </Card>
  );
};
export default YourPortfolio;
