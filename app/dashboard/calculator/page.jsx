"use client";
import { Button, Card, Spin, Statistic, Tag } from "antd";
import { Suspense, useEffect, useMemo, useState } from "react";

import AddRecordDrawer from "@/app/components/dashboard/calculator/AddRecordDrawer";
import EditRecordDrawer from "@/app/components/dashboard/calculator/EditRecordDrawer";
import clientApi from "@/app/helpers/ClientApi";
import { Add, ArrowLeft, Edit2 } from "iconsax-react";
import { useRouter, useSearchParams } from "next/navigation";
import GlobalTabs from "@/app/components/dashboard/calculator/TabOptions";

const TAB_OPTIONS = [
  { label: "Assets", value: "asset" },
  { label: "Liabilities", value: "liability" },
  { label: "Monthly Expenses", value: "monthly expense" },
  { label: "Monthly Income", value: "monthly income" },
  { label: "Monthly Investment", value: "monthly investment" },
];

const formatCurrency = (value) => {
  const number = Number(value || 0);

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(number);
};

const formatValue = (value, type) => {
  const number = Number(value || 0);

  // Ratio → always percentage
  if (type?.toLowerCase().includes("ratio")) {
    return `${number.toFixed(2)}%`;
  }

  // Currency → always ₹
  if (type?.toLowerCase().includes("currency")) {
    return formatCurrency(number);
  }

  // Default → show plain number
  return number;
};

