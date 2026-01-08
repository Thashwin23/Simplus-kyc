"use client";
import React, { useState, useEffect, useRef } from "react";
import { Button, Input, ConfigProvider, message } from "antd";
import { Toaster, toast } from "react-hot-toast";

// --- Icons (Inline SVGs to ensure no external dependency issues) ---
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
    {/* Placeholder for Logo - Replace src with your actual logo path */}
    <img
      src="/assets/logo.png"
      alt="Simplus"
      className="h-10 md:h-14 w-auto object-contain"
      onError={(e) => {}}
    />
  </div>
);

// --- Hooks ---
const useKeyboardOffset = () => {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;

    const handleViewportChange = () => {
      const heightDiff = window.innerHeight - window.visualViewport.height;
      if (heightDiff > 150) {
        setIsKeyboardOpen(true);
        setKeyboardHeight(heightDiff);
      } else {
        setIsKeyboardOpen(false);
        setKeyboardHeight(0);
      }
    };

    window.visualViewport.addEventListener("resize", handleViewportChange);
    window.visualViewport.addEventListener("scroll", handleViewportChange);

    return () => {
      if (typeof window === "undefined" || !window.visualViewport) return;
      window.visualViewport.removeEventListener("resize", handleViewportChange);
      window.visualViewport.removeEventListener("scroll", handleViewportChange);
    };
  }, []);

  return { isKeyboardOpen, keyboardHeight };
};

// --- Sub-Components ---

// 1. Mobile Header (Fixed height, flex row, Visible only on Mobile)
const MobileHeader = ({ title, onBack }) => (
  <div className="w-full h-[60px] flex items-center justify-between px-4 bg-white shrink-0 md:hidden z-20 border-b border-gray-100">
    <Button
      type="text"
      icon={<ArrowLeft2 size={24} />}
      className="flex items-center justify-center bg-transparent border-none shadow-none p-0 w-10 h-10"
      onClick={onBack}
    />
    <h1 className="text-lg font-bold text-[#111B22]">{title}</h1>
    <div className="w-10"></div> {/* Spacer for alignment */}
  </div>
);

// 2. Desktop Header (Visible only on Desktop inside Card)
const DesktopHeader = ({ title, onBack }) => (
  <div className="hidden md:flex w-full h-[60px] items-center justify-between mb-2 shrink-0">
    <Button
      type="text"
      icon={<ArrowLeft2 size={24} />}
      className="flex items-center justify-start bg-transparent border-none shadow-none p-0 w-10 h-10 hover:bg-transparent"
      onClick={onBack}
    />
    <h1 className="text-lg font-bold text-[#111B22]">{title}</h1>
    <div className="w-10"></div> {/* Spacer for alignment */}
  </div>
);

