"use client";
import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, DatePicker, Spin } from "antd";
import { ArrowLeft2 } from "iconsax-react";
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

    setIsPreviewReady(false);
  };

  return (
    <div className="flex h-dvh flex-col bg-[#F4F4F4]">
      {/* Header */}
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
        <div className="w-8" />
      </div>

      {/* Main Section */}
      <div className="flex flex-col justify-between flex-1 h-full bg-[#F4F4F4] w-full">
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

        {/* Footer */}
        <div className="p-6 border-t bg-white">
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
