"use client";
import dynamic from "next/dynamic";
import { Card } from "antd";

// ✅ Proper dynamic import for Pie chart
const Pie = dynamic(() => import("@ant-design/plots").then((mod) => mod.Pie), {
  ssr: false,
});

const PortfolioAssetAllocation = () => {
  // Placeholder data for the donut chart
  const data = [
    { type: "Indian Equity", value: 62.5 },
    { type: "International Equity", value: 25.0 },
    { type: "Gold", value: 12.5 },
    { type: "Debt", value: 12.5 },
  ];

  const config = {
    appendPadding: 10,
    data,
    angleField: "value",
    colorField: "type",
    radius: 1.1,
    innerRadius: 0.75,
    colors: ["#3B82F6", "#7532EA", "#EAC233", "#14B8A6"], // Blue, Orange, Teal
    legend: false, // We will create a custom legend
    pieStyle: {
      lineWidth: 0,
    },
    label: {
      type: "inner",
      offset: "-50%",
      content: "", // Hide labels on chart
    },
    interactions: [{ type: "element-selected" }, { type: "element-active" }],
    statistic: null, // Hide center statistic
  };

  return (
    <Card className=" rounded-2xl! w-full lg:h-146!">
      <h2 className="text-base font-bold text-gray-[#32323E] mb-4">
        PORTFOLIO ASSET ALLOCATION
      </h2>

      <div className="h-[200px] lg:h-[280px]">
        <Pie {...config} />
      </div>

      {/* Custom Legend */}
      <div className="mt-4 lg:mt-6">
        {/* <div className="flex justify-between text-sm px-4 text-[#737373] font-medium mb-4">
          <span>Status</span>
          <span>%</span>
        </div> */}
        <div className="space-y-2 lg:space-y-4">
          {data.map((item, index) => (
            <div key={item.type} className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: config.colors[index] }}
                ></span>
                <span className="text-sm text-gray-700">{item.type}</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {item.value.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default PortfolioAssetAllocation;
