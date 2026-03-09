"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, ConfigProvider, DatePicker } from "antd";
import { Toaster, toast } from "react-hot-toast";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";

// --- Icons (Inline SVGs) ---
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

// --- Step 1: PAN & DOB ---
const PanDobStep = ({ data, updateData }) => {
  const handleDobChange = (value) => {
    let digits = value.replace(/\D/g, "");

    // ---- DAY validation (01–31) ----
    if (digits.length >= 1) {
      let d1 = digits[0];

      if (parseInt(d1) > 3) return; // first digit can't be >3
    }

    if (digits.length >= 2) {
      let day = parseInt(digits.slice(0, 2));
      if (day === 0 || day > 31) return;
    }

    // ---- MONTH validation (01–12) ----
    if (digits.length >= 3) {
      let m1 = digits[2];
      if (parseInt(m1) > 1) return;
    }

    if (digits.length >= 4) {
      let month = parseInt(digits.slice(2, 4));
      if (month === 0 || month > 12) return;
    }

    // ---- YEAR limit ----
    if (digits.length > 8) digits = digits.slice(0, 8);

    // ---- FORMAT DD-MM-YYYY ----
    if (digits.length > 2) digits = digits.slice(0, 2) + "-" + digits.slice(2);
    if (digits.length > 5) digits = digits.slice(0, 5) + "-" + digits.slice(5);

    updateData({ dob: digits });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Title Section */}
      <div className="flex flex-col gap-2">
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px]">
          Check your KYC status
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          Please enter 10 digit PAN number
        </p>
      </div>

      {/* Input Fields */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-[#454E63]">
            PAN number
          </label>
          <Input
            placeholder="Please enter your PAN number"
            size="large"
            value={data.pan}
            onChange={(e) => updateData({ pan: e.target.value.toUpperCase() })}
            maxLength={10}
            className="!h-[45px] !rounded-lg border-[1px] !border-[#949494]/50 font-medium text-[#707175] focus:!border-[#111B22] hover:!border-[#111B22] placeholder:text-[#707175]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-semibold text-[#454E63]">
            Date of birth
          </label>
          <Input
            placeholder="DD-MM-YYYY"
            size="large"
            maxLength={10}
            value={data.dob}
            onChange={(e) => handleDobChange(e.target.value)}
            className="!h-[45px] !rounded-lg border-[1px] !border-[#949494]/50 font-medium text-[#707175] focus:!border-[#111B22] hover:!border-[#111B22] placeholder:text-[#707175]"
          />
        </div>
      </div>
    </div>
  );
};

// --- Step 2: KYC Status Check ---
const KycStatusStep = ({ status, userName }) => {
  const isVerified = status === "verified";

  return (
    <div className="flex flex-col h-full pt-2 text-center animate-in fade-in zoom-in-95 duration-300">
      {/* 1. Heading Top */}
      <div className="flex flex-col gap-2 mb-6 items-start">
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px]">
          KYC status
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          Verify if KYC details and status before we proceed.
        </p>
      </div>

      {/* 2. User Name Middle (Prominent) */}
      {/* {userName && ( */}
      <div className="flex flex-col items-center gap-1  items-center mt-4">
        <h3 className="text-[16px] font-semibold text-[#454E63]">
          {"john_doe"}
        </h3>
        <p className="text-[12px] font-medium text-[#32323E] ">
          {"UP2H3H4UW7S"}
        </p>
      </div>
      {/* )} */}

      {/* 3. Large SVG (Center Visual) */}
      <div className="flex-1 flex items-center justify-center w-full ">
        <img
          src={isVerified ? "/assets/kyc/kyc-1.svg" : "/assets/kyc/kyc-2.svg"}
          alt={isVerified ? "Verified" : "Pending"}
          className="w-56 h-56 object-contain"
        />
      </div>

      {/* 4. Status Text (After Icon) */}
      <div className="mt-auto ">
        <h2
          className={`text-[20px] font-semibold mb-2 ${
            isVerified ? "text-[#02BA5D]" : "text-[#F8BA01]"
          }`}
        >
          {isVerified ? "You are KYC verified" : "Your KYC setup is pending"}
        </h2>
      </div>
    </div>
  );
};

// --- Step 3: Email Input ---
const EmailStep = ({ data, updateData }) => {
  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-right-8 duration-300">
      <div>
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px] mb-2">
          Email Verification
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[20px]">
          Please enter your email address to continue setting up your account.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-semibold text-[#454E63]">
          Email Address
        </label>
        <Input
          placeholder="john@example.com"
          size="large"
          type="email"
          value={data.email}
          onChange={(e) => updateData({ email: e.target.value })}
          className="!h-[45px] rounded-lg border-[1px] border-[#949494]/50 font-medium text-[#111B22]"
        />
      </div>
    </div>
  );
};

