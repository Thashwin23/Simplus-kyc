"use client";
import { Button, message } from "antd";
import OtpInput from "../components/login/OTPInput";
import PhoneNumberInput from "../components/login/PhoneNumberInput";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "iconsax-react";

export default function PhoneLoginPage() {
  const [step, setStep] = useState("phone"); // 'phone' or 'otp'
  const [phoneNumber, setPhoneNumber] = useState("");
  const router = useRouter(); // [GEMINI] Using placeholder hook

  // Dummy API call for sending OTP
  const handleSendOtp = (phone) => {
    console.log("Sending OTP to:", phone);
    // ---
    // DUMMY API CALL: Replace with your send OTP logic
    // ---
    message.loading({ content: "Sending OTP...", key: "otp" });
    setTimeout(() => {
      message.success({ content: "OTP Sent!", key: "otp" });
      setPhoneNumber(phone);
      setStep("otp");
    }, 1000);
  };

  // Dummy API call for verifying OTP
  const handleVerifyOtp = (otp) => {
    console.log("Verifying OTP:", otp);
    // ---
    // DUMMY API CALL: Replace with your verify OTP logic
    // ---
    message.loading({ content: "Verifying OTP...", key: "verify" });
    if (otp === "123456") {
      // Correct OTP
      setTimeout(() => {
        message.success({ content: "Login successful!", key: "verify" });
        router.push("/dashboard"); // Navigate to dashboard
      }, 1000);
    } else {
      // Incorrect OTP
      setTimeout(() => {
        message.error({
          content: "Incorrect OTP, please try again.",
          key: "verify",
        });
      }, 1000);
    }
  };

  // Props to pass to the forms
  const formProps = {
    phone: {
      onProceed: handleSendOtp,
    },
    otp: {
      onContinue: handleVerifyOtp,
      onBack: () => setStep("phone"),
      phoneNumber: phoneNumber,
    },
  };

  return (
    // [GEMINI] Layout based on your pin login page structure
    <div className="flex h-dvh lg:min-h-screen flex-col items-center justify-center bg-gray-200">
      {/* Back button (Mobile only) - Only show on OTP step */}

      {/* Main Content Area (Layout adapts) */}
      <div className="flex flex-col justify-center items-center h-full w-full max-w-md md:max-w-none">
        {/* ---
            1. MOBILE VIEW CONTENT (Full screen)
            --- */}
        <div className="flex flex-col  flex-1 h-dvh md:hidden bg-white w-full p-8">
          <div className="text-center">
            {step === "phone" ? (
              <PhoneNumberInput {...formProps.phone} />
            ) : (
              <OtpInput {...formProps.otp} isMobile={true} />
            )}
          </div>
        </div>

        {/* ---
            2. DESKTOP VIEW CONTENT (Centered Card)
            --- */}
        <div className="hidden md:flex flex-col h-full items-center justify-center w-full bg-[#F4F4F4]">
          {/* Desktop card: white */}
          <div className="relative bg-white shadow-xl rounded-2xl p-10 w-full max-w-md min-h-[600px] flex py-16">
            <div className="text-center w-full">
              {step === "phone" ? (
                <PhoneNumberInput {...formProps.phone} />
              ) : (
                <OtpInput {...formProps.otp} isMobile={false} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
