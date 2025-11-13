"use client";
import { Button, Card, message, Spin, Statistic } from "antd";
import { Suspense, useEffect, useMemo, useState } from "react";

import clientApi from "@/app/helpers/ClientApi";
import { Add, ArrowLeft2, ArrowCircleDown2, Edit2 } from "iconsax-react";
import { useRouter, useSearchParams } from "next/navigation";
import AddRecordDrawer from "@/app/components/dashboard/networth/AddRecordDrawer";

const MOCK_PROFILE_DATA = {
  _id: "6912b11e7bb6243c1ac24d2e",
  finProfileValues: [
    { type: "asset", name: "Savings", value: 100000, _id: "1" },
    { type: "asset", name: "Investments", value: 150000, _id: "5" },
    { type: "asset", name: "Real Estate", value: 500000, _id: "7" },
    { type: "liability", name: "Loan", value: 50000, _id: "2" },
    { type: "liability", name: "Credit Card", value: 5000, _id: "6" },
    { type: "monthly income", name: "Salary", value: 50000, _id: "3" },
    { type: "monthly expense", name: "Rent", value: 15000, _id: "4" },
  ],
  totalAssets: 750000,
  totalLiabilities: 55000,
  netWorth: 695000,
  // [GEMINI] Added other fields from your JSON
  totalMonthlyIncome: 50000,
  totalMonthlyExpenses: 15000,
  monthlyCashFlow: 35000,
};

const TAB_OPTIONS = [
  { label: "Assets", value: "asset" },
  { label: "Liabilities", value: "liability" },
  { label: "Monthly Income", value: "monthly income" },
  { label: "Expenses", value: "monthly expense" },
];

