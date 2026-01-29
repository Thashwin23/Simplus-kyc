"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft2, Edit } from "iconsax-react";

// --- MOCK DATA FETCH ---
const fetchInvestmentPlan = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        term: "Short term investment",
        duration: "6 Months",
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
                percentage: 20,
              },
              {
                name: "Nifty Next 50 Index Fund",
                id: "000000012146438X",
                amount: 25000,
                percentage: 20,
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
                percentage: 70,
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
  const params = useParams(); // Get ID from URL
  const [data, setData] = useState(null);

  useEffect(() => {
    if (params.id) {
      fetchInvestmentPlan(params.id).then((res) => setData(res));
    }
  }, [params]);

  const handleEditAmount = () => {
    // Redirect back to input page with ID to trigger "Edit Mode"
    router.push(`/new-investment?id=${params.id}`);
  };

  const handleProceed = () => {
    toast.success("Proceeding to Payment Gateway...");
    // router.push('/payment');
  };

  // --- UPDATED LOADING STATE ---
  // Returns a plain white screen while fetching, matching the requested behavior.
  if (!data) return <div className="h-screen w-full bg-white" />;

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
      }}
    >
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            <button
              onClick={() => router.back()}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft2 size={24} />
            </button>
            <span className="text-[16px] font-medium text-[#454E63]">
              New Investment
            </span>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] p-4 md:p-5 shadow-sm min-h-[400px]">
                {/* Title Section */}
                <div className="mb-6">
                  <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px]">
                    Confirm Purchase
                  </h2>
                  <p className="text-[14px] text-[#707175] mt-1">
                    {data.term} • {data.duration}
                  </p>
                </div>

                {/* Categories Loop */}
                <div className="flex flex-col gap-6">
                  {data.categories.map((category, idx) => (
                    <div key={idx} className="flex flex-col gap-3">
                      <span className="text-[12px] font-bold text-[#111B22] uppercase tracking-wide">
                        {category.title}
                      </span>

                      <div className="flex flex-col border border-[#E3E3E3] rounded-xl overflow-hidden">
                        {category.funds.map((fund, fIdx) => (
                          <div
                            key={fIdx}
                            className={`flex justify-between items-start p-3 bg-white ${fIdx !== category.funds.length - 1 ? "border-b border-[#E3E3E3]" : ""}`}
                          >
                            <div className="flex flex-col gap-1">
                              <span className="text-[14px] font-semibold text-[#111B22]">
                                {fund.name}
                              </span>
                              <span className="text-[10px] text-[#9CA3AF]">
                                {fund.id}
                              </span>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                              <span className="text-[14px] font-bold text-[#111B22]">
                                {formatCurrency(fund.amount)}
                              </span>
                              <span className="text-[10px] text-[#707175]">
                                {fund.percentage}% Allocation
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total Amount Bar */}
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

          {/* FIXED FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
            <Button
              onClick={handleProceed}
              block
              className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
