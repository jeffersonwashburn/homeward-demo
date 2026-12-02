"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { Row } from "@/components/Row";
import { useDemoState } from "@/lib/store";
import { IconCheck } from "@/components/icons";

export default function SplitConfirmationPage() {
  const router = useRouter();
  const { autoSplit } = useDemoState();

  useEffect(() => {
    if (!autoSplit?.enabled) router.replace("/payroll");
  }, [autoSplit, router]);

  if (!autoSplit?.enabled) return null;

  return (
    <>
      <Header title="Auto-split is on" />
      <main className="flex flex-col items-center px-4 py-8 text-center">
        <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <IconCheck className="h-8 w-8" />
        </span>
        <h2 className="text-[20px] font-bold text-slate-900">You&rsquo;re all set</h2>
        <p className="mt-1 text-[14px] text-slate-500">
          {autoSplit.percent}% of every paycheck goes to {autoSplit.methodName} automatically.
        </p>
        <Card className="mt-6 w-full space-y-2.5 text-left">
          <Row label="Destination" value={`${autoSplit.methodName} · ${autoSplit.countryName}`} strong />
          <Row label="Share per paycheck" value={`${autoSplit.percent}%`} />
          <Row label="Status" value="Active" />
        </Card>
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
