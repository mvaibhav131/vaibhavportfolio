const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const fullDate = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Parses "YYYY-MM" into a UTC date; "present" resolves to `now`. */
function parseYearMonth(value: string, now: Date): Date {
  if (value === "present") return now;
  const [year = 0, month = 1] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, 1));
}

export function formatPeriod(start: string, end: string, now = new Date()): string {
  const from = monthYear.format(parseYearMonth(start, now));
  const to = end === "present" ? "Present" : monthYear.format(parseYearMonth(end, now));
  return `${from} — ${to}`;
}

export function monthsBetween(start: string, end: string, now = new Date()): number {
  const from = parseYearMonth(start, now);
  const to = parseYearMonth(end, now);
  return Math.max(
    1,
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
      (to.getUTCMonth() - from.getUTCMonth()),
  );
}

export function formatDuration(start: string, end: string, now = new Date()): string {
  const total = monthsBetween(start, end, now);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
}

/** Whole years elapsed since a "YYYY-MM" start date. */
export function yearsSince(start: string, now = new Date()): number {
  return Math.floor(monthsBetween(start, "present", now) / 12);
}

export function formatDate(iso: string): string {
  return fullDate.format(new Date(iso));
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
