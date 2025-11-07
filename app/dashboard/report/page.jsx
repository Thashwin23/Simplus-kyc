"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, DatePicker, message, Spin } from "antd";
import { ArrowLeft2 } from "iconsax-react";
import { formatDateRange } from "@/app/helpers/formatDate";
const { RangePicker } = DatePicker;

export default function ReportPage() {
  // [GEMINI] State to hold formatted dates as requested
  const [dates, setDates] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isPreviewReady, setIsPreviewReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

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

  const handleGenerate = () => {
    // [GEMINI] Check against startDate, not dates
    if (!startDate) {
      message.error("Please select a date range.");
      return;
    }
    setIsLoading(true);
    setIsPreviewReady(false); // Reset preview on new generation
    console.log("Generating report for:", { start: startDate, end: endDate });

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsPreviewReady(true); // Show dummy preview
      message.success("Report preview generated!");
    }, 1500);
  };

  const handleDownload = () => {
    if (!isPreviewReady) {
      message.warning("Please generate a preview first.");
      return;
    }
    // Dummy download logic
    message.loading({ content: "Downloading PDF...", key: "download" });
    console.log("Downloading PDF for:", { start: startDate, end: endDate });
    setTimeout(() => {
      message.success({ content: "PDF Downloaded!", key: "download" });
    }, 1000);
  };

  // This is the main UI for the form
  const ReportForm = () => (
    <>
      {/* [GEMINI] Added wrapper div to create the white card from screenshot */}
      <div className="w-full bg-white rounded-xl shadow-sm p-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Generate Report
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Pick a date range to generate a detailed report
        </p>

        <RangePicker
          size="large"
          className="w-full"
          value={dates}
          onChange={(values) => {
            handleDateChange(values);
          }}
        />

        <Button
          type="primary"
          size="large"
          block
          // [GEMINI] Added py-3 and text-lg for styling
          className="mt-6 text-white hover:bg-gray-800 py-2! text-lg rounded-xl!"
          // [GEMINI] Updated style logic to match requirements
          style={{
            backgroundColor: startDate ? "black" : "#C3C3C3",
            color: startDate ? "#fff" : "#EEEEEE",
            height: "auto",
          }}
          onClick={handleGenerate}
          loading={isLoading}
          disabled={!startDate} // [GEMINI] Disable button based on date
        >
          {isLoading ? "Generating..." : "Generate"}
        </Button>
      </div>

      {/* Dummy Preview Area */}
      {/* [GEMINI] Moved this outside the white card */}
      {isPreviewReady && (
        <div className="w-full mt-6 border border-dashed border-gray-300 rounded-lg bg-gray-50 h-64 flex items-center justify-center">
          <p className="text-gray-500">Dummy PDF Preview Area</p>
        </div>
      )}
    </>
  );

  // This is the footer with the Download button
  const ReportFooter = () => (
    <Button
      type="primary"
      size="large"
      block
      onClick={handleDownload}
      disabled={!isPreviewReady} // Disabled until preview is ready
      // [GEMINI] Updated style logic to match requirements
      style={{
        backgroundColor: isPreviewReady ? "black" : "#C3C3C3",
        color: isPreviewReady ? "#fff" : "#EEEEEE",
        height: "auto",
      }}
      // [GEMINI] Added py-3 and text-lg for styling
      className="p-2! rounded-xl! text-lg"
    >
      Download
    </Button>
  );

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
          Investment Report
        </h1>
        <div className="w-8"></div> {/* Spacer for centering title */}
      </div>

      {/* Main Content Area (Layout adapts) */}
      {/* [GEMINI] Changed bg-white to bg-[#F4F4F4] to match screenshot */}
      <div className="flex flex-col justify-between flex-1 h-full bg-[#F4F4F4] w-full">
        {/* Main form content (scrollable) */}
        {/* [GEMINI] Changed bg-white to bg-[#F4F4F4] */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F4F4F4]">
          <ReportForm />
        </div>
        {/* Fixed footer area */}
        {/* [GEMINI] Added bg-white to footer area for separation */}
        <div className="p-6 border-t  bg-white">
          <ReportFooter />
        </div>
      </div>
    </div>
  );
}
