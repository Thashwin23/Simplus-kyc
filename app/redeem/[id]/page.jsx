"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider, Drawer, Modal, Input } from "antd";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { ArrowLeft2, Edit, CloseCircle, Trash } from "iconsax-react";
import { Toaster, toast } from "react-hot-toast";
import SimplusLogo from "@/app/components/logo/logo";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

const EditModalContent = ({ initialAmount, onClose, onUpdate }) => {
  const [amount, setAmount] = useState(initialAmount || "");
  const handleSubmit = () => {
    if (!amount) return toast.error("Please enter an amount");
    onUpdate(amount);
  };
  return (
    <div className="flex flex-col gap-6 pt-2 p-2">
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
          className="h-[48px] rounded-lg! border-[#949494] border-opacity-50 text-[16px]"
        />
      </div>
      <Button
        onClick={handleSubmit}
        block
        className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl! !bg-[#111B22] !text-[#F9F9F9] mt-4"
      >
        Update Request
      </Button>
    </div>
  );
};

export default function RedemptionDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const [data, setData] = useState(null);
  const [loadingState, setLoadingState] = useState("FETCHING");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const id = params.id;
    const showLoading = searchParams.get("showLoading") === "true";
    const statusParam = searchParams.get("status");
    const amountParam = searchParams.get("amount");

    const fetchData = () => {
      const isPending =
        id.startsWith("P_") ||
        id.startsWith("NEW_") ||
        statusParam === "PENDING";

      const mockData = {
        id: id,
        date: "12-01-2026",
        status: isPending ? "PENDING" : "COMPLETED",
        amount: amountParam || 125000,
        // Grouped sections for the mapping logic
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
              },
              {
                name: "Nifty Next 50 Index Fund",
                id: "000000012146438X",
                val: 25000,
                percent: 20,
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
            title: "COMMODITIES",
            funds: [], // Leave empty if no data exists
          },
        ],
      };

      if (showLoading) {
        setLoadingState("LOADING_NEW");
        setTimeout(() => {
          setData(mockData);
          setLoadingState("IDLE");
        }, 2500);
      } else {
        setData(mockData);
        setLoadingState("IDLE");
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

  const handleDelete = () => {
    toast.success("Redemption request deleted");
    router.push("/investments");
  };

  const handleProceed = () => {
    router.push("#");
    toast.success("Processing...");
  };

  if (loadingState === "LOADING_NEW" || loadingState === "UPDATING") {
    return (
      <ConfigProvider
        theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
      >
        <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
          <div className="flex flex-col h-full w-full relative md:flex-none md:w-full md:max-w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
            <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
              <span className="text-[16px] font-medium text-[#454E63]">
                {loadingState === "LOADING_NEW"
                  ? "Redeem Investment"
                  : "Updating Request"}
              </span>
            </div>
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

  if (!data) return <div className="h-screen w-full bg-white" />;
  const isPending = data.status === "PENDING";
  const navTitle = isPending ? "Redeem Investment" : "Your Redemption";
  const cardTitle = isPending ? "Confirm Redemption" : data.date;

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
                  Pending Redemption
                </span>
              </div>
            )}
          </div>

          {/* CONTENT AREA */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] px-4 pt-6 pb-4 md:px-6 md:pt-6 md:pb-5 shadow-none min-h-[350px]">
                <div className="mb-6">
                  <h2 className="text-[20px] font-bold text-[#111B22] mb-1">
                    {cardTitle}
                  </h2>
                  {/* <p className="text-[14px] text-[#707175]">
                    {data.term} • {data.duration}
                  </p> */}
                </div>

                <div className="flex flex-col gap-[24px] mb-6">
                  {data?.sections?.map(
                    (section, sIdx) =>
                      section.funds.length > 0 && (
                        <div key={sIdx} className="flex flex-col gap-[8px]">
                          {/* Category Header: INDIAN EQUITY, etc. */}
                          <h3 className="text-[14px] font-semibold text-[#111B22] leading-[17px] uppercase">
                            {section.title}
                          </h3>

                          {/* Grouped Fund Container */}
                          <div className="flex flex-col border border-[#E1E2EB] rounded-[8px] overflow-hidden">
                            {section.funds.map((fund, fIdx) => (
                              <div
                                key={fIdx}
                                className={`flex justify-between items-center p-[12px_16px] bg-white ${
                                  fIdx !== 0 ? "border-t border-[#E1E2EB]" : ""
                                }`}
                                style={{ minHeight: "62px" }}
                              >
                                {/* Left Side: Name and ID */}
                                <div className="flex flex-col gap-[4px]">
                                  <span className="text-[16px] font-medium text-[#111B22] leading-[19px]">
                                    {fund.name}
                                  </span>
                                  <span className="text-[12px] font-medium text-[#AFAFAF] leading-[15px]">
                                    {fund.id}
                                  </span>
                                </div>

                                {/* Right Side: Amount and Allocation */}
                                <div className="flex flex-col items-end gap-[4px]">
                                  <span className="text-[16px] font-medium text-[#111B22] leading-[19px]">
                                    {formatCurrency(fund.val)}
                                  </span>
                                  <span className="text-[12px] font-medium text-[#AFAFAF] leading-[15px]">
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

                {/* TOTAL BAR (RED) */}
                <div className="flex items-center justify-between p-4 rounded-xl border bg-[#FFE5E5] border-[#FFCDCD]">
                  <span className="text-[16px] font-medium text-[#111B22]">
                    Total Amount
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[18px] font-bold text-[#D32F2F]">
                      {formatCurrency(data.amount)}
                    </span>
                    {/* EDIT BUTTON */}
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

          {/* FOOTER BUTTON - Only if Pending */}
          {isPending && (
            <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
              <Button
                onClick={handleProceed}
                block
                className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl!                    !bg-[#111B22] !text-[#F9F9F9]"
              >
                Proceed
              </Button>
            </div>
          )}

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
              className="edit-modal"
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
