"use client";
import React, { useState, useEffect } from "react";
import { Button, ConfigProvider, Drawer, Modal, Input } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ArrowLeft2, Edit, CloseCircle } from "iconsax-react";

// --- MOCK DATA ---
const PENDING_DATA = [
  {
    id: "P1",
    date: "12-01-2026",
    term: "Short term investment",
    duration: "6 Months",
    amount: 25000,
    type: "Redemption", // Red
  },
  {
    id: "P2",
    date: "03-01-2026",
    term: "Short term investment",
    duration: "6 Months",
    amount: 25000,
    type: "Purchase", // Green
  },
];

const YOUR_INVESTMENTS_DATA = [
  {
    id: "Y1",
    date: "12-01-2026",
    term: "Short term investment",
    duration: "6 Months",
    amount: 25000,
    type: "Redemption",
  },
  {
    id: "Y2",
    date: "03-12-2025",
    term: "Short term investment",
    duration: "6 Months",
    amount: 25000,
    type: "Purchase",
  },
];

const MOCK_BREAKDOWN = {
  indian: [
    {
      name: "Nifty 50 Index Fund",
      id: "000000012146438X",
      percent: 20,
      val: 25000,
    },
    {
      name: "Nifty 100 Equal Weight Index Fund",
      id: "000000012146438X",
      percent: 20,
      val: 25000,
    },
    {
      name: "Nifty Next 50 Index Fund",
      id: "000000012146438X",
      percent: 20,
      val: 25000,
    },
  ],
  intl: [
    { name: "Intl Fund", id: "000000012146438X", percent: 70, val: 50000 },
  ],
};

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);

