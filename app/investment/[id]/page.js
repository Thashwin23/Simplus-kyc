"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider } from "antd";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { ArrowLeft2, Edit } from "iconsax-react";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

export default function PurchaseDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    // Read Status from URL
    const statusParam = searchParams.get("status");
    const amountParam = searchParams.get("amount");
    const dateParam = searchParams.get("date");

    setData({
      id: params.id,
      date: dateParam || "03-01-2026",
      term: "Short term investment",
      duration: "6 Months",
      amount: amountParam || 50000,
      status: statusParam || "COMPLETED",
      breakdown: [
        {
          name: "Nifty 50 Index Fund",
          id: "000000012X",
          val: 12500,
          percent: 50,
        },
        { name: "Nifty Next 50", id: "000000014X", val: 12500, percent: 50 },
      ],
    });
  }, [params.id, searchParams]);

  if (!data) return <div className="h-screen w-full bg-white" />;

  const isPending = data.status === "PENDING";

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
    >
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-full md:max-w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full bg-white flex flex-col items-center justify-center border-b border-gray-100 md:border-none relative">
            <div className="h-[64px] w-full flex items-center justify-center relative">
              <button
                onClick={() => router.back()}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
              >
                <ArrowLeft2 size={24} color="#111B22" />
              </button>
              <span className="text-[16px] font-medium text-[#454E63]">
                Your Investments
              </span>
            </div>

            {/* PENDING BANNER (Only if status is PENDING) */}
            {isPending && (
              <div className="w-full bg-[#FCF0BF] h-[40px] flex items-center justify-center border-t border-[#FBE69E]">
                <span className="text-[14px] font-semibold text-[#BB8F00]">
                  Pending Purchase
                </span>
              </div>
            )}
          </div>

          {/* CONTENT AREA */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] p-4 md:p-6 shadow-none min-h-[400px]">
                <div className="mb-6">
                  <h2 className="text-[20px] font-bold text-[#111B22] mb-1">
                    {data.date}
                  </h2>
                  <p className="text-[14px] text-[#707175]">
                    {data.term} • {data.duration}
                  </p>
                </div>

                <div className="flex flex-col border border-[#E3E3E3] rounded-xl overflow-hidden mb-6">
                  {data.breakdown.map((fund, idx, arr) => (
                    <div
                      key={idx}
                      className={`flex justify-between items-start p-3 bg-white ${idx !== arr.length - 1 ? "border-b border-[#E3E3E3]" : ""}`}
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
                          {formatCurrency(fund.val)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* TOTAL BAR (GREEN THEME) */}
                <div className="flex items-center justify-between p-4 rounded-xl border bg-[#D7F1DC] border-[#C1EAC5]">
                  <span className="text-[16px] font-medium text-[#111B22]">
                    Total Amount
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#008F28]">
                      {formatCurrency(data.amount)}
                    </span>

                    {/* EDIT BUTTON (Only if status is PENDING) */}
                    {isPending && (
                      <button
                        onClick={() => alert("Open Edit Modal")}
                        className="p-1 hover:bg-black/5 rounded-full transition"
                      >
                        <Edit size={20} color="#454E63" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
            <Button
              onClick={() => router.back()}
              block
              className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
            >
              Back
            </Button>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
