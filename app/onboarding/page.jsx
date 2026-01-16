"use client";
import React from "react";
import { useDashboardContext } from "@/app/context/context";
import { Button } from "antd";
import { useRouter } from "next/navigation";

// Sample data (including extra steps to prove scrolling works)
const steps = [
  {
    id: 1,
    title: "KYC",
    description:
      "Enter your PAN and Date of Birth to check if your KYC is already registered.",
    status: "completed",
  },
  {
    id: 2,
    title: "Set Up Investor Profile",
    description:
      "Share your tax, financial, and basic info so we can build your investment profile.",
    status: "current",
  },
  {
    id: 3,
    title: "Add Nominee",
    description:
      "Secure your investments by assigning a nominee who will inherit your account benefits.",
    status: "pending",
  },
  {
    id: 4,
    title: "Link Bank Account",
    description:
      "Connect your bank account for seamless deposits, withdrawals, and SIP payments.",
    status: "pending",
  },
  {
    id: 5,
    title: "Make Your First Investment",
    description:
      "Start building wealth by choosing a plan or fund and completing your first transaction.",
    status: "pending",
  },
  {
    id: 6,
    title: "Review & Submit",
    description: "Final review of all your details before submission.",
    status: "pending",
  },
  {
    id: 7,
    title: "Account Activation",
    description: "Wait for final approval from the admin team.",
    status: "pending",
  },
];

export default function OnboardingPage() {
  const router = useRouter();

  // Context data
  const contextData = useDashboardContext();
  const fullName = contextData?.fullName || "Micheal Scott";
  const panNumber = contextData?.panNumber || "EDPJD93843";

  return (
    // 1. OUTER LAYOUT: Fixed height using 'dvh' (Dynamic Viewport Height)
    // overflow-hidden prevents the whole page from bouncing/scrolling
    <div className="h-[100dvh] w-full bg-gray-100 flex flex-col overflow-hidden font-sans ">
      {/* --- HEADER (Fixed Top) --- */}
      {/* shrink-0 ensures this never gets crushed */}
      <div className="shrink-0 relative w-full bg-gradient-to-r from-[#111B22] to-[#2437b4] pb-32 pt-8 px-6 transition-all rounded-b-3xl md:rounded-b-none">
        {/* Logo Overlay */}
        <div className="absolute inset-0 flex justify-end items-start pointer-events-none">
          <img
            src="/assets/LOGO_B.svg"
            alt="logo pattern"
            className="object-contain w-[65%] opacity-40 translate-y-[5px] translate-x-[10px] md:w-[30%]"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
        {/* Text */}
        <div className="relative z-10 max-w-2xl mx-auto text-white mt-2">
          <h1 className="text-2xl font-semibold capitalize">{fullName}</h1>
          <p className="text-sm font-light text-[#EBEBF0] mt-1 uppercase">
            {panNumber}
          </p>
        </div>
      </div>

      {/* --- CONTENT AREA (Fills rest of screen) --- */}
      <div className="flex-1 relative w-full max-w-[600px] mx-auto">
        {/* 2. CARD CONTAINER (Absolute Overlay) 
            - Top: Negative margin (-top-20) pulls it over header
            - Bottom: Fixed to bottom-4 (16px from bottom edge)
            - Flex-col: Enables internal structure
        */}
        <div className="absolute -top-20 left-4 right-4 bottom-4 bg-white rounded-3xl   flex flex-col overflow-hidden">
          {/* A. Card Header (Fixed) */}
          <div className="shrink-0 px-6 pt-6 pb-2 bg-white z-10">
            <h2 className="text-lg font-bold text-[#111B22]">
              Complete Your Onboarding
            </h2>
          </div>

          {/* B. Scrollable List (Flexible) 
              - flex-1: Fills the middle space
              - overflow-y-auto: Only this part scrolls
          */}
          <div className="flex-1 overflow-y-auto px-6 py-2">
            <div className="flex flex-col pb-4">
              {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                const isCompleted = step.status === "completed";
                const isCurrent = step.status === "current";
                const isPending = step.status === "pending";

                return (
                  <div key={step.id} className="flex gap-4">
                    {/* Icon Column */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`
                          z-10 flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold shrink-0 transition-all duration-300
                          ${isCompleted ? "bg-[#00B050] text-white" : ""} 
                          ${
                            isCurrent
                              ? "bg-[#324CEA] text-white shadow-md ring-2 ring-blue-100"
                              : ""
                          } 
                          ${isPending ? "bg-[#EBEBF0] text-gray-400" : ""}
                        `}
                      >
                        {isCompleted ? (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        ) : (
                          `0${step.id}`
                        )}
                      </div>
                      {!isLast && (
                        <div
                          className={`w-[2px] grow min-h-[40px] my-1 ${
                            isCompleted ? "bg-[#324CEA]" : "bg-[#EBEBF0]"
                          }`}
                        />
                      )}
                    </div>

                    {/* Text Column */}
                    <div className="pb-6 pt-1">
                      <h3
                        className={`text-base font-bold ${
                          isCompleted ? "text-[#868686]" : "text-[#000000]"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-sm font-medium text-gray-500 mt-1 leading-snug ${
                          isCompleted ? "text-[#AEAEAE]" : "text-[#727272]"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* C. Button (Fixed Bottom) 
              - shrink-0: Prevents squashing
          */}
          <div className="shrink-0 p-6 border-t border-gray-100 bg-white">
            <Button
              type="primary"
              size="large"
              block
              className="h-[50px]! rounded-xl text-[18px] font-semibold! bg-[#111B22]! hover:bg-black border-none "
              onClick={() => router.push("/account-setup")}
            >
              Continue Onboarding
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
