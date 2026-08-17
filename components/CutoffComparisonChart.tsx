"use client";

import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Locale } from "@/lib/site-config";
import type { CutoffRow } from "@/lib/supabase/types";

interface ChartRow {
  category: string;
  thisYear: number | null;
  lastYear: number | null;
}

// When a cycle has multiple phases (Tier-1/Tier-2), one bar per category
// keeps the chart readable — first occurrence per category wins.
function toByCategory(rows: CutoffRow[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const row of rows) {
    if (row.marks == null) continue;
    if (!map.has(row.category)) map.set(row.category, row.marks);
  }
  return map;
}

export function CutoffComparisonChart({
  current,
  previous,
  locale,
}: {
  current: CutoffRow[];
  previous: { cycleTitle: string; cutoffs: CutoffRow[] } | null;
  locale: Locale;
}) {
  if (current.length === 0) return null;

  const currentByCat = toByCategory(current);
  const previousByCat = previous ? toByCategory(previous.cutoffs) : new Map<string, number>();

  const categories = Array.from(new Set([...Array.from(currentByCat.keys()), ...Array.from(previousByCat.keys())]));
  const data: ChartRow[] = categories.map((category) => ({
    category,
    thisYear: currentByCat.get(category) ?? null,
    lastYear: previousByCat.get(category) ?? null,
  }));

  const thisYearLabel = locale === "hi" ? "इस वर्ष" : "This Year";
  const lastYearLabel = locale === "hi" ? "पिछला वर्ष" : "Last Year";

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-bold text-ink">{locale === "hi" ? "कटऑफ तुलना" : "Cutoff Comparison"}</h2>
      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <XAxis dataKey="category" tick={{ fontSize: 12, fill: "#78716C" }} axisLine={{ stroke: "#E7E5E4" }} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#78716C" }} axisLine={false} tickLine={false} width={40} />
            <Tooltip
              cursor={{ fill: "rgba(42,111,119,0.06)" }}
              contentStyle={{ borderRadius: 12, border: "1px solid #E7E5E4", fontSize: 13 }}
            />
            {previous && <Legend wrapperStyle={{ fontSize: 12 }} />}
            <Bar dataKey="thisYear" name={thisYearLabel} fill="#2A6F77" radius={[6, 6, 0, 0]} maxBarSize={36} />
            {previous && (
              <Bar dataKey="lastYear" name={lastYearLabel} fill="#BFDADD" radius={[6, 6, 0, 0]} maxBarSize={36} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
      {previous && (
        <p className="mt-3 text-xs text-ink-muted">
          {locale === "hi" ? "पिछला वर्ष" : "Last year"}: {previous.cycleTitle}
        </p>
      )}
    </div>
  );
}
