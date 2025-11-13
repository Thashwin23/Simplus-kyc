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

const AddRecordDrawer = ({ open, onClose, onRecordAdded }) => {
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
    try {
      await clientApi.post("/financial-profile/add", payload);
      message.success(`Record added successfully!`);
      if (onRecordAdded) onRecordAdded();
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
      title="Add Record"
      placement="bottom"
      onClose={handleClose}
      open={open}
      height="60%"
      className="rounded-t-2xl"
      closeIcon={<CloseCircle size={24} />}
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
                  className={`rounded-full border font-medium ${
                    isActive
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-blue-600 border-blue-600"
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
          label="Name"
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
          label="Monetary Value"
          name="value"
          rules={[{ required: true, message: "Please enter a value" }]}
        >
          <InputNumber
            size="large"
            placeholder="e.g., Rs. 1000"
            className="w-full rounded-lg"
            prefix="₹"
            formatter={(value) =>
              `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }
            parser={(value) => value.replace(/\₹\s?|(,*)/g, "")}
          />
        </Form.Item>

        <Form.Item className="mt-6">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={isLoading}
            className="bg-blue-600 rounded-lg h-12"
          >
            {getButtonText(selectedCategory)}
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default AddRecordDrawer;
