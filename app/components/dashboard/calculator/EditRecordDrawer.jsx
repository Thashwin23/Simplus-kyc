"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  Button,
  message,
  Drawer,
  Form,
  Input,
  InputNumber,
  Spin,
  Popconfirm,
  AutoComplete, // Added AutoComplete
} from "antd";

import { CloseCircle, Trash } from "iconsax-react";
import clientApi from "@/app/helpers/ClientApi";
import getButtonText from "@/app/helpers/getButtonText";
import { handleApiError } from "@/app/helpers/ErrorHandling";
import GlobalTabs from "./TabOptions";

export default function EditRecordDrawer({
  open,
  onClose,
  placement,
  editItemId,
  isDesktop,
  finProfileValues,
  fetchFinancialData,
}) {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("asset");
  const [delLoading, setDelLoading] = useState(false);

  // --- NEW STATE FOR TAX LOGIC (Copied from Add Drawer) ---
  const [taxRegime, setTaxRegime] = useState("new");
  const [taxationRate, setTaxationRate] = useState(0);

  // Watch form value for tax calculation
  const amountValue = Form.useWatch("value", form);

  // Find editing item
  const itemToEdit = useMemo(() => {
    if (!editItemId || !finProfileValues) return null;
    return finProfileValues.find((item) => item._id === editItemId) || null;
  }, [editItemId, finProfileValues]);

  // Pre-fill form
  useEffect(() => {
    if (itemToEdit) {
      form.setFieldsValue({
        name: itemToEdit.name,
        value: itemToEdit.value,
        category: itemToEdit.type,
      });
      setSelectedCategory(itemToEdit.type);

      // Pre-fill Tax details if they exist, otherwise default
      if (itemToEdit.type === "asset") {
        setTaxRegime(itemToEdit.taxRegime || "new");
        // Rate will be recalculated by the useEffect below based on value
      }
    } else {
      form.resetFields();
      setTaxRegime("new");
      setTaxationRate(0);
    }
  }, [itemToEdit, form, open]);

  // --- TAX CALCULATION LOGIC (Copied from Add Drawer) ---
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

  const handleUpdateRecord = async (values) => {
    if (!editItemId) return;
    setIsLoading(true);

    // Updated payload to include tax details for assets
    const payload = {
      type: selectedCategory,
      name: values.name,
      value: values.value,
      ...(selectedCategory === "asset" && {
        taxRegime: taxRegime,
        taxRate: taxationRate,
      }),
    };

    try {
      await clientApi.put(`/financial-profile/items/${editItemId}`, payload);
      handleClose();
      fetchFinancialData(false);
    } catch (error) {
      console.error("Failed to update record:", error);
      message.error(error.message || "Failed to update record.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setDelLoading(true);
      const res = await clientApi.delete(`/financial-profile/items/${id}`);
      fetchFinancialData(false);
      onClose();
    } catch (err) {
      handleApiError(err);
    } finally {
      setDelLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Drawer
      title={
        <div className="flex items-center justify-between w-full">
          <span className="text-lg font-semibold">Edit Record</span>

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
      width={isDesktop ? 600 : "100%"}
      className={`edit-record-drawer relative ${
        isDesktop ? "" : "rounded-t-2xl"
      } `}
      closeIcon={false}
      destroyOnClose
    >
      {/* LOADER if item not yet loaded */}
      {!itemToEdit ? (
        <div className="flex justify-center items-center h-full">
          <Spin />
        </div>
      ) : (
        <div className={`${isDesktop ? "mt-6!" : ""}`}>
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
            <Form.Item
              label={
                <span className="text-[#32323E] text-base font-medium">
                  Select Category
                </span>
              }
              name="category"
            >
              <GlobalTabs
                value={selectedCategory}
                onChange={setSelectedCategory}
                variant="simple"
                disableTabsFiltering={true}
              />
            </Form.Item>

            {/* --- CONDITIONAL NAME INPUT --- */}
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
                <span className="text-[#707175] font-medium">
                  Monetary Value
                </span>
              }
              name="value"
              rules={[{ required: true, message: "Please enter a value" }]}
            >
              <InputNumber
                size="large"
                type="number"
                style={{ width: "100%" }}
                placeholder="e.g., Rs. 1000"
                className="w-full rounded-lg! h-12!"
                prefix="₹"
              />
            </Form.Item>

            {/* --- TAX DETAILS SECTION (ASSETS ONLY) --- */}
            {selectedCategory === "asset" && (
              <div className="pt-2 border-t border-gray-100 animate-fade-in mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#32323E] font-semibold text-base">
                    Tax Details
                  </h3>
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
            )}

            <Form.Item className={isDesktop ? "mt-10!" : "mt-8!"}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={isLoading}
                className="bg-[#324cea]! transition-all duration-200 rounded-xl! h-12!"
              >
                {getButtonText(selectedCategory)}
              </Button>
            </Form.Item>
          </Form>

          <Popconfirm
            title="Are you sure you want to delete this?"
            description="This action cannot be undone."
            okButtonProps={{
              style: {
                backgroundColor: "#324CEA",
                color: "white",
              },
            }}
            okText="Yes"
            cancelText="Cancel"
            onConfirm={() => handleDelete(editItemId)}
          >
            <Button
              type="text"
              size="large"
              icon={<Trash size={22} color="red" />}
              className="mb-4! bg-red-50! text-red-500! rounded-lg! w-full! h-12!"
            >
              Delete
            </Button>
          </Popconfirm>
        </div>
      )}
    </Drawer>
  );
}
