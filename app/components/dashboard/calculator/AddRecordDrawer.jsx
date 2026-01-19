"use client";
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import { Button, Drawer, Form, Input, InputNumber, AutoComplete } from "antd";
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
    selectedType || "asset",
  );

  // Tax Regime State
  const [taxRegime, setTaxRegime] = useState("new");

  // Watch form values to trigger calculations
  const nameValue = Form.useWatch("name", form);
  const customNameValue = Form.useWatch("customName", form);
  const amountValue = Form.useWatch("value", form);

  // Validation Logic
  const isNameValid = nameValue === "Others" ? !!customNameValue : !!nameValue;

  const isFormValid =
    selectedCategory === "asset"
      ? isNameValid && !!amountValue && !!selectedCategory
      : !!nameValue && !!amountValue && !!selectedCategory;

  // ---------------------------------------------------------
  // TAX & INFLATION CALCULATION LOGIC
  // ---------------------------------------------------------
  useEffect(() => {
    // Only calculate for Assets
    if (selectedCategory !== "asset") return;

    const value = parseFloat(amountValue) || 0;
    let calcTaxRate = 0;

    // Inflation is constant 7% regardless of regime
    const calcInflationRate = 7;

    if (taxRegime === "new") {
      // --- NEW REGIME TAX SLABS (FY 2025-26) ---
      if (value <= 400000) calcTaxRate = 0;
      else if (value <= 800000) calcTaxRate = 5;
      else if (value <= 1200000) calcTaxRate = 10;
      else if (value <= 1600000) calcTaxRate = 15;
      else if (value <= 2000000) calcTaxRate = 20;
      else if (value <= 2400000) calcTaxRate = 25;
      else calcTaxRate = 30;
    } else {
      // --- OLD REGIME TAX SLABS ---
      if (value <= 250000) calcTaxRate = 0;
      else if (value <= 500000) calcTaxRate = 5;
      else if (value <= 1000000) calcTaxRate = 20;
      else calcTaxRate = 30;
    }

    // Set values (Tax varies by regime, Inflation is constant)
    form.setFieldsValue({
      taxation: calcTaxRate,
      inflation: calcInflationRate,
    });
  }, [amountValue, taxRegime, selectedCategory, form]);

  const handleAddRecord = async (values) => {
    setIsLoading(true);

    const finalName =
      values.name === "Others" ? values.customName : values.name;

    const payload = {
      type: selectedCategory,
      name: finalName,
      value: values.value,
      // Pass the specific Tax/Inflation/XIRR values
      ...(selectedCategory === "asset" && {
        assetType: values.assetType,
        taxRegime: taxRegime,
        taxation: values.taxation,
        inflation: values.inflation,
        xirr: values.xirr, // Added XIRR to payload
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
        {/* ASSET SPECIFIC: TAX, INFLATION & XIRR                     */}
        {/* --------------------------------------------------------- */}
        {selectedCategory === "asset" && (
          <div className="animate-fade-in space-y-4">
            <div className="pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#32323E] font-semibold text-base">
                  Asset Details
                </h3>
              </div>

              {/* Tax Regime Toggle */}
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

              {/* DYNAMIC INPUTS: TAXATION, INFLATION, XIRR */}
              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="text-[#707175] font-medium">
                      Tax Rate (%)
                    </span>
                  }
                  name="taxation"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <InputNumber
                    size="large"
                    readOnly
                    placeholder="0"
                    style={{ width: "100%" }}
                    className="rounded-lg! h-12!"
                    suffix="%"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-[#707175] font-medium">
                      Inflation (%)
                    </span>
                  }
                  name="inflation"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <InputNumber
                    size="large"
                    readOnly
                    placeholder="7"
                    style={{ width: "100%" }}
                    className="rounded-lg! h-12!"
                    suffix="%"
                  />
                </Form.Item>

                {/* New XIRR Input */}
                <Form.Item
                  label={
                    <span className="text-[#707175] font-medium">XIRR (%)</span>
                  }
                  name="xirr"
                  className="col-span-2" // Spans full width of the grid
                  rules={[{ required: true, message: "Please enter XIRR" }]}
                >
                  <InputNumber
                    type="number"
                    size="large"
                    placeholder="e.g. 12"
                    style={{ width: "100%" }}
                    className="rounded-lg! h-12!"
                    suffix="%"
                  />
                </Form.Item>
              </div>
            </div>
          </div>
        )}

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
