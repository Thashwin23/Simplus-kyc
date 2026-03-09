"use client";
import React, { useState, useEffect, Suspense } from "react";
import { Button, Input, ConfigProvider, Slider } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft2, InfoCircle } from "iconsax-react";
import SimplusLogo from "../components/logo/logo";
import { IndianRupeeIcon } from "lucide-react"; // Ensure installed

// --- CUSTOM ICONS ---
const RupeeIcon = () => (
  <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
    <path
      d="M12.5 3.5H2.5M12.5 1H2.5M2.5 1V6M8.5 6H2.5M8.5 6C8.5 9.5 5.5 11.5 2.5 11.5M2.5 11.5L11.5 17"
      stroke="#707175"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- MOCK API ---
const clientApi = {
  post: (url, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const randomId = Math.floor(100000 + Math.random() * 900000);
        resolve({ data: { success: true, id: `INV_${randomId}` } });
      }, 2000);
    });
  },
};

const LoadingScreen = () => (
  <div className="flex flex-col items-center justify-center h-full p-8 px-0 text-center animate-in fade-in duration-500">
    <div className="relative mb-6">
      <SimplusLogo />
    </div>
    <p className="text-[16px] text-black font-medium max-w-[75%] leading-[20px] ">
      Choosing the right funds for you based on Simplus Investment Philosophy
    </p>
    <div className="w-full max-w-[320px] h-2 bg-[#E3E3E3] rounded-full mt-8 overflow-hidden">
      <div
        className="h-full bg-[#111B22] rounded-full animate-progress"
        style={{ width: "70%" }}
      ></div>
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
);

