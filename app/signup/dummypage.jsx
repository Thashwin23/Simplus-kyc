"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, ConfigProvider } from "antd";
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
  <div className="flex items-center justify-center gap-2 mb-10 md:mb-14 mt-4">
    {/* Replace with your actual logo path */}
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

// --- Shared Header Component ---
const Header = ({ title, onBack }) => (
  <div className="w-full flex items-center justify-center relative mb-6 md:mb-8 min-h-[44px]">
    {onBack && (
      <button
        onClick={onBack}
        className="absolute left-0 p-2 -ml-2 rounded-full hover:bg-gray-100 transition"
      >
        <ArrowLeft2 size={24} />
      </button>
    )}
    <span className="text-[18px] font-medium text-[#454E63]">{title}</span>
  </div>
);

// --- Sub-Components ---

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

        <label className="text-base font-medium text-gray-500 mb-2 text-left">
          Phone number
        </label>
        <Input
          id="phone"
          size="large"
          addonBefore={<span className="font-semibold text-gray-700">+91</span>}
          placeholder="98765 43210"
          value={phone}
          onChange={(e) => {
            const val = e.target.value.replace(/[^0-9]/g, "");
            if (val.length <= 10) setPhone(val);
          }}
          // Specific styling to match the gray rounded look
          className="custom-phone-input"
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
          block
          onClick={onProceed}
          loading={isLoading}
          disabled={phone.length !== 10 || isLoading}
          className="!h-[56px] text-[18px] font-bold rounded-xl shadow-none"
          style={{
            backgroundColor: phone.length === 10 ? "black" : "#C3C3C3",
            color: phone.length === 10 ? "#fff" : "#EEEEEE",
          }}
        >
          Proceed
        </Button>
        <div className="text-xs text-[#505050] font-medium text-center mt-4 leading-5">
          By continuing, I agree to the <br />
          <span className="underline font-bold cursor-pointer hover:text-black">
            Terms & Conditions
          </span>
          <span className="mx-1">&</span>
          <span className="underline font-bold cursor-pointer hover:text-black">
            Privacy Policy
          </span>
        </div>
      </div>
    </div>
  );
};

