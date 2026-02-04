"use client";
import React from "react";
import dynamic from "next/dynamic";
import { Card } from "antd";

const Pie = dynamic(() => import("@ant-design/plots").then((mod) => mod.Pie), {
  ssr: false,
});

const PortfolioAssetAllocation = () => {
  const data = [
    { type: "Indian Equity", value: 62.5 },
    { type: "International Equity", value: 25.0 },
    { type: "Gold", value: 12.5 },
    { type: "Debt", value: 12.5 },
  ];

  const colors = ["#3B82F6", "#7532EA", "#EAC233", "#14B8A6"];

  const config = {
    data,
    angleField: "value",
    colorField: "type",
    radius: 0.95,
    innerRadius: 0.65,
    color: colors,
    legend: false,
    padding: [0, 0, 0, 0], // Removes internal padding for tight left alignment
    label: false,
    tooltip: { showTitle: false },
    statistic: null,
    pieStyle: {
      lineWidth: 0,
    },
  };

  return (
    <Card className="rounded-3xl!  border-none w-full">
      <h2 className="text-base font-extrabold text-[#32323E] mb-6 uppercase tracking-tight">
        PORTFOLIO ASSET ALLOCATION
      </h2>

      {/* Container: Left align chart, Right align legend */}
      <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-0">
        {/* Chart: Left aligned with min margin */}
        <div className="w-full lg:w-[50%] h-[240px] lg:h-[300px] flex justify-start -ml-4 lg:-ml-8">
          <Pie {...config} />
        </div>

        {/* Legend: Right side with larger text and tight vertical spacing */}
        <div className="w-full lg:w-[50%] pr-4">
          <div className="space-y-3 lg:space-y-2">
            {" "}
            {/* lg:space-y-2 makes sentence gap less */}
            {data.map((item, index) => (
              <div
                key={item.type}
                className="flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: colors[index] }}
                  ></div>
                  {/* Legend Title: Larger on lg screens */}
                  <span className="text-sm lg:text-base font-semibold text-[#646464]">
                    {item.type}
                  </span>
                </div>
                {/* Value: Larger on lg screens */}
                <span className="text-sm lg:text-base font-bold font-black text-[#32323E]">
                  {item.value.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PortfolioAssetAllocation;
