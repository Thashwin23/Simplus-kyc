"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, ConfigProvider, message } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

// --- Icons ---
const ArrowLeft2 = ({ size = 24, color = "black" }) => (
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

const SimplusLogo = () => (
  <div className="flex items-center justify-center gap-2 mb-10 md:mb-14 mt-2">
    <img
      src="/assets/logo.png"
      alt="Simplus"
      className="h-10 md:h-14 w-auto object-contain"
    />
  </div>
);

// --- Hook for Keyboard ---
const useKeyboardOffset = () => {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;
    const handleViewportChange = () => {
      const heightDiff = window.innerHeight - window.visualViewport.height;
      setIsKeyboardOpen(heightDiff > 150);
    };
    window.visualViewport.addEventListener("resize", handleViewportChange);
    window.visualViewport.addEventListener("scroll", handleViewportChange);
    return () => {
      if (typeof window === "undefined" || !window.visualViewport) return;
      window.visualViewport.removeEventListener("resize", handleViewportChange);
      window.visualViewport.removeEventListener("scroll", handleViewportChange);
    };
  }, []);
  return isKeyboardOpen;
};

// --- Sub-Components (Login Style) ---

// 1. Phone View
const PhoneView = ({ phone, setPhone, onProceed, isLoading }) => {
  const isKeyboardOpen = useKeyboardOffset();

  return (
    <div className="flex flex-col h-full w-full relative">
      <SimplusLogo />

      <div className="flex flex-col px-1">
        <h2 className="text-xl font-semibold text-[#454E63] text-center mb-2">
          Enter your mobile number
        </h2>
        <p className="text-sm text-[#707175] font-medium text-center mb-10 md:mb-12">
          Please enter an Aadhaar linked phone number
        </p>

        <label className="text-base font-medium text-gray-500 mb-1 text-left">
          Phone number
        </label>
        <Input
          id="phone"
          size="large"
          addonBefore="+91"
          placeholder="98765 43210"
          value={phone}
          onChange={(e) => {
            const val = e.target.value.replace(/[^0-9]/g, "");
            if (val.length <= 10) setPhone(val);
          }}
          className="mt-1! h-18! "
          style={{ paddingTop: 14, paddingBottom: 14 }}
          type="tel"
          inputMode="numeric"
        />
      </div>

      <div
        className={`transition-all duration-300 w-full px-1 absolute left-0 ${
          isKeyboardOpen ? "bottom-[40%] md:bottom-12" : "bottom-8 md:bottom-12"
        }`}
      >
        <Button
          type="primary"
          size="large"
          block
          onClick={onProceed}
          loading={isLoading}
          disabled={phone.length !== 10 || isLoading}
          className="h-[49px] text-[18px] font-bold rounded-xl shadow-none"
          style={{
            backgroundColor: phone.length === 10 ? "black" : "#C3C3C3",
            color: phone.length === 10 ? "#fff" : "#EEEEEE",
            border: "none",
          }}
        >
          Proceed
        </Button>
        <div className="text-xs text-[#505050] font-medium text-center mt-4">
          By continuing, I agree to the <br />
          <span className="underline font-bold cursor-pointer">
            Terms & Conditions
          </span>
          <span className="mx-1">&</span>
          <span className="underline font-bold cursor-pointer">
            Privacy Policy
          </span>
        </div>
      </div>
    </div>
  );
};

