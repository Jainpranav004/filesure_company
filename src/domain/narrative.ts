import type { Year, Event } from "./types";
import { currency } from "../utils";
export function describeYear(
  y: Year,
  previous: Year | undefined,
): { title: string; narrative: string } {
  const r = y.revenue,
    p = y.profit;
  const sentences: string[] = [];
  let title = "Reported financial performance";
  if (!y.hasAccounts) {
    title = y.events.some(
      (e) => e.type === "Director joined" || e.type === "Director left",
    )
      ? "Director changes recorded"
      : "Financial accounts unavailable";
    sentences.push(
      "No financial accounts are available for this reporting period.",
    );
  } else if (r.status === "flagged" || p.status === "flagged") {
    title = "Unusual reported financial figures";
    sentences.push(
      "Reported financial amounts require verification; the source values have been retained.",
    );
  } else if (r.value === null && p.value === null) {
    title = "Financial values unavailable";
    sentences.push(
      "The supplied accounts cannot establish usable revenue or profit.",
    );
  } else {
    if (p.value !== null) {
      const prev = previous?.profit.value;
      title =
        p.value < 0
          ? "Reported loss"
          : p.value === 0
            ? "Zero reported profit"
            : prev !== null && prev !== undefined && prev < 0
              ? "Moved from loss to profit"
              : "Reported profitability";
      sentences.push(
        `Accounts report ${p.value < 0 ? "a loss of " : "profit of "}${currency(Math.abs(p.value))}.`,
      );
    }
    if (r.value !== null) sentences.push(`Revenue was ${currency(r.value)}.`);
    if (y.revenueGrowth.value !== null && y.revenueGrowth.status === "valid")
      sentences.push(`Revenue: ${y.revenueGrowth.text.toLowerCase()}.`);
  }
  if (y.events.some((e) => e.type === "Incorporation"))
    title = "Company incorporation";
  else if (
    y.events.some((e) => e.type === "Share allotment") &&
    r.status !== "flagged"
  )
    title = "Share allotment and reported performance";
  if (y.events.length)
    sentences.push(
      y.events.map((e) => e.title + ": " + e.description).join(" "),
    );
  if (y.shareholders.value !== null)
    sentences.push(
      `Annual return reports ${y.shareholders.value} shareholders.`,
    );
  return { title, narrative: sentences.join(" ") };
}
export function companySummary(
  years: Year[],
  incorporation: Event | null,
  latest: Year | null,
): string {
  const bits: string[] = [];
  if (incorporation?.date)
    bits.push(
      `Incorporation was recorded in ${incorporation.date.slice(0, 4)}.`,
    );
  const usable = years.filter(
    (y) => y.profit.value !== null && y.profit.status === "valid",
  );
  const firstLoss = usable.find((y) => (y.profit.value ?? 0) < 0);
  const laterProfit = firstLoss
    ? usable.find((y) => y.start > firstLoss.start && (y.profit.value ?? 0) > 0)
    : undefined;
  if (firstLoss && laterProfit) {
    const laterLoss = usable.find(
      (y) => y.start > laterProfit.start && (y.profit.value ?? 0) < 0,
    );
    bits.push(
      `Available accounts show a loss in FY ${firstLoss.label}, positive profit by FY ${laterProfit.label}${laterLoss ? ", and another loss in FY " + laterLoss.label : ""}.`,
    );
  }
  if (latest) {
    const r = latest.revenue,
      p = latest.profit;
    bits.push(
      `The latest accounts (FY ${latest.label}) report ${r.value === null ? "unavailable revenue" : "revenue of " + currency(r.value)} and ${p.value === null ? "unavailable profit" : (p.value < 0 ? "a loss of " : "profit of ") + currency(Math.abs(p.value))}.`,
    );
  } else bits.push("No financial accounts are available for analysis.");
  const gaps = years.filter((y) => !y.hasAccounts),
    flagged = years.filter(
      (y) => y.revenue.status === "flagged" || y.profit.status === "flagged",
    );
  if (gaps.length)
    bits.push(
      gaps.length === 1
        ? `FY ${gaps[0]?.label} accounts are unavailable.`
        : `Accounts are unavailable for ${gaps.length} displayed years.`,
    );
  if (flagged.length)
    bits.push(
      flagged.length === 1
        ? `FY ${flagged[0]?.label} figures require verification.`
        : "Some reported financial figures require verification.",
    );
  if (
    years.some(
      (y) =>
        y.hasAccounts && (y.revenue.value === null || y.profit.value === null),
    )
  )
    bits.push("Some reported values are unavailable or unresolved.");
  return bits.join(" ");
}
