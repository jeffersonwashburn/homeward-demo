"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Row } from "@/components/Row";
import { usePayrollFlow } from "@/lib/payroll-flow";
import { PAY_FREQUENCY_OPTIONS, HOMEWARD_ROUTING_NUMBER } from "@/lib/data";

export default function PayrollDepositPage() {
  const router = useRouter();
  const { employerName, frequency, splitPercent, setSplitPercent, accountNumber } =
    usePayrollFlow();

  useEffect(() => {
    if (!employerName.trim()) router.replace("/payroll");
  }, [employerName, router]);

  if (!employerName.trim()) return null;

  const sampleAmount =
    PAY_FREQUENCY_OPTIONS.find((o) => o.value === frequency)?.sampleAmount ?? 1480;
  const toHomeward = (sampleAmount * splitPercent) / 100;
  const toOwnBank = sampleAmount - toHomeward;

  return (
    <>
      <Header title="Set up payroll" showBack />
      <StepDots step={2} total={3} />
      <main className="space-y-6 px-4 py-5">
        <div>
          <h2 className="text-[20px] font-bold text-slate-900">Your direct deposit details</h2>
          <p className="mt-1 text-[14px] text-slate-500">Share these with {employerName}.</p>
        </div>

        <Card className="space-y-2.5">
          <Row label="Bank name" value="Homeward" />
          <Row label="Routing number" value={HOMEWARD_ROUTING_NUMBER} />
          <Row label="Account number" value={accountNumber} />
          <Row label="Account type" value="Checking" />
        </Card>

        <div>
          <label className="text-[13px] font-medium text-slate-600">
            Send {splitPercent}% to Homeward, rest to my bank
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            className="mt-3 w-full accent-[#4f46e5]"
          />
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Card className="text-center">
              <p className="text-[12px] text-slate-500">To Homeward</p>
              <p className="mt-1 text-[16px] font-bold text-slate-900">${toHomeward.toFixed(2)}</p>
            </Card>
            <Card className="text-center">
              <p className="text-[12px] text-slate-500">To your bank</p>
              <p className="mt-1 text-[16px] font-bold text-slate-900">${toOwnBank.toFixed(2)}</p>
            </Card>
          </div>
          <p className="mt-2 text-[12px] text-slate-400">
            Based on a sample {frequency} paycheck of ${sampleAmount.toFixed(2)}.
          </p>
        </div>

        <Button onClick={() => router.push("/payroll/confirmation")}>Continue</Button>
      </main>
    </>
  );
}