// 2. OTP View
const OtpView = ({ phone, otp, setOtp, onContinue, onBack, isLoading }) => {
  const isKeyboardOpen = useKeyboardOffset();
  const [timer, setTimer] = useState(23);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* <div className="flex justify-start mb-6 -ml-2">
        <Button
          type="text"
          icon={<ArrowLeft2 size={30} />}
          onClick={onBack}
          className="hover:bg-transparent"
        />
      </div> */}
      <div className="shrink-0 z-20 w-full h-[42px] bg-white flex items-center justify-center border-b border-gray-100 md:border-none relative">
        {/* {step !== "pan_dob" && step !== "status_check" && ( */}
        <button
          // onClick={handleBack}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft2 size={24} />
        </button>
        {/* )} */}
        <span className="text-[16px] font-medium text-[#454E63]">
          Account Setup
        </span>
      </div>

      <div className="flex flex-col gap-8 animate-in slide-in-from-right-8 duration-300">
        <div className="flex flex-col gap-2">
          <h2 className="text-[20px] font-semibold text-[#454E63] leading-[25px]">
            Enter OTP
          </h2>
          <p className="text-sm text-left font-medium text-[#707175] mb-1">
            We have sent a verification code to{" "}
            <span className="font-bold text-black">+91 {phone}</span>
          </p>
          <button
            onClick={onBack}
            className="text-[#324CEA] text-[14px] font-medium underline self-start hover:opacity-80 transition-opacity"
          >
            Change number
          </button>
        </div>

        <div className="flex flex-col gap-8 items-center w-full">
          {/* Center the OTP input */}
          <div className="w-full flex justify-center">
            <Input.OTP
              length={6}
              size="large"
              inputMode="numeric"
              value={otp}
              className="custom-otp-input"
              onChange={setOtp}
            />
          </div>

          <div className="flex flex-col items-center gap-1">
            <p className="text-[14px] font-medium text-[#707175]">
              Didn't get the Code?
            </p>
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

      <div
        className={`transition-all duration-300 w-full px-1 absolute left-0 ${
          isKeyboardOpen
            ? "bottom-[45%] md:bottom-12"
            : "bottom-14 md:bottom-12"
        }`}
      >
        <Button
          type="primary"
          size="large"
          block
          onClick={onContinue}
          loading={isLoading}
          disabled={otp.length !== 6 || isLoading}
          className="h-[50px]! text-[18px]! font-semibold! rounded-xl! shadow-none"
          style={{
            backgroundColor: otp.length === 6 ? "black" : "#C3C3C3",
            color: otp.length === 6 ? "#fff" : "#EEEEEE",
            border: "none",
          }}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

// 3. PIN Setup View (Matches Login Style)
const PinView = ({
  title,
  subtitle,
  pin,
  setPin,
  onNext,
  onBack,
  error,
  isLoading,
  buttonText = "Next",
}) => {
  const isKeyboardOpen = useKeyboardOffset();

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Back Button (Hidden on final login if desired, but good for setup steps) */}
      {onBack && (
        <div className="flex justify-start mb-6 -ml-2">
          <Button
            type="text"
            icon={<ArrowLeft2 size={30} />}
            onClick={onBack}
            className="hover:bg-transparent"
          />
        </div>
      )}

      <div className="flex flex-col px-1 mt-8 md:mt-0">
        <h3 className="text-xl font-semibold text-[#454E63] text-left mb-2">
          {title}
        </h3>
        <p className="text-sm text-left font-medium text-[#707175] mb-10">
          {subtitle}
        </p>

        <Input.OTP
          length={4}
          value={pin}
          onChange={setPin}
          size="large"
          mask="•"
          className="h-14 md:h-16"
          style={{ width: "100%" }}
          autoFocus
        />

        {error && (
          <div className="mt-6 text-red-500 text-xs font-bold animate-pulse flex items-center justify-center gap-1">
            ⚠️ {error}
          </div>
        )}
      </div>

      <div
        className={`transition-all duration-300 w-full px-1 absolute left-0 ${
          isKeyboardOpen
            ? "bottom-[45%] md:bottom-12"
            : "bottom-14 md:bottom-12"
        }`}
      >
        <Button
          type="primary"
          size="large"
          block
          onClick={onNext}
          loading={isLoading}
          disabled={pin.length !== 4 || isLoading}
          className="h-[49px] text-[18px] font-bold rounded-xl shadow-none"
          style={{
            backgroundColor: pin.length === 4 ? "black" : "#C3C3C3",
            color: pin.length === 4 ? "#fff" : "#EEEEEE",
            border: "none",
          }}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

// --- MAIN CONTROLLER ---

