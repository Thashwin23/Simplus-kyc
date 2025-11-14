"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Button, message, Drawer, Form, Input, InputNumber, Spin } from "antd";

import { CloseCircle } from "iconsax-react";
import clientApi from "@/app/helpers/ClientApi";
import getButtonText from "@/app/helpers/getButtonText";

// [GEMINI] --- TAB_OPTIONS (from main page) ---
const TAB_OPTIONS = [
  { label: "Assets", value: "asset" },
  { label: "Liabilities", value: "liability" },
  { label: "Monthly Income", value: "monthly income" },
  { label: "Expenses", value: "monthly expense" },
];

export default function EditRecordDrawer({
  open,
  onClose,
  onRecordUpdated,
  editItemId,
  finProfileValues, // Pass the full list of items
}) {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("asset");

  // [GEMINI] Find the item to edit from the list
  const itemToEdit = useMemo(() => {
    if (!editItemId || !finProfileValues) return null;
    return finProfileValues.find((item) => item._id === editItemId);
  }, [editItemId, finProfileValues]);

  // [GEMINI] Pre-fill the form when the itemToEdit is available
  useEffect(() => {
    if (itemToEdit) {
      form.setFieldsValue({
        name: itemToEdit.name,
        value: itemToEdit.value,
        category: itemToEdit.type,
      });
      setSelectedCategory(itemToEdit.type);
    } else {
      form.resetFields();
    }
  }, [itemToEdit, form, open]); // [GEMINI] Added 'open' to reset on re-open

  const handleUpdateRecord = async (values) => {
    if (!editItemId) return;
    setIsLoading(true);

    const payload = {
      type: selectedCategory,
      name: values.name,
      value: values.value,
    };

    try {
      // [GEMINI] Simulating API call instead of using clientApi
      console.log(
        `Submitting update to financial-profile/items/${editItemId}`,
        payload
      );
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay

      message.success(`Record updated successfully!`);
      if (onRecordUpdated) onRecordUpdated(); // [GEMINI] Call refresh function
      handleClose(); // Close drawer on success
    } catch (error) {
      console.error("Failed to update record:", error);
      message.error(error.message || "Failed to update record.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose(); // This now just closes the drawer
  };

  if (!itemToEdit && open) {
    // This case handles if the drawer is told to open but the item isn't found
    // You can return null or a loading spinner
    return (
      <Drawer open={open} onClose={onClose} height="60%">
        <div className="flex justify-center items-center h-full">
          <Spin />
        </div>
      </Drawer>
    );
  }

  return (
    <Drawer
      title="Edit Record" // [GEMINI] Changed title
      placement="bottom"
      onClose={handleClose}
      open={open}
      height="60%"
      className="rounded-t-2xl"
      closeIcon={<CloseCircle size={24} />}
      destroyOnClose // [GEMINI] Ensure form resets when closed
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleUpdateRecord}
        initialValues={{
          category: itemToEdit?.type,
          name: itemToEdit?.name,
          value: itemToEdit?.value,
        }}
      >
        <Form.Item label="Select category" name="category">
          {/* [GEMINI] Using custom mapped Buttons for tabs */}
          <div className="flex flex-wrap gap-2">
            {TAB_OPTIONS.map((tab) => {
              const isActive = selectedCategory === tab.value;
              return (
                <Button
                  key={tab.value}
                  type={isActive ? "primary" : "default"}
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
}
