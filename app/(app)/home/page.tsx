"use client";

import Link from "next/link";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { useDemoState } from "@/lib/store";
import {
  IconSend,
  IconPayroll,
  IconLending,
  IconSplit,
  IconChevronRight,
} from "@/components/icons";

export default function HomePage() {
  const { balance, transactions, autoSplit, disableAutoSplit } = useDemoState();

  return (
    <>
      <Header title="Homeward" />
      <main className="space-y-5 px-4 py-5">
        <p className="text-[15px] text-slate-500">Good to see you, Jordan</p>

        <Card tone="accent">
          <p className="text-[13px] text-white/70">Available balance</p>
          <p className="mt-1 text-3xl font-bold">${balance.toFixed(2)}</p>
          <p className="mt-1 text-[12px] text-white/70">Homeward Checking •••• 4821</p>
        </Card>

        {autoSplit?.enabled && (
          <div className="flex items-center gap-3 rounded-2xl bg-indigo-50 px-4 py-3.5 ring-1 ring-indigo-100">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white">
              <IconSplit className="h-4 w-4" />
            </span>
            <p className="flex-1 text-[13px] text-indigo-950">
              <span className="font-bold">{autoSplit.percent}% auto-split</span> to{" "}
              {autoSplit.methodName}, {autoSplit.countryName} every payday
            </p>
            <button
              type="button"
              onClick={disableAutoSplit}
              className="shrink-0 text-[12px] font-bold text-accent"
            >
              Turn off
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/send"
            className="rounded-2xl bg-accent px-4 py-4 text-left text-white shadow-sm shadow-accent/20 active:scale-[0.98]"
          >
            <IconSend className="h-6 w-6" />
            <p className="mt-2 text-[14px] font-semibold">Send money home</p>
          </Link>
          <Link
            href="/payroll"
            className="rounded-2xl bg-white px-4 py-4 text-left ring-1 ring-slate-100 active:scale-[0.98]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-graphite">
              <IconPayroll className="h-5 w-5" />
            </span>
            <p className="mt-2 text-[14px] font-semibold text-slate-900">Set up payroll</p>
          </Link>
        </div>

        <Link
          href="/lending"
          className="block rounded-2xl bg-white px-4 py-4 ring-1 ring-slate-100 active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <IconLending className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-slate-900">Lending</p>
              <p className="text-[13px] text-slate-500">See if you pre-qualify</p>
            </div>
            <IconChevronRight className="h-5 w-5 text-slate-300" />
          </div>
        </Link>

        <div>
          <h2 className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-slate-400">
            Recent activity
          </h2>
          <Card padded={false} className="divide-y divide-slate-100">
            {transactions.map((t) => {
              const isCredit = t.amount >= 0;
              return (
                <div key={t.id} className="flex items-center gap-3 px-4 py-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isCredit ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-graphite"
                    }`}
                  >
                    {isCredit ? (
                      <IconPayroll className="h-4 w-4" />
                    ) : (
                      <IconSend className="h-4 w-4" />
                    )}
                  </span>
                  <div className="flex-1">
                    <p className="text-[14px] font-medium text-slate-900">{t.label}</p>
                    <p className="text-[12px] text-slate-500">
                      {t.detail} · {t.date}
                    </p>
                  </div>
                  <p
                    className={`text-[14px] font-semibold ${
                      isCredit ? "text-emerald-700" : "text-slate-900"
                    }`}
                  >
                    {isCredit ? "+" : "-"}${Math.abs(t.amount).toFixed(2)}
                  </p>
                </div>
              );
            })}
          </Card>
        </div>
      </main>
    </>
  );
}
