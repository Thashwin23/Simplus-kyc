"use client";
import React, { useState, useEffect, useRef } from "react";
import { Button, ConfigProvider } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import {
  Edit,
  Trash,
  ArrowDown2,
  ArrowLeft,
  ArrowRight2,
  ArrowLeft2,
} from "iconsax-react";
import { Chart } from "@antv/g2";

// --- COLORS ---
const COLORS = {
  // --- STANDARD VIEW COLORS ---
  "Nifty 50 Index Fund": "#EAC233",
  "Nifty Next 50 Index Fund": "#324CEA",
  "Nifty 100 Equal Weight Index Fund": "#32323E",
  "Intl Fund": "#7532EA",

  // --- COMPLEX VIEW COLORS ---
  "Large Cap": "#49BFE2",
  "Mid Cap": "#3873E9",
  "Small Cap": "#6B67DF",
  "International Index Fund": "#1D7017",
  Gold: "#E8CB3A",
  Debt: "#D37133",
  "INDIAN EQUITY": "#3873E9",
  "INTERNATIONAL EQUITY": "#1D7017",
  "COMMODITIES (GOLD)": "#E8CB3A",

  default: "#E3E3E3",
};

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

// --- CHART COMPONENT ---
const G2DonutChart = ({ data }) => {
  const containerRef = useRef(null);
  useEffect(() => {
    if (!containerRef.current || !data || data.length === 0) return;
    const chart = new Chart({
      container: containerRef.current,
      autoFit: true,
      height: 220,
      width: 220,
      padding: 0,
    });
    const domain = data.map((d) => d.type);
    const range = data.map((d) => COLORS[d.type] || COLORS.default);

    chart
      .interval()
      .data(data)
      .coordinate({ type: "theta", innerRadius: 0.6 })
      .transform({ type: "stackY" })
      .encode("y", "value")
      .encode("color", "type")
      .scale("color", { domain, range })
      .style("stroke", "#ffffff")
      .style("lineWidth", 4)
      .style("radius", 4)
      .label({
        text: (d) => `${d.value.toFixed(0)}%`,
        position: "inside",
        style: {
          fill: "#fff",
          fontSize: 12,
          fontWeight: "bold",
          textAlign: "center",
          fontFamily: "Gilroy",
        },
      })
      .legend(false)
      .tooltip(false);
    chart.render();
    return () => chart.destroy();
  }, [data]);
  return <div ref={containerRef} className="w-[220px] h-[220px]" />;
};

// ==========================================
// COMPONENTS: COMPLEX VIEW ONLY (Risk > 0)
// ==========================================

const AllocationToggle = ({ view, setView }) => (
  <div className="flex w-full items-center gap-3 mb-6">
    <button
      onClick={() => setView("CURRENT")}
      className={`flex-1 h-[44px] rounded-xl text-[14px] font-medium transition-all ${view === "CURRENT" ? "bg-[#111B22] text-white" : "bg-[#F2F2F2] text-[#111B22]"}`}
    >
      Current Allocation
    </button>
    <ArrowRight2 size={18} color="#111B22" variant="Linear" />
    <button
      onClick={() => setView("TARGET")}
      className={`flex-1 h-[44px] rounded-xl text-[14px] font-medium transition-all ${view === "TARGET" ? "bg-[#111B22] text-white" : "bg-[#F2F2F2] text-[#111B22]"}`}
    >
      Target Allocation
    </button>
  </div>
);

const SmallFundCard = ({ name, id, amount, percent, isDebt }) => (
  <div className="flex flex-col p-3 border border-[#E1E2EB] rounded-lg bg-white w-full h-30 justify-between gap-3">
    <div className="flex flex-col gap-1">
      <span className="text-[16px] font-medium text-[#111B22] leading-tight line-clamp-2">
        {name}
      </span>
      <span className="text-[12px] font-medium text-[#AFAFAF]">{id}</span>
    </div>
    <div className="flex justify-between items-center">
      <span className="text-[16px] font-medium text-[#111B22]">
        {formatCurrency(amount)}
      </span>
      {percent !== undefined && (
        <div
          className={`px-3 py-1 rounded-full text-[12px] font-bold ${isDebt ? "bg-[#F5DDCE] text-[#D37133]" : "bg-[#D0ECDE] text-[#1C9F05]"}`}
        >
          {percent}%
        </div>
      )}
    </div>
  </div>
);

