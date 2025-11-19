"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("userData");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        userData,
        setUserData,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => useContext(DashboardContext);
