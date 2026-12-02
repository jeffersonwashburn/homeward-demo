"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Country, PayoutMethod } from "./types";

interface SplitFlowValue {
  country: Country | null;
  method: PayoutMethod | null;
  percent: number;
  setCountry: (c: Country) => void;
  setMethod: (m: PayoutMethod) => void;
  setPercent: (p: number) => void;
}

const SplitFlowContext = createContext<SplitFlowValue | null>(null);

export function SplitFlowProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<Country | null>(null);
  const [method, setMethod] = useState<PayoutMethod | null>(null);
  const [percent, setPercent] = useState(20);

  return (
    <SplitFlowContext.Provider
      value={{ country, method, percent, setCountry, setMethod, setPercent }}
    >
      {children}
    </SplitFlowContext.Provider>
  );
}

export function useSplitFlow() {
  const ctx = useContext(SplitFlowContext);
  if (!ctx) throw new Error("useSplitFlow must be used within SplitFlowProvider");
  return ctx;
}
