import type { ReactNode } from "react";
import { PayrollFlowProvider } from "@/lib/payroll-flow";

export default function PayrollLayout({ children }: { children: ReactNode }) {
  return <PayrollFlowProvider>{children}</PayrollFlowProvider>;
}
