"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [fullName, setFullName] = useState("");
  const [panNumber, setPanNumber] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("full_name");
    const savedPan = localStorage.getItem("pan_number");

    if (savedName) setFullName(savedName);
    if (savedPan) setPanNumber(savedPan);
  }, []);

  console.log(fullName, panNumber, "context");

  return (
    <DashboardContext.Provider
      value={{
        fullName,
        panNumber,
        setFullName,
        setPanNumber,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => useContext(DashboardContext);