const ComplexRow = ({ view, equity, debt, stpMsg, totalPortfolioValue }) => {
  if (view === "CURRENT") {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SmallFundCard {...equity} isDebt={false} />
          </div>
          <div className="p-1 rounded-full bg-gray-200 inline-flex">
            <ArrowLeft size={16} color="#949494" variant="Linear" />
          </div>
          <div className="flex-1">
            <SmallFundCard {...debt} isDebt={true} />
          </div>
        </div>
        <p className="text-[12px] font-semibold text-[#555555] pl-1 mb-6">
          {stpMsg}
        </p>
      </div>
    );
  }

  // TARGET VIEW
  const combinedAmount = equity.amount + (debt ? debt.amount : 0);
  const combinedPercent = (combinedAmount / totalPortfolioValue) * 100;

  return (
    <div className="flex flex-col gap-2">
      <div className="border border-[#E3E3E3] rounded-xl p-3 bg-white flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <span className="text-[16px] font-medium text-[#111B22]">
            {equity.name}
          </span>
          <span className="text-[14px] font-medium text-[#9CA3AF]">
            {equity.id}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[16px] font-medium text-[#111B22]">
            {formatCurrency(combinedAmount)}
          </span>
          <div className="bg-[#D0ECDE] text-[#1C9F05] px-2 py-0.5 rounded-[10px] text-[10px] font-bold">
            {combinedPercent.toFixed(0)}%
          </div>
        </div>
      </div>
      <p className="text-[12px] font-semibold text-[#555555] pl-1">{stpMsg}</p>
    </div>
  );
};

const SubCategoryBlock = ({ sub, view, totalPortfolioValue }) => {
  const totalBucketAmount = sub.equity.amount + sub.debt.amount;
  return (
    <div className="flex flex-col gap-0 mb-4">
      <div
        className="flex justify-between items-end px-3 py-1 rounded-lg mb-2 h-[36px]"
        style={{ backgroundColor: sub.bg }}
      >
        <div className="flex items-center justify-center gap-4 mb-1">
          <div
            className="w-[16px] border-3 rotate-90"
            style={{ borderColor: sub.bar }}
          ></div>
          <span className="text-[12px] font-semibold text-[#111B22] uppercase tracking-wide -ml-2">
            {sub.title}
          </span>
        </div>
        <span className="text-[16px] font-semibold text-[#111B22] mb-0.5">
          {formatCurrency(totalBucketAmount)}
        </span>
      </div>
      <ComplexRow
        view={view}
        equity={sub.equity}
        debt={sub.debt}
        stpMsg={sub.stpMsg}
        totalPortfolioValue={totalPortfolioValue}
      />
    </div>
  );
};

const CategoryGroupComplex = ({
  title,
  subCategories,
  view,
  totalPortfolioValue,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="flex flex-col mb-6">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center py-2 cursor-pointer mb-2"
      >
        <span className="text-[14px] font-bold text-[#111B22] uppercase">
          {title}
        </span>
        <ArrowDown2
          size={18}
          color="#111B22"
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </div>
      {isOpen && (
        <div className="flex flex-col animate-in fade-in slide-in-from-top-1 duration-300">
          {subCategories.map((sub, idx) => (
            <SubCategoryBlock
              key={idx}
              sub={sub}
              view={view}
              totalPortfolioValue={totalPortfolioValue}
            />
          ))}
        </div>
      )}
      <div className="w-full h-[1px] bg-[rgba(17,27,34,0.13)] mt-2"></div>
    </div>
  );
};

// ==========================================
// COMPONENT: STANDARD VIEW ONLY (Risk = 0)
// ==========================================

const StandardFundRow = ({ name, id, amount, percent, color }) => (
  <div className="flex justify-between items-start p-3 border-b border-[#E3E3E3] last:border-b-0 bg-white first:rounded-t-xl last:rounded-b-xl">
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <div
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: color || COLORS.default }}
        />
        <span className="text-[16px] font-medium text-[#111B22]">{name}</span>
      </div>
      <span className="text-[12px] text-[#9CA3AF] pl-4.5">{id}</span>
    </div>
    <div className="flex flex-col items-end gap-1">
      <span className="text-[16px] font-medium text-[#111B22]">
        {formatCurrency(amount)}
      </span>
      {percent && (
        <span className="text-[12px] text-[#707175]">
          {percent}% Allocation
        </span>
      )}
    </div>
  </div>
);

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function ConfirmPurchasePage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const [data, setData] = useState(null);
  const [view, setView] = useState("CURRENT");

  // related to session storage
  const [navSource, setNavSource] = useState(null);

  useEffect(() => {
    const source = sessionStorage.getItem("navSource");
    if (source) {
      setNavSource(source);
    }
  }, []);

  const handleBack = () => {
    if (navSource === "transactions") {
      sessionStorage.removeItem("navSource");
      router.push("/dashboard/transactions");
    } else {
      router.back();
    }
  };

  useEffect(() => {
    const risk = parseInt(searchParams.get("risk") || "0");
    const isHighRisk = risk > 0;

    setTimeout(() => {
      if (isHighRisk) {
        // --- COMPLEX DATA (Risk > 0) ---
        setData({
          isHighRisk: true,
          status: "NEW",
          term: "Long term investment",
          duration: "5 years and above",
          totalAmount: 250000,
          categories: [
            {
              title: "INDIAN EQUITY",
              subCategories: [
                {
                  title: "Large Cap",
                  bg: "#D7F1F9",
                  bar: "#49BFE2",
                  equity: {
                    name: "Bandhan US Treasury Bond",
                    id: "0000X",
                    amount: 50000,
                    percent: 20,
                  },
                  debt: {
                    name: "Ind Debt Fund",
                    id: "0000Y",
                    amount: 25000,
                    percent: 10,
                  },
                  stpMsg: "STP: ₹5K/Mo — Moving from Debt to Index.",
                },
                {
                  title: "Mid Cap",
                  bg: "#EDF2FD",
                  bar: "#3873E9",
                  equity: {
                    name: "Ind Index Fund",
                    id: "0000X",
                    amount: 50000,
                    percent: 20,
                  },
                  debt: {
                    name: "Ind Debt Fund",
                    id: "0000Y",
                    amount: 25000,
                    percent: 10,
                  },
                  stpMsg: "STP: ₹5K/Mo — Moving from Debt to Index.",
                },
                {
                  title: "Small Cap",
                  bg: "#EEEEFB",
                  bar: "#6B67DF",
                  equity: {
                    name: "Ind Index Fund",
                    id: "0000X",
                    amount: 50000,
                    percent: 20,
                  },
                  debt: {
                    name: "Ind Debt Fund",
                    id: "0000Y",
                    amount: 25000,
                    percent: 10,
                  },
                  stpMsg: "STP: ₹5K/Mo — Moving from Debt to Index.",
                },
              ],
            },
            {
              title: "INTERNATIONAL EQUITY",
              subCategories: [
                {
                  title: "Large Cap",
                  bg: "#CDE0CC",
                  bar: "#1D7017",
                  equity: {
                    name: "Intl Index Fund",
                    id: "0000X",
                    amount: 15000,
                    percent: 6,
                  },
                  debt: {
                    name: "Ind Debt Fund",
                    id: "0000Y",
                    amount: 7500,
                    percent: 3,
                  },
                  stpMsg: "STP: ₹4K/Mo — Moving from Debt to Index.",
                },
                {
                  title: "Mid Cap",
                  bg: "#EAF5E8",
                  bar: "#6DD95A",
                  equity: {
                    name: "Intl Index Fund",
                    id: "0000X",
                    amount: 15000,
                    percent: 6,
                  },
                  debt: {
                    name: "Ind Debt Fund",
                    id: "0000Y",
                    amount: 7500,
                    percent: 3,
                  },
                  stpMsg: "STP: ₹4K/Mo — Moving from Debt to Index.",
                },
              ],
            },
            {
              title: "COMMODITIES (GOLD)",
              subCategories: [
                {
                  title: "Gold",
                  bg: "#FBF6DE",
                  bar: "#E8CB3A",
                  equity: {
                    name: "Gold Index Fund",
                    id: "0000X",
                    amount: 15000,
                    percent: 6,
                  },
                  debt: {
                    name: "Gold Debt Fund",
                    id: "0000Y",
                    amount: 7500,
                    percent: 3,
                  },
                  stpMsg: "STP: ₹2K/Mo — Moving from Debt to Index.",
                },
              ],
            },
          ],
        });
      } else {
        // --- STANDARD DATA (Risk = 0) ---
        setData({
          isHighRisk: false,
          status: "NEW",
          term: "Short term investment",
          duration: "6 Months - 1 Year",
          totalAmount: 125000,
          categories: [
            {
              title: "INDIAN EQUITY",
              funds: [
                {
                  name: "Nifty 50 Index Fund",
                  id: "0000X",
                  amount: 62500,
                  percentage: 50,
                },
                {
                  name: "Nifty 100 Equal Weight Index Fund",
                  id: "0000Z",
                  amount: 25000,
                  percentage: 20,
                },
                {
                  name: "Nifty Next 50",
                  id: "0000Y",
                  amount: 37500,
                  percentage: 30,
                },
              ],
            },
            {
              title: "INTERNATIONAL EQUITY",
              funds: [
                {
                  name: "Intl Fund",
                  id: "0000X",
                  amount: 50000,
                  percentage: 20,
                },
              ],
            },
          ],
        });
      }
    }, 600);
  }, [searchParams, params.id]);

  const handleDelete = () => {
    toast.success("Discarded");
    router.push("/new-investment");
  };
  const handleProceed = () => {
    toast.success("Proceeding...");
    router.push("/dashboard");
  };

  if (!data) return <div className="h-screen w-full bg-white" />;

  // --- CHART CALCULATION ---
  let chartData = [];
  if (data.isHighRisk) {
    const total = data.totalAmount;
    if (view === "CURRENT") {
      let totalDebt = 0;
      data.categories.forEach((cat) => {
        cat.subCategories.forEach((sub) => {
          chartData.push({
            type: sub.title,
            value: (sub.equity.amount / total) * 100,
          });
          totalDebt += sub.debt.amount;
        });
      });
      chartData.push({ type: "Debt", value: (totalDebt / total) * 100 });
    } else {
      // TARGET: Aggregate by CATEGORY TITLE
      data.categories.forEach((cat) => {
        let catTotal = 0;
        cat.subCategories.forEach(
          (sub) => (catTotal += sub.equity.amount + sub.debt.amount),
        );
        chartData.push({ type: cat.title, value: (catTotal / total) * 100 });
      });
    }
  } else {
    // Standard View Chart
    data.categories.forEach((cat) => {
      cat.funds.forEach((fund) => {
        chartData.push({ type: fund.name, value: fund.percentage });
      });
    });
  }

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
    >
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full bg-white border-b border-gray-100 flex flex-col">
            <div className="h-[64px] w-full flex items-center justify-between px-6">
              {navSource === "transactions" ? (
                <div>
                  {" "}
                  <button onClick={handleBack} className="p-1 ">
                    <ArrowLeft2 size={24} color="bl    ack" />
                  </button>
                </div>
              ) : (
                <div className="w-[24px]" />
              )}
              <span className="text-[16px] font-medium text-[#454E63]">
                Confirm Purchase
              </span>
              <button
                onClick={handleDelete}
                className="p-1 hover:bg-red-50 rounded-full transition"
              >
                <Trash size={24} color="#FF383C" variant="Linear" />
              </button>
            </div>
            {data.status === "PENDING" && (
              <div className="w-full bg-[#FCF0BF] h-[40px] flex items-center justify-center border-t border-[#FBE69E]">
                <span className="text-[14px] font-semibold text-[#BB8F00]">
                  Pending
                </span>
              </div>
            )}
          </div>

          {/* CONTENT */}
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

                {/* --- CHART --- */}
                {chartData.length > 0 && (
                  <div className="mb-8 w-full flex justify-center items-center">
                    <G2DonutChart data={chartData} />
                  </div>
                )}

                {/* --- RENDER LOGIC --- */}
                {data.isHighRisk ? (
                  // COMPLEX VIEW
                  <>
                    <AllocationToggle view={view} setView={setView} />
                    <div className="flex flex-col">
                      {data.categories.map((cat, idx) => (
                        <CategoryGroupComplex
                          key={idx}
                          title={cat.title}
                          subCategories={cat.subCategories}
                          view={view}
                          totalPortfolioValue={data.totalAmount}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  // STANDARD VIEW (RISK = 0)
                  <div className="flex flex-col gap-6">
                    {data.categories.map((cat, idx) => (
                      <div key={idx} className="flex flex-col gap-3">
                        <span className="text-[14px] font-medium text-[#111B22] uppercase tracking-wide">
                          {cat.title}
                        </span>
                        <div className="border border-[#E3E3E3] rounded-xl overflow-hidden">
                          {cat.funds.map((f, i) => (
                            <StandardFundRow
                              key={i}
                              {...f}
                              percent={f.percentage}
                              color={COLORS[f.name]} // Pass specific color
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* TOTAL AMOUNT */}
                <div className="mt-6 flex items-center justify-between bg-[#D7F1DC] p-4 rounded-xl border border-[#C1EAC5]">
                  <span className="text-[16px] font-medium text-[#111B22]">
                    Total Amount
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#008F28]">
                      {formatCurrency(data.totalAmount)}
                    </span>
                    <button
                      onClick={() =>
                        router.push(`/new-investment?id=${params.id}`)
                      } // <--- EDITED: Passes ID to redirect logic
                      className="p-1 hover:bg-black/5 rounded-full transition"
                    >
                      <Edit size={20} color="#454E63" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
            <Button
              onClick={handleProceed}
              block
              className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl! !bg-[#111B22] !text-[#F9F9F9]"
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
