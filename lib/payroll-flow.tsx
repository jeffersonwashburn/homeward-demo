"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { generateAccountNumber } from "./data";

interface PayrollFlowValue {
  employerName: string;
  frequency: string;
  splitPercent: number;
  accountNumber: string;
  setEmployerName: (v: string) => void;
  setFrequency: (v: string) => void;
  setSplitPercent: (v: number) => void;
}

const PayrollFlowContext = createContext<PayrollFlowValue | null>(null);

export function PayrollFlowProvider({ children }: { children: ReactNode }) {
  const [employerName, setEmployerName] = useState("");
  const [frequency, setFrequency] = useState("biweekly");
  const [splitPercent, setSplitPercent] = useState(60);
  const [accountNumber, setAccountNumber] = useState("0000000000");

  useEffect(() => {
    // Generated client-side only: Math.random() can't be evaluated during prerender.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAccountNumber(generateAccountNumber());
  }, []);

  return (
    <PayrollFlowContext.Provider
      value={{
        employerName,
        frequency,
        splitPercent,
        accountNumber,
        setEmployerName,
        setFrequency,
        setSplitPercent,
      }}
    >
      {children}
    </PayrollFlowContext.Provider>
  );
}

export function usePayrollFlow() {
  const ctx = useContext(PayrollFlowContext);
  if (!ctx) throw new Error("usePayrollFlow must be used within PayrollFlowProvider");
  return ctx;
}
