"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Country, PayoutMethod } from "./types";

interface SendFlowValue {
  country: Country | null;
  method: PayoutMethod | null;
  amount: number | null;
  reference: string | null;
  setCountry: (c: Country) => void;
  setMethod: (m: PayoutMethod) => void;
  setAmount: (a: number) => void;
  setReference: (r: string) => void;
  reset: () => void;
}

const SendFlowContext = createContext<SendFlowValue | null>(null);

export function SendFlowProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<Country | null>(null);
  const [method, setMethod] = useState<PayoutMethod | null>(null);
  const [amount, setAmount] = useState<number | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const reset = () => {
    setCountry(null);
    setMethod(null);
    setAmount(null);
    setReference(null);
  };

  return (
    <SendFlowContext.Provider
      value={{
        country,
        method,
        amount,
        reference,
        setCountry,
        setMethod,
        setAmount,
        setReference,
        reset,
      }}
    >
      {children}
    </SendFlowContext.Provider>
  );
}

export function useSendFlow() {
  const ctx = useContext(SendFlowContext);
  if (!ctx) throw new Error("useSendFlow must be used within SendFlowProvider");
  return ctx;
}