// 3. Phone Input View
const PhoneNumberView = ({ phone, setPhone, onProceed, isLoading }) => {
  const { isKeyboardOpen } = useKeyboardOffset();

  // Enter key support
  useEffect(() => {
    const handleEnter = (e) => {
      if (e.key === "Enter" && phone.length === 10) onProceed();
    };
    window.addEventListener("keydown", handleEnter);
    return () => window.removeEventListener("keydown", handleEnter);
  }, [phone, onProceed]);

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Desktop Only Logo */}
      <div className="hidden md:block">
        <SimplusLogo />
      </div>

      {/* Mobile Logo (if needed, usually header covers title, but we can put logo in body for mobile like the login screen) */}
      <div className="md:hidden mt-4">
        <SimplusLogo />
      </div>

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
          size="large"
          addonBefore={<span className="font-bold text-[#454E63]">+91</span>}
          placeholder="98765 43210"
          value={phone}
          onChange={(e) => {
            const val = e.target.value.replace(/[^0-9]/g, "");
            if (val.length <= 10) setPhone(val);
          }}
          className="h-16! text-lg font-medium rounded-xl"
          style={{ padding: "14px 11px" }}
          type="tel"
          inputMode="numeric"
          autoFocus
        />
      </div>

      {/* Bottom Button Area */}
      <div
        className={`transition-all duration-300 w-full px-1 absolute left-0 ${
          isKeyboardOpen
            ? "bottom-[40%] md:bottom-12" // Lift up when keyboard opens
            : "bottom-8 md:bottom-12" // Default bottom position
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

// 4. OTP Input View
const OtpView = ({ phone, otp, setOtp, onContinue, onBack, isLoading }) => {
  const { isKeyboardOpen } = useKeyboardOffset();
  const [timer, setTimer] = useState(23);

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Enter key support
  useEffect(() => {
    const handleEnter = (e) => {
      if (e.key === "Enter" && otp.length === 6) onContinue();
    };
    window.addEventListener("keydown", handleEnter);
    return () => window.removeEventListener("keydown", handleEnter);
  }, [otp, onContinue]);

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Desktop Header */}
      <DesktopHeader title="Verification" onBack={onBack} />

      <div className="flex flex-col px-1 mt-4 md:mt-0">
        <h3 className="text-xl font-semibold text-[#454E63] text-left mb-2">
          Enter OTP
        </h3>
        <p className="text-sm text-left font-medium text-[#707175] mb-1">
          We have sent a verification code to{" "}
          <span className="font-bold text-black">+91 {phone}</span>
        </p>
        <button
          onClick={onBack}
          className="text-[#324CEA] text-sm font-bold underline text-left self-start mb-10"
        >
          Change number
        </button>

        <Input.OTP
          length={6}
          value={otp}
          onChange={setOtp}
          size="large"
          className="h-14 md:h-16"
          style={{ width: "100%" }}
          autoFocus
        />

        <div className="flex items-center justify-center gap-1 mt-8 text-sm text-gray-500 font-medium">
          <span>Didn't get the Code?</span>
          <button
            disabled={timer > 0}
            onClick={() => setTimer(23)}
            className={`font-bold underline ${
              timer > 0 ? "text-gray-300 cursor-not-allowed" : "text-[#324CEA]"
            }`}
          >
            Resend code{" "}
            {timer > 0 && `(0:${timer.toString().padStart(2, "0")}s)`}
          </button>
        </div>
      </div>

      {/* Bottom Button Area */}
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
          className="h-[49px] text-[18px] font-bold rounded-xl shadow-none"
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

// 5. PIN Setup/Confirm View
const PinSetupView = ({
  title,
  subtitle,
  pin,
  setPin,
  onNext,
  onBack,
  error,
  isLoading,
  isConfirmStep = false,
}) => {
  const { isKeyboardOpen } = useKeyboardOffset();

  // Enter key support
  useEffect(() => {
    const handleEnter = (e) => {
      if (e.key === "Enter" && pin.length === 4) onNext();
    };
    window.addEventListener("keydown", handleEnter);
    return () => window.removeEventListener("keydown", handleEnter);
  }, [pin, onNext]);

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Desktop Header */}
      <DesktopHeader title="Security PIN" onBack={onBack} />

      <div className="flex flex-col px-1 items-center mt-8 md:mt-4">
        <h2 className="text-xl font-bold text-[#1A1C1F] mb-2">{title}</h2>
        <p className="text-sm text-[#707175] font-medium mb-12">{subtitle}</p>

        <Input.OTP
          length={4}
          value={pin}
          onChange={setPin}
          size="large"
          type="password"
          className="h-14 md:h-16"
          autoFocus
        />

        {error && (
          <div className="mt-6 text-red-500 text-xs font-bold animate-pulse flex items-center gap-1">
            ⚠️ {error}
          </div>
        )}
      </div>

      {/* Bottom Button Area */}
      <div
        className={`transition-all duration-300 w-full px-1 absolute left-0 ${
          isKeyboardOpen
            ? "bottom-[40%] md:bottom-12"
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
          {isConfirmStep ? "Save" : "Next"}
        </Button>

        {/* Change PIN option only on Confirm step if needed, or generic back */}
        {isConfirmStep && (
          <button
            onClick={onBack}
            className="w-full text-center text-[#324CEA] font-bold mt-4 text-sm underline"
          >
            Change PIN
          </button>
        )}
      </div>
    </div>
  );
};

