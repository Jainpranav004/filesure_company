import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { processDataset } from "../src/domain/process";
import { normalizeDate, money, valid, missing } from "../src/domain/normalize";
import { compare, margin } from "../src/domain/calculations";
const raw: unknown = JSON.parse(
  readFileSync(
    new URL("../public/data/filings.json", import.meta.url),
    "utf-8",
  ),
);
function report(data = raw) {
  const r = processDataset(data);
  if (!r.ok) throw new Error(r.error);
  return r.report;
}
const accounts = (
  id: string,
  year: string,
  revenue: unknown,
  profit: unknown,
  note?: string,
) => ({
  id,
  form: "Accounts",
  financial_year: year,
  filed: "2025-10-30",
  unit: "lakhs",
  revenue,
  profit,
  note,
});
describe("actual source pipeline", () => {
  it("preserves source and reconciles duplicate and revision", () => {
    const before = JSON.stringify(raw);
    const r = report();
    expect(r.sources).toHaveLength(19);
    expect(r.distinctCount).toBe(18);
    expect(r.analyticalCount).toBe(17);
    expect(r.accountYears).toBe(8);
    expect(r.expectedYears).toBe(9);
    expect(r.annualYears).toBe(3);
    expect(r.years.find((y) => y.start === 2018)?.revenue.value).toBe(21470000);
    expect(r.years.find((y) => y.start === 2021)?.revenue.value).toBe(41290000);
    expect(r.years.find((y) => y.start === 2021)?.profit.value).toBe(2980000);
    expect(JSON.stringify(raw)).toBe(before);
    expect(report()).toEqual(r);
  });
  it("keeps gaps and the reported outlier", () => {
    const r = report();
    expect(r.years.find((y) => y.start === 2020)?.revenue.status).toBe(
      "missing",
    );
    expect(
      r.years.find((y) => y.start === 2021)?.revenueGrowth.value,
    ).toBeNull();
    const anomaly = r.years.find((y) => y.start === 2023);
    expect(anomaly?.revenue.value).toBe(891000);
    expect(anomaly?.revenue.status).toBe("flagged");
    expect(r.latest?.revenue.value).toBe(112460000);
    expect(r.latest?.profit.value).toBe(10230000);
    expect(r.latest?.margin.value).toBeCloseTo(9.0966, 3);
    expect(r.latest?.revenueGrowth.status).toBe("flagged");
    expect(r.latest?.revenue.status).toBe("valid");
    expect(r.issues.some((i) => i.code === "loan")).toBe(true);
  });
});
describe("validation and financial math", () => {
  it("normalizes both date formats and rejects impossible dates", () => {
    expect(normalizeDate("29/10/2019")).toBe("2019-10-29");
    expect(normalizeDate("2019-10-29")).toBe("2019-10-29");
    expect(normalizeDate("2024-02-29")).toBe("2024-02-29");
    expect(normalizeDate("2023-02-29")).toBeNull();
  });
  it("converts exact monetary scales, preserving zero and missing", () => {
    expect(money(6.38, "crores", "a").value).toBe(63800000);
    expect(money(0, "lakhs", "a").value).toBe(0);
    expect(money(null, "lakhs", "a").status).toBe("missing");
    expect(money("3", "lakhs", "a").status).toBe("invalid");
    expect(money(0.001, "rupees", "a").status).toBe("invalid");
    expect(money(10, "unknown", "a").status).toBe("invalid");
  });
  it("guards growth and profit sign changes", () => {
    expect(compare(valid(100, []), valid(0, []), "revenue").value).toBe(-100);
    expect(compare(valid(0, []), valid(100, []), "revenue").value).toBeNull();
    expect(compare(valid(-20, []), valid(10, []), "profit").text).toContain(
      "Returned",
    );
    expect(compare(valid(-20, []), valid(-10, []), "profit").value).toBe(50);
    expect(compare(missing(""), valid(10, []), "profit").value).toBeNull();
    expect(margin(valid(0, []), valid(5, [])).value).toBeNull();
    expect(margin(valid(100, []), valid(-5, [])).value).toBe(-5);
  });
  it("handles empty, invalid and partially valid data", () => {
    expect(processDataset({ x: 1 }).ok).toBe(false);
    expect(report({ company: "Test", filings: [] }).years).toEqual([]);
    const r = report({
      company: "Test",
      filings: [null, accounts("a", "2024-25", 10, "bad")],
    });
    expect(r.sources.length).toBe(2);
    expect(r.latest?.revenue.value).toBe(1000000);
    expect(r.latest?.profit.status).toBe("invalid");
    expect(r.latest?.revenueGrowth.value).toBeNull();
  });
  it("does not arbitrarily reconcile conflicting accounts", () => {
    const r = report({
      company: "Test",
      filings: [
        accounts("a", "2024-25", 10, 1),
        accounts("b", "2024-25", 20, 2),
      ],
    });
    expect(r.latest?.revenue.status).toBe("conflicting");
    expect(r.latest?.profit.value).toBeNull();
  });
  it("supports a thirty-year dataset", () => {
    const filings = Array.from({ length: 30 }, (_, i) =>
      accounts(
        "a" + i,
        `${1995 + i}-${String((1996 + i) % 100).padStart(2, "0")}`,
        i,
        1,
      ),
    );
    const r = report({ company: "Test", filings });
    expect(r.years.length).toBe(30);
    expect(r.accountYears).toBe(30);
  });
});
