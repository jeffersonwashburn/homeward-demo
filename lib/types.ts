export type PayoutMethodType = "bank" | "wallet" | "cash";

export interface PayoutMethod {
  id: string;
  name: string;
  type: PayoutMethodType;
}

export interface Country {
  code: string;
  name: string;
  flag: string;
  currency: string;
  ratePerUsd: number;
  methods: PayoutMethod[];
}

export interface Transaction {
  id: string;
  label: string;
  detail: string;
  amount: number;
  date: string;
}

export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly";
