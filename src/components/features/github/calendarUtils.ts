import type { ContributionDay } from "@/lib/github";

export const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const WEEKDAYS_FULL = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
export const WEEKDAYS_SHORT = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-white/[0.04] border-white/[0.06]",
  1: "bg-primary/25 border-primary/20",
  2: "bg-primary/45 border-primary/30",
  3: "bg-primary/70 border-primary/50",
  4: "bg-primary border-primary/80",
};

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function buildCalendarGrid(year: number, days: ContributionDay[]) {
  const byDate = new Map<string, ContributionDay>();
  for (const d of days) byDate.set(d.date, d);

  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  // Align row 0 to Monday (ISO week order) to match the reference layout
  const startOffset = (start.getUTCDay() + 6) % 7;

  const weeks: Array<Array<ContributionDay | null>> = [];
  let currentWeek: Array<ContributionDay | null> = Array.from({ length: startOffset }, () => null);
  const monthLabels: Array<{ month: string; col: number }> = [];

  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    if (d.getUTCDate() === 1) {
      monthLabels.push({ month: MONTHS[d.getUTCMonth()], col: weeks.length });
    }
    const iso = formatIsoDate(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    const found = byDate.get(iso);
    currentWeek.push(found ?? { date: iso, count: 0, level: 0 });
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  return { weeks, monthLabels };
}

export function formatDayReadout(day: ContributionDay): string {
  const formatted = DATE_FORMATTER.format(new Date(`${day.date}T00:00:00Z`));
  if (day.count === 0) return `No contributions on ${formatted}`;
  return `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatted}`;
}
