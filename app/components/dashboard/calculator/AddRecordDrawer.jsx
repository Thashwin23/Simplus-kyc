"use client";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import {
  Button,
  Drawer,
  Form,
  Input,
  InputNumber,
  AutoComplete,
  Select,
} from "antd";
import { CloseCircle } from "iconsax-react";
import { useEffect, useState } from "react";
import GlobalTabs from "./TabOptions";

const getButtonText = (category) => {
  switch (category) {
    case "asset":
      return "Add an Asset";
    case "liability":
      return "Add a Liability";
    case "monthly income":
      return "Add Income";
    case "monthly investment":
      return "Add Investment";
    case "monthly expense":
      return "Add an Expense";
    default:
      return "Add Record";
  }
};

const AddRecordDrawer = ({
  open,
  onClose,
  placement,
  isDesktop,
  fetchFinancialData,
  selectedType,
}) => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(
    selectedType || "asset"
  );

  // New State for Tax Logic
  const [taxRegime, setTaxRegime] = useState("new");
  const [taxationRate, setTaxationRate] = useState(0);

  // Watch form values
  const nameValue = Form.useWatch("name", form);
  const customNameValue = Form.useWatch("customName", form); // Watch custom name
  const amountValue = Form.useWatch("value", form);
  const assetTypeValue = Form.useWatch("assetType", form);

  // Validation Logic
  const isNameValid = nameValue === "Others" ? !!customNameValue : !!nameValue;

  const isFormValid =
    selectedCategory === "asset"
      ? isNameValid && !!amountValue && !!selectedCategory
      : !!nameValue && !!amountValue && !!selectedCategory;

  // ---------------------------------------------------------
  // TAX CALCULATION LOGIC
  // ---------------------------------------------------------
  useEffect(() => {
    if (selectedCategory !== "asset") {
      setTaxationRate(0);
      return;
    }

    const value = parseFloat(amountValue) || 0;
    let rate = 0;

    if (taxRegime === "new") {
      // New Regime FY 2025-26
      if (value <= 400000) rate = 0;
      else if (value <= 800000) rate = 5;
      else if (value <= 1200000) rate = 10;
      else if (value <= 1600000) rate = 15;
      else if (value <= 2000000) rate = 20;
      else if (value <= 2400000) rate = 25;
      else rate = 30;
    } else {
      // Old Regime Slabs
      if (value <= 250000) rate = 0;
      else if (value <= 500000) rate = 5;
      else if (value <= 1000000) rate = 20;
      else rate = 30;
    }

    setTaxationRate(rate);
  }, [amountValue, taxRegime, selectedCategory]);

  const handleAddRecord = async (values) => {
    setIsLoading(true);

    // Determine the final name to send
    // If user selected "Others", use the custom input value
    const finalName =
      values.name === "Others" ? values.customName : values.name;

    const payload = {
      type: selectedCategory,
      name: finalName,
      value: values.value,
      ...(selectedCategory === "asset" && {
        assetType: values.assetType,
        taxRegime: taxRegime,
        taxRate: taxationRate,
      }),
    };

    try {
      await clientApi.post("/financial-profile/items", payload);
      handleClose();
      fetchFinancialData(false);
    } catch (error) {
      handleApiError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    setSelectedCategory("asset");
    setTaxRegime("new");
    onClose();
  };

  useEffect(() => {
    if (open) {
      form.setFieldsValue({ category: selectedType || "asset" });
      setSelectedCategory(selectedType || "asset");
    }
  }, [open, selectedType, form]);

  return (
    <Drawer
      title={
        <div className="flex items-center justify-between w-full">
          <span className="text-lg font-semibold">Add Record</span>
          <CloseCircle
            size={24}
            variant="Bold"
            color="black"
            className="text-red-500 cursor-pointer"
            onClick={onClose}
          />
        </div>
      }
      placement={placement}
      onClose={handleClose}
      open={open}
      width={isDesktop ? 580 : "100%"}
      height="70%"
      className={` ${isDesktop ? "" : "rounded-t-2xl"} `}
      closeIcon={false}
    >
      <Form form={form} layout="vertical" onFinish={handleAddRecord}>
        {/* 1. Category Tabs */}
        <Form.Item
          label={
            <span className="text-[#32323E] text-base font-medium">
              Select Category
            </span>
          }
          name="category"
          initialValue="asset"
        >
          <GlobalTabs
            value={selectedCategory}
            onChange={setSelectedCategory}
            variant="simple"
            disableTabsFiltering={false}
          />
        </Form.Item>

        {/* --------------------------------------------------------- */}
        {/* NAME SELECTION LOGIC                                      */}
        {/* --------------------------------------------------------- */}
        {selectedCategory === "asset" ? (
          <Form.Item
            label={<span className="text-[#707175] font-medium">Name</span>}
            name="name"
            rules={[
              { required: true, message: "Please select or enter a name" },
            ]}
          >
            <AutoComplete
              size="large"
              placeholder="Select or type Asset Name"
              allowClear
              className="rounded-lg! h-12! [&>.ant-select-selector]:rounded-lg! [&>.ant-select-selector]:h-12! [&>.ant-select-selector]:items-center"
              filterOption={(inputValue, option) =>
                option?.value
                  ?.toString()
                  .toUpperCase()
                  .includes(inputValue.toUpperCase())
              }
              options={[
                { value: "Savings Account" },
                { value: "Fixed Deposit" },
                { value: "Mutual Funds" },
                { value: "Stocks" },
                { value: "Gold" },
                { value: "Real Estate" },
                { value: "Others" },
              ]}
            />
          </Form.Item>
        ) : (
          // Standard Input for non-asset categories
          <Form.Item
            label={<span className="text-[#707175] font-medium">Name</span>}
            name="name"
            rules={[{ required: true, message: "Please enter a name" }]}
          >
            <Input
              size="large"
              placeholder="e.g., House Rent, Groceries"
              className="rounded-lg! h-12!"
            />
          </Form.Item>
        )}

        {/* 3. Common Value Input */}
        <Form.Item
          label={
            <span className="text-[#707175] font-medium">Monetary Value</span>
          }
          name="value"
          rules={[{ required: true, message: "Please enter a value" }]}
        >
          <InputNumber
            size="large"
            type="number"
            style={{ width: "100%" }}
            placeholder="e.g., Rs. 1000"
            className="rounded-lg! h-12!"
            prefix="₹"
          />
        </Form.Item>

        {/* --------------------------------------------------------- */}
        {/* START: CONDITIONAL INPUTS FOR ASSET ONLY                  */}
        {/* --------------------------------------------------------- */}
        {selectedCategory === "asset" && (
          <div className="animate-fade-in space-y-4">
            {/* Asset Type Dropdown */}

            {/* --- TAX DETAILS SECTION --- */}
            <div className="pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#32323E] font-semibold text-base">
                  Tax Details
                </h3>
                {/* [GEMINI] Removed the Automated tag as requested */}
              </div>

              {/* Tax Regime Selector */}
              <div className="mb-4">
                <span className="text-[#707175] font-medium block mb-2">
                  Select Tax Regime
                </span>
                <div className="bg-gray-100 p-1 rounded-xl flex gap-1 h-12">
                  <button
                    type="button"
                    onClick={() => setTaxRegime("old")}
                    className={`flex-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                      taxRegime === "old"
                        ? "bg-[#1e293b] text-white shadow-sm"
                        : "text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    Old Regime
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxRegime("new")}
                    className={`flex-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                      taxRegime === "new"
                        ? "bg-[#1e293b] text-white shadow-sm"
                        : "text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    New Regime
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2 ml-1">
                  {taxRegime === "new"
                    ? "Based on FY 25-26: 0-4L (Nil), 4-8L (5%)..."
                    : "Based on Old Slabs: 0-2.5L (Nil), 2.5-5L (5%)..."}
                </p>
              </div>

              {/* Applicable Tax Rate Display */}
              <div>
                <span className="text-[#707175] font-medium block mb-2">
                  Applicable Tax Rate
                </span>
                <div className="w-full h-16 rounded-lg border border-[#d9d9d9] bg-white flex items-center justify-between px-4">
                  <span className="text-2xl font-bold text-[#32323E]">
                    {taxationRate}%
                  </span>
                  <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    Calculated
                  </span>
                </div>
              </div>
            </div>
            {/* --- END TAX DETAILS --- */}
          </div>
        )}
        {/* --------------------------------------------------------- */}

        {/* Submit Button */}
        <Form.Item className={isDesktop ? "mt-10!" : "mt-8!"}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={isLoading}
            disabled={!isFormValid}
            className={`
                rounded-xl! h-14! transition-all duration-200
                ${
                  isFormValid
                    ? "bg-[#324CEA]! cursor-pointer"
                    : "bg-gray-300 cursor-not-allowed text-white"
                }
              `}
          >
            {getButtonText(selectedCategory)}
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default AddRecordDrawer;
