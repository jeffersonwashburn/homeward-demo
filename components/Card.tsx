import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  tone?: "default" | "accent";
  padded?: boolean;
}

export function Card({
  children,
  className = "",
  tone = "default",
  padded = true,
}: CardProps) {
  const toneClasses =
    tone === "accent" ? "bg-accent text-white" : "bg-white ring-1 ring-slate-100";

  return (
    <div
      className={`rounded-3xl shadow-sm ${toneClasses} ${padded ? "p-5" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
