"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider, Drawer, Modal, Input } from "antd";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { ArrowLeft2, Edit, CloseCircle } from "iconsax-react";
import { Toaster, toast } from "react-hot-toast";
import SimplusLogo from "@/app/components/logo/logo";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

// --- COMPONENT: EDIT MODAL CONTENT ---
const EditModalContent = ({ initialAmount, onClose, onUpdate }) => {
  const [amount, setAmount] = useState(initialAmount || "");
  const handleSubmit = () => {
    if (!amount) return toast.error("Please enter an amount");
    onUpdate(amount);
  };
  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-[20px] font-semibold text-[#111B22]">
            Edit Redemption
          </h3>
          <p className="text-[14px] text-[#707175]">
            Modify your redemption amount
          </p>
        </div>
        <button onClick={onClose} className="-mr-2 -mt-2 md:hidden">
          <CloseCircle size={24} color="#707175" />
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Enter new amount
        </label>
        <Input
          placeholder="Enter amount"
          size="large"
          type="number"
          prefix={<span className="text-[#707175] mr-2">₹</span>}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="h-[48px] rounded-lg border-[#949494] border-opacity-50 text-[16px]"
        />
      </div>
      <Button
        onClick={handleSubmit}
        block
        className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9] mt-4"
      >
        Update Request
      </Button>
    </div>
  );
};

export default function RedemptionDetailsPage() {
  const router = useRouter();
  const params = useParams(); // WE USE THIS ID TO FETCH DATA
  const searchParams = useSearchParams(); // Only used for 'newAmount' simulation

  const [data, setData] = useState(null);
  const [loadingState, setLoadingState] = useState("FETCHING"); // FETCHING | LOADING_NEW | IDLE | UPDATING
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // --- SIMULATED DATA FETCHING BASED ON ID ---
    const fetchData = async () => {
      const id = params.id;

      // SCENARIO 1: NEW REDEMPTION (Simulate Processing)
      if (id.startsWith("NEW_REQ")) {
        setLoadingState("LOADING_NEW");
        const newAmount = searchParams.get("newAmount") || 25000;

        // Wait 2.5s for "Processing" animation
        setTimeout(() => {
          setData({
            id: id,
            date: new Date().toLocaleDateString("en-GB").replace(/\//g, "-"),
            term: "Short term investment",
            duration: "6 Months",
            amount: newAmount,
            status: "PENDING", // New items are pending
            breakdown: [
              {
                name: "Nifty 50 Index Fund",
                id: "000000012X",
                val: 5000,
                percent: 20,
              },
              { name: "Intl Fund", id: "000000015X", val: 20000, percent: 80 },
            ],
          });
          setLoadingState("IDLE");
        }, 2500);
      }

      // SCENARIO 2: EXISTING TRANSACTION (Instant Fetch)
      else {
        setLoadingState("IDLE");
        // Logic: if ID starts with P_ it is pending, else completed
        const isPending = id.startsWith("P_");

        setData({
          id: id,
          date: "12-01-2026",
          term: "Short term investment",
          duration: "6 Months",
          amount: isPending ? 25000 : 10000,
          status: isPending ? "PENDING" : "COMPLETED",
          breakdown: [
            {
              name: "Nifty 50 Index Fund",
              id: "000000012X",
              val: 5000,
              percent: 20,
            },
            { name: "Intl Fund", id: "000000015X", val: 20000, percent: 80 },
          ],
        });
      }
    };

    fetchData();
  }, [params.id, searchParams]);

  const handleUpdateAmount = (newAmount) => {
    setIsEditOpen(false);
    setLoadingState("UPDATING");
    setTimeout(() => {
      setData((prev) => ({ ...prev, amount: newAmount }));
      setLoadingState("IDLE");
      toast.success("Amount updated");
    }, 2000);
  };

  // --- RENDER: LOADING VIEW (Using the CARD Layout) ---
  if (loadingState === "LOADING_NEW" || loadingState === "UPDATING") {
    return (
      <ConfigProvider
        theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
      >
        <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
          <div className="flex flex-col h-full w-full relative md:flex-none md:w-full md:max-w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
            {/* LOADING HEADER */}
            <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
              <span className="text-[16px] font-medium text-[#454E63]">
                {loadingState === "LOADING_NEW"
                  ? "Redeem Investment"
                  : "Updating Request"}
              </span>
            </div>

            {/* LOADING CONTENT */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 animate-in fade-in zoom-in duration-300">
              <div className="mb-8 scale-125">
                <SimplusLogo />
              </div>
              <p className="text-[16px] text-black font-medium max-w-[280px] text-center leading-[24px]">
                {loadingState === "LOADING_NEW"
                  ? "Processing your redemption based on the Simplus Investment Philosophy"
                  : "Updating your redemption request..."}
              </p>
              <div className="w-[200px] h-1.5 bg-[#E3E3E3] rounded-full mt-8 overflow-hidden">
                <div
                  className="h-full bg-[#111B22] rounded-full animate-progress"
                  style={{ width: "70%" }}
                ></div>
              </div>
            </div>
          </div>
          <style jsx>{`
            @keyframes progress {
              0% {
                width: 0%;
              }
              50% {
                width: 70%;
              }
              100% {
                width: 95%;
              }
            }
            .animate-progress {
              animation: progress 2s ease-out forwards;
            }
          `}</style>
        </div>
      </ConfigProvider>
    );
  }

  // --- RENDER: DETAILS VIEW ---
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
                {isPending ? "Confirm Redemption" : "Your Redemption"}
              </span>
            </div>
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
                        <span className="text-[10px] text-[#707175]">
                          {fund.percent}% Allocation
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* TOTAL BAR */}
                <div className="flex items-center justify-between p-4 rounded-xl border bg-[#FFE5E5] border-[#FFCDCD]">
                  <span className="text-[16px] font-medium text-[#111B22]">
                    Total Amount
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#D32F2F]">
                      {formatCurrency(data.amount)}
                    </span>
                    {isPending && (
                      <button
                        onClick={() => setIsEditOpen(true)}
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
              onClick={() => router.push("/dashboard")}
              block
              className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
            >
              Proceed
            </Button>
          </div>

          {/* EDIT MODAL */}
          {isMobile ? (
            <Drawer
              placement="bottom"
              open={isEditOpen}
              onClose={() => setIsEditOpen(false)}
              height="auto"
              styles={{
                body: { padding: "24px", borderRadius: "24px 24px 0 0" },
              }}
              closeIcon={<CloseCircle size={24} color="#707175" />}
              title={null}
            >
              <EditModalContent
                initialAmount={data.amount}
                onClose={() => setIsEditOpen(false)}
                onUpdate={handleUpdateAmount}
              />
            </Drawer>
          ) : (
            <Modal
              open={isEditOpen}
              onCancel={() => setIsEditOpen(false)}
              footer={null}
              centered
              width={440}
              closeIcon={<CloseCircle size={24} color="#707175" />}
            >
              <EditModalContent
                initialAmount={data.amount}
                onClose={() => setIsEditOpen(false)}
                onUpdate={handleUpdateAmount}
              />
            </Modal>
          )}
        </div>
      </div>
    </ConfigProvider>
  );
}
