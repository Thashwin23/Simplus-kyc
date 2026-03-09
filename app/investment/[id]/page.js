"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider } from "antd";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { ArrowLeft2, Trash, Edit } from "iconsax-react";
import { Toaster, toast } from "react-hot-toast";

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
    if (!params?.id) return;

    const id = params.id;
    const isPending = id.startsWith("P_") || id.startsWith("NEW_");
    const statusParam = searchParams.get("status");
    const finalStatus = statusParam || (isPending ? "PENDING" : "COMPLETED");

    setData({
      id: id,
      date: "03-01-2026",
      term: "Short term investment",
      duration: "6 Months",
      amount: finalStatus === "PENDING" ? 50000 : 100000,
      status: finalStatus,
      sections: [
        {
          title: "INDIAN EQUITY",
          funds: [
            {
              name: "Nifty 50 Index Fund",
              id: "000000012146438X",
              val: 25000,
              percent: 20,
            },
            {
              name: "Nifty 100 Equal Weight Index Fund",
              id: "000000012146438X",
              val: 25000,
              percent: 20,
              b,
            },
            {
              name: "Nifty Midcap 150 Index Fund",
              id: "000000012146438X",
              val: 15000,
              percent: 10,
            },
          ],
        },
        {
          title: "INTERNATIONAL EQUITY",
          funds: [
            {
              name: "Intl Fund",
              id: "000000012146438X",
              val: 50000,
              percent: 70,
            },
          ],
        },
        {
          title: "DEBT & COMMODITIES",
          funds: [
            {
              name: "Gold ETF",
              id: "000000012146438X",
              val: 10000,
              percent: 5,
            },
            {
              name: "Liquid Fund",
              id: "000000012146438X",
              val: 20000,
              percent: 10,
            },
          ],
        },
      ],
    });
  }, [params, searchParams]);

  const handleEdit = () => {
    sessionStorage.setItem("navSource", "transactions");
    const rawId = params.id;
    const targetId = rawId.startsWith("P_") ? rawId.replace("P_", "") : rawId;
    router.push(`/new-investment?id=${targetId}`);
  };

  if (!data) return <div className="h-screen w-full bg-white" />;
  const isPending = data.status === "PENDING";

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
    >
      <Toaster position="top-center" />
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full md:max-w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden relative">
          {/* FIXED HEADER */}
          <div className="shrink-0 z-20 w-full bg-white border-b border-gray-100 relative">
            <div className="h-[64px] flex items-center justify-between px-6">
              <button onClick={() => router.back()} className="p-1">
                <ArrowLeft2 size={24} color="#111B22" />
              </button>
              <span className="text-[16px] font-medium text-[#454E63]">
                {isPending ? "New Investment" : "Your Investments"}
              </span>
              {isPending ? (
                <button
                  onClick={() => toast.success("Deleted")}
                  className="p-1"
                >
                  <Trash size={24} color="#FF383C" />
                </button>
              ) : (
                <div className="w-6" />
              )}
            </div>
            {isPending && (
              <div className="w-full bg-[#FCF0BF] h-[40px] flex items-center justify-center border-t border-[#FBE69E]">
                <span className="text-[14px] font-semibold text-[#BB8F00]">
                  Pending Investment
                </span>
              </div>
            )}
          </div>

          {/* SCROLLABLE CONTENT AREA */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent">
            <div className="p-4 md:p-8">
              <div className="bg-white rounded-[16px] p-4 md:p-6 shadow-none">
                <div className="mb-6">
                  <h2 className="text-[20px] font-bold text-[#111B22] mb-1">
                    {isPending ? "Confirm Purchase" : data.date}
                  </h2>
                  <p className="text-[14px] text-[#707175]">
                    {data.term} • {data.duration}
                  </p>
                </div>

                <div className="flex flex-col gap-[24px] mb-6">
                  {data.sections?.map(
                    (section, sIdx) =>
                      section.funds.length > 0 && (
                        <div key={sIdx} className="flex flex-col gap-[8px]">
                          <h3 className="text-[14px] font-semibold text-[#111B22] uppercase">
                            {section.title}
                          </h3>
                          <div className="flex flex-col border border-[#E1E2EB] rounded-[8px] overflow-hidden">
                            {section.funds.map((fund, fIdx) => (
                              <div
                                key={fIdx}
                                className={`flex justify-between items-center p-[12px_16px] bg-white ${fIdx !== 0 ? "border-t border-[#E1E2EB]" : ""}`}
                                style={{ minHeight: "62px" }}
                              >
                                <div className="flex flex-col gap-[4px]">
                                  <span className="text-[16px] font-medium text-[#111B22]">
                                    {fund.name}
                                  </span>
                                  <span className="text-[12px] font-medium text-[#AFAFAF]">
                                    {fund.id}
                                  </span>
                                </div>
                                <div className="flex flex-col items-end gap-[4px]">
                                  <span className="text-[16px] font-medium text-[#111B22]">
                                    {formatCurrency(fund.val)}
                                  </span>
                                  <span className="text-[12px] font-medium text-[#AFAFAF]">
                                    {fund.percent}% Allocation
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ),
                  )}
                </div>

                {/* TOTAL BAR (GREEN) */}
                <div className="flex items-center justify-between p-4 rounded-xl border bg-[#D7F1DC] border-[#C1EAC5]">
                  <span className="text-[16px] font-medium text-[#111B22]">
                    Total Amount
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#008F28]">
                      {formatCurrency(data.amount)}
                    </span>
                    {isPending && (
                      <button
                        onClick={handleEdit}
                        className="p-1 hover:bg-black/5 rounded-full"
                      >
                        <Edit size={20} color="#454E63" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FIXED FOOTER */}
          {isPending && (
            <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 border-t border-gray-100 z-30">
              <Button
                onClick={() => toast.success("Redirecting...")}
                block
                className="!h-[54px] !text-[20px] font-semibold rounded-xl! !bg-[#111B22] !text-[#F9F9F9]"
              >
                Proceed to Payment
              </Button>
            </div>
          )}
        </div>
      </div>
    </ConfigProvider>
  );
}
