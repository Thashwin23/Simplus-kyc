"use client";
import DashboardHeader from "@/app/components/dashboard/home/Header";
import PortfolioAssetAllocation from "@/app/components/dashboard/home/PortfolioAssetAllocation";
import PortfolioPerformance from "@/app/components/dashboard/home/PortFolioPerformance";
import QuickLinks from "@/app/components/dashboard/home/QuickLinks";
import YourPortfolio from "@/app/components/dashboard/home/YourPortfolio";

export default function DashboardPage() {
  return (
    // Mobile-first layout: h-screen with flex-col
    <div className="flex flex-col h-full min-h-screen bg-gray-100 md:hidden">
      {/* Header with blue gradient */}
      <DashboardHeader />

      {/* Main Content Area (scrollable) */}
      {/* Using negative margin to pull the content up over the header */}
      <main className="flex-1 gap-2 overflow-y-auto p-5 -mt-24 space-y-4">
        <YourPortfolio />
        <PortfolioPerformance />
        <PortfolioAssetAllocation />
        <QuickLinks />

        {/* Spacer at the bottom to ensure all content can be seen */}
        <div className="h-4"></div>
      </main>

      {/* Note: The BottomNav has been removed as it's not in the new design.
        We can add a desktop layout later.
      */}
    </div>
  );
}
