import type { Comparison, Value } from "./types";
import { percent, currency } from "../utils";
export function margin(revenue: Value, profit: Value): Value {
  const refs = [...new Set([...revenue.refs, ...profit.refs])];
  if (revenue.value === null || profit.value === null)
    return {
      value: null,
      status:
        revenue.status === "conflicting" || profit.status === "conflicting"
          ? "conflicting"
          : revenue.status === "invalid" || profit.status === "invalid"
            ? "invalid"
            : "missing",
      reason: "Revenue or profit is unavailable",
      refs,
    };
  if (revenue.value <= 0)
    return {
      value: null,
      status: "invalid",
      reason: "Margin requires positive revenue",
      refs,
    };
  const flagged =
    revenue.status === "flagged" ||
    profit.status === "flagged" ||
    profit.value > revenue.value;
  return {
    value: (profit.value / revenue.value) * 100,
    status: flagged ? "flagged" : "valid",
    reason: flagged ? "Based on figures requiring review" : "",
    refs,
  };
}
export function compare(
  previous: Value | undefined,
  current: Value,
  metric: "revenue" | "profit",
): Comparison {
  const refs = [...new Set([...(previous?.refs ?? []), ...current.refs])];
  const a = previous?.value,
    b = current.value;
  if (a === null || a === undefined || b === null)
    return {
      value: null,
      absolute: null,
      status:
        previous?.status === "conflicting" || current.status === "conflicting"
          ? "conflicting"
          : previous?.status === "invalid" || current.status === "invalid"
            ? "invalid"
            : "missing",
      text: "Previous-year comparison unavailable",
      refs,
    };
  const flagged =
    previous?.status === "flagged" || current.status === "flagged";
  const status = flagged ? "flagged" : "valid";
  const absolute = b - a;
  let value: number | null = null,
    message: string;
  if (metric === "revenue" && (a < 0 || b < 0))
    return {
      value: null,
      absolute,
      status: "flagged",
      text: "Negative revenue requires accounting context",
      refs,
    };
  if (a === 0)
    message =
      b === 0
        ? "Remained zero"
        : `${metric === "profit" ? (b > 0 ? "Moved to profit" : "Moved to loss") : "Revenue increased from zero"} (${currency(absolute)} change)`;
  else if (metric === "profit" && a < 0 && b < 0) {
    value = ((Math.abs(a) - Math.abs(b)) / Math.abs(a)) * 100;
    message =
      value === 0
        ? "Loss unchanged"
        : `Loss ${value > 0 ? "narrowed" : "widened"} by ${percent(Math.abs(value))}`;
  } else if (metric === "profit" && a < 0 && b >= 0)
    message =
      b === 0 ? "Reached zero reported profit" : "Returned to reported profit";
  else if (metric === "profit" && a > 0 && b < 0)
    message = "Moved from reported profit to loss";
  else {
    value = ((b - a) / a) * 100;
    message =
      value === 0 ? "Unchanged" : `${percent(value, true)} year on year`;
  }
  return {
    value,
    absolute,
    status,
    text: flagged ? message + " · requires verification" : message,
    refs,
  };
}
