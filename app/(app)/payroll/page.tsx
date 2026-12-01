"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { Button } from "@/components/Button";
import { usePayrollFlow } from "@/lib/payroll-flow";
import { PAY_FREQUENCY_OPTIONS } from "@/lib/data";

export default function PayrollSetupPage() {
  const router = useRouter();
  const { employerName, setEmployerName, frequency, setFrequency } = usePayrollFlow();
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
                  frequency === opt.value ? "bg-accent/10 ring-accent" : "bg-white ring-slate-100"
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
