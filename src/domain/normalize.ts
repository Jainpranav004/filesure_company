import type { Value } from "./types";

export const text = (v: unknown): string | null =>
  typeof v === "string" && v.trim() ? v.trim() : null;
export const object = (v: unknown): Record<string, unknown> | null =>
  v !== null && typeof v === "object" && !Array.isArray(v)
    ? (v as Record<string, unknown>)
    : null;

export function normalizeDate(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  const slash = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
  const parts = iso
    ? [iso[1], iso[2], iso[3]]
    : slash
      ? [slash[3], slash[2], slash[1]]
      : null;
  if (!parts) return null;
  const [y, m, d] = parts.map(Number);
  if (
    y === undefined ||
    m === undefined ||
    d === undefined ||
    y < 1900 ||
    y > 2200 ||
    m < 1 ||
    m > 12 ||
    d < 1
  )
    return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
    ? dt.toISOString().slice(0, 10)
    : null;
}
export function financialYear(v: unknown): number | null {
  if (typeof v !== "string") return null;
  const m = /^(\d{4})[-–](\d{2}|\d{4})$/.exec(v);
  if (!m) return null;
  const y = Number(m[1]);
  const end = Number(m[2]);
  return y >= 1900 &&
    y < 2200 &&
    end === (m[2]?.length === 2 ? (y + 1) % 100 : y + 1)
    ? y
    : null;
}
export const eventYear = (date: string | null): number | null =>
  date
    ? Number(date.slice(0, 4)) - (Number(date.slice(5, 7)) < 4 ? 1 : 0)
    : null;
export const yearLabel = (year: number) =>
  `${year}–${String((year + 1) % 100).padStart(2, "0")}`;
export const missing = (reason: string, refs: string[] = []): Value => ({
  value: null,
  status: "missing",
  reason,
  refs,
});
export const invalid = (reason: string, refs: string[]): Value => ({
  value: null,
  status: "invalid",
  reason,
  refs,
});
export const valid = (value: number, refs: string[]): Value => ({
  value,
  status: "valid",
  reason: "",
  refs,
});
export function money(v: unknown, unit: unknown, ref: string): Value {
  if (v === null || v === undefined)
    return missing("Amount not supplied", [ref]);
  if (typeof v !== "number" || !Number.isFinite(v))
    return invalid("Expected a finite JSON number", [ref]);
  const power =
    unit === "rupees" ? 2 : unit === "lakhs" ? 7 : unit === "crores" ? 9 : null;
  if (power === null)
    return invalid("Missing or unrecognized monetary unit", [ref]);
  // Convert the decimal representation to integer paise, without binary multiplication drift.
  const [mantissa, exponent = "0"] = Math.abs(v).toString().split("e");
  if (!mantissa) return invalid("Invalid amount", [ref]);
  const [whole, fraction = ""] = mantissa.split(".");
  const shift = power + Number(exponent) - fraction.length;
  const digits = BigInt((whole ?? "0") + fraction);
  if (Math.abs(shift) > 350) return invalid("Unsupported precision", [ref]);
  const factor = 10n ** BigInt(Math.abs(shift));
  if (shift < 0 && digits % factor !== 0n)
    return invalid("Amount has sub-paise precision", [ref]);
  const paise =
    (shift >= 0 ? digits * factor : digits / factor) * (v < 0 ? -1n : 1n);
  if (
    paise > BigInt(Number.MAX_SAFE_INTEGER) ||
    paise < BigInt(Number.MIN_SAFE_INTEGER)
  )
    return invalid("Amount exceeds safe precision", [ref]);
  return valid(Number(paise) / 100, [ref]);
}
export function count(v: unknown, ref: string): Value {
  if (v == null) return missing("Count not supplied", [ref]);
  return typeof v === "number" && Number.isSafeInteger(v) && v >= 0
    ? valid(v, [ref])
    : invalid("Expected a non-negative integer", [ref]);
}
export function stable(v: unknown): string {
  if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
  const rec = object(v);
  if (rec)
    return (
      "{" +
      Object.keys(rec)
        .sort()
        .map((k) => JSON.stringify(k) + ":" + stable(rec[k]))
        .join(",") +
      "}"
    );
  return JSON.stringify(v) ?? "undefined";
}
