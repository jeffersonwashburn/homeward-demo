"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { Button } from "@/components/Button";
import { usePayrollFlow } from "@/lib/payroll-flow";
import { useDemoState } from "@/lib/store";
import { PAY_FREQUENCY_OPTIONS } from "@/lib/data";
import { IconSplit, IconChevronRight } from "@/components/icons";

export default function PayrollSetupPage() {
  const router = useRouter();
  const { employerName, setEmployerName, frequency, setFrequency } = usePayrollFlow();
  const { autoSplit } = useDemoState();
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!employerName.trim()) {
      setError("Enter your employer's name.");
      return;
    }
    setError("");
    router.push("/payroll/deposit");
  };

  return (
    <>
      <Header title="Set up payroll" showBack onBack={() => router.push("/home")} />
      <StepDots step={1} total={3} />
      <main className="space-y-6 px-4 py-5">
        <div>
          <h2 className="text-[20px] font-bold text-slate-900">Tell us about your job</h2>
          <p className="mt-1 text-[14px] text-slate-500">
            This sets up direct deposit into Homeward.
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push("/payroll/split")}
          className="flex w-full items-center gap-4 rounded-2xl bg-gradient-to-br from-accent to-indigo-800 px-5 py-5 text-left text-white shadow-lg shadow-accent/30 active:scale-[0.98]"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
            <IconSplit className="h-6 w-6" />
          </span>
          <span className="flex-1">
            <span className="block text-[17px] font-bold">Split your paycheck</span>
            <span className="mt-0.5 block text-[13px] text-white/80">
              {autoSplit?.enabled
                ? `${autoSplit.percent}% auto-sends to ${autoSplit.countryName} every payday`
                : "Auto-send part of every paycheck home — no action needed"}
            </span>
          </span>
          <IconChevronRight className="h-5 w-5 shrink-0 text-white/70" />
        </button>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-slate-600">
            Employer name
          </label>
          <input
            value={employerName}
            onChange={(e) => setEmployerName(e.target.value)}
            placeholder="e.g. Bright Harbor Diner"
            className="w-full rounded-2xl bg-white px-4 py-3.5 text-[15px] text-slate-900 outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-accent"
          />
          {error && <p className="mt-2 text-[13px] font-medium text-red-600">{error}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-slate-600">
            Pay frequency
          </label>
          <div className="space-y-2.5">
            {PAY_FREQUENCY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFrequency(opt.value)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left ring-1 ${
                  frequency === opt.value ? "bg-indigo-100 ring-accent" : "bg-white ring-slate-100"
                }`}
              >
                <span className="text-[15px] font-medium text-slate-900">{opt.label}</span>
                <span
                  className={`h-5 w-5 rounded-full border-2 ${
                    frequency === opt.value ? "border-accent bg-accent" : "border-slate-300"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <Button onClick={handleNext}>Continue</Button>
      </main>
    </>
  );
}