export default function SignupFlow() {
  const router = useRouter();
  const [step, setStep] = useState("phone"); // phone -> otp -> setPin -> confirmPin -> finalLogin
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    phone: "",
    otp: "",
    pin: "",
    confirmPin: "",
    loginPin: "",
  });

  const updateForm = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
    if (errorMsg) setErrorMsg("");
  };

  // --- Handlers ---
  const handlePhoneProceed = () => {
    setIsLoading(true);
    // Simulate API
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
      toast.success("OTP Sent!");
    }, 1000);
  };

  const handleOtpContinue = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (formData.otp.length === 6) {
        setStep("setPin");
      } else {
        toast.error("Invalid OTP");
      }
    }, 800);
  };

  const handlePinSetNext = () => {
    setStep("confirmPin");
  };

  const handleConfirmPin = () => {
    if (formData.pin !== formData.confirmPin) {
      setErrorMsg("Passcode does not match");
      updateForm({ confirmPin: "" });
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Account created successfully!");
      setStep("finalLogin");
    }, 1200);
  };

  const handleFinalVerify = () => {
    if (formData.loginPin === formData.pin) {
      toast.success("Logged in!");
      router.push("/onboarding");
    } else {
      setErrorMsg("Incorrect PIN");
      updateForm({ loginPin: "" });
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#000000",
          fontFamily: "inherit",
        },
        components: {
          Input: {
            controlHeight: 64,
            activeBorderColor: "#000000",
            hoverBorderColor: "#000000",
            paddingInline: 16,
            borderRadius: 12,
            colorBgContainer: "#F5F5F5",
          },
          Button: {
            controlHeight: 56,
            borderRadius: 12,
            fontWeight: 700,
          },
        },
      }}
    >
      <Toaster position="top-center" />

      {/* Outer Layout: Matches Login Page (Gray BG, Centered Card) */}
      <div className="flex flex-col h-dvh md:min-h-screen items-center justify-center md:bg-[#F4F4F4] bg-white overflow-hidden">
        {/* Card Container */}
        <div className="flex-1 w-full flex flex-col md:h-auto md:flex-none md:w-[550px] md:min-h-[620px] md:bg-white md:rounded-[20px]  p-6 md:p-10 relative">
          {step === "phone" && (
            <PhoneView
              phone={formData.phone}
              setPhone={(v) => updateForm({ phone: v })}
              onProceed={handlePhoneProceed}
              isLoading={isLoading}
            />
          )}

          {step === "otp" && (
            <OtpView
              phone={formData.phone}
              otp={formData.otp}
              setOtp={(v) => updateForm({ otp: v })}
              onContinue={handleOtpContinue}
              onBack={() => setStep("phone")}
              isLoading={isLoading}
            />
          )}

          {step === "setPin" && (
            <PinView
              title="Setup your Login PIN"
              subtitle="Create a unique four digit passcode"
              pin={formData.pin}
              setPin={(v) => updateForm({ pin: v })}
              onNext={handlePinSetNext}
              onBack={() => setStep("otp")}
              isLoading={isLoading}
            />
          )}

          {step === "confirmPin" && (
            <PinView
              title="Confirm your Login PIN"
              subtitle="Re-enter your four digit passcode"
              pin={formData.confirmPin}
              setPin={(v) => updateForm({ confirmPin: v })}
              onNext={handleConfirmPin}
              onBack={() => setStep("setPin")}
              isLoading={isLoading}
              error={errorMsg}
              buttonText="Save"
            />
          )}

          {step === "finalLogin" && (
            <PinView
              title="Welcome Back"
              subtitle="Please enter your login PIN to continue"
              pin={formData.loginPin}
              setPin={(v) => updateForm({ loginPin: v })}
              onNext={handleFinalVerify}
              isLoading={isLoading}
              error={errorMsg}
              buttonText="Login"
            />
          )}
        </div>

        {/* Global CSS Overrides for Antd OTP */}
        {/* <style jsx global>{`
          .ant-otp-input {
            height: 64px !important;
            font-size: 24px !important;
            font-weight: 800 !important;
            border-radius: 12px !important;
            background-color: #f5f5f5 !important;
          }
        `}</style> */}
      </div>
    </ConfigProvider>
  );
}
