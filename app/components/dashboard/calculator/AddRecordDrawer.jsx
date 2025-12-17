"use client";
// [GEMINI] Removed Tabs, ConfigProvider. Added Suspense, useSearchParams, Form, Input, InputNumber
import clientApi from "@/app/helpers/ClientApi";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import clearCachesByServerAction from "@/app/helpers/RefreshPage";
import { Button, Drawer, Form, Input, InputNumber, message } from "antd";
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
          {/* [GEMINI] Using custom mapped Buttons for tabs */}
          <GlobalTabs
            value={selectedCategory}
            onChange={setSelectedCategory}
            variant="simple"
  disableTabsFiltering={false}

          />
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