// 6. Final Login View (Post-Signup)
const FinalLoginView = ({ onVerify, error }) => {
  const [pin, setPin] = useState("");
  const { isKeyboardOpen } = useKeyboardOffset();

  const handleNumClick = (num) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) setTimeout(() => onVerify(newPin), 200);
    }
  };

  const handleDelete = () => setPin((prev) => prev.slice(0, -1));

  return (
    <div className="flex flex-col h-full w-full relative">
      <div className="hidden md:block">
        <SimplusLogo />
      </div>
      {/* Mobile Logo spacer */}
      <div className="md:hidden mt-4">
        <SimplusLogo />
      </div>

      <div className="text-center mb-8">
        <h2 className="text-lg font-bold text-[#1A1C1F] mb-1">
          Please enter your login PIN
        </h2>
        <button className="text-[#324CEA] text-sm underline font-bold">
          Forgot login Pin
        </button>
      </div>

      {/* Pin Dots */}
      <div className="flex justify-center gap-6 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
              pin.length > i
                ? "bg-black border-black scale-110"
                : "bg-transparent border-gray-200"
            }`}
          />
        ))}
      </div>

      {error && (
        <p className="text-red-500 text-xs font-bold text-center mb-4">
          ⚠️ {error}
        </p>
      )}

      {/* Desktop Keyboard Input (Invisible) */}
      <div className="hidden md:flex justify-center mt-8 relative">
        <p className="text-gray-400 text-sm">Please use your keyboard</p>
        <input
          type="password"
          value={pin}
          onChange={(e) => {
            const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
            setPin(val);
            if (val.length === 4) setTimeout(() => onVerify(val), 200);
          }}
          className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
          autoFocus
        />
      </div>

      {/* Mobile Number Pad - Pushed to bottom */}
      <div
        className={`md:hidden grid grid-cols-3 gap-y-2 gap-x-6 w-full max-w-[300px] mx-auto transition-all duration-300 absolute left-0 right-0 ${
          isKeyboardOpen ? "bottom-2" : "bottom-6"
        }`}
      >
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "DEL"].map(
          (key, i) => (
            <button
              key={i}
              disabled={!key}
              onClick={() =>
                key === "DEL" ? handleDelete() : key && handleNumClick(key)
              }
              className={`h-14 flex flex-col items-center justify-center rounded-2xl active:bg-gray-100 ${
                !key ? "opacity-0 pointer-events-none" : ""
              }`}
            >
              {key === "DEL" ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                  <line x1="18" y1="9" x2="12" y2="15" />
                  <line x1="12" y1="9" x2="18" y2="15" />
                </svg>
              ) : (
                <span className="text-2xl font-bold text-gray-800">{key}</span>
              )}
            </button>
          )
        )}
      </div>
    </div>
  );
};

// --- Main Controller ---

export default function SignupFlow() {
  const [step, setStep] = useState("phone"); // phone -> otp -> setPin -> confirmPin -> finalLogin
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    phone: "",
    otp: "",
    pin: "",
    confirmPin: "",
  });

  const updateForm = (fields) =>
    setFormData((prev) => ({ ...prev, ...fields }));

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
      if (formData.otp === "123456" || formData.otp.length === 6) {
        // Mock validation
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

  const handleFinalVerify = (val) => {
    if (val === formData.pin) {
      toast.success("Logged in!");
      // router.push('/dashboard');
    } else {
      setErrorMsg("Incorrect PIN");
    }
  };

  // --- Step Rendering ---
  const renderStep = () => {
    switch (step) {
      case "phone":
        return (
          <PhoneNumberView
            phone={formData.phone}
            setPhone={(v) => updateForm({ phone: v })}
            onProceed={handlePhoneProceed}
            isLoading={isLoading}
          />
        );
      case "otp":
        return (
          <OtpView
            phone={formData.phone}
            otp={formData.otp}
            setOtp={(v) => updateForm({ otp: v })}
            onContinue={handleOtpContinue}
            onBack={() => setStep("phone")}
            isLoading={isLoading}
          />
        );
      case "setPin":
        return (
          <PinSetupView
            title="Setup your Login PIN"
            subtitle="Create a unique four digit passcode"
            pin={formData.pin}
            setPin={(v) => updateForm({ pin: v })}
            onNext={handlePinSetNext}
            onBack={() => setStep("otp")}
            isLoading={isLoading}
          />
        );
      case "confirmPin":
        return (
          <PinSetupView
            title="Confirm your Login PIN"
            subtitle="Re-enter your four digit passcode"
            pin={formData.confirmPin}
            setPin={(v) => updateForm({ confirmPin: v })}
            onNext={handleConfirmPin}
            onBack={() => setStep("setPin")}
            error={errorMsg}
            isLoading={isLoading}
            isConfirmStep={true}
          />
        );
      case "finalLogin":
        return <FinalLoginView onVerify={handleFinalVerify} error={errorMsg} />;
      default:
        return null;
    }
  };

  // --- Mobile Header Logic ---
  const getHeaderProps = () => {
    switch (step) {
      case "phone":
        return { title: "Sign Up", onBack: () => window.history.back() }; // Or logic to go home
      case "otp":
        return { title: "Verification", onBack: () => setStep("phone") };
      case "setPin":
        return { title: "Security PIN", onBack: () => setStep("otp") };
      case "confirmPin":
        return { title: "Security PIN", onBack: () => setStep("setPin") };
      case "finalLogin":
        return { title: "Login", onBack: () => {} }; // Usually no back on final login
      default:
        return { title: "", onBack: () => {} };
    }
  };

  const headerProps = getHeaderProps();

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
            controlHeight: 56, // Matches h-14/16 feel
            borderRadius: 12,
            fontWeight: 700,
          },
        },
      }}
    >
      <Toaster position="top-center" />

      {/* Outer Container:
        - Mobile: h-dvh (Dynamic Viewport Height) to prevent jitter.
        - Desktop: min-h-screen, gray background, centered.
      */}
      <div className="flex flex-col h-dvh md:min-h-screen items-center justify-center md:bg-[#D8D8D8] bg-white overflow-hidden">
        {/* MOBILE HEADER: 
           Fixed height, non-scrollable. Only visible on mobile.
           Exists outside the main content card to ensure it stays pinned top.
         */}
        {step !== "finalLogin" && (
          <MobileHeader title={headerProps.title} onBack={headerProps.onBack} />
        )}

        {/* CONTENT CONTAINER:
           - Mobile: Flex-1, white bg, takes remaining space.
           - Desktop: Fixed card size, shadow, rounded.
         */}
        <div className="flex-1 w-full flex flex-col md:h-auto md:flex-none md:w-[440px] md:min-h-[600px] md:bg-[#F4F4F4] md:rounded-[3rem] md:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] p-6 md:p-10 relative">
          {renderStep()}
        </div>

        {/* Global overrides for Antd OTP input to match design */}
        <style jsx global>{`
          .ant-otp-input {
            height: 64px !important;
            font-size: 24px !important;
            font-weight: 800 !important;
            border-radius: 12px !important;
            background-color: #f5f5f5 !important;
            border: 1px solid transparent !important;
          }
          .ant-otp-input:focus {
            border-color: #000 !important;
            background-color: #fff !important;
          }
        `}</style>
      </div>
    </ConfigProvider>
  );
}
