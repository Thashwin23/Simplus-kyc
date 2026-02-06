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
    term: "Short term",
    duration: "6 Months",
    amount: 25000,
    type: "Redemption",
    status: "PENDING",
  },
  {
    id: "P_PUR_1",
    date: "03-01-2026",
    term: "Short term",
    duration: "6 Months",
    amount: 50000,
    type: "Purchase",
    status: "PENDING",
  },
  {
    id: "C_RED_1",
    date: "12-01-2026",
    term: "Short term",
    duration: "6 Months",
    amount: 10000,
    type: "Redemption",
    status: "COMPLETED",
  },
  {
    id: "C_PUR_1",
    date: "03-12-2025",
    term: "Short term",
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

// --- COMPONENT: REDEMPTION FORM (Input Only) ---
const RedemptionFormContent = ({ onClose, onProceed }) => {
  const [amount, setAmount] = useState("");
  const handleSubmit = () => {
    if (!amount) return toast.error("Please enter an amount");
    onProceed(amount);
  };
  return (
    <div className="flex flex-col gap-6 pt-2">
      <div>
        <h3 className="text-[20px] font-semibold text-[#111B22]">
          Redeem Investment
        </h3>
        <p className="text-[14px] text-[#707175]">
          How much would you like to redeem?
        </p>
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
          className="h-[48px] rounded-lg border-[#949494] border-opacity-50 text-[16px]"
        />
      </div>
      <Button
        onClick={handleSubmit}
        block
        className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9] mt-4"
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

  // --- NAVIGATION ---
  const handleItemClick = (item) => {
    const query = `?status=${item.status}&amount=${item.amount}&date=${item.date}`;
    const path =
      item.type === "Redemption"
        ? `/redeem/${item.id}`
        : `/investment/${item.id}`;
    router.push(path + query);
  };

  // --- HANDLE NEW REDEMPTION ---
  const handleNewRedemption = (amount) => {
    setIsRedeemOpen(false);
    // Redirect to Redeem Page with 'showLoading=true'
    router.push(
      `/redeem/NEW_ID?status=PENDING&amount=${amount}&showLoading=true`,
    );
  };

  const InvestmentRow = ({ item, isLast }) => (
    <div
      onClick={() => handleItemClick(item)}
      className={`p-5 flex justify-between items-start cursor-pointer hover:bg-gray-50 transition-colors ${!isLast ? "border-b border-[#F0F0F0]" : ""}`}
    >
      <div className="flex flex-col gap-1">
        <span className="text-[16px] font-bold text-[#111B22]">
          {item.date}
        </span>
        <span className="text-[12px] text-[#9CA3AF]">
          {item.term} • {item.duration}
        </span>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-[16px] font-bold text-[#111B22]">
          {formatCurrency(item.amount)}
        </span>
        <span
          className={`text-[12px] font-medium ${item.type === "Purchase" ? "text-[#00B050]" : "text-[#FF383C]"}`}
        >
          {item.type}
        </span>
      </div>
    </div>
  );

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#111B22", fontFamily: "inherit" } }}
    >
      <div className="min-h-screen bg-[#F4F4F4] font-sans pb-10">
        {/* DESKTOP HEADER */}
        <div className="hidden md:flex w-full bg-white border-b border-[#E3E3E3] h-[72px] sticky top-0 z-30 justify-center">
          <div className="w-full max-w-5xl mx-auto px-6 h-full flex items-center justify-between">
            <span className="text-[20px] font-bold text-[#111B22]">
              Investments
            </span>
            <div className="flex gap-3">
              <Button
                onClick={() => setIsRedeemOpen(true)}
                className="!h-[42px] !text-[14px] font-semibold border border-[#E3E3E3] shadow-none rounded-xl !bg-white !text-[#111B22] hover:!border-gray-400"
              >
                Redeem Investment
              </Button>
              <Button
                onClick={() => router.push("/new-investment")}
                className="!h-[42px] !text-[14px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
              >
                New Investment
              </Button>
            </div>
          </div>
        </div>

        {/* MOBILE HEADER */}
        <div className="md:hidden w-full bg-white border-b border-[#E3E3E3] h-[64px] flex items-center justify-center sticky top-0 z-30">
          <span className="text-[16px] font-bold text-[#111B22]">
            Investments
          </span>
        </div>

        {/* CONTENT */}
        <div className="w-full max-w-5xl mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-8 pt-8 pb-32">
            <div>
              <h3 className="text-[20px] font-bold text-[#111B22] mb-4">
                Pending Transactions
              </h3>
              <div className="bg-white rounded-[16px] shadow-sm border border-[#EDEDED] overflow-hidden">
                {TRANSACTIONS.filter((t) => t.status === "PENDING").map(
                  (item, idx, arr) => (
                    <InvestmentRow
                      key={item.id}
                      item={item}
                      isLast={idx === arr.length - 1}
                    />
                  ),
                )}
              </div>
            </div>
            <div>
              <h3 className="text-[20px] font-bold text-[#111B22] mb-4">
                Your Transactions
              </h3>
              <div className="bg-white rounded-[16px] shadow-sm border border-[#EDEDED] overflow-hidden">
                {TRANSACTIONS.filter((t) => t.status !== "PENDING").map(
                  (item, idx, arr) => (
                    <InvestmentRow
                      key={item.id}
                      item={item}
                      isLast={idx === arr.length - 1}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE BUTTONS */}
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-white p-4 border-t border-[#EDEDED] flex flex-col gap-3 z-20">
          <Button
            onClick={() => setIsRedeemOpen(true)}
            block
            className="!h-[54px] !text-[20px] font-semibold border border-[#E3E3E3] shadow-none rounded-xl !bg-white !text-[#111B22] hover:!border-gray-400"
          >
            Redeem Investment
          </Button>
          <Button
            onClick={() => router.push("/new-investment")}
            block
            className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
          >
            New Investment
          </Button>
        </div>

        {/* MODAL */}
        {isMobile ? (
          <Drawer
            placement="bottom"
            open={isRedeemOpen}
            onClose={() => setIsRedeemOpen(false)}
            height="auto"
            styles={{
              body: { padding: "24px", borderRadius: "24px 24px 0 0" },
            }}
            closeIcon={<CloseCircle size={24} color="#707175" />}
            title={null}
          >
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
            width={440}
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