// --- Step 4: OTP Verification ---
const OtpStep = ({ data, updateData, onResend, onBack }) => {
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div className="flex flex-col gap-8 animate-in slide-in-from-right-8 duration-300">
      <div className="flex flex-col gap-2">
        <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px]">
          Enter OTP
        </h2>
        <p className="text-[14px] font-medium text-[#707175] leading-[17px]">
          We have sent a verification code to your email
        </p>
        <button
          onClick={onBack}
          className="text-[#324CEA] text-[14px] font-medium underline self-start hover:opacity-80 transition-opacity"
        >
          Change email
        </button>
      </div>

      <div className="flex flex-col gap-8 items-center w-full">
        {/* Center the OTP input */}
        <div className="w-full flex justify-center">
          <Input.OTP
            length={6}
            size="large"
            inputMode="numeric"
            value={data.otp}
            onChange={(val) => updateData({ otp: val })}
            className="custom-otp-input"
          />
        </div>

        <div className="flex flex-col items-center gap-1">
          <p className="text-[14px] font-medium text-[#707175]">
            Didn't get the Code?
          </p>
          .
          <button
            onClick={() => {
              setTimer(30);
              onResend();
            }}
            disabled={timer > 0}
            className={`font-medium underline text-[16px] ${
              timer > 0
                ? "text-gray-400 cursor-not-allowed"
                : "text-[#324CEA] hover:text-blue-700"
            }`}
          >
            Resend code{" "}
            {timer > 0 && `(0:${timer.toString().padStart(2, "0")}s)`}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Security Banner Component ---
