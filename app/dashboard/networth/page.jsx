"use client";
import { Button, Card, message, Spin, Statistic } from "antd";
import { Suspense, useEffect, useMemo, useState } from "react";

import clientApi from "@/app/helpers/ClientApi";
import {
  Add,
  ArrowLeft2,
  ArrowCircleDown2,
  Edit2,
  ArrowLeft,
} from "iconsax-react";
import { useRouter, useSearchParams } from "next/navigation";
import AddRecordDrawer from "@/app/components/dashboard/networth/AddRecordDrawer";
import EditRecordDrawer from "@/app/components/dashboard/networth/EditRecordDrawer";

const MOCK_PROFILE_DATA = {
  _id: "6912b11e7bb6243c1ac24d2e",
  finProfileValues: [
    { type: "asset", name: "Savings", value: 100000, _id: "1" },
    { type: "asset", name: "Savings", value: 100000, _id: "11" },
    { type: "asset", name: "Savings", value: 100000, _id: "12" },
    { type: "asset", name: "Savings", value: 100000, _id: "13" },
    { type: "asset", name: "Savings", value: 100000, _id: "14" },
    { type: "asset", name: "Savings", value: 100000, _id: "16" },
    { type: "asset", name: "Savings", value: 100000, _id: "15" },
    { type: "asset", name: "Savings", value: 100000, _id: "17" },
    { type: "asset", name: "Savings", value: 100000, _id: "18" },
    { type: "asset", name: "Savings", value: 100000, _id: "19" },
    { type: "asset", name: "Savings", value: 100000, _id: "20" },
    { type: "asset", name: "Savings", value: 100000, _id: "21" },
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
  const [selectedType, setSelectedType] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const [ListId, setListId] = useState("");
  const [isSticky, setIsSticky] = useState(false);

  // [GEMINI] Removed fetchProfile function and its useEffect

  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam) {
      setSelectedType(typeParam);
    }
  }, [searchParams]);

  console.log(selectedType, "type");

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
  // const handleAddRecordLocally = (newRecord) => {
  //   setProfileData((prevData) => {
  //     const updatedValues = [
  //       ...prevData.finProfileValues,
  //       // Add new record with a temp ID
  //       { ...newRecord, _id: new Date().toISOString() },
  //     ];

  //     // Recalculate totals
  //     const totalAssets = updatedValues
  //       .filter((i) => i.type === "asset")
  //       .reduce((sum, i) => sum + (i.value || 0), 0);
  //     const totalLiabilities = updatedValues
  //       .filter((i) => i.type === "liability")
  //       .reduce((sum, i) => sum + (i.value || 0), 0);
  //     const totalMonthlyIncome = updatedValues
  //       .filter((i) => i.type === "monthly income")
  //       .reduce((sum, i) => sum + (i.value || 0), 0);
  //     const totalMonthlyExpenses = updatedValues
  //       .filter((i) => i.type === "monthly expense")
  //       .reduce((sum, i) => sum + (i.value || 0), 0);

  //     const netWorth = totalAssets - totalLiabilities;
  //     const monthlyCashFlow = totalMonthlyIncome - totalMonthlyExpenses;

  //     return {
  //       ...prevData,
  //       finProfileValues: updatedValues,
  //       totalAssets,
  //       totalLiabilities,
  //       netWorth,
  //       totalMonthlyIncome,
  //       totalMonthlyExpenses,
  //       monthlyCashFlow,
  //     };
  //   });
  // };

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

  const dynamicCardContent = useMemo(() => {
    if (!profileData) {
      return {
        label: "Your Networth",
        value: 0,
        description: "Total Assets - Total Liabilities",
      };
    }

    switch (selectedType) {
      case "asset":
        return {
          label: "Total Assets",
          value: profileData.totalAssets,
          description: "All your assets",
        };
      case "liability":
        return {
          label: "Total Liabilities",
          value: profileData.totalLiabilities,
          description: "All your liabilities",
        };
      case "monthly income":
        return {
          label: "Total Monthly Income",
          value: profileData.totalMonthlyIncome,
          description: "Your total monthly earnings",
        };
      case "monthly expense":
        return {
          label: "Total Monthly Expenses",
          value: profileData.totalMonthlyExpenses,
          description: "Your total monthly spending",
        };
      default:
        return {
          label: "Your Networth",
          value: profileData.netWorth,
          description: "Total Assets - Total Liabilities",
        };
    }
  }, [profileData, selectedType]);

  //related to edit drawer
  const handleEditDrawerOpen = (id) => {
    setEditDrawerOpen(true);
    setListId(id);
  };

  return (
    <div className="h-dvh flex flex-col bg-gray-100">
      {/* --- Sticky Header (Matches SS4) --- */}
      <div
        className={`sticky top-0   z-20 w-full flex items-center justify-between pb-2 px-4 transition-colors ${
          isSticky ? "bg-white shadow-sm" : "bg-transparent text-white"
        }`}
      >
        <Button
          type="text"
          icon={<ArrowLeft size="28" color="black" className=" mt-1!" />}
          onClick={() => router.back()}
          className="bg-white! mt-6!"
        />
        <h1
          className={`text-lg font-medium transition-opacity ${
            isSticky ? "opacity-100 text-black" : "opacity-0"
          }`}
        >
          {dynamicCardContent.label}
        </h1>
        <Button
          type="text"
          icon={<ArrowCircleDown2 size="28" color="black" className=" mt-1!" />}
          className={`${
            isSticky ? "bg-gray-100" : "bg-white/20"
          } bg-white!  mt-6!`}
        />
      </div>

      {/* --- Main Scrolling Content --- */}
      <main id="main-content" className="flex-1 overflow-y-auto -mt-18">
        {/* Blue Header Section */}
        <div className="relative rounded-b-3xl text-white p-14 pb-28 overflow-hidden">
          {/* ✅ Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#111B22] to-[#2437b4]" />

          {/* ✅ Logo image properly aligned to top-right */}
          <div className="absolute inset-0 flex justify-end items-start z-0">
            <img
              src="/assets/LOGO_B.png"
              alt="logo"
              className="object-contain w-[55%] h-auto opacity-90 translate-y-[-55px] translate-x-[10px] md:w-[30%] md:translate-y-[-90px] md:translate-x-[20px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>

          {/* Foreground content */}
          <div className="relative flex justify-between items-center z-10 px-4 max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mt-6">
              {/* <div
                onClick={() => console.log("Profile clicked")}
                className="flex items-center justify-center w-12 h-12 bg-white rounded-xl hover:bg-white/30 cursor-pointer transition-all duration-200"
              >
                <User size={30} color="black" />
              </div> */}
            </div>
          </div>
        </div>

        {/* Content Area (Overlapping card + tabs + list) */}
        <div className="p-6 -mt-24 z-10 relative">
          {/* Overlapping Card (SS1 & SS3) */}
          <Card className="rounded-2xl! border-0">
            <div className="text-center p-2">
              {hasData ? (
                <>
                  {/* [GEMINI] Using dynamic content */}
                  <p className="text-base text-[#32323E] font-bold mb-1">
                    {dynamicCardContent.label}
                  </p>
                  <Statistic
                    value={dynamicCardContent.value}
                    prefix="₹"
                    valueStyle={{
                      fontSize: "2.4rem",
                      fontWeight: 700,
                      color: "#1f2937",
                    }}
                    className="mb-1"
                  />
                  <p className="text-sm font-medium text-[#707175]">
                    {dynamicCardContent.description}
                  </p>
                </>
              ) : (
                <>
                  {/* Title Placeholder */}
                  <p className="text-base text-gray-700 mb-4">
                    {typeMap[selectedType].label}
                  </p>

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
                    Add your first {selectedType} to see the total.
                  </p>
                </>
              )}
            </div>
          </Card>

          {/* --- Tab Filters (SS1 & SS3) --- */}
          {/* [GEMINI] Using custom mapped Buttons for tabs */}
          <div className="flex flex-wrap gap-2 my-6">
            {TAB_OPTIONS.map((tab) => {
              const isActive = selectedType === tab.value;
              const count = counts[tab.value] || 0;
              return (
                <Button
                  key={tab.value}
                  type={isActive ? "primary" : "default"}
                  // [GEMINI] Applying exact styling from screenshot
                  className={`rounded-xl! border font-medium px-4! py-5! h-auto ${
                    isActive
                      ? "bg-[#324CEA]! text-white"
                      : "bg-white text-[#324CEA]! border-gray-300"
                  }`}
                  // [GEMINI] Disabled styling from SS1
                  disabled={!hasData}
                  onClick={() => setSelectedType(tab.value)}
                >
                  {tab.label}{" "}
                  <span className={isActive ? "text-white" : "text-[#324CEA]!"}>
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>

          {/* --- List Area (SS3) --- */}
          {hasData ? (
            <div className="bg-white rounded-2xl  p-3">
              {filteredValues.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {filteredValues.map((item) => (
                    <li
                      key={item._id}
                      className="flex justify-between items-center py-2"
                    >
                      <span className="text-base font-medium! text-black">
                        {item.name}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-base font-semibold! text-black">
                          {formatCurrency(item.value)}
                        </span>
                        <Button
                          type="text"
                          shape="circle"
                          icon={<Edit2 size={20} color="black" />}
                          // Add edit handler later
                          onClick={() => handleEditDrawerOpen(item?._id)}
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
          className=" w-36! fixed bottom-10 left-68 z-10 py-4! px-2! bg-[#324CEA]! rounded-xl h-14"
        >
          Add Record
        </Button>
      )}

      {/* --- Drawer --- */}
      <AddRecordDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
      <EditRecordDrawer
        finProfileValues={profileData?.finProfileValues}
        editItemId={ListId}
        open={editDrawerOpen}
        onClose={() => setEditDrawerOpen(false)}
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
