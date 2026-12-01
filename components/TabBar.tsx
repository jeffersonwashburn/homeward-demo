"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconHome,
  IconSend,
  IconPayroll,
  IconLending,
  IconProfile,
} from "./icons";

const TABS = [
  { href: "/home", label: "Home", Icon: IconHome },
  { href: "/send", label: "Send", Icon: IconSend },
  { href: "/payroll", label: "Payroll", Icon: IconPayroll },
  { href: "/lending", label: "Lending", Icon: IconLending },
  { href: "/profile", label: "Profile", Icon: IconProfile },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 z-20 flex border-t border-slate-100 bg-white/95 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">
      {TABS.map(({ href, label, Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-1 flex-col items-center gap-1 py-1 text-[11px] font-medium"
          >
            <Icon className={`h-[22px] w-[22px] ${active ? "text-accent" : "text-slate-400"}`} />
            <span className={active ? "text-accent" : "text-slate-400"}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
