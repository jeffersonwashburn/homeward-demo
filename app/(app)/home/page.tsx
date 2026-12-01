"use client";

import Link from "next/link";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { useDemoState } from "@/lib/store";
import { IconSend, IconPayroll, IconLending, IconChevronRight } from "@/components/icons";

export default function HomePage() {
  const { balance, transactions } = useDemoState();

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
            <IconPayroll className="h-6 w-6 text-accent" />
            <p className="mt-2 text-[14px] font-semibold text-slate-900">Set up payroll</p>
          </Link>
        </div>

        <Link
          href="/lending"
          className="block rounded-2xl bg-white px-4 py-4 ring-1 ring-slate-100 active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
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
            {transactions.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3.5">
                <div>
                  <p className="text-[14px] font-medium text-slate-900">{t.label}</p>
                  <p className="text-[12px] text-slate-500">
                    {t.detail} · {t.date}
                  </p>
                </div>
                <p
                  className={`text-[14px] font-semibold ${
                    t.amount < 0 ? "text-slate-900" : "text-emerald-600"
                  }`}
                >
                  {t.amount < 0 ? "-" : "+"}${Math.abs(t.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </Card>
        </div>
      </main>
    </>
  );
}
