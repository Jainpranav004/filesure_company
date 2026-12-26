export const number = (x: number, decimals = 2) =>
  x.toLocaleString("en-IN", { maximumFractionDigits: decimals });
export function currency(x: number | null, compact = true): string {
  if (x === null) return "—";
  const sign = x < 0 ? "−" : "";
  const n = Math.abs(x);
  if (compact && n >= 1e7) return sign + "₹" + number(n / 1e7) + " Cr";
  if (compact && n >= 1e5) return sign + "₹" + number(n / 1e5) + " L";
  return sign + "₹" + number(n);
}
export const percent = (x: number | null, signed = false) =>
  x === null
    ? "—"
    : (signed && x > 0 ? "+" : x < 0 ? "−" : "") + number(Math.abs(x)) + "%";
export const dateLabel = (s: string | null) =>
  s
    ? new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Date unavailable";
