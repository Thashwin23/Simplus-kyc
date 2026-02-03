"use client";
import React, { useState, useEffect, useRef } from "react";
import { Button, ConfigProvider } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";
import { Edit, Trash } from "iconsax-react";
// IMPORT G2 CORE
import { Chart } from "@antv/g2";

// --- COLOR CONSTANTS ---
const COLORS = {
  "Intl Fund": "#7532EA", // Violet
  "Nifty Next 50 Index Fund": "#324CEA", // Blue
  "Nifty 100 Equal Weight Index Fund": "#32323E", // Dark Grey
  "Nifty 50 Index Fund": "#EAC233", // Yellow
  default: "#E3E3E3",
};

// --- G2 CHART COMPONENT ---
const G2DonutChart = ({ data }) => {
  const containerRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !data || data.length === 0) return;

    // 1. Initialize Chart
    const chart = new Chart({
      container: containerRef.current,
      autoFit: true,
      height: 220,
      width: 220,
      padding: 0, // Tight layout
    });

    // 2. Prepare Data & Colors
    // We map the specific colors based on the data keys
    const domain = data.map((d) => d.type);
    const range = data.map((d) => COLORS[d.type] || COLORS.default);

    // 3. Define Geometry
    chart
      .interval()
      .data(data)
      .coordinate({ type: "theta", innerRadius: 0.6 }) // Donut shape
      .transform({ type: "stackY" }) // Stack slices
      .encode("y", "value")
      .encode("color", "type")
      .scale("color", {
        domain: domain,
        range: range,
      })
      // THE GAP (Stroke)
      .style("stroke", "#ffffff")
      .style("lineWidth", 4)
      .style("radius", 4) // Rounded corners (optional, looks nice)
      // LABELS
      .label({
        text: (d) => `${d.value}%`,
        position: "inside",
        style: {
          fill: "#fff",
          fontSize: 14,
          fontWeight: "bold",
          textAlign: "center",
        },
      })
      .legend(false)
      .tooltip(false);

    // 4. Render
    chart.render();
    chartRef.current = chart;

    // Cleanup
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [data]);

  return <div ref={containerRef} className="w-[220px] h-[220px]" />;
};

// --- MOCK API ---
const fetchInvestmentPlan = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const hasVisited =
        typeof window !== "undefined" && localStorage.getItem(`visited_${id}`);
      const isLongTerm = true; // Force Long Term for testing

      resolve({
        status: hasVisited ? "PENDING" : "NEW",
        term: isLongTerm ? "Long term investment" : "Short term investment",
        duration: "5 years and above",
        totalAmount: 125000,
        categories: [
          {
            title: "INDIAN EQUITY",
            funds: [
              {
                name: "Nifty 50 Index Fund",
                id: "000000012146438X",
                amount: 25000,
                percentage: 20,
              },
              {
                name: "Nifty 100 Equal Weight Index Fund",
                id: "000000012146438X",
                amount: 25000,
                percentage: 10,
              },
              {
                name: "Nifty Next 50 Index Fund",
                id: "000000012146438X",
                amount: 25000,
                percentage: 50,
              },
            ],
          },
          {
            title: "INTERNATIONAL EQUITY",
            funds: [
              {
                name: "Intl Fund",
                id: "000000012146438X",
                amount: 50000,
                percentage: 20,
              },
            ],
          },
        ],
      });
    }, 600);
  });
};

const formatCurrency = (val) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
};

