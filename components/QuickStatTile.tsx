export function QuickStatTile({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-4 text-center shadow-sm sm:p-5">
      <p className="font-heading text-lg font-bold text-ink sm:text-xl">{value}</p>
      <p className="mt-0.5 text-xs font-medium text-ink-muted">{label}</p>
      {sub && <p className="mt-1 text-[11px] text-ink-muted">{sub}</p>}
    </div>
  );
}
