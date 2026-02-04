"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, ConfigProvider } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

// --- MOCK API (Replace with your actual imports) ---
const clientApi = {
  get: (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulating fetch - Return null or empty object to test "manual entry" flow
        // Return filled object to test "pre-filled" flow
        resolve({
          data: {
            success: true,
            data: {
              accountHolderName: "",
              accountNumber: "",
              ifscCode: "",
              // These might be null initially
              branchName: "",
              address: "",
            },
          },
        });
      }, 800);
    });
  },
  verifyIfsc: (ifsc) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock response for IFSC verification (Step 1 -> Step 2)
        resolve({
          data: {
            success: true,
            data: {
              branchName: "Lorem ipsum dolor sit amet consectetur.",
              address:
                "Lorem ipsum dolor sit amet consectetur. Ac diam neque consequat sed donec urna ac quam.",
            },
          },
        });
      }, 1000);
    });
  },
  post: (url, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Saving Bank Details...", data);
        resolve({ data: { success: true } });
      }, 800);
    });
  },
};

const handleApiError = (err) => {
  console.error("API Error:", err);
  const msg = err?.response?.data?.message || "Something went wrong";
  toast.error(msg);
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

const WarningIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" />
    <path d="M12 8V12" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M12 16H12.01"
      stroke="#EF4444"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// --- Components ---

const ErrorMsg = ({ msg }) => {
  if (!msg) return null;
  return (
    <div className="flex items-center gap-1.5 mt-1.5 animate-in slide-in-from-top-1 fade-in duration-200">
      <WarningIcon />
      <span className="text-[#EF4444] text-[12px] font-medium leading-none">
        {msg}
      </span>
    </div>
  );
};

// --- Step 1: Input Details ---
const BankDetailsInput = ({ data, updateData, errors }) => (
  <div className="flex flex-col gap-7 pb-2">
    <div>
      <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
        Bank Account
      </h2>
      <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
        Connect your bank account for seamless deposits, withdrawals, and SIP
        payments.
      </p>
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Name of the Account Holder
      </label>
      <Input
        placeholder="Account Holder's name"
        size="large"
        type="text"
        value={data.accountHolderName}
        onChange={(e) =>
          updateData({
            accountHolderName: e.target.value.replace(/[0-9]/g, ""),
          })
        }
        status={errors.accountHolderName ? "error" : ""}
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
      />

      <ErrorMsg msg={errors.accountHolderName} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        Account Number
      </label>
      <Input
        placeholder="Account Number"
        size="large"
        type="number" // Optional: restrict to numbers
        value={data.accountNumber}
        onChange={(e) => updateData({ accountNumber: e.target.value })}
        status={errors.accountNumber ? "error" : ""}
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50"
      />
      <ErrorMsg msg={errors.accountNumber} />
    </div>

    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#454E63]">
        IFSC code
      </label>
      <Input
        placeholder="IFSC code"
        size="large"
        value={data.ifscCode}
        onChange={(e) => updateData({ ifscCode: e.target.value.toUpperCase() })}
        status={errors.ifscCode ? "error" : ""}
        className="h-[45px] rounded-lg border-[#949494] border-opacity-50 uppercase"
        maxLength={11}
      />
      <ErrorMsg msg={errors.ifscCode} />
    </div>
  </div>
);

// --- Step 2: Verification/Branch Details ---
const BankBranchDetails = ({ data }) => (
  <div className="flex flex-col gap-7 pb-2">
    <div>
      <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
        Bank Branch Details
      </h2>
      <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
        Verify and confirm your bank name and address
      </p>
    </div>

    {/* Read-only Display Fields */}
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1 border-b border-[#EBEBF0] pb-3">
        <span className="text-[14px] font-medium text-[#454E63]">
          Branch name
        </span>
        <span className="text-[16px] font-semibold text-[#111B22]">
          {data.branchName || "Fetching branch details..."}
        </span>
      </div>

      <div className="flex flex-col gap-1 border-b border-[#EBEBF0] pb-3">
        <span className="text-[14px] font-medium text-[#454E63]">Address</span>
        <span className="text-[16px] font-semibold text-[#111B22] leading-[22px]">
          {data.address || "Fetching address..."}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-[14px] font-medium text-[#454E63]">
          Bank Account Number
        </span>
        <span className="text-[16px] font-semibold text-[#111B22]">
          {data.accountNumber}
        </span>
      </div>
    </div>
  </div>
);

// --- Main Page Component ---
export default function BankAccountPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 2; // Step 1: Input, Step 2: Confirm
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    accountHolderName: "",
    accountNumber: "",
    ifscCode: "",
    branchName: "",
    address: "",
  });

  // --- 1. Load Data on Mount ---
  useEffect(() => {
    const fetchBankData = async () => {
      try {
        const res = await clientApi.get("/user/bank-details");
        if (res.data && res.data.data) {
          const apiData = res.data.data;
          // Only update if we actually got meaningful data back
          if (apiData.accountNumber && apiData.ifscCode && apiData.branchName) {
            setFormData((prev) => ({ ...prev, ...apiData }));
            // If data exists, we might want to start at step 2?
            // Or stick to step 1 so they can edit. Sticking to Step 1 for now based on 'manual entry' req.
          }
        }
      } catch (err) {
        console.error("Failed to fetch bank data", err);
      }
    };
    fetchBankData();
  }, []);

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newData).forEach((key) => delete newErrors[key]);
      return newErrors;
    });
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.accountHolderName.trim())
      newErrors.accountHolderName = "Account Holder Name is required";
    if (!formData.accountNumber.trim())
      newErrors.accountNumber = "Account Number is required";
    if (!formData.ifscCode.trim()) newErrors.ifscCode = "IFSC Code is required";
    // Simple IFSC regex check (optional)
    else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode))
      newErrors.ifscCode = "Invalid IFSC Code format";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    return true;
  };

  const handleNext = async () => {
    // --- Step 1: Verify IFSC & Proceed ---
    if (step === 1) {
      if (!validateStep1()) return;

      setLoading(true);
      try {
        // 1. Verify IFSC API Call
        const res = await clientApi.verifyIfsc(formData.ifscCode);
        if (res.data && res.data.success) {
          // 2. Update state with the fetched Branch Details
          updateFormData({
            branchName: res.data.data.branchName,
            address: res.data.data.address,
          });
          // 3. Move to Step 2
          setStep(2);
          const contentDiv = document.getElementById("bank-scroll-container");
          if (contentDiv) contentDiv.scrollTop = 0;
          window.scrollTo(0, 0);
        } else {
          toast.error("Invalid IFSC Code");
        }
      } catch (err) {
        handleApiError(err);
      } finally {
        setLoading(false);
      }
    }

    // --- Step 2: Confirm & Save ---
    else if (step === 2) {
      setLoading(true);
      try {
        await clientApi.post("/user/bank-details", formData);
        toast.success("Bank Account Connected!");
        // Navigate to Nominee page or Dashboard
        router.push("/new-investment");
      } catch (err) {
        handleApiError(err);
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

  // Progress Bar: 50% for Step 1, 100% for Step 2
  const progressPercent = (step / totalSteps) * 100;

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
        <div className="flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-3xl md:shadow-lg md:overflow-hidden">
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            <div className="absolute bottom-0 left-0 h-1 bg-[#F6F7F8] w-full">
              <div
                className="h-full bg-[#324CEA] transition-all duration-500 ease-in-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <button
              onClick={handleBack}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft2 size={24} />
            </button>
            <span className="text-[16px] font-medium text-[#454E63]">
              Bank Account
            </span>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div
            id="bank-scroll-container"
            className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative"
          >
            <div className="p-4 md:p-8">
              <div className="bg-white rounded-[16px] p-4 md:p-6  min-h-[300px]">
                {step === 1 && (
                  <BankDetailsInput
                    data={formData}
                    updateData={updateFormData}
                    errors={errors}
                  />
                )}
                {step === 2 && <BankBranchDetails data={formData} />}
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-6 flex justify-center items-center z-30">
            <Button
              onClick={handleNext}
              loading={loading}
              block
              className="!h-[54px] !text-[18px] font-semibold border-none! shadow-none! rounded-xl !bg-[#111B22] !text-[#F9F9F9]"
            >
              {step === 1 ? "Proceed" : "Confirm"}
            </Button>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}
