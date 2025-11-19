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
} from "antd";

import { CloseCircle, Trash } from "iconsax-react";
import clientApi from "@/app/helpers/ClientApi";
import getButtonText from "@/app/helpers/getButtonText";
import { handleApiError } from "@/app/helpers/ErrorHandling";

const TAB_OPTIONS = [
  { label: "Assets", value: "asset" },
  { label: "Liabilities", value: "liability" },
  { label: "Monthly Expenses", value: "monthly expense" },
  { label: "Monthly Income", value: "monthly income" },
];

export default function EditRecordDrawer({
  open,
  onClose,
  placement,
  onRecordUpdated,
  editItemId,
  isDesktop,
  finProfileValues,
}) {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("asset");
  const [delLoading, setDelLoading] = useState(false);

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
    } else {
      form.resetFields();
    }
  }, [itemToEdit, form, open]);

  const handleUpdateRecord = async (values) => {
    if (!editItemId) return;
    setIsLoading(true);
    const payload = {
      type: selectedCategory,
      name: values.name,
      value: values.value,
    };
    try {
      await clientApi.put(`/financial-profile/items/${editItemId}`, payload);
      handleClose();
      fetchFinancialData(false);
      handleClose();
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
      setFormData({});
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
              <div className="flex flex-wrap gap-2">
                {TAB_OPTIONS.map((tab) => {
                  const isActive = selectedCategory === tab.value;
                  return (
                    <Button
                      key={tab.value}
                      type={isActive ? "primary" : "default"}
                      className={`rounded-lg! py-5! text-base! border font-medium! ${
                        isActive
                          ? "bg-[#324cea]! text-white"
                          : "bg-white text-[#324cea]! "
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
                <span className="text-[#707175] font-medium">
                  Monetary Value
                </span>
              }
              name="value"
              rules={[{ required: true, message: "Please enter a value" }]}
            >
              <InputNumber
                size="large"
                type="Number"
                style={{ width: "100%" }}
                placeholder="e.g., Rs. 1000"
                className="w-full rounded-lg! h-12!"
                prefix="₹"
              />
            </Form.Item>

            <Form.Item className={isDesktop ? "mt-40!" : "mt-8!"}>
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
                backgroundColor: "#324CEA", // change YES button background
                // borderColor: "#324CEA",
                color: "white",
              },
            }}
            okText="Yes"
            cancelText="Cancel"
            onConfirm={() => handleDelete(editItemId)} // ← your delete function here
          >
            <Button
              // loading={delLoading}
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
