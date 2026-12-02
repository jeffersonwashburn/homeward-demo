"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Row } from "@/components/Row";

const CREDIT_LIMIT = 2500;
const APR_SAMPLE = 24.99;

export default function LendingPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [requested, setRequested] = useState(1500);
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1200);
  };

  return (
    <>
      <Header
        title="Lending"
        showBack={step === 2}
        onBack={() => (step === 2 ? setStep(1) : router.push("/home"))}
      />
      {step === 1 ? (
        <main className="space-y-6 px-4 py-5">
          <div>
            <h2 className="text-[20px] font-bold text-slate-900">See if you pre-qualify</h2>
            <p className="mt-1 text-[14px] text-slate-500">
              Checking won&rsquo;t affect your credit score.
            </p>
          </div>

          <Card tone="accent">
            <p className="text-[13px] text-white/70">Sample credit limit</p>
            <p className="mt-1 text-3xl font-bold">${CREDIT_LIMIT.toLocaleString()}</p>
            <p className="mt-1 text-[12px] text-white/70">Secured line, based on your profile</p>
          </Card>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-[13px] font-medium text-slate-600">Requested amount</label>
              <span className="text-[15px] font-bold text-slate-900">
                ${requested.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={CREDIT_LIMIT}
              step={50}
              value={requested}
              onChange={(e) => setRequested(Number(e.target.value))}
              className="mt-3 w-full accent-[#4f46e5]"
            />
          </div>

          <Button onClick={handleCheck} loading={loading}>
            {loading ? "Checking…" : "Check my rate"}
          </Button>
        </main>
      ) : (
        <main className="flex flex-col items-center px-4 py-8 text-center">
          <h2 className="text-[22px] font-bold text-slate-900">
            Pre-qualified: ${requested.toLocaleString()} secured line
          </h2>
          <p className="mt-1 text-[14px] text-slate-500">
            Nice work — here&rsquo;s what it could look like.
          </p>

          <Card className="mt-6 w-full space-y-2.5 text-left">
            <Row label="Secured line amount" value={`$${requested.toLocaleString()}`} strong />
            <Row label="Sample APR" value={`${APR_SAMPLE}%`} />
            <Row label="Est. monthly payment*" value={`$${(requested * 0.045).toFixed(2)}`} />
          </Card>

          <p className="mt-3 rounded-xl bg-amber-100 px-3 py-2.5 text-left text-[12px] leading-snug text-amber-800">
            Sample APR ({APR_SAMPLE}%) and terms are for demonstration only. Not an offer.
          </p>

          <button
            type="button"
            onClick={() => router.push("/home")}
            className="mt-8 w-full rounded-2xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-white shadow-sm shadow-accent/20 active:scale-[0.98]"
          >
            Done
          </button>
        </main>
      )}
    </>
  );
}