export default function ConfirmPurchasePage() {
  const router = useRouter();
  const params = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (params.id) {
      fetchInvestmentPlan(params.id).then((res) => setData(res));
      const timer = setTimeout(() => {
        localStorage.setItem(`visited_${params.id}`, "true");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [params.id]);

  const handleEditAmount = () => router.push(`/new-investment?id=${params.id}`);
  const handleDelete = () => {
    toast.success("Investment discarded");
    localStorage.removeItem(`visited_${params.id}`);
    router.push("/new-investment");
  };
  const handleProceed = () => {
    toast.success("Proceeding to Payment Gateway...");
    localStorage.removeItem(`visited_${params.id}`);
    router.push("/dashboard/home");
  };

  if (!data) return <div className="h-screen w-full bg-white" />;

  const isLongTerm = data.term.toLowerCase().includes("long");

  // Format Data for G2
  const chartData = [];
  if (isLongTerm) {
    data.categories.forEach((cat) => {
      cat.funds.forEach((fund) => {
        chartData.push({ type: fund.name, value: fund.percentage });
      });
    });
  }

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
      }}
    >
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full bg-white border-b border-gray-100 relative flex flex-col">
            <div className="h-[64px] w-full flex items-center justify-between px-6">
              <div className="w-[24px]"></div>
              <span className="text-[16px] font-medium text-[#454E63]">
                {data.status === "PENDING"
                  ? "New Investment"
                  : "Confirm Purchase"}
              </span>
              {data.status === "PENDING" ? (
                <button
                  onClick={handleDelete}
                  className="p-1 hover:bg-red-50 rounded-full transition"
                >
                  <Trash size={24} color="#FF383C" variant="Linear" />
                </button>
              ) : (
                <div className="w-[24px]"></div>
              )}
            </div>
            {data.status === "PENDING" && (
              <div className="w-full bg-[#FFF7D1] h-[36px] flex items-center justify-center border-t border-[#FBE69E]">
                <span className="text-[12px] font-semibold text-[#B68D00]">
                  Pending Investment
                </span>
              </div>
            )}
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] p-4 md:p-5 min-h-[400px]">
                <div className="mb-6">
                  <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px]">
                    Confirm Purchase
                  </h2>
                  <p className="text-[14px] text-[#707175] mt-1">
                    {data.term} • {data.duration}
                  </p>
                </div>

                {/* --- G2 CHART SECTION --- */}
                {isLongTerm && chartData.length > 0 && (
                  <div className="mb-8 w-full flex justify-center items-center">
                    <G2DonutChart data={chartData} />
                  </div>
                )}

                <div className="flex flex-col gap-6">
                  {data.categories.map((category, idx) => (
                    <div key={idx} className="flex flex-col gap-3">
                      <span className="text-[14px] font-medium text-[#111B22] uppercase tracking-wide">
                        {category.title}
                      </span>
                      <div className="flex flex-col border border-[#E3E3E3] rounded-xl overflow-hidden">
                        {category.funds.map((fund, fIdx) => (
                          <div
                            key={fIdx}
                            className={`flex justify-between items-start p-3 bg-white ${fIdx !== category.funds.length - 1 ? "border-b border-[#E3E3E3]" : ""}`}
                          >
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                {isLongTerm && (
                                  <div
                                    className="w-2.5 h-2.5 rounded-full shrink-0"
                                    style={{
                                      backgroundColor:
                                        COLORS[fund.name] || COLORS.default,
                                    }}
                                  />
                                )}
                                <span className="text-[16px] font-medium text-[#111B22]">
                                  {fund.name}
                                </span>
                              </div>
                              <span className="text-[12px] text-[#9CA3AF] pl-4.5">
                                {fund.id}
                              </span>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <span className="text-[16px] font-medium text-[#111B22]">
                                {formatCurrency(fund.amount)}
                              </span>
                              <span className="text-[12px] text-[#707175]">
                                {fund.percentage}% Allocation
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between bg-[#D7F1DC] p-4 rounded-xl border border-[#C1EAC5]">
                  <span className="text-[16px] font-medium text-[#111B22]">
                    Total Amount
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#008F28]">
                      {formatCurrency(data.totalAmount)}
                    </span>
                    <button
                      onClick={handleEditAmount}
                      className="p-1 hover:bg-black/5 rounded-full transition"
                    >
                      <Edit size={20} color="#454E63" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
            <Button
              onClick={handleProceed}
              block
              className="!h-[54px] !text-[20px] font-semibold border-none shadow-none! rounded-xl! !bg-[#111B22] !text-[#F9F9F9]"
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
