"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, ConfigProvider } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ArrowDown2, InfoCircle } from "iconsax-react"; // Using ArrowDown2 for accordion

// --- MOCK API ---
const clientApi = {
  post: (url, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Saving Investment Data...", data);
        resolve({ data: { success: true } });
      }, 800);
    });
  },
};

// --- Icons ---
const ArrowLeft2 = ({ size = 24, color = "#111B22" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 19.92L8.47997 13.4C7.70997 12.63 7.70997 11.37 8.47997 10.6L15 4.07996"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RupeeIcon = () => (
  <svg
    width="14"
    height="18"
    viewBox="0 0 14 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.5 3.5H2.5M12.5 1H2.5M2.5 1V6M8.5 6H2.5M8.5 6C8.5 9.5 5.5 11.5 2.5 11.5M2.5 11.5L11.5 17"
      stroke="#707175"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- STEP 1: INVESTMENT TERM (Accordion) ---
const InvestmentTermStep = ({ formData, updateData }) => {
  // State to track which accordion is open. Defaulting to 'short' based on screenshot.
  const [openSection, setOpenSection] = useState("short");

  const sections = [
    {
      id: "short",
      title: "Short term",
      desc: "Investment period ranging 0-1 Year",
      options: ["Less than 6 Months", "6 Months - 1 Year"],
    },
    {
      id: "medium",
      title: "Medium term",
      desc: "Investment period ranging 3-5 Year",
      options: ["1-3 Years", "3-5 Years"],
    },
    {
      id: "long",
      title: "Long term",
      desc: "Investment period ranging 5 Years & Above",
      options: ["5 Years and Above", "ELSS"],
    },
  ];

  const handleOptionSelect = (option) => {
    updateData({ duration: option });
  };

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Investment term
        </h2>
        <p className="text-[14px] text-[#707175]">
          How long would you like to invest for?
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {sections.map((section) => {
          const isOpen = openSection === section.id;
          const isSelected = section.options.includes(formData.duration);

          return (
            <div
              key={section.id}
              className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                isOpen || isSelected
                  ? "border-[#E3E3E3] bg-white"
                  : "border-[#E3E3E3] bg-[#FAFAFA]"
              }`}
            >
              {/* Header (Clickable) */}
              <div
                onClick={() => toggleSection(section.id)}
                className="flex items-start justify-between p-4 cursor-pointer"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[16px] font-semibold text-[#454E63]">
                    {section.title}
                  </span>
                  <span className="text-[12px] text-[#707175]">
                    {section.desc}
                  </span>
                </div>
                <div
                  className={`transform transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <ArrowDown2 size={20} color="#707175" />
                </div>
              </div>

              {/* Body (Options) */}
              <div
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-4 pt-0 flex flex-wrap gap-3">
                  {section.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleOptionSelect(opt)}
                      className={`
                        flex-1 min-w-[140px] py-3 px-2 rounded-lg border text-[14px] font-medium transition-colors
                        ${
                          formData.duration === opt
                            ? "bg-[#111B22] border-[#111B22] text-white"
                            : "bg-white border-[#111B22] text-[#111B22] hover:bg-gray-50"
                        }
                      `}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- STEP 2: INVESTMENT DETAILS ---
const InvestmentDetailsStep = ({ formData, updateData, errors }) => {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Investment details
        </h2>
        <p className="text-[14px] text-[#707175]">
          How much would you like to invest?
        </p>
      </div>

      {/* Investment Type Toggle */}
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Investment type
        </label>
        <div className="flex gap-3">
          {["Lumpsum", "Monthly SIP"].map((type) => (
            <button
              key={type}
              onClick={() => updateData({ investmentType: type })}
              className={`
                px-5 py-[10px] rounded-lg border text-[14px] font-medium transition-all
                ${
                  formData.investmentType === type
                    ? "bg-[#F4F4F4] border-[#111B22] text-[#111B22] font-semibold"
                    : "bg-transparent border-[#E3E3E3] text-[#454E63] hover:border-gray-400"
                }
              `}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Amount Input */}
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Investment amount
        </label>
        <Input
          placeholder="Enter Investment amount"
          size="large"
          type="number"
          prefix={
            <span className="mr-2 mt-1">
              <RupeeIcon />
            </span>
          }
          value={formData.amount}
          onChange={(e) => updateData({ amount: e.target.value })}
          className={`h-[48px] rounded-lg border-[#949494] border-opacity-50 text-[16px] ${
            errors.amount ? "border-[#EF4444] hover:border-[#EF4444]" : ""
          }`}
        />

        {/* Validation/Info Message */}
        {errors.amount ? (
          <div className="flex items-center gap-1.5 mt-1 text-[#EF4444]">
            <InfoCircle size={16} variant="Bold" />
            <span className="text-[12px] font-medium">{errors.amount}</span>
          </div>
        ) : (
          /* Show minimum requirement hint if SIP is selected (example logic) */
          formData.investmentType === "Monthly SIP" && (
            <div className="flex items-center gap-1.5 mt-1 text-[#E05858]">
              <InfoCircle size={16} color="#E05858" />
              <span className="text-[12px] font-medium">
                Minimum SIP amount - ₹25,000
              </span>
            </div>
          )
        )}
      </div>
    </div>
  );
};

// --- MAIN PAGE CONTROLLER ---
export default function NewInvestmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 2; // For now, only 2 pages defined
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    duration: "", // Stores "Less than 6 Months", "1-3 Years", etc.
    investmentType: "Lumpsum", // Default
    amount: "",
  });

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newData).forEach((key) => delete newErrors[key]);
      return newErrors;
    });
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.duration) {
        toast.error("Please select an investment term");
        return false;
      }
    }
    if (step === 2) {
      if (!formData.amount) {
        newErrors.amount = "Amount is required";
      } else if (
        formData.investmentType === "Monthly SIP" &&
        parseInt(formData.amount) < 25000
      ) {
        newErrors.amount = "Minimum SIP amount is ₹25,000";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    return true;
  };

  const handleNext = async () => {
    if (!validateStep()) return;

    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Final Submit
      setLoading(true);
      console.log(formData, "formdata");
      try {
        await clientApi.post("/user/new-investment", formData);
        toast.success("Investment details saved!");
        // Navigate somewhere else, or wait for next 2 pages logic
        // router.push("/onboarding");
      } catch (err) {
        console.error(err);
        toast.error("Failed to save");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
        components: {
          Input: {
            activeBorderColor: "#111B22",
            hoverBorderColor: "#111B22",
            errorHoverBorderColor: "#EF4444",
            errorBorderColor: "#EF4444",
          },
          Button: {
            colorPrimary: "#111B22",
            borderRadius: 12,
            controlHeight: 42,
          },
        },
      }}
    >
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans overflow-hidden md:overflow-visible fixed inset-0 md:static">
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[600px] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            <button
              onClick={handleBack}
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
              <div className="bg-white rounded-[16px] p-4 md:p-6  min-h-[400px]">
                {step === 1 && (
                  <InvestmentTermStep
                    formData={formData}
                    updateData={updateFormData}
                  />
                )}
                {step === 2 && (
                  <InvestmentDetailsStep
                    formData={formData}
                    updateData={updateFormData}
                    errors={errors}
                  />
                )}
              </div>
            </div>
          </div>

          {/* FIXED FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex items-center gap-4 z-30 border-t border-gray-100 md:border-none">
            <Button
              onClick={handleNext}
              loading={loading}
              block
              className="!h-[54px] !text-[18px] font-semibold border-none shadow-none rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
