"use client";
import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, DatePicker, Spin } from "antd";
import { ArrowLeft2 } from "iconsax-react";
// [GEMINI] Assuming these components exist in your project structure
// If not, I can provide the code for them as well, but based on your prompt
// you seem to have them separated.
import ReportFooter from "@/app/components/dashboard/report/ReportFooter";
import ReportForm from "@/app/components/dashboard/report/ReportForm";
import { formatDateRange } from "@/app/helpers/formatDate";

const { RangePicker } = DatePicker;

// 🧩 Inner Component (wrapped by Suspense)
function ReportContent() {
  const [dates, setDates] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isPreviewReady, setIsPreviewReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFY, setSelectedFY] = useState("");

  // console.log(selectedFY, "year");

  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type"); // 👈 get ?type=investment

  const formatHeading = (typeValue) => {
    if (!typeValue) return "Report";
    const formatted = typeValue
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
    return `${formatted} Report`;
  };

  const heading = formatHeading(type);

  const handleDateChange = (values) => {
    // [GEMINI] Safe check if helper exists, otherwise fallback
    if (typeof formatDateRange === "function") {
      const { formattedStart, formattedEnd } = formatDateRange(values);
      if (formattedStart && formattedEnd) {
        setDates(values);
        setStartDate(formattedStart);
        setEndDate(formattedEnd);
      } else {
        setDates(null);
        setStartDate("");
        setEndDate("");
      }
    } else {
      // Fallback if helper is missing
      setDates(values);
      if (values && values[0]) setStartDate(values[0].toString());
      if (values && values[1]) setEndDate(values[1].toString());
    }

    setIsPreviewReady(false);
  };

  return (
    <div className="flex h-dvh flex-col bg-[#F4F4F4]">
      {/* Header */}
      {/* [GEMINI] Responsive Header: sticky on mobile, static/padded on desktop */}
      <div className="sticky top-0 z-10 w-full flex items-center p-4 px-6 md:py-4 md:px-18 bg-white ">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowLeft2 size="26" color="black" />}
          onClick={() => router.back()}
        />
        <h1 className="text-base md:text-lg font-semibold text-center text-[#454E63] flex-1">
          {heading}
        </h1>
        <div className="w-8" /> {/* Spacer */}
      </div>

      {/* Main Section */}
      {/* [GEMINI] Added max-w and mx-auto for desktop centering */}
      <div className="flex  flex-col justify-between flex-1 h-full w-full md:max-w-8xl md:mx-auto md:py-8 md:px-12 px-2">
        {/* Scrollable Content Area */}
        {/* [GEMINI] On desktop, this becomes a card-like container */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F4F4F4] md:rounded-2xl  md:p-8">
          <ReportForm
            {...{
              startDate,
              endDate,
              dates,
              selectedFY,
              setSelectedFY,
              handleDateChange,
              isLoading,
              setIsLoading,
              setIsPreviewReady,
              isPreviewReady,
            }}
            // [GEMINI] Passing a prop to tell the form to be responsive if needed
            // (You might need to update ReportForm to use this prop or standard CSS media queries)
            className="md:flex md:flex-col md:gap-6"
          />
        </div>

        {/* Footer */}
        {/* [GEMINI] On desktop, we move this up or style it differently. 
            For now, keeping it at the bottom but aligned right/centered 
            relative to the content card. */}
        <div className="p-6 px-8 border-t bg-white md:bg-transparent md:border-none md:pr-12 md:flex md:justify-end">
          <div className="w-full md:w-auto md:min-w-[200px]">
            <ReportFooter
              isPreviewReady={isPreviewReady}
              startDate={startDate}
              endDate={endDate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// 🌀 Outer Component with Suspense
export default function ReportPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-screen">
          <Spin size="large" tip="Loading Report..." />
        </div>
      }
    >
      <ReportContent />
    </Suspense>
  );
}
