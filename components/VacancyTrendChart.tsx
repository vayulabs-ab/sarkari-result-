"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Locale } from "@/lib/site-config";
import type { VacancyHistoryRow } from "@/lib/supabase/types";

export function VacancyTrendChart({
  history,
  currentYear,
  locale,
}: {
  history: VacancyHistoryRow[];
  currentYear: number | null;
  locale: Locale;
}) {
  if (history.length === 0) return null;

  const data = history.map((h) => ({ year: h.year, seats: h.seats }));

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-bold text-ink">{locale === "hi" ? "रिक्ति रुझान" : "Vacancy Trend"}</h2>
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#78716C" }} axisLine={{ stroke: "#E7E5E4" }} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#78716C" }} axisLine={false} tickLine={false} width={40} />
            <Tooltip
              cursor={{ fill: "rgba(42,111,119,0.06)" }}
              contentStyle={{ borderRadius: 12, border: "1px solid #E7E5E4", fontSize: 13 }}
              formatter={(value) => [value ?? "", locale === "hi" ? "सीटें" : "Seats"]}
            />
            <Bar dataKey="seats" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {data.map((entry) => (
                <Cell key={entry.year} fill={entry.year === currentYear ? "#2A6F77" : "#BFDADD"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
