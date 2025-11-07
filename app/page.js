"use client";
import React, { useEffect } from "react";
import { Spin } from "antd";
import { useRouter } from "next/navigation";

export default function SimplusMainPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login"); // redirect after 2s
    }, 2000);

    return () => clearTimeout(timer); // cleanup
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Spin size="large" tip="Loading Simplus..." />
    </div>
  );
}