// --- COMPONENT: REDEMPTION FORM ---
const RedemptionFormContent = ({ onClose, initialValue }) => {
  const [amount, setAmount] = useState(initialValue || "");

  const handleSubmit = () => {
    if (!amount) return toast.error("Please enter an amount");
    toast.success("Redemption Request Initiated");
    onClose();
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

// --- MAIN PAGE COMPONENT ---
export default function InvestmentsPage() {
  const router = useRouter();
  const [view, setView] = useState("LIST"); // LIST | DETAIL
  const [selectedItem, setSelectedItem] = useState(null);
  const [isRedeemOpen, setIsRedeemOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setView("DETAIL");
  };

  const handleBack = () => {
    if (view === "DETAIL") {
      setView("LIST");
      setSelectedItem(null);
    } else {
      router.back();
    }
  };

  const openRedeem = (e) => {
    if (e) e.stopPropagation();
    setIsRedeemOpen(true);
  };

  // --- RENDERERS ---

  // 1. LIST ROW ITEM
  const InvestmentRow = ({ item, isLast }) => (
    <div
      onClick={() => handleItemClick(item)}
      className={`p-5 flex justify-between items-start cursor-pointer hover:bg-gray-50 transition-colors ${
        !isLast ? "border-b border-[#F0F0F0]" : ""
      }`}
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
          className={`text-[12px] font-medium ${
            item.type === "Purchase" ? "text-[#00B050]" : "text-[#FF383C]"
          }`}
        >
          {item.type}
        </span>
      </div>
    </div>
  );

  // 2. DETAIL VIEW
  const DetailView = () => {
    if (!selectedItem) return null;
    const isRedemption = selectedItem.type === "Redemption";

    return (
      <div className="w-full max-w-xl mx-auto pt-6 md:pt-10 px-4 md:px-0 pb-20">
        {/* Detail Card */}
        <div className="bg-white rounded-[16px] p-5 md:p-6 shadow-sm border border-[#EDEDED]">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-[20px] font-bold text-[#111B22] mb-1">
              {selectedItem.date}
            </h2>
            <p className="text-[14px] text-[#707175]">
              {selectedItem.term} • {selectedItem.duration}
            </p>
          </div>

          {/* Breakdown Lists */}
          {["INDIAN EQUITY", "INTERNATIONAL EQUITY"].map((catTitle, idx) => (
            <div key={idx} className="mb-6">
              <span className="text-[12px] font-bold text-[#111B22] uppercase tracking-wide mb-3 block">
                {catTitle}
              </span>
              <div className="flex flex-col border border-[#E3E3E3] rounded-xl overflow-hidden">
                {(idx === 0 ? MOCK_BREAKDOWN.indian : MOCK_BREAKDOWN.intl).map(
                  (fund, fIdx, arr) => (
                    <div
                      key={fIdx}
                      className={`flex justify-between items-start p-3 bg-white ${
                        fIdx !== arr.length - 1
                          ? "border-b border-[#E3E3E3]"
                          : ""
                      }`}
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
                  ),
                )}
              </div>
            </div>
          ))}

          {/* Total Amount Footer */}
          <div
            className={`mt-2 flex items-center justify-between p-4 rounded-xl border ${
              isRedemption
                ? "bg-[#FFE5E5] border-[#FFCDCD]" // Red for Redemption
                : "bg-[#D7F1DC] border-[#C1EAC5]" // Green for Purchase
            }`}
          >
            <span className="text-[16px] font-medium text-[#111B22]">
              Total Amount
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`text-[18px] font-bold ${
                  isRedemption ? "text-[#D32F2F]" : "text-[#008F28]"
                }`}
              >
                {formatCurrency(125000)}
              </span>
              {/* Show Edit ONLY if Redemption */}
              {isRedemption && (
                <button
                  onClick={openRedeem}
                  className="p-1 hover:bg-black/5 rounded-full transition"
                >
                  <Edit size={20} color="#454E63" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Optional Action Button for Detail View */}
        <div className="mt-8">
          <Button
            onClick={handleBack}
            block
            className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
          >
            Next
          </Button>
        </div>
      </div>
    );
  };

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
        components: {
          Button: { borderRadius: 12, controlHeight: 42 },
          Input: { activeBorderColor: "#111B22", hoverBorderColor: "#111B22" },
        },
      }}
    >
      <div className="min-h-screen bg-[#F4F4F4] font-sans pb-10">
        {/* HEADER (Sticky or Static based on pref) */}
        <div className="bg-white border-b border-[#E3E3E3] h-[64px] flex items-center justify-center sticky top-0 z-10 px-4">
          {view === "DETAIL" && (
            <button
              onClick={handleBack}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft2 size={24} color="#111B22" />
            </button>
          )}
          <span className="text-[16px] font-bold text-[#111B22]">
            {view === "LIST"
              ? "Investments" // Or "Your Investments" based on header pref
              : selectedItem?.type === "Redemption"
                ? "Confirm Redemption" // Title changes based on context
                : "Your Investments"}
          </span>
        </div>

        {/* CONTENT AREA */}
        <div className="w-full max-w-5xl mx-auto px-4 md:px-6">
          {view === "LIST" ? (
            <div className="flex flex-col gap-8 pt-8 pb-32">
              {/* Pending Section */}
              <div>
                <h3 className="text-[20px] font-bold text-[#111B22] mb-4">
                  Pending Investments
                </h3>
                <div className="bg-white rounded-[16px] shadow-sm border border-[#EDEDED] overflow-hidden">
                  {PENDING_DATA.map((item, idx) => (
                    <InvestmentRow
                      key={item.id}
                      item={item}
                      isLast={idx === PENDING_DATA.length - 1}
                    />
                  ))}
                </div>
              </div>

              {/* Your Investments Section */}
              <div>
                <h3 className="text-[20px] font-bold text-[#111B22] mb-4">
                  Your Investments
                </h3>
                <div className="bg-white rounded-[16px] shadow-sm border border-[#EDEDED] overflow-hidden">
                  {YOUR_INVESTMENTS_DATA.map((item, idx) => (
                    <InvestmentRow
                      key={item.id}
                      item={item}
                      isLast={idx === YOUR_INVESTMENTS_DATA.length - 1}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons (Sticky Bottom on Mobile, or Static on Desktop) */}
              <div className="fixed bottom-0 left-0 w-full bg-white p-4 border-t border-[#EDEDED] md:static md:bg-transparent md:border-none md:p-0 md:mt-4 flex flex-col md:flex-row gap-3 z-20">
                <Button
                  onClick={openRedeem}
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
            </div>
          ) : (
            <DetailView />
          )}
        </div>

        {/* --- REDEMPTION MODAL / DRAWER --- */}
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
            <RedemptionFormContent onClose={() => setIsRedeemOpen(false)} />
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
            <RedemptionFormContent onClose={() => setIsRedeemOpen(false)} />
          </Modal>
        )}
      </div>
    </ConfigProvider>
  );
}
