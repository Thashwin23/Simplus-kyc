"use client";
// [GEMINI] Removed Tabs, ConfigProvider. Added Suspense, useSearchParams, Form, Input, InputNumber
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clearCachesByServerAction from "@/app/helpers/RefreshPage";
import { Button, Drawer, Form, Input, InputNumber, message } from "antd";
import { CloseCircle } from "iconsax-react";
import { useEffect, useState } from "react";

const getButtonText = (category) => {
  switch (category) {
    case "asset":
      return "Add an Asset";
    case "liability":
      return "Add a Liability";
    case "monthly income":
      return "Add Income";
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
}) => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("asset");

  const nameValue = Form.useWatch("name", form);
  const amountValue = Form.useWatch("value", form);

  const isFormValid = !!nameValue && !!amountValue && !!selectedCategory;

  const handleAddRecord = async (values) => {
    setIsLoading(true);
    const payload = {
      type: selectedCategory,
      name: values.name,
      value: values.value,
    };
    console.log(payload, "payload");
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

  const TAB_OPTIONS = [
    { label: "Assets", value: "asset" },
    { label: "Liabilities", value: "liability" },
    { label: "Monthly Expense", value: "monthly expense" },
    { label: "Monthly Income", value: "monthly income" },
  ];

  const handleClose = () => {
    form.resetFields();
    setSelectedCategory("asset");
    onClose();
  };

  useEffect(() => {
    if (open) {
      form.setFieldsValue({ category: "asset" });
      setSelectedCategory("asset");
    }
  }, [open, form]);

  return (
    <Drawer
      title={
        <div className="flex items-center justify-between w-full">
          {/* Left Title */}
          <span className="text-lg font-semibold">Add Record</span>

          {/* Right Delete Icon */}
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
          {/* [GEMINI] Using custom mapped Buttons for tabs */}
          <div className="flex flex-wrap gap-2">
            {TAB_OPTIONS.map((tab) => {
              const isActive = selectedCategory === tab.value;
              return (
                <Button
                  key={tab.value}
                  type={isActive ? "primary" : "default"}
                  // [GEMINI] Applying exact styling from screenshot
                  className={`rounded-lg! text-base! py-5! border font-medium! ${
                    isActive
                      ? "bg-[#324CEA]! text-white "
                      : "bg-white text-[#324CEA]! "
                  }`}
                  onClick={() => setSelectedCategory(tab.value)}
                >
                  {tab.label}
                </Button>
              );
            })}
          </div>
        </Form.Item>

        <Form.Item
          label={<span className="text-[#707175] font-medium">Name</span>}
          name="name"
          rules={[{ required: true, message: "Please enter a name" }]}
        >
          <Input
            size="large"
            placeholder="e.g., Savings Account, Car Loan"
            className="rounded-lg! h-12!"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="text-[#707175] font-medium">Monetary Value</span>
          }
          name="value"
          rules={[{ required: true, message: "Please enter a value" }]}
        >
          <InputNumber
            size="large"
            type="Number"
            style={{ width: "100%" }}
            placeholder="e.g., Rs. 1000"
            className="rounded-lg! h-12!"
            prefix="₹"
          />
        </Form.Item>

        <Form.Item className={isDesktop ? "mt-50!" : "mt-14!"}>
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
