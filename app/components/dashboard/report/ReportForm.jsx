import React from "react";
import { DatePicker, Button, message, Select } from "antd";

const { RangePicker } = DatePicker;

const ReportForm = ({
  startDate,
  endDate,
  setSelectedFY,
  selectedFY,
  dates,
  handleDateChange,
  setIsLoading,
  setIsPreviewReady,
  isLoading,
  isPreviewReady,
}) => {
  const handleGenerate = () => {
    // [GEMINI] Check against startDate, not dates
    if (!startDate) {
      message.error("Please select a date range.");
      return;
    }

    setIsLoading(true);
    setIsPreviewReady(false); // Reset preview on new generation

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsPreviewReady(true); // Show dummy preview
      message.success("Report preview generated!");
    }, 1500);
  };

  const options = [
    { label: "Ongoing Financial Year", value: "ongoing" },
    { label: "Previous Financial Year", value: "previous" },
  ];

  return (
    <>
      {/* [GEMINI] Added wrapper div to create the white card from screenshot */}
      <div className="w-full bg-white rounded-xl shadow-xs p-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-2 ">
          Generate Report
        </h2>
        <div className="md:flex justify-between items-center">
          <div className="flex items-center gap-6 w-[40%] justify-between ">
            <div>
              <p className="text-sm text-gray-500 mb-2">
                Pick a date range to generate a detailed report :
              </p>
              <RangePicker
                size="large"
                className="w-full "
                value={dates}
                onChange={(values) => handleDateChange(values)}
                inputReadOnly
                placement="bottomRight"
                getPopupContainer={(trigger) => trigger.parentNode}
              />
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">
                Select Financial Year :
              </p>

              <Select
                style={{ width: "100%" }}
                placeholder="Select Financial Year   "
                className="h-10! w-full!"
                options={options}
                value={selectedFY || undefined}
                onChange={(value) => setSelectedFY(value)}
              />
            </div>
          </div>

          <Button
            type="primary"
            size="large"
            block
            className="mt-6 text-white hover:bg-gray-800 py-2! text-lg rounded-xl! md:w-1/7! h-12! "
            style={{
              backgroundColor: startDate ? "black" : "#C3C3C3",
              color: startDate ? "#fff" : "#EEEEEE",
              height: "auto",
            }}
            onClick={handleGenerate}
            loading={isLoading}
            disabled={!startDate}
          >
            {isLoading ? "Generating..." : "Generate"}
          </Button>
        </div>
      </div>

      {/* Dummy Preview Area */}
      {isPreviewReady && (
        <div className="w-full mt-6 border border-dashed border-gray-300 rounded-lg bg-gray-50 h-64 flex items-center justify-center">
          <p className="text-gray-500">Dummy PDF Preview Area</p>
        </div>
      )}
    </>
  );
};

export default ReportForm;
