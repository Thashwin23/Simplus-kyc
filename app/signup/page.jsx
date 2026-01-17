"use client";
import React, { useState, useEffect } from "react";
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
  <div className="flex items-center justify-center gap-2 mb-10 md:mb-14 mt-2">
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

const NumericKeypad = ({ onKeyPress, onDelete }) => {
  const keys = [
    { label: "1", sub: "" },
    { label: "2", sub: "ABC" },
    { label: "3", sub: "DEF" },
    { label: "4", sub: "GHI" },
    { label: "5", sub: "JKL" },
    { label: "6", sub: "MNO" },
    { label: "7", sub: "PQRS" },
    { label: "8", sub: "TUV" },
    { label: "9", sub: "WXYZ" },
  ];

  return (
    <div className="w-full bg-[#D1D5DB] pb-safe pt-2 rounded-t-[26px] mt-auto md:hidden">
      {/* iOS Style Grid */}
      <div className="grid grid-cols-3 gap-y-3 gap-x-2 px-2 pb-4">
        {keys.map((k) => (
          <button
            key={k.label}
            onClick={() => onKeyPress(k.label)}
            className="flex flex-col items-center justify-center bg-white rounded-lg h-12 shadow-sm active:bg-gray-200 transition-colors"
          >
            <span className="text-xl font-medium text-black leading-none">
              {k.label}
            </span>
            {k.sub && (
              <span className="text-[10px] font-bold text-black tracking-[2px] leading-none mt-1">
                {k.sub}
              </span>
            )}
          </button>
        ))}
        {/* Bottom Row */}
        <div className="bg-transparent"></div> {/* Empty Left */}
        <button
          onClick={() => onKeyPress("0")}
          className="flex flex-col items-center justify-center bg-white rounded-lg h-12 shadow-sm active:bg-gray-200"
        >
          <span className="text-xl font-medium text-black">0</span>
        </button>
        <button
          onClick={onDelete}
          className="flex items-center justify-center rounded-lg h-12 active:bg-gray-300"
        >
          {/* <DeleteOutlined className="text-xl text-gray-600" /> */}
        </button>
      </div>
    </div>
  );
};

// --- 3. Custom OTP Display Box (The Square UI) ---
const OtpDisplayBox = ({ digit, isActive, isError }) => {
  // Styles based on Figma "Rectangle 430"
  let borderColor = "#DADADA";
  if (isError) borderColor = "#CA3229";
  else if (isActive) borderColor = "#324CEA";

  return (
    <div
      className="w-[50px] h-[50px] flex items-center justify-center border rounded-[10px] bg-white transition-all duration-200"
      style={{
        borderWidth: "1px",
        borderColor: borderColor,
        boxShadow: isActive ? "0 0 0 2px rgba(50, 76, 234, 0.1)" : "none",
      }}
    >
      <span className="font-gilroy font-medium text-[20px] text-black">
        {digit ? "•" : ""}{" "}
        {/* Show dot for security, or {digit} to see number */}
      </span>
    </div>
  );
};

// --- 4. Main PinStep Component ---
const PinStep = ({ title, subtitle, pin, setPin, error }) => {
  // Mobile detection logic (simple version)
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle Mobile Keypad Input
  const handleKeypadPress = (num) => {
    if (pin.length < 4) {
      setPin(pin + num);
    }
  };

  const handleDelete = () => {
    if (pin.length > 0) {
      setPin(pin.slice(0, -1));
    }
  };

  return (
    <div className="flex flex-col h-full md:h-auto w-full max-w-md mx-auto relative animate-in slide-in-from-right-8 duration-300">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center mt-4 md:mt-0 px-4">
        <SimplusLogo />

        <h3 className="text-[20px] font-semibold text-[#454E63] font-gilroy mb-2">
          {title}
        </h3>

        {/* Error or Subtitle */}
        {error ? (
          <div className="flex items-center gap-2 text-[#CA3229] font-medium text-sm md:text-base animate-pulse mb-8">
            <span className="text-lg">⚠</span> {error}
          </div>
        ) : (
          <p className="text-sm font-medium text-[#707175] mb-8 underline-offset-4">
            {subtitle}
          </p>
        )}
      </div>

      {/* PIN Input Area */}
      <div className="flex justify-center gap-4 mb-8">
        {[0, 1, 2, 3].map((index) => (
          <OtpDisplayBox
            key={index}
            digit={pin[index]}
            isActive={pin.length === index && !error} // Highlight current box
            isError={!!error}
          />
        ))}
      </div>

      {/* Desktop: Hidden Standard Input for Keyboard Support */}
      {!isMobile && (
        <div className="opacity-0 absolute top-0 left-0 w-full h-full -z-10">
          <Input
            autoFocus
            value={pin}
            onChange={(e) => {
              // Allow only numbers and max 4 digits
              const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
              setPin(val);
            }}
            maxLength={4}
          />
        </div>
      )}

      {/* Mobile: Custom Numeric Dial at Bottom */}
      {isMobile && (
        <NumericKeypad onKeyPress={handleKeypadPress} onDelete={handleDelete} />
      )}

      {/* Desktop Hint */}
      {!isMobile && (
        <p className="text-xs text-center text-gray-400 mt-4">
          Use your keyboard to enter PIN
        </p>
      )}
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
              title="Setup PIN" // Using generic title or custom logic
              onBack={() => setStep("otp")}
              actionLabel="Next"
              onAction={handlePinSetNext}
              isLoading={isLoading}
              isActionDisabled={formData.pin.length !== 4}
            >
              <PinStep
                title="Setup your Login PIN"
                subtitle="Create a unique four digit passcode"
                pin={formData.pin}
                setPin={(v) => updateForm({ pin: v })}
                error={errorMsg}
              />
            </AuthLayout>
          )}

          {step === "confirmPin" && (
            <AuthLayout
              title="Confirm PIN"
              onBack={() => setStep("setPin")}
              actionLabel="Save"
              onAction={handleConfirmPin}
              isLoading={isLoading}
              isActionDisabled={formData.confirmPin.length !== 4}
            >
              <PinStep
                title="Confirm your Login PIN"
                subtitle="Re-enter your four digit passcode"
                pin={formData.confirmPin}
                setPin={(v) => updateForm({ confirmPin: v })}
                error={errorMsg}
              />
            </AuthLayout>
          )}

          {step === "finalLogin" && (
            <AuthLayout
              title="Welcome Back"
              // No back button on final login usually
              actionLabel="Login"
              onAction={handleFinalVerify}
              isLoading={isLoading}
              isActionDisabled={formData.loginPin.length !== 4}
            >
              <PinStep
                title="Welcome Back"
                subtitle="Please enter your login PIN to continue"
                pin={formData.loginPin}
                setPin={(v) => updateForm({ loginPin: v })}
                error={errorMsg}
              />
            </AuthLayout>
          )}
        </div>
      </div>
    </ConfigProvider>
  );
}
