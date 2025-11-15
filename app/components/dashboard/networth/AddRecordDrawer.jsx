"use client";
// [GEMINI] Removed Tabs, ConfigProvider. Added Suspense, useSearchParams, Form, Input, InputNumber
import clientApi from "@/app/helpers/ClientApi";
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

const AddRecordDrawer = ({ open, onClose }) => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("asset");

  const handleAddRecord = async (values) => {
    setIsLoading(true);
    const payload = {
      type: selectedCategory,
      name: values.name,
      value: values.value,
    };
    console.log(payload, "payload");
    try {
      await clientApi.post("/financial-profile/add", payload);
      message.success(`Record added successfully!`);
      handleClose();
    } catch (error) {
      console.error("Failed to add record:", error);
      message.error(error.message || "Failed to add record.");
    } finally {
      setIsLoading(false);
    }
  };

  const TAB_OPTIONS = [
    { label: "Assets", value: "asset" },
    { label: "Liabilities", value: "liability" },
    { label: "Monthly Income", value: "monthly income" },
    { label: "Expenses", value: "monthly expense" },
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
            color="black"
            className="text-red-500 cursor-pointer"
            onClick={onClose}
          />
        </div>
      }
      placement="bottom"
      onClose={handleClose}
      open={open}
      height="60%"
      className="rounded-t-2xl"
      closeIcon={false}
    >
      <Form form={form} layout="vertical" onFinish={handleAddRecord}>
        <Form.Item label="Select category" name="category" initialValue="asset">
          {/* [GEMINI] Using custom mapped Buttons for tabs */}
          <div className="flex flex-wrap gap-2">
            {TAB_OPTIONS.map((tab) => {
              const isActive = selectedCategory === tab.value;
              return (
                <Button
                  key={tab.value}
                  type={isActive ? "primary" : "default"}
                  // [GEMINI] Applying exact styling from screenshot
                  className={`rounded-lg! py-4! border font-medium ${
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
            className="rounded-lg"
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
            className="rounded-lg"
            prefix="₹"
          />
        </Form.Item>

        <Form.Item className="mt-14!">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={isLoading}
            className="bg-[#324CEA]! rounded-lg h-12"
          >
            {getButtonText(selectedCategory)}
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default AddRecordDrawer;
