import { Button, message } from "antd";
import React from "react";

const ReportFooter = ({ isPreviewReady, startDate, endDate }) => {
  const handleDownload = () => {
    if (!isPreviewReady) {
      message.warning("Please generate a preview first.");
      return;
    }

    message.loading({ content: "Downloading PDF...", key: "download" });
    console.log("Downloading PDF for:", { start: startDate, end: endDate });

    setTimeout(() => {
      message.success({ content: "PDF Downloaded!", key: "download" });
    }, 1000);
  };

  return (
    <Button
      type="primary"
      size="large"
      block
      onClick={handleDownload}
      disabled={!isPreviewReady}
      style={{
        backgroundColor: isPreviewReady ? "black" : "#C3C3C3",
        color: isPreviewReady ? "#fff" : "#EEEEEE",
        height: "auto",
      }}
      className="p-2! rounded-xl! text-lg"
    >
      Download
    </Button>
  );
};

export default ReportFooter;