// 2. OTP View
const OtpView = ({
  phone,
  otp,
  setOtp,
  onContinue,
  onBack,
  onResend,
  isLoading,
}) => {
  const isKeyboardOpen = useKeyboardOffset();
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    setTimer(30);
    if (onResend) onResend();
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      <Header title="Sign-up" onBack={onBack} />

      <div className="flex flex-col gap-6 animate-in slide-in-from-right-8 duration-300">
        <div className="flex flex-col gap-1">
          <h2 className="text-[20px] font-semibold text-[#454E63]">
            Enter OTP
          </h2>
          <p className="text-sm font-medium text-[#707175]">
            We have sent a verification code to{" "}
            <span className="font-bold text-black whitespace-nowrap">
              +91 {phone}
            </span>
          </p>
          <button
            onClick={onBack}
            className="text-[#324CEA] text-[14px] font-medium underline self-start hover:opacity-80 transition-opacity mt-1"
          >
            Change number
          </button>
        </div>

        <div className="flex flex-col gap-8 items-center w-full mt-4">
          {/* Centered OTP Input */}
          <div className="w-full flex justify-center">
            <Input.OTP
              length={6}
              size="large"
              inputMode="numeric"
              value={otp}
              onChange={setOtp}
              // The class 'custom-otp-input' is styled in the global styles at the bottom
              className="custom-otp-input"
            />
          </div>

          <div className="flex flex-col items-center gap-1">
            <p className="text-[14px] font-medium text-[#707175]">
              Didn't get the Code?
            </p>
            <button
              onClick={handleResend}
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
          block
          onClick={onContinue}
          loading={isLoading}
          disabled={otp.length !== 6 || isLoading}
          className="!h-[56px] text-[18px] font-bold rounded-xl shadow-none"
          style={{
            backgroundColor: otp.length === 6 ? "black" : "#C3C3C3",
            color: otp.length === 6 ? "#fff" : "#EEEEEE",
          }}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

// 3. PIN Setup View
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
  stepTitle = "Account setup",
}) => {
  const isKeyboardOpen = useKeyboardOffset();

  return (
    <div className="flex flex-col h-full w-full relative">
      <Header title={stepTitle} onBack={onBack} />

      <div className="flex flex-col px-1 mt-4">
        <h3 className="text-xl font-semibold text-[#454E63] text-center mb-2">
          {title}
        </h3>
        <p className="text-sm text-center font-medium text-[#707175] mb-8">
          {subtitle}
        </p>

        <div className="flex justify-center w-full">
          <Input.OTP
            length={4}
            value={pin}
            onChange={setPin}
            size="large"
            mask="•"
            className="custom-otp-input" // Reusing the square style
            autoFocus
          />
        </div>

        {error && (
          <div className="mt-6 text-red-500 text-sm font-medium animate-pulse flex items-center justify-center gap-2">
            <span className="border border-red-500 rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
              !
            </span>
            {error}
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
          block
          onClick={onNext}
          loading={isLoading}
          disabled={pin.length !== 4 || isLoading}
          className="!h-[56px] text-[18px] font-bold rounded-xl shadow-none"
          style={{
            backgroundColor: pin.length === 4 ? "black" : "#C3C3C3",
            color: pin.length === 4 ? "#fff" : "#EEEEEE",
          }}
        >
          {buttonText}
        </Button>

        {/* Optional "Change PIN" link for login flow */}
        {buttonText === "Login" && (
          <div className="w-full text-center mt-4">
            <button className="text-black font-medium text-sm">
              Forgot login Pin?
            </button>
          </div>
        )}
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
      setErrorMsg("Incorrect pin, Please try again");
      updateForm({ loginPin: "" });
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#000000",
          fontFamily: "inherit",
          // Control height for large inputs/buttons
          controlHeightLG: 56,
          borderRadius: 12,
        },
        components: {
          Input: {
            activeBorderColor: "#000000",
            hoverBorderColor: "#000000",
            paddingInline: 16,
            colorBgContainer: "#F5F5F5",
            // Remove border for the 'filled' look
            border: 0,
            activeShadow: "none",
          },
          Button: {
            fontWeight: 700,
            defaultShadow: "none",
            primaryShadow: "none",
          },
        },
      }}
    >
      <Toaster position="top-center" />

      {/* Outer Layout: Gray BG on Desktop, White on Mobile */}
      <div className="flex flex-col min-h-screen items-center justify-center md:bg-[#F4F4F4] bg-white overflow-hidden font-sans">
        {/* Card Container */}
        <div className="flex-1 w-full flex flex-col md:h-auto md:flex-none md:w-[500px] md:min-h-[600px] md:bg-white md:rounded-[32px] p-6 md:p-10 relative md:shadow-sm">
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
              onResend={() => toast.success("Code resent")}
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
              stepTitle="Login"
              title="Please enter your login PIN"
              subtitle=""
              pin={formData.loginPin}
              setPin={(v) => updateForm({ loginPin: v })}
              onNext={handleFinalVerify}
              isLoading={isLoading}
              error={errorMsg}
              buttonText="Login"
            />
          )}
        </div>

        {/* GLOBAL CSS OVERRIDES FOR ANTD OTP & PHONE INPUT */}
        <style jsx global>{`
          /* 1. Phone Input Styling */
          .custom-phone-input.ant-input-outlined {
            background: #f5f5f5;
            border: none !important;
            box-shadow: none !important;
          }
          .ant-input-group-addon {
            background: #f5f5f5 !important;
            border: none !important;
          }

          /* 2. SQUARE OTP INPUTS (The main fix) */
          /* Target the specific container for OTP */
          .custom-otp-input {
            gap: 12px; /* Gap between boxes */
          }

          /* Force the input boxes to be square and gray */
          .custom-otp-input .ant-otp-input {
            width: 50px !important;
            height: 50px !important;
            border-radius: 12px !important;
            background-color: #ffffff !important;
            border: 1px solid #e5e7eb !important; /* Light gray border */
            font-size: 20px !important;
            font-weight: 600 !important;
            padding: 0 !important;
          }

          /* Style focused state */
          .custom-otp-input .ant-otp-input:focus {
            border-color: #000000 !important;
            background-color: #ffffff !important;
          }

          /* Handle smaller screens if needed */
          @media (max-width: 400px) {
            .custom-otp-input {
              gap: 8px;
            }
            .custom-otp-input .ant-otp-input {
              width: 42px !important;
              height: 42px !important;
            }
          }
        `}</style>
      </div>
    </ConfigProvider>
  );
}
