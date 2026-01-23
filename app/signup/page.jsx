"use client";
import React, { useState, useEffect, useRef } from "react";
import { Button, Input, ConfigProvider, message } from "antd";
import { Toaster, toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

// --- Icons & Assets ---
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
    <img
      src="/assets/logo.png"
      alt="Simplus"
      className="h-10 md:h-14 w-auto object-contain"
    />
  </div>
);

// --- Hooks ---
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

// --- REUSABLE LAYOUT COMPONENTS ---

// 1. Common Header (Handles Logo OR Title+Back)
const CommonHeader = ({ title, onBack, showLogo }) => {
  if (showLogo) return <SimplusLogo />;

  return (
    <div className="w-full p-4  flex items-center justify-center relative mb-6 md:mb-8 min-h-[44px] bg-white animate-in slide-in-from-right-8 duration-300">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute left-4 p-2 ml-2 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft2 size={24} />
        </button>
      )}
      <span className="text-[18px] font-medium text-[#454E63]">{title}</span>
    </div>
  );
};

// 2. Auth Layout Wrapper
// This handles the fixed button positioning and keyboard offset logic centrally.
const AuthLayout = ({
  children,
  // Header Props
  title,
  onBack,
  showLogo = false,
  // Button Props
  actionLabel = "Continue",
  onAction,
  isLoading = false,
  isActionDisabled = false,
  // Footer content (e.g. Terms text)
  footerContent,
}) => {
  const isKeyboardOpen = useKeyboardOffset();

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Top Section */}
      <CommonHeader title={title} onBack={onBack} showLogo={showLogo} />

      {/* Scrollable/Content Section */}
      <div className="flex-1 flex flex-col p-6 ">{children}</div>

      {/* Fixed Bottom Section */}
      <div
        className={` px-6 transition-all duration-300 w-full px-1 absolute left-0 ${
          isKeyboardOpen ? "bottom-[40%] md:bottom-12" : "bottom-8 md:bottom-12"
        }`}
      >
        <Button
          type="primary"
          size="large"
          block
          onClick={onAction}
          loading={isLoading}
          disabled={isActionDisabled || isLoading}
          className="h-[50px]! text-[18px]! font-semibold! rounded-xl shadow-none!"
          style={{
            backgroundColor: !isActionDisabled ? "black" : "#C3C3C3",
            color: !isActionDisabled ? "#fff" : "#EEEEEE",
            border: "none",
          }}
        >
          {actionLabel}
        </Button>

        {/* Optional Footer Text (Terms, etc) */}
        {footerContent && <div className="mt-4">{footerContent}</div>}
      </div>
    </div>
  );
};

// --- CONTENT STEPS ---

const PhoneStep = ({ phone, setPhone }) => {
  return (
    <>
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
        className="mt-1! h-[50px] "
        style={{ paddingTop: 14, paddingBottom: 14, height: "50px" }}
        type="tel"
        inputMode="numeric"
      />
    </>
  );
};

const OtpStep = ({ phone, otp, setOtp, onResend, onChangeNumber }) => {
  const [timer, setTimer] = useState(23);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    setTimer(30);
    onResend();
  };

  return (
    <div className="flex flex-col gap-8 animate-in slide-in-from-right-8 duration-300">
      <div className="flex flex-col gap-2">
        <h2 className="text-[20px] font-semibold text-[#454E63] md:text-center leading-[25px]">
          Enter OTP
        </h2>
        <p className="text-sm md text-left font-medium md:text-center text-[#707175] mb-1">
          We have sent a verification code to{" "}
          <span className="font-bold text-black">+91 {phone}</span>
        </p>
        <button
          onClick={onChangeNumber}
          className="text-[#324CEA] text-[14px] font-medium underline md:pl-50 self-start hover:opacity-80 transition-opacity"
        >
          Change number
        </button>
      </div>

      <div className="flex flex-col gap-8 items-center w-full">
        <div className="w-full flex justify-center">
          <Input.OTP
            length={6}
            size="large"
            inputMode="numeric"
            value={otp}
            onChange={setOtp}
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
  );
};

const PinDigitBox = ({ digit, isFocused, isError }) => {
  // Border Colors based on Figma
  let borderColor = "#DADADA"; // Default Grey
  if (isError)
    borderColor = "#CA3229"; // Red Error
  else if (isFocused) borderColor = "#324CEA"; // Active Blue

  return (
    <div
      className="w-[50px] h-[50px] flex items-center justify-center border bg-white transition-all duration-200"
      style={{
        borderWidth: "1px",
        borderColor: borderColor,
        borderRadius: "10px",
        boxShadow: isFocused ? "0 4px 10px rgba(50, 76, 234, 0.15)" : "none",
        transform: isFocused ? "scale(1.05)" : "scale(1)",
      }}
    >
      <span className="font-gilroy font-semibold text-[24px] text-black">
        {digit ? "•" : ""} {/* Display dot for security */}
      </span>
    </div>
  );
};

