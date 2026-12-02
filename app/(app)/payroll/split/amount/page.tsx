"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Row } from "@/components/Row";
import { useSplitFlow } from "@/lib/split-flow";
import { usePayrollFlow } from "@/lib/payroll-flow";
import { useDemoState } from "@/lib/store";
import { PAY_FREQUENCY_OPTIONS } from "@/lib/data";

export default function SplitAmountPage() {
  const router = useRouter();
  const { country, method, percent, setPercent } = useSplitFlow();
  const { employerName, frequency } = usePayrollFlow();
  const { enableAutoSplit } = useDemoState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!employerName.trim()) router.replace("/payroll");
    else if (!country || !method) router.replace("/payroll/split");
  }, [employerName, country, method, router]);

  if (!employerName.trim() || !country || !method) return null;

  const sampleAmount =
    PAY_FREQUENCY_OPTIONS.find((o) => o.value === frequency)?.sampleAmount ?? 1480;
  const sendAmount = (sampleAmount * percent) / 100;

  const handleEnable = () => {
    setLoading(true);
    setTimeout(() => {
      enableAutoSplit(percent, method.name, country.name);
      setLoading(false);
      router.push("/payroll/split/confirmation");
    }, 1200);
  };

  return (
    <>
      <Header title="Split your paycheck" showBack />
      <StepDots step={3} total={3} />
      <main className="space-y-6 px-4 py-5">
        <div>
          <h2 className="text-[20px] font-bold text-slate-900">How much should go home?</h2>
          <p className="mt-1 text-[14px] text-slate-500">
            To {method.name} · {country.name}, every {frequency} payday.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-[13px] font-medium text-slate-600">
              Percent of each paycheck
            </label>
            <span className="text-[15px] font-bold text-slate-900">{percent}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            className="mt-3 w-full accent-[#4f46e5]"
          />
        </div>

        <Card className="space-y-2.5">
          <Row label="Sample paycheck" value={`$${sampleAmount.toFixed(2)}`} />
          <div className="h-px bg-slate-100" />
          <Row label="Sent home automatically" value={`$${sendAmount.toFixed(2)}`} strong />
          <Row label="Frequency" value={frequency.charAt(0).toUpperCase() + frequency.slice(1)} />
        </Card>

        <p className="rounded-xl bg-indigo-100 px-3 py-2.5 text-[12px] leading-snug text-accent">
          Once turned on, Homeward automatically sends this amount every payday — no action
          needed from you.
        </p>

        <Button onClick={handleEnable} loading={loading}>
          {loading ? "Turning on…" : "Turn on auto-split"}
        </Button>
      </main>
    </>
  );
}
