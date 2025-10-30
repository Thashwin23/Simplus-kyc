"use client";

import React, { useState, useEffect } from "react";
import { Input, Button, message } from "antd";
import { ArrowLeft, CloseCircle, InfoCircle } from "iconsax-react";
import { useRouter } from "next/navigation";

// Dummy logo component (from your code)
const SimplusLogo = () => (
  <div className="flex items-center justify-center gap-2 mb-2">
    {/* Placeholder for your logo image */}
    <img
      src="/assets/logo.png" // Assumes you have a logo in /public
      alt="Simplus Logo"
      className="h-12 w-auto"
    />
  </div>
);

// [GEMINI] Refactored component for the login form UI
const PinForm = ({
  OTPText,
  error,
  setHeight,
  onChange,
  isMobile, // Use a boolean prop to check for device type
}) => (
  <>
    <SimplusLogo />
    <h2 className="text-lg font-bold text-[#454E63] mt-10 mb-1 ">
      Please enter your login PIN
    </h2>
    <Button type="link" className="p-0 !text-[#707175] !underline">
      Forgot login Pin
    </Button>
    <div className={isMobile ? "my-6" : "my-8"}>
      <Input.OTP
        length={4}
        size="large"
        formatter={(str) => (str ?? "").toString().toUpperCase()}
        value={OTPText}
        onChange={onChange}
        // [GEMINI] Fixed typo: onFocus={true} changed to match desktop's handler
        onFocus={() => setHeight("fit-content")}
        onBlur={() => setHeight("32rem")}
        // [GEMINI] Conditionally set props based on device
        type={isMobile ? "number" : "password"}
        inputMode="numeric"
        autoFocus={true}
        className={
          isMobile ? "custom-pin-input-mobile" : "custom-pin-input-desktop"
        }
      />
    </div>
    {/* Error message with icon */}
    {error && (
      <p className="text-red-500 text-sm flex items-center justify-center gap-1.5">
        <InfoCircle size="20" color="red" />
        {error}
      </p>
    )}
  </>
);

export default function PinLoginPage() {
  const [OTPText, setOTPText] = useState("");
  const [error, setError] = useState("");
  const [height, setHeight] = useState("32rem");
  const router = useRouter();

  const verifyPin = (currentPin) => {
    console.log("Verifying PIN:", currentPin);
    // ---
    // DUMMY VERIFICATION: Replace with your API call
    // ---
    if (currentPin === "1234") {
      // Correct PIN
      setError("");
      message.success("Login successful!");
      // Navigate to dashboard
      router.push("/dashboard");
    } else {
      // Incorrect PIN
      setError("Incorrect pin, Please try again");
      // Clear the pin after a short delay
      setTimeout(() => {
        setOTPText("");
      }, 500);
    }
  };

  // Effect to auto-submit when PIN length is 4
  useEffect(() => {
    if (OTPText.length === 4) {
      verifyPin(OTPText);
    }
    // [GEMINI] Removed error clearing logic from here
  }, [OTPText, router]);

  // Handler for the Antd Input.OTP
  const onChange = (value) => {
    // [GEMINI] Fixed syntax error (removed '.')
    // [GEMINI] Clear error as soon as user starts typing a new value
    if (error) {
      setError("");
    }
    setOTPText(value);
  };

  // Common props for the PinForm
  const formProps = {
    OTPText,
    error,
    setHeight,
    onChange,
  };

  return (
    // Main background: light grey, from your code
    <div className="flex h-[100dvh] lg:min-h-screen flex-col items-center justify-center bg-gray-200">
      {/* Back button (Mobile only) */}
      <div className="md:hidden absolute top-6 left-6">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowLeft size="24" className="text-gray-800" />}
          onClick={() => router.back()} // Go back to previous page
        />
      </div>

      {/* Main Content Area (Layout adapts) */}
      <div className="flex flex-col justify-center items-center h-full w-full max-w-md md:max-w-none">
        {/* ---
            1. MOBILE VIEW CONTENT (Full screen)
            --- */}
        <div className="flex flex-col justify-between flex-1 h-[100dvh] md:hidden bg-white">
          {/* Top section: Logo, Title, PIN */}
          <div className="text-center p-6 pt-24">
            {/* [GEMINI] Using the refactored component */}
            <PinForm {...formProps} isMobile={true} />
          </div>
        </div>

        {/* ---
            2. DESKTOP VIEW CONTENT (Centered Card)
            --- */}
        <div className="hidden md:flex flex-col h-full items-center justify-center w-full">
          {/* Desktop card: white */}
          <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">
            <div className="text-center">
              {/* [GEMINI] Using the refactored component */}
              <PinForm {...formProps} isMobile={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
