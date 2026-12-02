"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { INITIAL_TRANSACTIONS } from "./data";
import { Transaction } from "./types";

interface ProfileToggles {
  pushNotifications: boolean;
  biometricLogin: boolean;
  emailStatements: boolean;
  marketingEmails: boolean;
}

interface AutoSplitSettings {
  enabled: boolean;
  percent: number;
  methodName: string;
  countryName: string;
}

interface DemoState {
  balance: number;
  transactions: Transaction[];
  toggles: ProfileToggles;
  autoSplit: AutoSplitSettings | null;
}

const DEFAULT_STATE: DemoState = {
  balance: 2487.32,
  transactions: INITIAL_TRANSACTIONS,
  toggles: {
    pushNotifications: true,
    biometricLogin: false,
    emailStatements: true,
    marketingEmails: false,
  },
  autoSplit: null,
};

const STORAGE_KEY = "homeward-demo-state";

interface DemoStateContextValue extends DemoState {
  addSend: (totalUsd: number, methodName: string, countryName: string) => void;
  setToggle: (key: keyof ProfileToggles, value: boolean) => void;
  enableAutoSplit: (percent: number, methodName: string, countryName: string) => void;
  disableAutoSplit: () => void;
}

const DemoStateContext = createContext<DemoStateContextValue | null>(null);

export function DemoStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage, which isn't available during SSR
      if (raw) setState(JSON.parse(raw));
    } catch {
      // ignore malformed or inaccessible storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable; demo state just won't persist
    }
  }, [state, hydrated]);

  const addSend = (totalUsd: number, methodName: string, countryName: string) => {
    setState((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - totalUsd),
      transactions: [
        {
          id: `t-${Date.now()}`,
          label: "Send money home",
          detail: `To ${methodName} · ${countryName}`,
          amount: -totalUsd,
          date: "Just now",
        },
        ...prev.transactions,
      ],
    }));
  };

  const setToggle = (key: keyof ProfileToggles, value: boolean) => {
    setState((prev) => ({ ...prev, toggles: { ...prev.toggles, [key]: value } }));
  };

  const enableAutoSplit = (percent: number, methodName: string, countryName: string) => {
    setState((prev) => ({
      ...prev,
      autoSplit: { enabled: true, percent, methodName, countryName },
    }));
  };

  const disableAutoSplit = () => {
    setState((prev) => ({ ...prev, autoSplit: null }));
  };

  return (
    <DemoStateContext.Provider
      value={{ ...state, addSend, setToggle, enableAutoSplit, disableAutoSplit }}
    >
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext);
  if (!ctx) throw new Error("useDemoState must be used within DemoStateProvider");
  return ctx;
}
