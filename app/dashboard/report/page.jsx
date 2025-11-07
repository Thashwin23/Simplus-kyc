"use client";
import ReportFooter from "@/app/components/dashboard/report/ReportFooter";
import ReportForm from "@/app/components/dashboard/report/ReportForm";
import { formatDateRange } from "@/app/helpers/formatDate";
import { Button, DatePicker } from "antd";
import { ArrowLeft2 } from "iconsax-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
const { RangePicker } = DatePicker;

export default function ReportPage() {
  // [GEMINI] State to hold formatted dates as requested
  const [dates, setDates] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isPreviewReady, setIsPreviewReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  //related to get report type
  const searchParams = useSearchParams();
  const type = searchParams.get("type"); // 👈 get ?type=investment

  const formatHeading = (typeValue) => {
    if (!typeValue) return "Report";
    // convert "switchout" -> "Switch Out", "market-value" -> "Market Value"
    const formatted = typeValue
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
    return `${formatted} Report`;
  };

  const heading = formatHeading(type);

  //related to date change
  const handleDateChange = (values) => {
    const { formattedStart, formattedEnd } = formatDateRange(values);

    if (formattedStart && formattedEnd) {
      setDates(values); // keep actual date objects for RangePicker display
      setStartDate(formattedStart); // formatted 'YYYY-MM-DD'
      setEndDate(formattedEnd);
    } else {
      setDates(null);
      setStartDate("");
      setEndDate("");
    }

    setIsPreviewReady(false);
  };

  // This is the main UI for the form

  // This is the footer with the Download button

  return (
    // [GEMINI] Using your h-dvh and bg-[#F4F4F4]
    <div className="flex h-dvh flex-col bg-[#F4F4F4]">
      {/* --- Mobile Header --- */}
      <div className="sticky top-0 z-10 w-full flex items-center p-3 bg-white shadow-sm">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowLeft2 size="26" color="black" />}
          onClick={() => router.back()}
        />
        <h1 className="text-base font-medium text-center text-[#454E63] flex-1">
          {heading}
        </h1>
        <div className="w-8"></div> {/* Spacer for centering title */}
      </div>

      {/* Main Content Area (Layout adapts) */}
      {/* [GEMINI] Changed bg-white to bg-[#F4F4F4] to match screenshot */}
      <div className="flex flex-col justify-between flex-1 h-full bg-[#F4F4F4] w-full">
        {/* Main form content (scrollable) */}
        {/* [GEMINI] Changed bg-white to bg-[#F4F4F4] */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F4F4F4]">
          <ReportForm
            {...{
              startDate,
              endDate,
              dates,
              handleDateChange,
              isLoading,
              setIsLoading,
              setIsPreviewReady,
              isPreviewReady,
            }}
          />
        </div>
        {/* Fixed footer area */}
        {/* [GEMINI] Added bg-white to footer area for separation */}
        <div className="p-6 border-t  bg-white">
          <ReportFooter
            isPreviewReady={isPreviewReady}
            startDate={startDate}
            endDate={endDate}
          />
        </div>
      </div>
    </div>
  );
}
