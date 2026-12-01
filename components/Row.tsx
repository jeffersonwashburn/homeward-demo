export function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[13px] text-slate-500">{label}</span>
      <span
        className={`text-[14px] ${
          strong ? "font-semibold text-slate-900" : "font-medium text-slate-700"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
