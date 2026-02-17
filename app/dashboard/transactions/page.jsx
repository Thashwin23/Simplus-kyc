"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider, Drawer, Modal, Input } from "antd";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "react-hot-toast";
import { CloseCircle } from "iconsax-react";

// --- MOCK DATA ---
const TRANSACTIONS = [
  {
    id: "P_RED_1",
    date: "12-01-2026",
    term: "Short term investment",
    duration: "6 Months",
    amount: 25000,
    type: "Redemption",
    status: "PENDING",
  },
  {
    id: "P_PUR_1",
    date: "03-01-2026",
    term: "Short term investment",
    duration: "6 Months",
    amount: 25000,
    type: "Purchase",
    status: "PENDING",
  },
  {
    id: "C_RED_1",
    date: "12-01-2026",
    term: "Short term investment",
    duration: "6 Months",
    amount: 10000,
    type: "Redemption",
    status: "COMPLETED",
  },
  {
    id: "C_PUR_1",
    date: "03-12-2025",
    term: "Short term investment",
    duration: "6 Months",
    amount: 100000,
    type: "Purchase",
    status: "COMPLETED",
  },
];

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

// --- COMPONENT: REDEMPTION FORM ---
const RedemptionFormContent = ({ onClose, onProceed }) => {
  const [amount, setAmount] = useState("");
  const handleSubmit = () => {
    if (!amount) return toast.error("Please enter an amount");
    onProceed(amount);
  };
  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-[20px] font-semibold text-[#111B22]">
            Redeem Investment
          </h3>
          <p className="text-[14px] text-[#707175]">
            How much would you like to redeem?
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Enter redemption amount
        </label>
        <Input
          placeholder="Enter redemption amount"
          size="large"
          type="number"
          prefix={<span className="text-[#707175] mr-2">₹</span>}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="h-[48px]! rounded-lg! border-[#949494] border-opacity-50 text-[16px]"
        />
      </div>
      <Button
        onClick={handleSubmit}
        block
        className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl! !bg-[#111B22] !text-[#F9F9F9] mt-4"
      >
        Proceed
      </Button>
    </div>
  );
};

export default function InvestmentsListPage() {
  const router = useRouter();
  const [isRedeemOpen, setIsRedeemOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleItemClick = (item) => {
    const path =
      item.type === "Redemption"
        ? `/redeem/${item.id}`
        : `/investment/${item.id}`;
    router.push(path);
  };

  const handleNewRedemption = (amount) => {
    setIsRedeemOpen(false);
    router.push(`/redeem/NEW_REQ_123?newAmount=${amount}`);
  };

  // --- COMPONENT: TRANSACTION ROW ---
  const InvestmentRow = ({ item, isFirst, isLast }) => {
    const roundedClass =
      isFirst && isLast
        ? "rounded-[8px]"
        : isFirst
          ? "rounded-t-[8px]"
          : isLast
            ? "rounded-b-[8px]"
            : "rounded-none";

    const marginClass = !isFirst ? "-mt-px" : "";

    return (
      <div
        onClick={() => handleItemClick(item)}
        className={`
          flex flex-row items-center justify-between
          w-full h-[62px] px-4 py-3
          bg-white border border-[#E1E2EB]
          cursor-pointer hover:bg-gray-50 transition-colors
          ${roundedClass}
          ${marginClass}
          z-10 relative hover:z-20
        `}
      >
        <div className="flex flex-col gap-1">
          <span className="text-[16px] font-medium text-[#111B22] leading-[19px]">
            {item.date}
          </span>
          <span className="text-[12px] font-medium text-[#AFAFAF] leading-[15px]">
            {item.term} • {item.duration}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[16px] font-medium text-[#111B22] leading-[19px] text-right">
            {formatCurrency(item.amount)}
          </span>
          <span
            className={`text-[12px] font-medium leading-[15px] ${
              item.type === "Purchase" ? "text-[#3FC221]" : "text-[#E33939]"
            }`}
          >
            {item.type}
          </span>
        </div>
      </div>
    );
  };

  const pendingData = TRANSACTIONS.filter((t) => t.status === "PENDING");
  const historyData = TRANSACTIONS.filter((t) => t.status !== "PENDING");

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
    >
      <div className="min-h-screen bg-[#F4F4F4] font-sans pb-10">
        {/* --- MAIN CONTENT CONTAINER --- */}
        <div className="w-full md:max-w-4xl mx-auto px-3 md:px-0 relative">
          {/* DESKTOP BUTTONS (Positioned Top Right) */}
          <div className="hidden md:flex justify-end pt-8 pb-4">
            <div className="flex gap-3">
              <Button
                onClick={() => setIsRedeemOpen(true)}
                className="!h-[49px] !px-5 !text-[16px] font-semibold border border-[#E1E2EB] shadow-none rounded-[12px]! !bg-white !text-[#111B22] hover:!border-gray-400"
              >
                Redeem Investment
              </Button>
              <Button
                onClick={() => {
                  sessionStorage.setItem("navSource", "transactions");
                  router.push("/new-investment");
                }}
                className="!h-[49px] !px-5 !text-[16px] font-semibold border-none shadow-none rounded-[12px]! !bg-[#111B22] !text-[#F9F9F9]"
              >
                New Investment
              </Button>
            </div>
          </div>

          {/* LIST SECTIONS */}
          <div className="flex flex-col gap-8 pt-6 md:pt-0 pb-40">
            {/* PENDING SECTION CARD */}
            {pendingData.length > 0 && (
              <div className="bg-white rounded-[16px] p-4 flex flex-col gap-4">
                <h3 className="text-[20px] font-semibold text-[#454E63] pl-1">
                  Pending Transactions
                </h3>
                <div className="flex flex-col">
                  {pendingData.map((item, idx, arr) => (
                    <InvestmentRow
                      key={item.id}
                      item={item}
                      isFirst={idx === 0}
                      isLast={idx === arr.length - 1}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* YOUR TRANSACTIONS SECTION CARD */}
            <div className="bg-white rounded-[16px] p-4 flex flex-col gap-4">
              <h3 className="text-[20px] font-semibold text-[#454E63] pl-1">
                Your Transactions
              </h3>
              <div className="flex flex-col">
                {historyData.map((item, idx, arr) => (
                  <InvestmentRow
                    key={item.id}
                    item={item}
                    isFirst={idx === 0}
                    isLast={idx === arr.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- MOBILE FOOTER BUTTONS --- */}
        <div className="md:hidden fixed bottom-16 left-0 w-full bg-white flex flex-col gap-[10px] p-5 pb-6 z-40 border-t border-[#EDEDED] pb-safe">
          <Button
            onClick={() => setIsRedeemOpen(true)}
            block
            className="!h-[49px] !text-[18px] font-semibold border! border-[rgba(17,27,34,0.08)]! shadow-none rounded-[12px]! !bg-white !text-[#111B22]"
          >
            Redeem Investment
          </Button>
          <Button
            onClick={() => {
              sessionStorage.setItem("navSource", "transactions");
              router.push("/new-investment");
            }}
            block
            className="!h-[49px] !text-[18px] font-semibold border-none shadow-none rounded-[12px]! !bg-[#111B22] !text-[#F9F9F9]"
          >
            New Investment
          </Button>
        </div>

        {/* --- MODAL / DRAWER --- */}
        {isMobile ? (
          <Drawer
            placement="bottom"
            open={isRedeemOpen}
            onClose={() => setIsRedeemOpen(false)}
            height="auto"
            closable={false}
            styles={{
              body: {
                padding: "24px",
                borderRadius: "24px 24px 0 0",
                position: "relative",
              },
            }}
          >
            {/* Custom close icon */}
            <CloseCircle
              size={24}
              color="#707175"
              onClick={() => setIsRedeemOpen(false)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                cursor: "pointer",
                zIndex: 10,
              }}
            />

            <RedemptionFormContent
              onClose={() => setIsRedeemOpen(false)}
              onProceed={handleNewRedemption}
            />
          </Drawer>
        ) : (
          <Modal
            open={isRedeemOpen}
            onCancel={() => setIsRedeemOpen(false)}
            footer={null}
            centered
            width={400}
            closeIcon={<CloseCircle size={24} color="#707175" />}
          >
            <RedemptionFormContent
              onClose={() => setIsRedeemOpen(false)}
              onProceed={handleNewRedemption}
            />
          </Modal>
        )}
      </div>
    </ConfigProvider>
  );
}
