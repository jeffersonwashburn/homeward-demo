import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col justify-between bg-gradient-to-b from-indigo-50 to-white px-6 py-10">
      <div />
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-white shadow-sm shadow-accent/30">
          <Logo className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Homeward</h1>
        <p className="mt-3 max-w-[280px] text-[15px] text-slate-500">
          Your paycheck, two jobs, one app.
        </p>
      </div>
      <div className="w-full space-y-4">
        <Link
          href="/home"
          className="block w-full rounded-2xl bg-accent px-5 py-3.5 text-center text-[15px] font-semibold text-white shadow-sm shadow-accent/20 active:scale-[0.98]"
        >
          Start demo
        </Link>
        <p className="text-center text-[11px] leading-snug text-slate-400">
          Class demo. Not a real financial service. No real transactions.
        </p>
      </div>
    </main>
  );
}
