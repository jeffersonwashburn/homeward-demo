"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { useSplitFlow } from "@/lib/split-flow";
import { METHOD_TYPE_LABEL } from "@/lib/data";
import { IconBank, IconWallet, IconCash, IconChevronRight } from "@/components/icons";
import type { PayoutMethodType } from "@/lib/types";

const TYPE_ICON: Record<PayoutMethodType, typeof IconBank> = {
  bank: IconBank,
  wallet: IconWallet,
  cash: IconCash,
};

const TYPE_BADGE: Record<PayoutMethodType, string> = {
  bank: "bg-indigo-100 text-accent",
  wallet: "bg-slate-200 text-graphite",
  cash: "bg-emerald-100 text-emerald-700",
};

export default function SplitMethodPage() {
  const router = useRouter();
  const { country, setMethod } = useSplitFlow();

  useEffect(() => {
    if (!country) router.replace("/payroll/split");
  }, [country, router]);

  if (!country) return null;

  return (
    <>
      <Header title="Split your paycheck" showBack />
      <StepDots step={2} total={3} />
      <main className="px-4 py-5">
        <h2 className="text-[20px] font-bold text-slate-900">
          How should {country.name} receive it?
        </h2>
        <p className="mt-1 text-[14px] text-slate-500">Choose a payout method.</p>
        <div className="mt-5 space-y-2.5">
          {country.methods.map((m) => {
            const Icon = TYPE_ICON[m.type];
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMethod(m);
                  router.push("/payroll/split/amount");
                }}
                className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left ring-1 ring-slate-100 active:scale-[0.98]"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${TYPE_BADGE[m.type]}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-[15px] font-medium text-slate-900">{m.name}</span>
                  <span className="block text-[12px] text-slate-500">
                    {METHOD_TYPE_LABEL[m.type]}
                  </span>
                </span>
                <IconChevronRight className="h-5 w-5 text-slate-300" />
              </button>
            );
          })}
        </div>
      </main>
    </>
  );
}
