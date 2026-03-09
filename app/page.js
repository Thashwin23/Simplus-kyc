"use client";
import React, { useEffect } from "react";
import { Spin } from "antd";
import { useRouter } from "next/navigation";

export default function SimplusMainPage() {
  const router = useRouter();

  // Simulated authentication check
  // Change this to 'false' to test the signup redirect
  const hasExistingAccount = false;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasExistingAccount) {
        router.push("/login");
      } else {
        router.push("/signup");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [router, hasExistingAccount]);

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
      <div className="text-center">
        <Spin size="large" tip="Verifying account..." />
        {/* Note: Antd Spin 'tip' often needs a wrapper to show properly in older versions */}
        {/* <p className="mt-4 text-gray-500 font-medium">Preparing Simplus...</p> */}
      </div>
    </div>
  );
}
