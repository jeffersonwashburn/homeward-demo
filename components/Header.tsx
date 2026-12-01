"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { IconChevronLeft } from "./icons";

export function Header({
  title,
  showBack = false,
  onBack,
  right,
}: {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  right?: ReactNode;
}) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur">
      {showBack ? (
        <button
          type="button"
          aria-label="Back"
          onClick={() => (onBack ? onBack() : router.back())}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 active:bg-slate-100"
        >
          <IconChevronLeft className="h-5 w-5" />
        </button>
      ) : (
        <div className="w-9 shrink-0" />
      )}
      <h1 className="flex-1 truncate text-center text-[15px] font-semibold text-slate-900">
        {title}
      </h1>
      <div className="flex w-9 shrink-0 justify-end">{right}</div>
    </header>
  );
}
