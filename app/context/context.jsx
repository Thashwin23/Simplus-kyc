"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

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
