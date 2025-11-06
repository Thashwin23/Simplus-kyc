"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, DatePicker, message, Spin } from "antd";
import { ArrowLeft, ArrowLeft2 } from "iconsax-react";
const { RangePicker } = DatePicker;
export default function ReportPage() {
  const [dates, setDates] = useState(null);
  const [isPreviewReady, setIsPreviewReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleGenerate = () => {
    if (!dates) {
      message.error("Please select a date range.");
      return;
    }
    setIsLoading(true);
    setIsPreviewReady(false); // Reset preview on new generation
    console.log("Generating report for:", dates);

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
    console.log("Downloading PDF for:", dates);
    setTimeout(() => {
      message.success({ content: "PDF Downloaded!", key: "download" });
    }, 1000);
  };

  // This is the main UI for the form
  const ReportForm = () => (
    <>
      <div className="w-full">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Generate Report
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Pick a date range to generate a detailed report
        </p>

        <RangePicker
          size="large"
          className="w-full"
          onChange={(values) => {
            setDates(values);
            setIsPreviewReady(false); // Hide preview if dates change
          }}
        />

        <Button
          type="primary"
          size="large"
          block
          className="mt-6 bg-black text-white hover:bg-gray-800 py-3 text-lg"
          style={{ height: "auto" }}
          onClick={handleGenerate}
          loading={isLoading}
        >
          {isLoading ? "Generating..." : "Generate"}
        </Button>
      </div>

      {/* Dummy Preview Area */}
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
      style={{
        backgroundColor: isPreviewReady ? "black" : "#C3C3C3",
        color: isPreviewReady ? "#fff" : "#EEEEEE",
        height: "auto",
      }}
      className=" text-lg"
    >
      Download
    </Button>
  );

  return (
    // [GEMINI] Removed all desktop (md:) styles. This is mobile-only now.
    <div className="flex h-dvh flex-col bg-[#F4F4F4]">
      {/* --- Mobile Header --- */}
      <div className="sticky top-0 z-10 w-full flex items-center p-4 bg-white shadow-sm">
        <Button
          type="text"
          shape="circle"
          icon={<ArrowLeft2 size="28" color="black" />}
          onClick={() => router.back()}
        />
        <h1 className="text-lg font-medium text-center text-black flex-1">
          Investment Report
        </h1>
        <div className="w-8"></div> {/* Spacer for centering title */}
      </div>

      {/* Main Content Area (Layout adapts) */}
      <div className="flex flex-col justify-between flex-1 h-full bg-white w-full">
        {/* Main form content (scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          <ReportForm />
        </div>
        {/* Fixed footer area */}
        <div className="py-4 border-t border-gray-100">
          <ReportFooter />
        </div>
      </div>
    </div>
  );
}
