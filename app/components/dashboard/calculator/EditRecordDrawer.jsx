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
  AutoComplete,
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

  // --- TAX STATE ---
  const [taxRegime, setTaxRegime] = useState("new");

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
        // Pre-fill existing tax/inflation/xirr values if available
        taxation: itemToEdit.taxation,
        inflation: itemToEdit.inflation,
        xirr: itemToEdit.xirr, // Pre-fill XIRR
      });
      setSelectedCategory(itemToEdit.type);

      if (itemToEdit.type === "asset") {
        setTaxRegime(itemToEdit.taxRegime || "new");
      }
    } else {
      form.resetFields();
      setTaxRegime("new");
    }
  }, [itemToEdit, form, open]);

  // --- TAX & INFLATION CALCULATION LOGIC ---
  useEffect(() => {
    // Only calculate for Assets
    if (selectedCategory !== "asset") return;

    const value = parseFloat(amountValue) || 0;
    let calcTaxRate = 0;

    // Inflation is constant 7% regardless of regime
    const calcInflationRate = 7;

    if (taxRegime === "new") {
      // --- NEW REGIME SLABS (FY 2025-26) ---
      if (value <= 400000) calcTaxRate = 0;
      else if (value <= 800000) calcTaxRate = 5;
      else if (value <= 1200000) calcTaxRate = 10;
      else if (value <= 1600000) calcTaxRate = 15;
      else if (value <= 2000000) calcTaxRate = 20;
      else if (value <= 2400000) calcTaxRate = 25;
      else calcTaxRate = 30;
    } else {
      // --- OLD REGIME SLABS ---
      if (value <= 250000) calcTaxRate = 0;
      else if (value <= 500000) calcTaxRate = 5;
      else if (value <= 1000000) calcTaxRate = 20;
      else calcTaxRate = 30;
    }

    // Update the inputs
    // Note: Since this is an Edit form, this logic runs when Amount or Regime changes.
    // Use care if you want to preserve manually overwritten values.
    form.setFieldsValue({
      taxation: calcTaxRate,
      inflation: calcInflationRate,
    });
  }, [amountValue, taxRegime, selectedCategory, form]);

  const handleUpdateRecord = async (values) => {
    if (!editItemId) return;
    setIsLoading(true);

    // Updated payload to include taxation, inflation, and xirr
    const payload = {
      type: selectedCategory,
      name: values.name,
      value: values.value,
      ...(selectedCategory === "asset" && {
        taxRegime: taxRegime,
        taxation: values.taxation,
        inflation: values.inflation,
        xirr: values.xirr, // Send XIRR to API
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

            {/* --- ASSET SPECIFIC: TAX, INFLATION & XIRR --- */}
            {selectedCategory === "asset" && (
              <div className="pt-2 border-t border-gray-100 animate-fade-in mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#32323E] font-semibold text-base">
                    Asset Details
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
                      readOnly
                      size="large"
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
                      readOnly
                      size="large"
                      placeholder="7"
                      style={{ width: "100%" }}
                      className="rounded-lg! h-12!"
                      suffix="%"
                    />
                  </Form.Item>

                  {/* New XIRR Input */}
                  <Form.Item
                    label={
                      <span className="text-[#707175] font-medium">
                        XIRR (%)
                      </span>
                    }
                    name="xirr"
                    className="col-span-2" // Spans full width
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
