"use client";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import OtpInput from "../components/login/OTPInput";
import PhoneNumberInput from "../components/login/PhoneNumberInput";
import clientApi from "../helpers/ClientApi";
import { handleApiError } from "../helpers/ErrorHandling";
import { useDashboardContext } from "../context/context";

export default function PhoneLoginPage() {
  const { setFullName, setPanNumber } = useDashboardContext();
  const [step, setStep] = useState("phone"); // 'phone' or 'otp'
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      router.push("/dashboard/home");
    }
  }, [router]);

  // API call for sending OTP
  const handleSendOtp = async (phone) => {
    setIsLoading(true);

    try {
      // [GEMINI] Using placeholder API
      const payload = { mobile_number: `+91${phone}` };
      const response = await clientApi.post("/auth/generate-otp", payload);

      setPhoneNumber(phone);
      setStep("otp");
    } catch (error) {
      handleApiError(error);
    } finally {
      setIsLoading(false);
    }
  };

  // API call for verifying OTP
  const handleVerifyOtp = async (otp) => {
    setIsLoading(true);

    const payload = {
      mobile_number: `+91${phoneNumber}`,
      otp: otp,
    };

    try {
      // [GEMINI] Using placeholder API
      const response = await clientApi.post("/auth/verify-otp", payload);
      const data = response.data;

      if (!data || !data.token) {
        throw new Error("Login failed: No token received.");
      }

      // [GEMINI] Using placeholder cookie setter
      const token = data.token;
      setFullName(data.user.full_name);
      setPanNumber(data.user.pan_number);
      localStorage.setItem("full_name", data.user.full_name);
      localStorage.setItem("pan_number", data.user.pan_number);
      Cookies.set("token", token);

      router.push("/dashboard/home");
    } catch (error) {
      handleApiError(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Props to pass to the forms
  const formProps = {
    phone: {
      onProceed: handleSendOtp,
      isLoading: isLoading,
    },
    otp: {
      onContinue: handleVerifyOtp,
      onBack: () => setStep("phone"),
      phoneNumber: phoneNumber,
      isLoading: isLoading,
    },
  };

  return (
    // [GEMINI] Layout based on your pin login page structure
    <div className="flex h-dvh lg:min-h-screen flex-col items-center justify-center bg-gray-200">
      {/* Main Content Area (Layout adapts) */}
      <div className="flex flex-col justify-center items-center h-full w-full max-w-md md:max-w-none">
        {/* ---
    G         1. MOBILE VIEW CONTENT (Full screen)
            --- */}
        <div className="flex flex-col  flex-1 h-dvh md:hidden bg-white w-full p-8">
          <div className="text-center">
            {step === "phone" ? (
              <PhoneNumberInput {...formProps.phone} />
            ) : (
              <OtpInput {...formProps.otp} isMobile={true} />
            )}
          </div>
        </div>

        {/* ---
R           2. DESKTOP VIEW CONTENT (Centered Card)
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
