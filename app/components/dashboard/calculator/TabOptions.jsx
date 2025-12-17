"use client";

import { Button } from "antd";

// Shared tab options used across the app
const TAB_OPTIONS = [
  { label: "Assets", value: "asset" },
  { label: "Liabilities", value: "liability" },
  { label: "Monthly Expenses", value: "monthly expense" },
  { label: "Monthly Income", value: "monthly income" },
  { label: "Monthly Investment", value: "monthly investment" },
];

export default function GlobalTabs({
  value,
  onChange,
  variant = "simple",
  hasData = true,
  counts = {},
  tabs = TAB_OPTIONS,

  // ✅ NEW PROPS
  disableTabsFiltering = false,
  description = "",
}) {

  // ===============================
  // FILTER TABS BASED ON DESCRIPTION
  // ===============================

const normalizeDescription = (text = "") => {
  return text
    .toLowerCase()
    // singular ↔ plural fixes
    .replace("liabilities", "liability")
    .replace("assets", "asset")
    // business meaning fixes
    .replace("monthly net income", "monthly income");
};


const normalizedDescription = normalizeDescription(description);


  const visibleTabs =
    disableTabsFiltering && description
      ? tabs.filter((tab) =>
          normalizedDescription.includes(tab.value)
        )
      : tabs;

  return (
    <div className="flex gap-3 flex-wrap my-5">
      {visibleTabs.map((tab) => {
        const isActive = value === tab.value;

        // ---------------- SIMPLE MODE ----------------
        if (variant === "simple") {
          return (
            <Button
              key={tab.value}
              type={isActive ? "primary" : "default"}
              className={`rounded-lg! text-sm! lg:text-base! border font-semibold! px-3! py-3! lg:p-5! ${
                isActive
                  ? "bg-[#324CEA]! text-white"
                  : "bg-white text-[#324CEA]!"
              }`}
              onClick={() => onChange(tab.value)}
            >
              {tab.label}
            </Button>
          );
        }

        // ---------------- STAT MODE ----------------
        const count = counts[tab.value] || 0;

        let buttonClass = "";
        let spanClass = "";

        if (!hasData) {
          buttonClass = isActive
            ? "bg-[#A4A4A4]! text-white!"
            : "bg-[#f4f4f4]! text-[#A4A4A4]! border-gray-300";

          spanClass = isActive ? "text-white/70" : "text-gray-400";
        } else {
          buttonClass = isActive
            ? "bg-[#324CEA]! text-white!"
            : "bg-white text-[#324CEA]! border-gray-300";

          spanClass = isActive ? "text-white" : "text-[#324CEA]";
        }

        return (
          <Button
            key={tab.value}
            disabled={!hasData}
            type="default"
            className={`rounded-xl! text-sm! lg:text-base! border font-semibold! px-3! py-3! lg:p-5! h-auto ${buttonClass}`}
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
            <span className={`${spanClass} text-sm ml-1`}>{count}</span>
          </Button>
        );
      })}
    </div>
  );
}