const NetworthCalculator = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQueryType = searchParams.get("type"); // [GEMINI] Get the type from the URL

  const [profileData, setProfileData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const [ListId, setListId] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // [GEMINI] --- ALL HOOKS MOVED TO TOP (BEFORE EARLY RETURN) ---

  //fetch financial data

  const fetchFinancialData = async (showLoader = true) => {
    if (showLoader) setIsLoading(true);

    try {
      const response = await clientApi.get("/financial-profile");
      const data = response.data;
      setProfileData(data);
    } catch (error) {
      console.error("Error fetching financial data:", error);
    } finally {
      if (showLoader) setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFinancialData(true);
  }, []);

  useEffect(() => {
    // [GEMINI] This sets the *tab* state
    const typeParam = searchParams.get("type");
    if (
      typeParam === "asset" ||
      typeParam === "liability" ||
      typeParam === "monthly income" ||
      typeParam === "monthly investment" ||
      typeParam === "monthly expense"
    ) {
      setSelectedType(typeParam);
    } else {
      // Default to asset for 'net-worth', 'monthly-cash-flow', etc.
      setSelectedType("asset");
    }
  }, [searchParams]);

  // Sticky header logic
  useEffect(() => {
    if (!isLoading) {
      const mainContent = document.getElementById("main-content");
      if (!mainContent) return;

      const handleScroll = () => {
        const scrollTop = mainContent.scrollTop;
        setIsSticky(scrollTop > 10);
      };

      mainContent.addEventListener("scroll", handleScroll);
      return () => mainContent.removeEventListener("scroll", handleScroll);
    }
  }, [isLoading]);

  // Effect to check screen size for drawer placement
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768); // 768px is Tailwind's 'md' breakpoint
    };

    handleResize(); // Set initial value on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Memoized values to calculate counts and filtered list
  const { filteredValues, counts, hasData } = useMemo(() => {
    const values = profileData?.finProfileValues || [];
    const counts = {
      asset: 0,
      liability: 0,
      "monthly income": 0,
      "monthly expense": 0,
      "monthly investment": 0,
    };
    values.forEach((item) => {
      if (counts.hasOwnProperty(item.type)) {
        counts[item.type]++;
      }
    });
    const filtered = values.filter((item) => item.type === selectedType);
    const hasData = values.length > 0;
    return { filteredValues: filtered, counts, hasData };
  }, [profileData, selectedType]);

  // Memoized dynamic content for the main card
  const dynamicCardContent = useMemo(() => {
    if (!profileData) {
      return {
        label: "Loading...",
        value: 0,
        description: "",
        isDanger: false,
      };
    }
    const val = (key) => Number(profileData[key] || 0);
    // [GEMINI] Use urlQueryType from searchParams
    switch (urlQueryType) {
      case "net-worth":
        return {
          label: "Your Networth",
          value: profileData.netWorth,
          description: "Total Current Assets - Total Current Liabilities",
          type: "currency",
          isDanger: val("netWorth") <= 0,
        };
      case "monthly-cash-flow":
        return {
          label: "Monthly Cash Flow",
          value: profileData.monthlyCashFlow,
          description: "Total Monthly Income - Total Monthly Expenses",
          type: "currency",
          isDanger: val("monthlyCashFlow") <= 0,
        };
      case "monthly-expense-ratio":
        return {
          label: "Monthly Expense Ratio",
          value: profileData?.monthlyExpenseRatio,
          description:
            "Total Monthly Expenses / Total Monthly Net Income * 100",
          type: "ratio", // [GEMINI] Custom type
          isDanger: val("monthlyExpenseRatio") > 50,
        };
      // [GEMINI] Add placeholders for other links
      case "monthly-emi-ratio":
        return {
          label: "Monthly Loans EMI Ratio",
          value: profileData?.monthlyLoansEMIRatio, // Placeholder
          description:
            "Total Loans Monthly EMI / Total Monthly Net Income * 100",
          type: "ratio",
          isDanger: val("monthlyLoansEMIRatio") > 25,
        };
      case "monthly-savings-ratio":
        return {
          label: "Monthly Savings Ratio",
          value: profileData?.monthlySavingsRatio, // Placeholder
          description: "Total Monthly Savings / Total Monthly Net Income * 100",
          type: "ratio",
          isDanger: val("monthlySavingsRatio") < 25,
        };
      case "monthly-investment-ratio":
        return {
          label: "Monthly Investment Ratio",
          value: profileData?.monthlyInvestmentRatio, // Placeholder
          description:
            "Total Monthly Investments / Total Monthly Net Income * 100",
          type: "ratio",
          isDanger: val("monthlyInvestmentRatio") < 25,
        };
      // [GEMINI] Default to Networth if type is 'asset' or anything else
      case "asset":
      case "liability":
      case "monthly income":
      case "monthly expense":
      default:
        return {
          label: "Your Networth",
          value: profileData?.netWorth,
          description: "Total Current Assets - Total Current Liabilities",
          type: "currency",
          isDanger: val("netWorth") <= 0,
        };
    }
  }, [profileData, urlQueryType]);

  // [GEMINI] --- END OF HOOKS ---

  // Early return for loading state (NOW SAFE)
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <Spin size="large" />
      </div>
    );
  }

  // --- Helper Functions ---

  const handleEditDrawerOpen = (id) => {
    setEditDrawerOpen(true);
    setListId(id);
  };

  // --- Render ---

  return (
    <div className="h-dvh flex flex-col bg-gray-100">
      {/* --- Sticky/Static Header --- */}
      <div
        className={`
    w-full z-30 transition-colors
    ${isSticky ? "sticky top-0 bg-white shadow-sm" : "bg-transparent"} 
  `}
      >
        <div
          className={`
      ${isDesktop ? "mx-auto pr-6 pl-6" : "mx-auto px-6"}
      max-w-6xl mx-auto pt-5 pb-4  flex items-center justify-between
    `}
        >
          {/* LEFT ICON */}
          <Button
            type="primary"
            icon={<ArrowLeft size={28} color="black" className="mt-1!" />}
            onClick={() => router.back()}
            className="bg-white! rounded-xl! w-9! h-9!"
          />
          {/* TITLE (same behavior for both mobile + desktop) */}
          <h1
            className={`
      text-base font-bold transition-opacity
      ${isSticky ? "opacity-100 text-black" : "opacity-0"}
    `}
          >
            {dynamicCardContent.label}
          </h1>
          {/* RIGHT ICON */}
          {hasData && (
            <Button
              type="primary"
              icon={<img src="/assets/download.svg" className="w-7 h-7" />}
              className="bg-white! rounded-xl! w-9! h-9!"
            />
          )}
        </div>
      </div>

      {/* --- Main Scrolling Content --- */}
      <main id="main-content" className="flex-1 overflow-y-auto -mt-20">
        {/* Blue Header Section */}
        <div className="relative rounded-b-3xl text-white p-14 pb-34 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#111B22] to-[#2437b4]" />
          <div className="absolute inset-0 flex justify-end items-start z-0">
            <img
              src="/assets/LOGO_B.svg"
              alt="logo"
              className="object-contain w-[60%] h-auto   opacity-90 translate-y-[10px] translate-x-[10px] md:w-[30%] md:translate-y-[-90px] md:translate-x-[20px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        </div>

        {/* Content Area (Overlapping card + tabs + list) */}
        <div className="p-6 -mt-24 z-10 relative md:max-w-6xl md:mx-auto">
          {/* Overlapping Card (SS1 & SS3) */}
          <Card className="rounded-2xl! border-0">
            <div className="text-center p-2">
              {hasData ? (
                <>
                  <p className="text-base text-[#32323E] font-bold mb-1">
                    {dynamicCardContent.label}
                  </p>
                  {/* [GEMINI] Using formatValue helper */}
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <span
                      className="text-4xl font-bold text-[#1f2937]"
                      style={{ fontSize: "2.4rem", fontWeight: 700 }}
                    >
                      {formatValue(
                        dynamicCardContent.value,
                        dynamicCardContent.type
                      )}
                    </span>

                    {/* [GEMINI] Conditional Danger Tag */}
                    {dynamicCardContent.isDanger && (
                      <Tag
                        color="#FF3B30" // iOS Red color
                        className="
                          border-0 rounded-xl! px-3! py-0.5! 
                          text-white! font-semibold! text-sm!
                          flex! items-center! justify-center! 
                        
                        "
                        // Custom styling to mimic the "brush" or "sticker" look slightly
                        style={{
                          backgroundColor: "#FF3B30",
                          color: "white",
                        }}
                      >
                        Danger
                      </Tag>
                    )}
                  </div>
                  <p className="text-sm font-medium text-[#707175] mt-2">
                    {dynamicCardContent.description}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-base font-bold text-gray-700 mb-4 capitalize">
                    {/* [GEMINI] Changed this to show the selected tab */}
                    Total {selectedType}
                  </p>
                  <button
                    onClick={() => setIsDrawerOpen(true)}
                    className={`flex items-center gap-2 px-4 h-12 rounded-2xl text-lg font-semibold border border-dashed border-[#324CEA] text-[#324CEA] ${
                      isDesktop ? "mx-auto" : "ml-20!"
                    }`}
                  >
                    <Add size={28} color="#324CEA" />
                    Add Record
                  </button>
                  <p className="text-sm font-medium text-gray-400 mt-4">
                    In order to calculate your total networth, add your first{" "}
                    {selectedType}.
                  </p>
                </>
              )}
            </div>
          </Card>

          {/* --- Tab Filters (SS1 & SS3) --- */}
          <div className="flex justify-between items-center">
            <GlobalTabs
              value={selectedType}
              onChange={setSelectedType}
              variant="stat"
              hasData={hasData}
              counts={counts}
            />
            {hasData && isDesktop && (
              <Button
                type="primary"
                size="large"
                icon={<Add size={24} color="white" />}
                onClick={() => setIsDrawerOpen(true)}
                className="w-36!  z-10 py-4! px-2! bg-[#02BA5D]! rounded-xl h-14"
              >
                Add Record
              </Button>
            )}
          </div>

          {/* --- List Area (SS3) --- */}
          {hasData ? (
            <div className="bg-white rounded-2xl p-4">
              {filteredValues.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {filteredValues.map((item) => (
                    <li
                      key={item._id}
                      className="flex justify-between items-center py-3"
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
                          onClick={() => handleEditDrawerOpen(item?._id)}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-center text-gray-500 py-10">
                  No records found for this category.
                </p>
              )}
            </div>
          ) : (
            <p className="text-center font-medium text-[#707175] mt-25">
              Your current {selectedType}s will appear here
              <br />
              once you add an entry.
            </p>
          )}
        </div>
      </main>

      {/* --- Floating Add Button (SS3) --- */}
      <div className="w-full flex justify-end pr-8 pb-8 items-center">
        {hasData && !isDesktop && (
          <Button
            type="primary"
            size="large"
            icon={<Add size={28} color="white" />}
            onClick={() => setIsDrawerOpen(true)}
            className="w-38! text-base! z-10 bg-[#02BA5D]! rounded-xl! h-14!"
          >
            Add Record
          </Button>
        )}
      </div>
      {/* --- Drawer --- */}
      <AddRecordDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        // [GEMINI] Pass placement prop
        placement={isDesktop ? "right" : "bottom"}
        isDesktop={isDesktop}
        fetchFinancialData={fetchFinancialData}
      />
      <EditRecordDrawer
        finProfileValues={profileData?.finProfileValues}
        editItemId={ListId}
        open={editDrawerOpen}
        onClose={() => setEditDrawerOpen(false)}
        // [GEMINI] Pass placement prop
        placement={isDesktop ? "right" : "bottom"}
        isDesktop={isDesktop}
        fetchFinancialData={fetchFinancialData}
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
