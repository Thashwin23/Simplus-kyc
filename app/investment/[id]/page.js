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
    // SAFEGUARD: Ensure params exists
    if (!params || !params.id) return;

    const id = params.id;
    const isPending = id.startsWith("P_");
    const statusParam = searchParams.get("status");
    const finalStatus = statusParam || (isPending ? "PENDING" : "COMPLETED");

    // We use the ID from params to populate the data
    setData({
      id: id,
      date: "03-01-2026",
      term: "Short term investment",
      duration: "6 Months",
      amount: finalStatus === "PENDING" ? 50000 : 100000,
      status: finalStatus,
      breakdown: [
        {
          name: "Nifty 50 Index Fund",
          id: "000000012X",
          val: 25000,
          percent: 50,
        },
        { name: "Nifty Next 50", id: "000000014X", val: 25000, percent: 50 },
      ],
    });
  }, [params, searchParams]);

  // --- HANDLERS ---

  const handleEdit = () => {
    // 1. Get ID from params
    const rawId = params.id;

    // 2. Clean the ID (Remove 'P_' if it exists)
    const targetId = rawId.startsWith("P_") ? rawId.replace("P_", "") : rawId;

    // 3. Redirect to New Investment Page with the clean ID
    router.push(`/new-investment?id=${targetId}`);
  };

  const handleDelete = () => {
    toast.success("Investment request deleted");
    router.push("/investments");
  };

  const handleProceed = () => {
    router.push("#");
    toast.success("Redirecting to Payment...");
  };

  if (!data) return <div className="h-screen w-full bg-white" />;

  const isPending = data.status === "PENDING";
  const navTitle = isPending ? "New Investment" : "Your Investments";
  const cardTitle = isPending ? "Confirm Purchase" : data.date;

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
    >
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-full md:max-w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full bg-white flex flex-col items-center justify-center border-b border-gray-100 md:border-none relative">
            <div className="h-[64px] w-full flex items-center justify-between px-6 relative">
              <button
                onClick={() => router.back()}
                className="p-1 rounded-full hover:bg-gray-100 transition"
              >
                <ArrowLeft2 size={24} color="#111B22" />
              </button>

              <span className="text-[16px] font-medium text-[#454E63]">
                {navTitle}
              </span>

              {isPending ? (
                <button
                  onClick={handleDelete}
                  className="p-1 rounded-full hover:bg-red-50 transition"
                >
                  <Trash size={24} color="#FF383C" variant="Linear" />
                </button>
              ) : (
                <div className="w-6" />
              )}
            </div>

            {/* PENDING BANNER */}
            {isPending && (
              <div className="w-full bg-[#FCF0BF] h-[40px] flex items-center justify-center border-t border-[#FBE69E]">
                <span className="text-[14px] font-semibold text-[#BB8F00]">
                  Pending Investment
                </span>
              </div>
            )}
          </div>

          {/* CONTENT AREA */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] px-4 pt-6 pb-4 md:px-6 md:pt-6 md:pb-5 shadow-none min-h-[350px]">
                {/* CARD TITLE */}
                <div className="mb-6">
                  <h2 className="text-[20px] font-bold text-[#111B22] mb-1">
                    {cardTitle}
                  </h2>
                  <p className="text-[14px] text-[#707175]">
                    {data.term} • {data.duration}
                  </p>
                </div>

                {/* FUNDS LIST */}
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
                        <span className="text-[10px] text-[#707175]">
                          {fund.percent}% Allocation
                        </span>
                      </div>
                    </div>
                  ))}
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
                    {/* EDIT BUTTON (Redirects to New Investment Page) */}
                    {isPending && (
                      <button
                        onClick={handleEdit}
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

          {/* FOOTER BUTTON - Only if Pending */}
          {isPending && (
            <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
              <Button
                onClick={handleProceed}
                block
                className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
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
