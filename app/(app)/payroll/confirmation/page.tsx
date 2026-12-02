"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { Row } from "@/components/Row";
import { usePayrollFlow } from "@/lib/payroll-flow";
import { HOMEWARD_ROUTING_NUMBER } from "@/lib/data";
import { IconCheck, IconCopy } from "@/components/icons";

export default function PayrollConfirmationPage() {
  const router = useRouter();
  const { employerName, accountNumber } = usePayrollFlow();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!employerName.trim()) router.replace("/payroll");
  }, [employerName, router]);

  if (!employerName.trim()) return null;

  const detailsText = `Bank: Homeward\nRouting number: ${HOMEWARD_ROUTING_NUMBER}\nAccount number: ${accountNumber}\nAccount type: Checking`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(detailsText);
    } catch {
      // clipboard unavailable in this context; still show feedback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Header title="Payroll set up" />
      <main className="flex flex-col items-center px-4 py-8 text-center">
        <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <IconCheck className="h-8 w-8" />
        </span>
        <h2 className="text-[20px] font-bold text-slate-900">You&rsquo;re almost set up</h2>
        <p className="mt-1 text-[14px] text-slate-500">
          Give these details to {employerName}&rsquo;s payroll team.
        </p>

        <Card className="mt-6 w-full space-y-2.5 text-left">
          <Row label="Bank name" value="Homeward" />
          <Row label="Routing number" value={HOMEWARD_ROUTING_NUMBER} />
          <Row label="Account number" value={accountNumber} />
          <Row label="Account type" value="Checking" />
        </Card>

        <button
          type="button"
          onClick={handleCopy}
          className="mt-4 flex items-center gap-2 rounded-2xl bg-indigo-100 px-4 py-2.5 text-[14px] font-semibold text-accent"
        >
          <IconCopy className="h-4 w-4" />
          {copied ? "Copied!" : "Copy details"}
        </button>

        <ol className="mt-6 w-full list-decimal space-y-2 rounded-2xl bg-white p-5 text-left text-[13px] text-slate-600 ring-1 ring-slate-100">
          <li>Log in to your employer&rsquo;s payroll portal.</li>
          <li>Choose &ldquo;Direct deposit&rdquo; or &ldquo;Update bank info.&rdquo;</li>
          <li>Enter the Homeward routing and account numbers above.</li>
          <li>Confirm the split amount, if asked.</li>
        </ol>

        <Link
          href="/home"
          className="mt-8 block w-full rounded-2xl bg-accent px-5 py-3.5 text-center text-[15px] font-semibold text-white shadow-sm shadow-accent/20 active:scale-[0.98]"
        >
          Done
        </Link>
      </main>
    </>
  );
}