const NetworthCalculator = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // [GEMINI] Using MOCK_PROFILE_DATA directly
  const [profileData, setProfileData] = useState(MOCK_PROFILE_DATA);
  // [GEMINI] Set isLoading to false
  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState(
    searchParams.get("type") || "asset"
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  // [GEMINI] Removed fetchProfile function and its useEffect

  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam) {
      setSelectedType(typeParam);
    }
  }, [searchParams]);

  // [GEMINI] Memoized values to calculate counts and filtered list
  const { filteredValues, counts, hasData } = useMemo(() => {
    const values = profileData?.finProfileValues || [];
    const counts = {
      asset: 0,
      liability: 0,
      "monthly income": 0,
      "monthly expense": 0,
    };

    values.forEach((item) => {
      if (counts.hasOwnProperty(item.type)) {
        counts[item.type]++;
      }
    });

    const filtered = values.filter((item) => item.type === selectedType);
    // [GEMINI] Check if there are any values at all
    const hasData = values.length > 0;

    return { filteredValues: filtered, counts, hasData };
  }, [profileData, selectedType]);

  // [GEMINI] Sticky header logic
  useEffect(() => {
    const mainContent = document.getElementById("main-content");
    if (!mainContent) return;

    const handleScroll = () => {
      setIsSticky(mainContent.scrollTop > 10);
    };

    mainContent.addEventListener("scroll", handleScroll);
    return () => mainContent.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  // [GEMINI] Function to add new record to state locally
  const handleAddRecordLocally = (newRecord) => {
    setProfileData((prevData) => {
      const updatedValues = [
        ...prevData.finProfileValues,
        // Add new record with a temp ID
        { ...newRecord, _id: new Date().toISOString() },
      ];

      // Recalculate totals
      const totalAssets = updatedValues
        .filter((i) => i.type === "asset")
        .reduce((sum, i) => sum + (i.value || 0), 0);
      const totalLiabilities = updatedValues
        .filter((i) => i.type === "liability")
        .reduce((sum, i) => sum + (i.value || 0), 0);
      const totalMonthlyIncome = updatedValues
        .filter((i) => i.type === "monthly income")
        .reduce((sum, i) => sum + (i.value || 0), 0);
      const totalMonthlyExpenses = updatedValues
        .filter((i) => i.type === "monthly expense")
        .reduce((sum, i) => sum + (i.value || 0), 0);

      const netWorth = totalAssets - totalLiabilities;
      const monthlyCashFlow = totalMonthlyIncome - totalMonthlyExpenses;

      return {
        ...prevData,
        finProfileValues: updatedValues,
        totalAssets,
        totalLiabilities,
        netWorth,
        totalMonthlyIncome,
        totalMonthlyExpenses,
        monthlyCashFlow,
      };
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <Spin size="large" />
      </div>
    );
  }
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value || 0);
  };

  return (
    <div className="h-dvh flex flex-col bg-gray-100">
      {/* --- Sticky Header (Matches SS4) --- */}
      <div
        className={`sticky top-0 z-20 w-full flex items-center justify-between p-4 transition-colors ${
          isSticky ? "bg-white shadow-sm" : "bg-transparent text-white"
        }`}
      >
        <Button
          type="text"
          shape="circle"
          icon={<ArrowLeft2 size="28" color={isSticky ? "black" : "white"} />}
          onClick={() => router.back()}
          className={isSticky ? "bg-gray-100" : "bg-white/20"}
        />
        <h1
          className={`text-lg font-medium transition-opacity ${
            isSticky ? "opacity-100 text-black" : "opacity-0"
          }`}
        >
          Your Networth
        </h1>
        <Button
          type="text"
          shape="circle"
          icon={
            <ArrowCircleDown2 size="28" color={isSticky ? "black" : "white"} />
          }
          className={isSticky ? "bg-gray-100" : "bg-white/20"}
        />
      </div>

      {/* --- Main Scrolling Content --- */}
      <main id="main-content" className="flex-1 overflow-y-auto -mt-20">
        {/* Blue Header Section */}
        <div className="relative h-48 rounded-b-3xl bg-gradient-to-r from-blue-900 to-black">
          {/* Wave/Logo pattern from SS1 & SS3 */}
          <img
            src="/assets/wave-pattern.png" // Placeholder
            alt="header pattern"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>

        {/* Content Area (Overlapping card + tabs + list) */}
        <div className="p-4 -mt-24 z-10 relative">
          {/* Overlapping Card (SS1 & SS3) */}
          <Card className="rounded-2xl shadow-lg border-0">
            <div className="text-center p-4">
              {hasData ? (
                // --- Data State (SS3) ---
                <>
                  <p className="text-base text-gray-500 mb-1">Your Networth</p>
                  <Statistic
                    value={profileData.netWorth}
                    prefix="₹"
                    valueStyle={{
                      fontSize: "2.5rem",
                      fontWeight: 600,
                      color: "#1f2937",
                    }}
                    className="mb-1"
                  />
                  <p className="text-sm text-gray-400">
                    Total Assets - Total Liabilities
                  </p>
                </>
              ) : (
                // --- Empty State (SS1) ---
                <>
                  <p className="text-base text-gray-700 mb-4">Your Networth</p>
                  <Button
                    type="primary"
                    size="large"
                    icon={<Add size={20} color="white" />}
                    onClick={() => setIsDrawerOpen(true)}
                    className="bg-blue-600 border-blue-600 h-12 px-6"
                  >
                    Add Record
                  </Button>
                  <p className="text-sm text-gray-400 mt-4">
                    In order to calculate your total networth,
                    <br />
                    add your first asset or liability.
                  </p>
                </>
              )}
            </div>
          </Card>

          {/* --- Tab Filters (SS1 & SS3) --- */}
          {/* [GEMINI] Using custom mapped Buttons for tabs */}
          <div className="flex flex-wrap gap-2 my-4">
            {TAB_OPTIONS.map((tab) => {
              const isActive = selectedType === tab.value;
              const count = counts[tab.value] || 0;
              return (
                <Button
                  key={tab.value}
                  type={isActive ? "primary" : "default"}
                  // [GEMINI] Applying exact styling from screenshot
                  className={`rounded-full border font-medium px-4 py-1 h-auto ${
                    isActive
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-500 border-gray-300"
                  }`}
                  // [GEMINI] Disabled styling from SS1
                  disabled={!hasData}
                  onClick={() => setSelectedType(tab.value)}
                >
                  {tab.label}{" "}
                  <span
                    className={isActive ? "text-white/70" : "text-gray-400"}
                  >
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>

          {/* --- List Area (SS3) --- */}
          {hasData ? (
            <div className="bg-white rounded-2xl shadow-lg p-4">
              {filteredValues.length > 0 ? (
                <ul className="divide-y divide-gray-100">
                  {filteredValues.map((item) => (
                    <li
                      key={item._id}
                      className="flex justify-between items-center py-4"
                    >
                      <span className="text-base text-gray-800">
                        {item.name}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-base font-medium text-gray-900">
                          {formatCurrency(item.value)}
                        </span>
                        <Button
                          type="text"
                          shape="circle"
                          icon={<Edit2 size={20} className="text-gray-400" />}
                          // Add edit handler later
                          // onClick={() => handleEdit(item)}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                // [GEMINI] Show this if a tab is clicked but has no items
                <p className="text-center text-gray-500 py-10">
                  No records found for this category.
                </p>
              )}
            </div>
          ) : (
            // --- Empty State Text (SS1) ---
            <p className="text-center text-gray-500 mt-10">
              Your current {selectedType}s will appear here
              <br />
              once you add an entry.
            </p>
          )}
        </div>
      </main>

      {/* --- Floating Add Button (SS3) --- */}
      {hasData && (
        <Button
          type="primary"
          size="large"
          icon={<Add size={24} color="white" />}
          onClick={() => setIsDrawerOpen(true)}
          className=" w-fullfixed bottom-6 left-90 z-10 bg-blue-600 rounded-full shadow-lg h-14 w-14"
        />
      )}

      {/* --- Drawer --- */}
      <AddRecordDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        // [GEMINI] Updated onRecordAdded to call the new local function
        onRecordAdded={handleAddRecordLocally}
      />
    </div>
  );
};

// [GEMINI] --- Main Page Export ---
// Wrap the component in Suspense to support useSearchParams
export default function NetworthPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh flex-col bg-gray-100 items-center justify-center">
          <Spin size="large" />
        </div>
      }
    >
      <NetworthCalculator />
    </Suspense>
  );
}
