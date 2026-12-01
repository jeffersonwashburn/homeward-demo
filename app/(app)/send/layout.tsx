import type { ReactNode } from "react";
import { SendFlowProvider } from "@/lib/send-flow";

export default function SendLayout({ children }: { children: ReactNode }) {
  return <SendFlowProvider>{children}</SendFlowProvider>;
}
