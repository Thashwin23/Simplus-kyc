"use client";
import DashboardHeader from "@/app/components/dashboard/home/Header";
import PortfolioAssetAllocation from "@/app/components/dashboard/home/PortfolioAssetAllocation";
import PortfolioPerformance from "@/app/components/dashboard/home/PortFolioPerformance";
import QuickLinks from "@/app/components/dashboard/home/QuickLinks";
import YourPortfolio from "@/app/components/dashboard/home/YourPortfolio";

export default function DashboardPage() {
  return (
    <>
      {/* MOBILE LAYOUT */}
      <div className="flex flex-col h-full min-h-screen md:hidden">
        <DashboardHeader />
        <main className="flex-1 p-5 space-y-4 mt-26 relative z-10">
          {/* Note: -mt-10 pulls cards over the header gradient if desired */}
          <YourPortfolio />
          <PortfolioPerformance />
          <PortfolioAssetAllocation />
          <div className="bg-white rounded-3xl p-1 mt-5">
            <h2 className="text-base font-extrabold text-[#32323E] mx-4 m-2">
              CALCULATORS
            </h2>
            <QuickLinks />
          </div>
        </main>
      </div>

      {/* DESKTOP LAYOUT */}
      <div className="hidden md:flex flex-col min-h-screen">
        <DashboardHeader />
        {/* Removed the mt-24 because Layout.jsx pt-16 handles it now */}
        <main className="relative z-50 flex-1 p-16 space-y-6">
          <div className="grid grid-cols-1 gap-10 mx-auto max-w-5xl">
            <YourPortfolio />
            <PortfolioAssetAllocation />
            <PortfolioPerformance />
            <div className="bg-white rounded-3xl p-2 relative z-60">
              <h2 className="text-base font-extrabold text-[#32323E]  uppercase tracking-tight mx-4 m-4">
                CALCULATORS
              </h2>
              <QuickLinks />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