// --- STEP 1 ---
const InvestmentTermStep = ({ formData, updateData }) => {
  const sections = [
    {
      title: "Short term",
      desc: "Investment period ranging 0-1 Year",
      options: ["Less than 1 Months", "1-3 Months", "6 Months - 1 Year"],
    },
    {
      title: "Medium term",
      desc: "Investment period ranging 3-5 Years",
      options: ["1-3 Years", "3-5 Years"],
    },
    {
      title: "Long term",
      desc: "Investment period ranging 5 Years & Above",
      options: ["5 Years and Above", "ELSS"],
    },
  ];
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] mb-2">
          Investment term
        </h2>
        <p className="text-[14px] text-[#707175]">
          How long would you like to invest for?
        </p>
      </div>
      <div className="flex flex-col gap-8">
        {sections.map((section, idx) => (
          <div key={idx} className="flex flex-col gap-4">
            <div>
              <span className="text-[16px] font-semibold text-[#454E63] block">
                {section.title}
              </span>
              <span className="text-[14px] text-[#707175]">{section.desc}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {section.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => updateData({ duration: opt })}
                  className={`px-5 py-[10px] rounded-lg border text-[14px] transition-all ${formData.duration === opt ? "bg-[#F4F4F4] border-[#111B22] text-[#111B22] font-semibold" : "bg-transparent border-[#E3E3E3] text-[#454E63] hover:border-gray-400"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {idx < sections.length - 1 && (
              <div className="h-[1px] bg-[#EBEBF0] w-full mt-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- STEP 2 ---
const InvestmentDetailsStep = ({ formData, updateData, errors }) => {
  const showRiskSection =
    formData.duration === "5 Years and Above" &&
    formData.investmentType === "Lumpsum";

  const handleRiskAcceptance = (val) => {
    updateData({ riskAccepted: val, riskProfile: val ? 5 : 0 });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] mb-2">
          Investment details
        </h2>
        <p className="text-[14px] text-[#707175]">
          How much would you like to invest?
        </p>
      </div>

      {/* Investment Type */}
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Investment type
        </label>
        <div className="flex gap-3">
          {["Lumpsum", "Monthly SIP"].map((type) => (
            <button
              key={type}
              onClick={() => updateData({ investmentType: type })}
              className={`px-5 py-[10px] rounded-lg border text-[14px] transition-all ${formData.investmentType === type ? "bg-[#F4F4F4] border-[#111B22] text-[#111B22] font-semibold" : "bg-transparent border-[#E3E3E3] text-[#454E63] hover:border-gray-400"}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Investment amount
        </label>
        <Input
          placeholder="Enter Investment amount"
          size="large"
          type="number"
          prefix={<IndianRupeeIcon size={16} variant="Bold" />}
          value={formData.amount}
          onChange={(e) => updateData({ amount: e.target.value })}
          className={`h-[48px] rounded-lg border-[#949494] text-[16px] ${errors.amount ? "border-[#EF4444]" : ""}`}
        />
        {errors.amount && (
          <div className="flex items-center gap-1.5 mt-1 text-[#EF4444]">
            <InfoCircle size={16} variant="Bold" />
            <span className="text-[12px] font-medium">{errors.amount}</span>
          </div>
        )}
      </div>

      {showRiskSection && (
        <div className="flex flex-col gap-4 mt-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="h-[1px] bg-[#EBEBF0] w-full" />
          <div className="flex flex-col gap-3">
            <label className="text-[14px] font-medium text-[#454E63]">
              Can you see your value of MF Portfolio going down temporarily
              below your capital investment?
            </label>
            <div className="flex gap-3">
              {[true, false].map((val) => (
                <button
                  key={val.toString()}
                  onClick={() => handleRiskAcceptance(val)}
                  className={`px-5 py-[10px] rounded-lg border text-[14px] min-w-[80px] ${formData.riskAccepted === val ? "bg-[#F4F4F4] border-[#111B22] text-[#111B22] font-semibold" : "bg-transparent border-[#E3E3E3] text-[#454E63]"}`}
                >
                  {val ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </div>
          {formData.riskAccepted && (
            <div className="flex flex-col gap-2 bg-[#F9F9F9] p-4 rounded-xl border border-[#EDEDED]">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[12px] font-semibold text-[#454E63]">
                  Risk Appetite
                </span>
                <span className="text-[14px] font-bold text-[#111B22]">
                  {formData.riskProfile}%
                </span>
              </div>
              <Slider
                min={5}
                max={50}
                step={5}
                value={formData.riskProfile}
                onChange={(val) => updateData({ riskProfile: val })}
                tooltip={{ open: false }}
                marks={{ 5: "5%", 25: "25%", 50: "50%" }}
                styles={{
                  track: { backgroundColor: "#111B22" },
                  handle: { borderColor: "#111B22", backgroundColor: "#fff" },
                  rail: { backgroundColor: "#E3E3E3" },
                }}
              />
              <p className="text-[10px] text-[#707175] mt-4">
                Percentage of investment you are willing to risk (Max 50%)
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const NewInvestmentContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [navSource, setNavSource] = useState(null);

  const [formData, setFormData] = useState({
    duration: "",
    investmentType: "",
    amount: "",
    existingId: null,
    riskAccepted: null,
    riskProfile: 0,
  });

  // Detect navigation source
  useEffect(() => {
    const source = sessionStorage.getItem("navSource");
    if (source) {
      setNavSource(source);
      // sessionStorage.removeItem("navSource");
    }
  }, []);

  // Existing id logic
  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormData((prev) => ({
        ...prev,
        existingId: id,
        amount: "125000",
        duration: "6 Months - 1 Year",
        investmentType: "Lumpsum",
      }));
      setStep(2);
    }
  }, [searchParams]);

  const updateFormData = (newData) => {
    setFormData((prev) => {
      const updated = { ...prev, ...newData };
      if (newData.amount !== undefined || newData.investmentType !== undefined)
        validateAmount(updated.amount, updated.investmentType);
      return updated;
    });
  };

  const validateAmount = (amount, type) => {
    const numVal = parseInt(amount);
    let newError = null;
    if (amount) {
      if (numVal % 100 !== 0) newError = "Amount must be in multiples of 100";
      else if (type === "Monthly SIP" && numVal < 25000)
        newError = "Minimum SIP amount is ₹25,000";
    }
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (newError) newErrors.amount = newError;
      else delete newErrors.amount;
      return newErrors;
    });
  };

  const handleNext = async () => {
    if (step === 1) {
      if (!formData.duration) return toast.error("Please select a term");
      setStep(2);
    } else {
      if (!formData.investmentType)
        return toast.error("Select Investment Type");
      if (!formData.amount) return setErrors({ amount: "Amount is required" });
      if (errors.amount) return;

      if (
        formData.duration === "5 Years and Above" &&
        formData.investmentType === "Lumpsum" &&
        formData.riskAccepted === null
      )
        return toast.error("Please answer the risk assessment question");

      setLoading(true);
      const res = await clientApi.post("/new-investment", formData);
      router.push(
        `/new-investment/${res.data.id}?risk=${formData.riskProfile}&type=${formData.investmentType}`,
      );
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else if (navSource === "transactions") {
      router.push("/dashboard/transactions");
    }
  };

  const showBackButton =
    !loading && (step > 1 || (step === 1 && navSource === "transactions"));

  return (
    <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
      <div className="flex flex-col h-full w-full relative md:flex-none md:w-full md:max-w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
        {/* HEADER */}
        <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
          <div className="absolute bottom-0 left-0 w-full h-1 bg-[#F6F7F8]">
            <div
              className="h-full bg-[#324CEA] transition-all duration-300"
              style={{ width: `${step === 1 ? 50 : 100}%` }}
            />
          </div>

          {showBackButton && (
            <button
              onClick={handleBack}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-1"
            >
              <ArrowLeft2 size={24} color="black" />
            </button>
          )}

          <span className="text-[16px] font-medium text-[#454E63]">
            New Investment
          </span>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
          {loading ? (
            <LoadingScreen />
          ) : (
            <div className="p-4 md:p-8 pb-28 md:pb-8">
              <div className="bg-white rounded-[16px] p-4 md:p-6 shadow-none min-h-[400px]">
                {step === 1 ? (
                  <InvestmentTermStep
                    formData={formData}
                    updateData={updateFormData}
                  />
                ) : (
                  <InvestmentDetailsStep
                    formData={formData}
                    updateData={updateFormData}
                    errors={errors}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        {!loading && (
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center justify-center z-30 border-t border-gray-100 md:border-none">
            <Button
              onClick={handleNext}
              block
              className="!h-[54px] !text-[20px] font-semibold border-none shadow-none rounded-xl! !bg-[#111B22] !text-[#F9F9F9]"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default function NewInvestmentPage() {
  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
        components: {
          Input: { activeBorderColor: "#111B22", hoverBorderColor: "#111B22" },
          Button: {
            colorPrimary: "#111B22",
            borderRadius: 12,
            controlHeight: 42,
          },
          Slider: {
            handleColor: "#111B22",
            handleActiveColor: "#111B22",
            trackBg: "#111B22",
            trackHoverBg: "#111B22",
            dotActiveBorderColor: "#111B22",
          },
        },
      }}
    >
      <Suspense fallback={<div>Loading...</div>}>
        <NewInvestmentContent />
      </Suspense>
    </ConfigProvider>
  );
}