const SecurityBanner = () => (
  <div className="bg-[#E2E7FF] border border-[#DAE0FF] rounded-2xl p-4 flex items-center justify-between relative overflow-hidden mt-6 h-[125px] mx-2">
    {/* Background Vectors simulation using gradients */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#E2E7FF] to-[#DAE0FF] opacity-10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 "></div>

    <div className="flex flex-col gap-2 z-10 max-w-[78%] ">
      <div className="flex items-center gap-2">
        <h3 className="text-[16px] font-semibold text-[#111B22] leading-[20px]">
          Your Information Stays Secure
        </h3>
      </div>
      <p className="text-[14px] font-medium text-[#535353] leading-[17px]">
        We are AMFI-registered and committed to safeguarding your data with the
        highest compliance measures.
      </p>
    </div>

    {/* Icon on Right Side */}
    <div className="shrink-0 z-10 relative">
      <img
        src="/assets/kyc/Logo.svg"
        alt="Security Shield"
        className="w-[110px] h-auto object-contain transform  opacity-90 translate-x-4 translate-y-2"
      />
    </div>
  </div>
);

// --- Main Controller ---

export default function AccountSetup() {
  const userName = "John Doe";

  const [step, setStep] = useState("pan_dob");
  const [loading, setLoading] = useState(false);
  const [kycStatus, setKycStatus] = useState(null);

  const [formData, setFormData] = useState({
    pan: "",
    dob: "",
    email: "",
    otp: "",
  });

  const updateFormData = (newData) =>
    setFormData((prev) => ({ ...prev, ...newData }));

  const handlePanProceed = () => {
    if (!formData.pan || !formData.dob) return;
    setLoading(true);

    // Simulate API Check
    setTimeout(() => {
      setLoading(false);
      const isVerified = formData.pan.includes("VERIFIED");
      setKycStatus(isVerified ? "verified" : "pending");
      setStep("status_check");
    }, 1000);
  };

  const handleStatusAction = () => {
    if (kycStatus === "verified") {
      toast.success("Redirecting to Investor Profile...");
      router.push("/investorprofile");
    } else {
      setStep("email_input");
    }
  };

  const handleEmailSubmit = () => {
    if (!formData.email.includes("@")) {
      toast.error("Invalid email address");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`OTP sent to ${formData.email}`);
      setStep("email_otp");
    }, 800);
  };

  const handleOtpVerify = () => {
    if (formData.otp.length !== 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Email Verified! Proceeding to KYC.");
    }, 1000);
    router.push("/kyc");
  };

  const handleBack = () => {
    if (step === "pan_dob") router.push("/onboarding");
    if (step === "status_check") setStep("pan_dob");
    if (step === "email_input") setStep("status_check");
    if (step === "email_otp") setStep("email_input");
  };

  // Helpers
  const isFirstStep = step === "pan_dob";
  const getButtonText = () => {
    if (loading) return "Processing...";
    if (step === "pan_dob") return "Proceed";
    if (step === "status_check")
      return kycStatus === "verified" ? "Continue to Profile" : "Proceed";
    if (step === "email_input") return "Verify email";
    if (step === "email_otp") return "Continue";
    return "Next";
  };

  const isButtonDisabled = () => {
    if (loading) return true;
    if (step === "pan_dob") return !formData.pan || !formData.dob;
    if (step === "email_input") return !formData.email;
    if (step === "email_otp") return formData.otp.length !== 6;
    return false;
  };

  const handleMainAction = () => {
    if (step === "pan_dob") handlePanProceed();
    else if (step === "status_check") handleStatusAction();
    else if (step === "email_input") handleEmailSubmit();
    else if (step === "email_otp") handleOtpVerify();
  };

  const router = useRouter();

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#111B22", fontFamily: "inherit" },
        components: {
          Input: {
            activeBorderColor: "#111B22",
            hoverBorderColor: "#111B22",
            controlHeight: 45,
            borderRadius: 8,
          },
          Button: {
            colorPrimary: "#111B22",
            borderRadius: 12,
            controlHeight: 49,
          },
          DatePicker: {
            activeBorderColor: "#111B22",
            hoverBorderColor: "#111B22",
            borderRadius: 8,
            controlHeight: 45,
          },
        },
      }}
    >
      <Toaster position="top-center" />
      {/* MAIN CONTAINER */}
      <div className="flex flex-col h-dvh w-full md:h-auto md:min-h-screen md:items-center md:justify-center bg-white md:bg-[#DDDDDD] font-sans   overflow-hidden md:overflow-visible fixed inset-0 md:static">
        {/* CARD CONTAINER */}
        <div
          className={`flex flex-col h-full w-full relative md:flex-none md:w-[512px] md:h-[85vh] md:bg-[#F4F4F4] md:rounded-[20px] md:shadow-lg md:overflow-hidden`}
        >
          {/* HEADER */}
          <div className="shrink-0 z-20 w-full h-[64px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
            {/* {step !== "pan_dob" && step !== "status_check" && ( */}
            <button
              onClick={handleBack}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft2 size={24} />
            </button>
            {/* )} */}
            <span className="text-[16px] font-medium text-[#454E63]">
              Account Setup
            </span>
          </div>

          {/* CONTENT AREA */}
          <div className="flex-1 overflow-y-auto bg-[#F4F4F4] md:bg-transparent relative">
            <div className="p-4 md:px-8 md:py-6">
              {/* Main White Card for Form */}
              <div className="bg-white rounded-[16px] px-6 py-6  min-h-[240px] mb-6 m-2">
                {step === "pan_dob" && (
                  <PanDobStep data={formData} updateData={updateFormData} />
                )}
                {step === "status_check" && (
                  <KycStatusStep status={kycStatus} />
                )}
                {step === "email_input" && (
                  <EmailStep data={formData} updateData={updateFormData} />
                )}
                {step === "email_otp" && (
                  <OtpStep
                    data={formData}
                    updateData={updateFormData}
                    onResend={() => toast.success("OTP Resent!")}
                    onBack={() => setStep("email_input")}
                  />
                )}
              </div>

              {isFirstStep && <SecurityBanner />}
            </div>
          </div>

          {/* FIXED FOOTER */}
          <div className="shrink-0 w-full bg-white p-4 pb-10 md:px-6 md:py-4 flex flex-col items-center justify-center z-30 shadow-[0_-5px_56px_rgba(0,0,0,0.05)] md:shadow-none gap-3">
            <Button
              type="primary"
              onClick={handleMainAction}
              loading={loading}
              disabled={isButtonDisabled()}
              block
              className={`!h-[50px] text-[18px]! font-semibold! border-none shadow-none! rounded-xl! ${
                !isButtonDisabled()
                  ? "!bg-[#111B22] text-[#F9F9F9] hover:!bg-[#2C343B]"
                  : "!bg-[#C3C3C3] !text-[#EEEEEE] cursor-not-allowed hover:!bg-[#C3C3C3]"
              }`}
            >
              {getButtonText()}
            </Button>

            {isFirstStep && (
              <p className="text-[12px] text-[#6C6C6C] font-medium text-center px-4 leading-[16px] w-[68%]">
                By clicking proceed, you give Simplus permission to download
                your KYC record.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Helper CSS */}
      <style jsx global>{`
        .ant-picker-input > input {
          font-weight: 500;
          font-size: 16px;
          color: #111b22;
        }
        .ant-picker-input > input::placeholder {
          color: rgba(69, 78, 99, 0.5);
          font-weight: 500;
        }
        .ant-input {
          font-weight: 500;
          font-size: 16px;
          color: #111b22;
        }
        .ant-input::placeholder {
          color: #707175;
          font-weight: 500;
        }
      `}</style>
    </ConfigProvider>
  );
}
