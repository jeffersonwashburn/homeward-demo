"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Row } from "@/components/Row";
import { useSendFlow } from "@/lib/send-flow";
import { useDemoState } from "@/lib/store";

const FEE = 3.99;
const MAX_AMOUNT = 2500;

export default function SendAmountPage() {
  const router = useRouter();
  const { country, method, setAmount, setReference } = useSendFlow();
  const { addSend } = useDemoState();
  const [input, setInput] = useState("100");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!country || !method) router.replace("/send");
  }, [country, method, router]);

  if (!country || !method) return null;

  const amount = parseFloat(input) || 0;
  const total = amount + FEE;
  const receiveAmount = amount * country.ratePerUsd;

  const handleSend = () => {
    if (!input || amount <= 0) {
      setError("Enter an amount greater than $0.");
      return;
    }
    if (amount > MAX_AMOUNT) {
      setError(`Amount can't exceed $${MAX_AMOUNT.toLocaleString()} for a single transfer.`);
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      const ref = `HW-${Math.floor(100000 + Math.random() * 900000)}`;
      setAmount(amount);
      setReference(ref);
      addSend(total, method.name, country.name);
      setLoading(false);
      router.push("/send/confirmation");
    }, 1200);
  };

  return (
    <>
      <Header title="Send money home" showBack />
      <StepDots step={3} total={3} />
      <main className="space-y-5 px-4 py-5">
        <div>
          <h2 className="text-[20px] font-bold text-slate-900">How much are you sending?</h2>
          <p className="mt-1 text-[14px] text-slate-500">
            To {method.name} · {country.name}
          </p>
        </div>

        <div>
          <div className="flex items-center rounded-2xl bg-white px-4 py-4 ring-1 ring-slate-100">
            <span className="text-[22px] font-semibold text-slate-400">$</span>
            <input
              inputMode="decimal"
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/[^0-9.]/g, ""))}
              className="ml-1 w-full bg-transparent text-[22px] font-semibold text-slate-900 outline-none"
              placeholder="0.00"
            />
            <span className="text-[13px] font-medium text-slate-400">USD</span>
          </div>
          {error && <p className="mt-2 text-[13px] font-medium text-red-600">{error}</p>}
        </div>

        <Card className="space-y-2.5">
          <Row label="Exchange rate" value={`1 USD = ${country.ratePerUsd.toFixed(2)} ${country.currency}`} />
          <Row label="Transfer fee" value={`$${FEE.toFixed(2)}`} />
          <div className="h-px bg-slate-100" />
          <Row
            label="Recipient gets"
            value={`${receiveAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${country.currency}`}
            strong
          />
          <Row label="You pay" value={`$${total.toFixed(2)}`} strong />
        </Card>

        <Button onClick={handleSend} loading={loading}>
          {loading ? "Sending…" : "Send"}
        </Button>
      </main>
    </>
  );
}
