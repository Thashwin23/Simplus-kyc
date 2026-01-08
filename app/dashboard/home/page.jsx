"use client";
import DashboardHeader from "@/app/components/dashboard/home/Header";
import PortfolioAssetAllocation from "@/app/components/dashboard/home/PortfolioAssetAllocation";
import PortfolioPerformance from "@/app/components/dashboard/home/PortFolioPerformance";
import QuickLinks from "@/app/components/dashboard/home/QuickLinks";
import YourPortfolio from "@/app/components/dashboard/home/YourPortfolio";

export default function DashboardPage() {
  return (
    <>
      {/* --- MOBILE LAYOUT --- */}
      <div className="flex flex-col h-full min-h-screen bg-gray-100 md:hidden border- border-red-900">
        {/* Header with blue gradient */}
        <DashboardHeader />

        {/* Main Content Area (scrollable) */}
        {/* Using negative margin to pull the content up over the header */}
        <main className="flex-1 gap-2 overflow-y-auto p-5  space-y-4 max-md:mt-24">
          {/* <YourPortfolio /> */}
          {/* <PortfolioPerformance /> */}
          {/* <PortfolioAssetAllocation /> */}

          <div className="bg-white rounded-3xl p-1 mt-5 relative z-60">
            <h2 className="text-base font-extrabold font-stretch-50% text-[#32323E] mx-4 m-2 ">
              CALCULATORS
            </h2>
            <QuickLinks />
          </div>

          {/* Spacer at the bottom to ensure all content can be seen */}
          <div className="h-4"></div>
        </main>
      </div>

      {/* --- NEW DESKTOP LAYOUT --- */}
      {/* [GEMINI] Updated desktop layout to match your new screenshot */}
      <div className="hidden md:flex flex-col min-h-screen bg-gray-100 ">
        <DashboardHeader />
        {/* [GEMINI] Using same overlap and scroll as mobile */}
        <main className=" relative z-50 flex-1 overflow-y-auto p-8 mt-24  space-y-6">
          {/* [GEMINI] Using a 2-column grid for the main content area */}
          {/* [GEMINI] This now correctly maps to the screenshot's grid */}
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 mx-auto max-w-7xl  ">
            {/* Row 1 */}
            {/* <YourPortfolio /> */}
            {/* <PortfolioAssetAllocation />  */}

            {/* Row 2 */}
            {/* <PortfolioPerformance /> */}
            <div className="bg-white rounded-4xl  p-2 relative z-60 ">
              <h2 className="text-base! font-extrabold  text-[#32323E] mx-4 m-2 ">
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