// --- Main Component ---
const PinStep = ({
  title,
  subtitle,
  pin,
  setPin,
  error,
  showLogo = false, // Default to false, only enable for Login step
}) => {
  const inputRef = useRef(null);

  // Auto-focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    // Allow only numbers and max 4 digits
    if (/^\d{0,4}$/.test(val)) {
      setPin(val);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-md mx-auto relative animate-in slide-in-from-right-8 duration-300">
      {/* 1. Logo - Only renders if showLogo is true */}
      {showLogo && <SimplusLogo />}

      {/* 2. Text Header */}
      <div
        className={`flex flex-col items-center text-center px-4 ${
          showLogo ? "mt-0" : "mt-10 md:mt-0"
        }`}
      >
        <h3 className="text-[20px] font-semibold text-[#454E63] font-gilroy mb-2">
          {title}
        </h3>

        {/* Error or Subtitle */}
        {error ? (
          <div className="flex items-center gap-2 text-[#CA3229] font-medium text-sm md:text-base animate-pulse mb-8">
            <span className="text-lg">⚠</span> {error}
          </div>
        ) : (
          <p className="text-sm font-medium text-[#707175] mb-8">{subtitle}</p>
        )}
      </div>

      {/* 3. PIN Input Area */}
      <div className="relative w-full flex justify-center mb-6">
        {/* Visual Boxes */}
        <div className="flex gap-4">
          {[0, 1, 2, 3].map((index) => (
            <PinDigitBox
              key={index}
              digit={pin[index]}
              isFocused={pin.length === index} // Highlight the next empty box
              isError={!!error}
            />
          ))}
        </div>

        {/* The "Ghost" Input 
           - Sits on top of the boxes (absolute inset-0)
           - Is invisible (opacity-0)
           - Triggers native mobile numeric keypad (inputMode="numeric")
        */}
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric" // Crucial for mobile numpad
          pattern="[0-9]*"
          autoComplete="one-time-code"
          value={pin}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer caret-transparent"
          style={{ maxWidth: "300px", margin: "0 auto" }} // Keep click area centered
        />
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
      setErrorMsg("Incorrect PIN");
      updateForm({ loginPin: "" });
    }
  };

  // Terms and conditions footer text
  const termsFooter = (
    <div className="text-xs text-[#505050] font-medium text-center">
      By continuing, I agree to the <br />
      <span className="underline font-bold cursor-pointer">
        Terms & Conditions
      </span>
      <span className="mx-1">&</span>
      <span className="underline font-bold cursor-pointer">Privacy Policy</span>
    </div>
  );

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

      {/* Outer Layout: Gray BG, Centered Card */}
      <div className="flex flex-col h-dvh md:min-h-screen items-center justify-center md:bg-[#D7D7D7] bg-white overflow-hidden">
        <div className="bg-[#f4f4f4] flex-1 w-full flex flex-col md:h-auto md:flex-none md:w-[550px] md:min-h-[620px] md:rounded-[20px] overflow-hidden relative">
          {/* RENDER STEPS INSIDE AUTH LAYOUT 
              The AuthLayout now handles Header and Fixed Button logic 
          */}

          {step === "phone" && (
            <AuthLayout
              showLogo={true}
              actionLabel="Proceed"
              onAction={handlePhoneProceed}
              isLoading={isLoading}
              isActionDisabled={formData.phone.length !== 10}
              footerContent={termsFooter}
            >
              <PhoneStep
                phone={formData.phone}
                setPhone={(v) => updateForm({ phone: v })}
              />
            </AuthLayout>
          )}

          {step === "otp" && (
            <AuthLayout
              title="Sign-up"
              onBack={() => setStep("phone")}
              actionLabel="Continue"
              onAction={handleOtpContinue}
              isLoading={isLoading}
              isActionDisabled={formData.otp.length !== 6}
            >
              <OtpStep
                phone={formData.phone}
                otp={formData.otp}
                setOtp={(v) => updateForm({ otp: v })}
                onChangeNumber={() => setStep("phone")}
                onResend={() => toast("Code Resent")}
              />
            </AuthLayout>
          )}

          {step === "setPin" && (
            <AuthLayout
              title="Setup PIN"
              onBack={() => setStep("otp")}
              actionLabel="Next"
              onAction={handlePinSetNext}
              isActionDisabled={formData.pin.length !== 4}
            >
              <PinStep
                title="Setup your Login PIN"
                subtitle="Create a unique four digit passcode"
                pin={formData.pin}
                setPin={(v) => updateForm({ pin: v })}
                error={errorMsg}
                showLogo={false} // <--- Hidden
              />
            </AuthLayout>
          )}

          {/* Step 2: Confirm PIN (No Logo) */}
          {step === "confirmPin" && (
            <AuthLayout
              title="Confirm PIN"
              onBack={() => setStep("setPin")}
              actionLabel="Save"
              onAction={handleConfirmPin}
              isActionDisabled={formData.confirmPin.length !== 4}
            >
              <PinStep
                title="Confirm your Login PIN"
                subtitle="Re-enter your four digit passcode"
                pin={formData.confirmPin}
                setPin={(v) => updateForm({ confirmPin: v })}
                error={errorMsg}
                showLogo={false} // <--- Hidden
              />
            </AuthLayout>
          )}

          {/* Step 3: Final Login / Lock Screen (HAS LOGO) */}
          {step === "finalLogin" && (
            <AuthLayout
              title="Welcome"
              actionLabel="Login"
              onAction={handleFinalVerify}
              isActionDisabled={formData.loginPin.length !== 4}
            >
              <PinStep
                title="Welcome Back"
                subtitle="Please enter your login PIN"
                pin={formData.loginPin}
                setPin={(v) => updateForm({ loginPin: v })}
                error={errorMsg}
                showLogo={true} // <--- Logo Visible Here Only
              />
            </AuthLayout>
          )}
        </div>
      </div>
    </ConfigProvider>
  );
}
