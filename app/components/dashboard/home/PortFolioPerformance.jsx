"use client";
import React from "react";
import dynamic from "next/dynamic";
import { Card } from "antd";

// ✅ Proper dynamic import for Line chart
const Line = dynamic(
  () => import("@ant-design/plots").then((mod) => mod.Line),
  { ssr: false }
);

const PortfolioPerformance = () => {
  const data = [
    { date: "2008-08-05", value: 0, category: "Net Investment" },
    { date: "2008-08-05", value: 0, category: "Current Value" },
    { date: "2012-01-01", value: 80000, category: "Net Investment" },
    { date: "2012-01-01", value: 60000, category: "Current Value" },
    { date: "2016-12-16", value: 140000, category: "Net Investment" },
    { date: "2016-12-16", value: 200000, category: "Current Value" },
  ];

  const config = {
    data,
    xField: (d) => new Date(d.date),
    yField: "value",
    colorField: "category",
    sizeField: "value",
    shapeField: "trail",
    smooth: true,
    autoFit: true,
    height: 250,
    legend: { size: false },
    axis: {
      x: { title: false },
      y: {
        title: false,
        labelFormatter: (v) => `₹${(v / 100000).toFixed(1)}L`,
      },
    },
    // tooltip: {
    //   customContent: (title, items) => {
    //     if (!items || !items.length) return "";
    //     return `
    //       <div class="p-2 bg-white border rounded-lg shadow-md">
    //         <p class="text-sm text-gray-700 font-semibold">${title}</p>
    //         ${items
    //           .map(
    //             (it) =>
    //               `<p class="text-xs" style="color:${it.color}">
    //                 ${it.name}: ₹${it.data.value.toLocaleString("en-IN")}
    //               </p>`
    //           )
    //           .join("")}
    //       </div>`;
    //   },
    // },
    color: ["#9541FF", "#7FD657"],
  };

  return (
    <Card className="rounded-2xl w-full my-6!">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-base font-bold text-[#32323E]">
          PORTFOLIO PERFORMANCE
        </h2>
      </div>
      <div className="h-[250px] w-full ">
        <Line {...config} />
      </div>
    </Card>
  );
};

export default PortfolioPerformance;
