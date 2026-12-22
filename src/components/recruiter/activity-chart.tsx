"use client";
import { useTranslations } from "next-intl";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLocaleSettings, useNumbers } from "@/components/providers";

/**
 * Hiring activity over the last two weeks: a pair of bars a day, assessments
 * finished (ink) and decisions recorded (teal), with this week's totals as tiles.
 * Bars, not a line: each day is its own count, with nothing in between.
 */
export function ActivityChart({ days }: { days: { day: string; finished: number; decided: number }[] }) {
  const t = useTranslations("home.activity");
  const n = useNumbers();
  const { dir, locale } = useLocaleSettings();
  const fmt = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en", { weekday: "short", day: "numeric", timeZone: "UTC" });
  const rows = days.map((d) => ({ ...d, label: fmt.format(new Date(`${d.day}T00:00:00Z`)) }));
  const week = days.slice(-7);
  const finished = week.reduce((a, d) => a + d.finished, 0);
  const decided = week.reduce((a, d) => a + d.decided, 0);
  const peak = Math.max(3, ...days.map((d) => Math.max(d.finished, d.decided)));
  // Four even, whole-number steps, so the scale never ends on an odd leftover.
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 250, 500, 1000].find((x) => x * 4 >= peak) ?? Math.ceil(peak / 4);
  const top = Math.max(1, Math.ceil(peak / step)) * step;
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step);
  return (
    <section aria-labelledby="activity-h">
      <div className="mb-4 flex min-h-9 items-center justify-between gap-4">
        <h2 id="activity-h" className="text-xl text-text">{t("title")}</h2>
        <ul className="flex items-center gap-4 text-sm" aria-hidden>
          <li className="flex items-center gap-2 font-medium text-text"><span className="size-2.5 rounded-full bg-[var(--chart-1)]" />{t("finished")}</li>
          <li className="flex items-center gap-2 font-medium text-teal-text"><span className="size-2.5 rounded-full bg-teal" />{t("decided")}</li>
        </ul>
      </div>
      <div className="grid gap-4 rounded-card bg-surface p-4 shadow-card sm:grid-cols-[minmax(0,1fr)_10rem] sm:p-5">
        <div className="h-56 min-w-0" dir="ltr" role="img" aria-label={t("label")}>
          <ResponsiveContainer>
            <BarChart data={rows} margin={{ top: 8, right: 4, bottom: 0, left: 0 }} barGap={2} barCategoryGap="28%">
              <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} axisLine={false} tickLine={false} interval="preserveStartEnd" minTickGap={18} reversed={dir === "rtl"} />
              <YAxis allowDecimals={false} domain={[0, top]} ticks={ticks} tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} axisLine={false} tickLine={false} width={24} orientation={dir === "rtl" ? "right" : "left"} />
              <Tooltip
                cursor={{ fill: "var(--surface-subtle)" }}
                content={({ active, payload, label }) => {
                  const row = active ? (payload?.[0]?.payload as (typeof rows)[number] | undefined) : undefined;
                  if (!row) return null;
                  return (
                    <div className="rounded-tile bg-accent px-3.5 py-2.5 text-accent-foreground shadow-raised">
                      <p className="text-xs opacity-80">{label}</p>
                      <p className="text-sm font-bold">{t("finishedN", { n: n.number(row.finished) })}</p>
                      <p className="text-xs opacity-90">{t("decidedN", { n: n.number(row.decided) })}</p>
                    </div>
                  );
                }}
              />
              <Bar dataKey="finished" fill="var(--chart-1)" radius={[3, 3, 0, 0]} maxBarSize={14} isAnimationActive={false} />
              <Bar dataKey="decided" fill="var(--teal)" radius={[3, 3, 0, 0]} maxBarSize={14} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          <div className="tile-blue flex flex-col justify-center px-4 py-3">
            <span className="stat text-[2rem]">{n.number(finished)}</span>
            <span className="mt-1.5 text-xs font-medium">{t("finishedWeek")}</span>
          </div>
          <div className="tile-teal flex flex-col justify-center px-4 py-3">
            <span className="stat text-[2rem]">{n.number(decided)}</span>
            <span className="mt-1.5 text-xs font-medium">{t("decidedWeek")}</span>
          </div>
        </div>
        <div className="sr-only">
          <table>
            <caption>{t("label")}</caption>
            <thead><tr><th scope="col">{t("day")}</th><th scope="col">{t("finished")}</th><th scope="col">{t("decided")}</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.day}><th scope="row">{r.label}</th><td>{r.finished}</td><td>{r.decided}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
