import type { ReactNode } from "react";
import { DisclosureBanner } from "@/components/Banner";
import { TabBar } from "@/components/TabBar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <DisclosureBanner />
      <div className="flex-1 pb-[calc(64px+env(safe-area-inset-bottom))]">
        {children}
      </div>
      <TabBar />
    </div>
  );
}
