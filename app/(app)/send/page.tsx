"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { StepDots } from "@/components/StepDots";
import { COUNTRIES } from "@/lib/data";
import { useSendFlow } from "@/lib/send-flow";
import { IconChevronRight } from "@/components/icons";

export default function SendCountryPage() {
  const router = useRouter();
  const { setCountry } = useSendFlow();

  return (
    <>
      <Header title="Send money home" showBack onBack={() => router.push("/home")} />
      <StepDots step={1} total={3} />
      <main className="px-4 py-5">
        <h2 className="text-[20px] font-bold text-slate-900">Where are you sending?</h2>
        <p className="mt-1 text-[14px] text-slate-500">Choose a country to continue.</p>
        <div className="mt-5 space-y-2.5">
          {COUNTRIES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => {
                setCountry(c);
                router.push("/send/method");
              }}
              className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left ring-1 ring-slate-100 active:scale-[0.98]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg">
                {c.flag}
              </span>
              <span className="flex-1 text-[15px] font-medium text-slate-900">{c.name}</span>
              <IconChevronRight className="h-5 w-5 text-slate-300" />
            </button>
          ))}
        </div>
      </main>
    </>
  );
}
