"use client";

import { Button, Input, message } from "antd";
import { useEffect, useState } from "react";

const SimplusLogo = () => (
  <div className="flex items-center justify-center gap-2 mb-14 mt-2">
    <img
      src="/assets/logo.png" // Assumes you have a logo in /public
      alt="Simplus Logo"
      className="h-14 w-auto"
    />
  </div>
);

// [GEMINI] Added isLoading prop
const PhoneNumberInput = ({ onProceed, isLoading }) => {
  const [phone, setPhone] = useState("");

  const handleProceed = () => {
    // Basic validation
    if (phone.length === 10) {
      onProceed(phone); // Send just the 10-digit number
    } else {
      message.error("Please enter a valid 10-digit mobile number.");
    }
  };

  useEffect(() => {
    const listener = (e) => {
      if (e.key === "Enter") {
        handleProceed(); // Phone submit
      }
    };

    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [phone]);

  //related to button placeholder
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;

    const handleViewportChange = () => {
      const keyboardHeight = window.innerHeight - window.visualViewport.height;

      if (keyboardHeight > 150) {
        setIsKeyboardOpen(true);
        setKeyboardOffset(keyboardHeight - 50);
        // extra padding so button is ABOVE keyboard nicely
      } else {
        setIsKeyboardOpen(false);
        setKeyboardOffset(0);
      }
    };

    window.visualViewport.addEventListener("resize", handleViewportChange);
    window.visualViewport.addEventListener("scroll", handleViewportChange);

    return () => {
      if (!window.visualViewport) return;
      window.visualViewport.removeEventListener("resize", handleViewportChange);
      window.visualViewport.removeEventListener("scroll", handleViewportChange);
    };
  }, []);

  return (
    <div className="w-full h-full ">
      <SimplusLogo />
      <p className="text-xl font-semibold text-[#454E63] text-center mb-2">
        Enter your mobile number
      </p>
      <p className="text-sm text-[#707175] font-medium text-center mb-12">
        Please enter an Aadhaar linked phone number
      </p>

      <label
        htmlFor="phone"
        className="text-base justify-start flex font-medium text-gray-500"
      >
        Phone number
      </label>
      <Input
        id="phone"
        size="large"
        addonBefore="+91"
        placeholder="98765 43210"
        value={phone}
        onChange={(e) => {
          // Allow only numbers and max 10 digits
          const val = e.target.value.replace(/[^0-9]/g, "");
          if (val.length <= 10) {
            setPhone(val);
          }
        }}
        className="mt-1! h-16! "
        style={{ paddingTop: 14, paddingBottom: 14 }}
        type="tel"
        inputMode="numeric"
      />
      <div
        className={`  transition-all duration-300 w-[90%] px-1 ${
          isKeyboardOpen
            ? "absolute bottom-74 sm:bottom-[35%] right-5" // when keyboard open → move up
            : "absolute bottom-12 right-5" // normal position
        }`}
      >
        <Button
          type="primary"
          size="large"
          block
          className="mt-16 bg-gray-300 text-gray-500 hover:bg-gray-400 py-2! text-lg! h-12!"
          onClick={handleProceed}
          disabled={phone.length !== 10 || isLoading} // [GEMINI] Disable if loading
          loading={isLoading} // [GEMINI] Show loading spinner
          style={{
            backgroundColor: phone.length === 10 ? "black" : "#C3C3C3",
            color: phone.length === 10 ? "#fff" : "#EEEEEE",
          }}
        >
          Proceed
        </Button>
        <p className="text-xs text-[#505050] font-medium text-center mt-4 mb-1">
          By continuing, I agree to the
          <br />
          <a href="#" className="underline font-bold text-sm text-[#505050]">
            Terms & Conditions
          </a>
          <span className="text-[#505050] text-sm font-bold"> & </span>
          <a href="#" className="underline font-bold text-sm">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default PhoneNumberInput;

<div className="shrink-0 w-full bg-white p-4 md:px-6 md:py-4 flex justify-center items-center z-30">
  <Button
    type="primary"
    onClick={handleNext}
    loading={loading}
    disabled={!isStepValid}
    block
    className={`

                        !h-[54px] text-[16px] font-semibold  rounded-xl

                        ${
                          isStepValid
                            ? "!bg-[#111B22] text-[#F9F9F9]"
                            : "!bg-[#E3E3E3] text-gray-400 cursor-not-allowed hover:!bg-[#E3E3E3] hover:text-gray-400"
                        }

                    `}
  >
    {step === totalSteps ? "Confirm" : "Next"}
  </Button>
</div>;
