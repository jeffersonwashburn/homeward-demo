import { Country, Transaction } from "./types";

export const COUNTRIES: Country[] = [
  {
    code: "MX",
    name: "Mexico",
    flag: "🇲🇽",
    currency: "MXN",
    ratePerUsd: 17.82,
    methods: [
      { id: "mx-1", name: "Banco Sol", type: "bank" },
      { id: "mx-2", name: "Banorte Directo", type: "bank" },
      { id: "mx-3", name: "Wallet Pay MX", type: "wallet" },
      { id: "mx-4", name: "Efectivo Rápido", type: "cash" },
    ],
  },
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    currency: "INR",
    ratePerUsd: 83.12,
    methods: [
      { id: "in-1", name: "State Trust Bank", type: "bank" },
      { id: "in-2", name: "Union Digital Bank", type: "bank" },
      { id: "in-3", name: "PayEase Wallet", type: "wallet" },
      { id: "in-4", name: "QuickCash India", type: "cash" },
    ],
  },
  {
    code: "GT",
    name: "Guatemala",
    flag: "🇬🇹",
    currency: "GTQ",
    ratePerUsd: 7.75,
    methods: [
      { id: "gt-1", name: "Banco Central GT", type: "bank" },
      { id: "gt-2", name: "Credi Guate", type: "bank" },
      { id: "gt-3", name: "MovilPay GT", type: "wallet" },
      { id: "gt-4", name: "Efectivo Express", type: "cash" },
    ],
  },
];

export const METHOD_TYPE_LABEL: Record<string, string> = {
  bank: "Bank account",
  wallet: "Mobile wallet",
  cash: "Cash pickup",
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    label: "Send money home",
    detail: "To Banco Sol · Mexico",
    amount: -120,
    date: "Nov 28",
  },
  {
    id: "t2",
    label: "Payroll deposit",
    detail: "Bright Harbor Diner",
    amount: 740,
    date: "Nov 24",
  },
  {
    id: "t3",
    label: "Send money home",
    detail: "To PayEase Wallet · India",
    amount: -85,
    date: "Nov 17",
  },
  {
    id: "t4",
    label: "Payroll deposit",
    detail: "Bright Harbor Diner",
    amount: 740,
    date: "Nov 10",
  },
];

export const PAY_FREQUENCY_OPTIONS: {
  value: string;
  label: string;
  sampleAmount: number;
}[] = [
  { value: "weekly", label: "Weekly", sampleAmount: 740 },
  { value: "biweekly", label: "Biweekly", sampleAmount: 1480 },
  { value: "semimonthly", label: "Semimonthly", sampleAmount: 1600 },
  { value: "monthly", label: "Monthly", sampleAmount: 3200 },
];

export const HOMEWARD_ROUTING_NUMBER = "073926100";

export function generateAccountNumber(): string {
  return Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join(
    ""
  );
}
