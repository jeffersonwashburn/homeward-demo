import type { ReactNode } from "react";
import { SplitFlowProvider } from "@/lib/split-flow";

export default function SplitLayout({ children }: { children: ReactNode }) {
  return <SplitFlowProvider>{children}</SplitFlowProvider>;
}
