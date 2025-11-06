import { Line } from "@ant-design/plots";
import { Card, Select } from "antd";
import dynamic from "next/dynamic";

const PortfolioPerformance = () => {
  // Placeholder data for the line chart
  const data = [
    { date: "05 Aug 2008", value: 0, type: "Net Investment" },
    { date: "05 Aug 2008", value: 0, type: "Current Value" },
    { date: "01 Jan 2012", value: 80000, type: "Net Investment" },
    { date: "01 Jan 2012", value: 60000, type: "Current Value" },
    { date: "16 Dec 2016", value: 140000, type: "Net Investment" },
  ];

  const config = {
    data,
    xField: "date",
    yField: "value",
    seriesField: "type",
    yAxis: {
      label: {
        formatter: (v) => {
          if (v == 0) return "₹0";
          return `₹${Number(v) / 100000}L`;
        },
      },
    },
    xAxis: {
      tickCount: 3,
    },
    colors: ["#8B5CF6", "#10B981"], // Purple and Green
    legend: {
      position: "bottom",
    },
    tooltip: {
      // [GEMINI] Updated tooltip to match your latest screenshot
      customContent: (title, items) => {
        if (!items || items.length === 0) {
          return "";
        }
        // Find the specific data points
        const currentValItem = items.find(
          (item) => item.data.type === "Current Value"
        );
        const netInvestmentItem = items.find(
          (item) => item.data.type === "Net Investment"
        );

        // Format values
        const currentVal = currentValItem
          ? `₹${currentValItem.data.value.toLocaleString("en-IN")}`
          : "N/A";
        const netInvestmentVal = netInvestmentItem
          ? `₹${netInvestmentItem.data.value.toLocaleString("en-IN")}`
          : "N/A";

        return `
          <div class="p-3 bg-white shadow-lg rounded-lg border border-gray-100">
            <p class="text-sm font-medium text-green-500">Current: ${currentVal}</p>
            <p class="text-sm font-medium text-purple-500">Net Investment: ${netInvestmentVal}</p>
            <p class="text-xs text-gray-500 mt-2">${title}</p>
          </div>
        `;
      },
    },
    annotations: [
      {
        type: "line",
        start: ["16 Dec 2023", "min"],
        end: ["16 Dec 2023", "max"],
        style: {
          stroke: "#6366F1",
          lineWidth: 2,
        },
      },
    ],
    smooth: true,
  };

  return (
    <Card className="rounded-2xl w-full my-6!">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-gray-800">
          PORTFOLIO PERFORMANCE
        </h2>
      </div>

      <div style={{ height: 250 }}>
        <Line {...config} />
      </div>
    </Card>
  );
};

export default PortfolioPerformance;
