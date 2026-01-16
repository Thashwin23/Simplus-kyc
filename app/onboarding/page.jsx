"use client";
import React from "react";
import { useDashboardContext } from "@/app/context/context";
import { Button } from "antd";
import { useRouter } from "next/navigation";

// Sample data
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
  const contextData = useDashboardContext();
  const fullName = contextData?.fullName || "Micheal Scott";
  const panNumber = contextData?.panNumber || "EDPJD93843";

  return (
    // 1. MAIN CONTAINER
    // Mobile: overflow-hidden is fine because the inner 'scroll-wrapper' handles scroll.
    // Desktop: overflow-hidden prevents page bounce.
    <div className="h-[100dvh] w-full bg-gray-100 flex flex-col overflow-hidden font-sans">
      {/* 2. RESPONSIVE SCROLL WRAPPER 
          - Mobile: 'overflow-y-auto' makes this the main scrollable area for Header + Card.
          - Desktop: 'md:overflow-hidden' & 'md:flex-col' freezes the page so only the card internally scrolls.
      */}
      <div className="flex-1 w-full relative overflow-y-auto md:overflow-hidden md:flex md:flex-col">
        {/* --- HEADER --- */}
        <div className="w-full shrink-0 bg-gradient-to-r from-[#111B22] to-[#2437b4] pb-32 pt-8 px-6 transition-all rounded-b-3xl md:rounded-b-none relative">
          <div className="absolute inset-0 flex justify-end items-start pointer-events-none">
            <img
              src="/assets/LOGO_B.svg"
              alt="logo pattern"
              className="object-contain w-[65%] opacity-40 translate-y-[5px]  md:w-[30%]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
          <div className="relative z-10 max-w-2xl  mx-auto  text-white mt-2 ">
            <h1 className="text-2xl font-semibold capitalize">{fullName}</h1>
            <p className="text-sm font-light text-[#EBEBF0] mt-1 uppercase">
              {panNumber}
            </p>
          </div>
        </div>

        {/* --- DESKTOP SPACER / MOBILE FLOW WRAPPER --- 
            - Mobile: This is just part of the flow.
            - Desktop: 'md:flex-1 md:relative' creates the coordinate system for the absolute card.
        */}
        <div className="md:flex-1 md:relative md:w-full md:max-w-[710px] md:mx-auto">
          {/* --- THE CARD --- 
              MOBILE STYLES:
               - 'relative -mt-20 mx-4 mb-28': Flows naturally, overlaps header, adds bottom margin for fixed button.
               - 'h-auto': Grows with content.
              
              DESKTOP STYLES (md:):
               - 'md:absolute md:-top-20 md:bottom-4 md:inset-x-0': Fixed overlay position.
               - 'md:flex md:flex-col md:overflow-hidden': Enables internal scrolling.
               - 'md:m-0 md:mb-4': Resets mobile margins.
          */}
          <div
            className="
            relative -mt-20 mx-4 mb-28 bg-white rounded-3xl  flex flex-col
            md:absolute md:-top-20 md:bottom-4 md:inset-x-0 md:m-0 md:mb-4 md:overflow-hidden
          "
          >
            {/* Card Header (Fixed in Desktop mode) */}
            <div className="shrink-0 px-6 pt-6 pb-2 bg-white rounded-t-3xl">
              <h2 className="text-xl font-bold text-[#111B22]">
                Complete Your Onboarding
              </h2>
            </div>

            {/* List Content 
                - Mobile: 'h-auto' (Expands fully).
                - Desktop: 'md:flex-1 md:overflow-y-auto' (Scrolls internally).
            */}
            <div className="px-6 py-4 pb-6 md:flex-1 md:overflow-y-auto">
              <div className="flex flex-col">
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
                                ? "bg-[#324CEA] text-white  ring-2 ring-blue-100"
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

            {/* DESKTOP BUTTON (Hidden on Mobile) 
                - Stays inside the card container.
            */}
            <div className="hidden md:block shrink-0 p-6 border-t border-gray-100 bg-white">
              <Button
                type="primary"
                size="large"
                block
                className="h-[50px]! rounded-xl text-[18px] font-semibold! bg-[#111B22]! hover:bg-black border-none"
                onClick={() => router.push("/account-setup")}
              >
                Continue Onboarding
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MOBILE BUTTON (Hidden on Desktop)
          - Fixed to viewport bottom.
          - Outside scroll area.
      */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-6 bg-white border-t border-gray-100">
        <Button
          type="primary"
          size="large"
          block
          className="h-[50px]! rounded-xl text-[18px] font-semibold! bg-[#111B22]! hover:bg-black border-none"
          onClick={() => router.push("/account-setup")}
        >
          Continue Onboarding
        </Button>
      </div>
    </div>
  );
}
