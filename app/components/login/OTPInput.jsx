"use client";
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
// [GEMINI] Commented out real imports for preview compatibility
import { ArrowLeft2 } from "iconsax-react";
import { useRouter } from "next/navigation";

// [GEMINI] Added isLoading prop
const OtpInput = ({ onContinue, onBack, phoneNumber, isLoading }) => {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(23);

  // Resend timer logic
  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleContinue = () => {
    if (otp.length === 6) {
      onContinue(otp); // [GEMINI] Only send OTP up to parent
      // [GEMINI] Removed router.push, parent will handle navigation
    } else {
      message.error("Please enter the 6-digit OTP.");
    }
  };

  useEffect(() => {
    const listener = (e) => {
      if (e.key === "Enter") {
        handleContinue(); // OTP submit
      }
    };

    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [otp]);

  //related to button placeholder
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;

    const handleViewportChange = () => {
      const heightDiff = window.innerHeight - window.visualViewport.height;
      // if height reduced by more than 150px → keyboard is open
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

  return (
    <div className="w-full ">
      {/* Back button */}
      <div className="w-full flex justify-start h-8 mb-4">
        <Button
          type="link"
          icon={<ArrowLeft2 size={30} color="black" />}
          onClick={onBack}
        />
      </div>

      <h3 className="text-xl flex justify-start font-semibold text-[#454E63] mb-2">
        Enter OTP
      </h3>
      <p className="text-sm text-start font-medium text-[#707175] mb-2">
        We have sent a verification code to{" "}
        <span className="font-bold">+91 {phoneNumber}</span>
      </p>
      <div
        className="p-0 flex justify-start text-[#324CEA] underline mb-1 cursor-pointer"
        onClick={onBack}
      >
        Change number
      </div>

      <div className="mt-10 mb-8">
        <Input.OTP
          length={6}
          inputMode="numeric"
          size="large"
          value={otp}
          onChange={setOtp}
          className="custom-otp-input h-12! "
        />
      </div>

      <div className="text-sm text-center text-gray-500">
        <div className="font-medium">Didn't get the Code? </div>
        <Button
          type="link"
          className="text-[#324CEA]! underline! text-base! font-semibold"
          disabled={timer > 0}
          onClick={() => setTimer(23)}
        >
          Resend code{" "}
          {timer > 0 ? `(0:${timer.toString().padStart(2, "0")}s)` : ""}
        </Button>
      </div>
      <div
        className={`transition-all duration-300 w-[90%] px-1 ${
          isKeyboardOpen
            ? "absolute bottom-[45%] right-5" // when keyboard open → move up
            : "absolute bottom-14 right-5" // normal position
        }`}
      >
        <Button
          type="primary"
          size="large"
          block
          onClick={handleContinue}
          disabled={otp.length !== 6 || isLoading} // [GEMINI] Disable if loading
          loading={isLoading} // [GEMINI] Show loading spinner
          style={{
            backgroundColor: otp?.length === 6 ? "black" : "#C3C3C3",
            color: otp?.length === 6 ? "#fff" : "#EEEEEE",
          }}
          className="mt-16 bg-gray-300 text-gray-500 hover:bg-gray-400 py-2! text-lg! h-12!"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default OtpInput;
