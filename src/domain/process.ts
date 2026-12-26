import { z } from "zod";
import type {
  Result,
  Source,
  Issue,
  FilingType,
  Year,
  Value,
  Event,
} from "./types";
import {
  object,
  text,
  normalizeDate,
  financialYear,
  yearLabel,
  money,
  count,
  stable,
  missing,
  eventYear,
} from "./normalize";
import { compare, margin } from "./calculations";
import { createEvent } from "./events";
import { describeYear, companySummary } from "./narrative";
import { currency } from "../utils";

export const MAX_RECORDS = 50_000;
const schema = z.object({
  company: z.unknown().optional(),
  note: z.unknown().optional(),
  filings: z.array(z.unknown()),
});
const forms: FilingType[] = [
  "Accounts",
  "Annual return",
  "Incorporation",
  "Share allotment",
  "Loan registered",
  "Loan repaid",
  "Director joined",
  "Director left",
];
const conflict = (refs: string[]): Value => ({
  value: null,
  status: "conflicting",
  reason: "Multiple unresolved filing values",
  refs,
});
const unique = (refs: string[]) => [...new Set(refs)];
const group = <T>(items: T[], key: (x: T) => string): Map<string, T[]> => {
  const result = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    const arr = result.get(k);
    if (arr) arr.push(item);
    else result.set(k, [item]);
  }
  return result;
};
export function processDataset(raw: unknown): Result {
  const parsed = schema.safeParse(raw);
  if (!parsed.success)
    return {
      ok: false,
      error: "Expected a JSON object containing a filings array.",
    };
  const { filings, company, note } = parsed.data;
  if (filings.length > MAX_RECORDS)
    return {
      ok: false,
      error: `This report supports up to ${MAX_RECORDS.toLocaleString()} records. No records were truncated.`,
    };
  const issues: Issue[] = [];
  const add = (
    code: string,
    title: string,
    refs: string[],
    evidence: string,
    action: string,
    impact: string,
    resolved = false,
    severity: Issue["severity"] = resolved ? "info" : "warning",
  ) => {
    issues.push({
      id: `issue-${issues.length + 1}`,
      code,
      title,
      refs: unique(refs),
      evidence,
      action,
      impact,
      resolved,
      severity,
    });
  };
  if (!text(company))
    add(
      "identity",
      "Company name unavailable",
      [],
      "No usable company name in root object.",
      "Show an unknown company label.",
      "Company identity.",
    );
  const sources: Source[] = filings.map((rawRecord, index) => {
    const key = `source-${index + 1}`,
      rec = object(rawRecord);
    const id = text(rec?.id),
      originalForm = text(rec?.form) ?? "Unknown",
      form = forms.includes(originalForm as FilingType)
        ? (originalForm as FilingType)
        : "Unknown";
    const date = normalizeDate(rec?.filed),
      year = financialYear(rec?.financial_year);
    const s: Source = {
      key,
      index,
      raw: rawRecord,
      id: id ?? "Unidentified",
      form,
      originalForm,
      date,
      year,
      status: "Accepted",
      normalized: {
        filed: date,
        financial_year: year === null ? null : yearLabel(year),
      },
    };
    if (!rec || !id || !text(rec.form)) {
      s.status = "Invalid";
      add(
        "record",
        "Invalid filing structure",
        [key],
        "Missing record object, filing ID or filing type.",
        "Preserve source; exclude from analytical grouping.",
        "Record cannot be reliably identified.",
        false,
        "error",
      );
      return s;
    }
    if (form === "Unknown") {
      s.status = "Unclassified";
      add(
        "unknown",
        "Unrecognized filing type",
        [key],
        originalForm,
        "Preserve as unclassified.",
        "No type-specific analysis.",
      );
    }
    if (!date) {
      s.status = "Invalid";
      add(
        "date-invalid",
        "Invalid filing date",
        [key],
        String(rec.filed),
        "Keep date unavailable; other valid fields may be used.",
        "Cannot place filing chronologically.",
        false,
        "error",
      );
    } else if (rec.filed !== date) {
      if (s.status === "Accepted") s.status = "Normalized";
      add(
        "date",
        "Date standardized",
        [key],
        `${String(rec.filed)} → ${date}`,
        "Use ISO date for sorting and equivalence checks.",
        "Source date unchanged.",
        true,
      );
    }
    if ((form === "Accounts" || form === "Annual return") && year === null) {
      s.status = "Invalid";
      add(
        "year-invalid",
        "Reporting year unavailable",
        [key],
        String(rec.financial_year),
        "Do not infer period from filing date.",
        "Excluded from annual calculations.",
        false,
        "error",
      );
    }
    if (form === "Accounts") {
      const revenue = money(rec.revenue, rec.unit, key),
        profit = money(rec.profit, rec.unit, key);
      s.normalized = {
        ...s.normalized,
        revenue_inr: revenue.value,
        profit_inr: profit.value,
        revenue_status: revenue.status,
        profit_status: profit.status,
      };
      if (
        rec.unit !== "rupees" &&
        revenue.value !== null &&
        profit.value !== null
      ) {
        if (s.status === "Accepted") s.status = "Normalized";
      }
      for (const [field, val] of [
        ["Revenue", revenue],
        ["Profit", profit],
      ] as const)
        if (val.value === null) {
          s.status = "Invalid";
          add(
            "amount",
            field + " unavailable",
            [key],
            val.reason,
            "Preserve the original; leave the amount unavailable.",
            "Dependent metrics unavailable.",
            false,
            val.status === "invalid" ? "error" : "warning",
          );
        }
    }
    if (form === "Annual return") {
      const v = count(rec.shareholders, key);
      s.normalized.shareholders = v.value;
      if (v.value === null) {
        s.status = "Invalid";
        add(
          "count",
          "Shareholder count unavailable",
          [key],
          v.reason,
          "Retain original record.",
          "Shareholder count unavailable.",
        );
      }
    }
    const eventFields: string[] = [];
    if (form === "Incorporation") {
      if (!Array.isArray(rec.directors) || !rec.directors.every((x) => text(x)))
        eventFields.push("directors");
      if ((money(rec.capital_inr, "rupees", key).value ?? -1) < 0)
        eventFields.push("capital_inr");
    }
    if (form === "Share allotment") {
      if (count(rec.shares, key).value === null) eventFields.push("shares");
      if ((money(rec.raised_inr, "rupees", key).value ?? -1) < 0)
        eventFields.push("raised_inr");
    }
    if (form === "Loan registered" || form === "Loan repaid") {
      if (!text(rec.lender)) eventFields.push("lender");
      if ((money(rec.amount_inr, "rupees", key).value ?? -1) < 0)
        eventFields.push("amount_inr");
    }
    if (
      (form === "Director joined" || form === "Director left") &&
      !text(rec.name)
    )
      eventFields.push("name");
    if (eventFields.length) {
      s.status = "Invalid";
      add(
        "event-fields",
        "Incomplete corporate event",
        [key],
        eventFields.join(", "),
        "Retain event with unavailable details.",
        "Some event details cannot be established.",
        false,
        "error",
      );
    }
    return s;
  });
  const units = sources.filter(
    (s) =>
      s.form === "Accounts" &&
      s.normalized.revenue_inr !== null &&
      s.normalized.revenue_inr !== undefined &&
      object(s.raw)?.unit !== "rupees",
  );
  if (units.length)
    add(
      "units",
      "Financial units normalized",
      units.map((s) => s.key),
      "Accounts use rupees, lakhs or crores as indicated by each source.",
      "Convert reported amounts to INR using exact integer-paise conversion.",
      "Comparable financial amounts; original units retained.",
      true,
    );
  const dated = sources.filter((s) => s.date !== null);
  if (
    dated.some((s, i) => i > 0 && (dated[i - 1]?.date ?? "") > (s.date ?? ""))
  )
    add(
      "ordering",
      "Filings arranged chronologically",
      dated.map((s) => s.key),
      "Source order contains dates that move backwards.",
      "Sort display views by normalized filing date; preserve original order.",
      "Timeline order corrected.",
      true,
    );
  const candidates = sources.filter(
    (s) => object(s.raw) && text(object(s.raw)?.id) && s.form !== "Unknown",
  );
  const active: Source[] = [];
  for (const records of group(candidates, (s) => s.id).values()) {
    const first = records[0];
    if (!first) continue;
    const signature = (s: Source) => {
      const r = object(s.raw) ?? {};
      const copy = {
        ...r,
        filed: s.date ?? r.filed,
        financial_year: s.year ?? r.financial_year,
      };
      if (
        s.form === "Accounts" &&
        s.normalized.revenue_inr !== null &&
        s.normalized.profit_inr !== null
      )
        return stable({
          ...copy,
          unit: "INR",
          revenue: s.normalized.revenue_inr,
          profit: s.normalized.profit_inr,
        });
      return stable(copy);
    };
    if (records.length === 1) {
      active.push(first);
      continue;
    }
    if (records.every((s) => signature(s) === signature(first))) {
      active.push(first);
      for (const s of records.slice(1)) s.status = "Duplicate";
      add(
        "duplicate",
        "Equivalent duplicate filing",
        records.map((s) => s.key),
        `${first.id}: ${records.length} equivalent records after normalization.`,
        "Count one canonical filing; all source records retained.",
        "Prevents double-counting.",
        true,
      );
    } else {
      records.forEach((s) => {
        s.status = "Conflicting";
        active.push(s);
      });
      add(
        "id-conflict",
        "Conflicting filing identifier",
        records.map((s) => s.key),
        `Different records use ID ${first.id}.`,
        "No arbitrary version selected.",
        "Affected values are conflicting.",
        false,
        "error",
      );
    }
  }
  const accounts = group(
    active.filter((s) => s.form === "Accounts" && s.year !== null),
    (s) => String(s.year),
  );
  const returns = group(
    active.filter((s) => s.form === "Annual return" && s.year !== null),
    (s) => String(s.year),
  );
  const events: Event[] = active
    .filter((s) => s.status !== "Conflicting")
    .map(createEvent)
    .filter((x): x is Event => x !== null)
    .sort((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999"));
  const loans = active.filter(
    (s) => s.form === "Loan registered" || s.form === "Loan repaid",
  );
  for (const batch of group(loans, (s) =>
    stable([
      text(object(s.raw)?.lender),
      money(object(s.raw)?.amount_inr, "rupees", s.key).value,
    ]),
  ).values()) {
    const regs = batch.filter(
      (s) =>
        s.form === "Loan registered" &&
        s.date &&
        text(object(s.raw)?.lender) &&
        money(object(s.raw)?.amount_inr, "rupees", s.key).value !== null,
    );
    const repays = batch.filter((s) => s.form === "Loan repaid" && s.date);
    const earliestReg = regs.map((s) => s.date ?? "").sort()[0],
      earliestRepay = repays.map((s) => s.date ?? "").sort()[0];
    if (earliestReg && earliestRepay && earliestRepay < earliestReg) {
      const refs = [...regs, ...repays].map((s) => s.key);
      add(
        "loan",
        "Potential loan chronology conflict",
        refs,
        `Repayment filed ${earliestRepay}, before registration ${earliestReg}; lender and amount match.`,
        "Retain both events independently; no unique loan identifier or effective date is supplied.",
        "Loan relationship and outstanding balance cannot be determined.",
      );
      for (const s of batch)
        if (refs.includes(s.key) && s.status !== "Invalid")
          s.status = "Flagged";
      for (const e of events)
        if (refs.includes(e.key))
          e.warning =
            "Potentially related loan filings have uncertain chronology.";
    }
  }
  const reported = [...accounts.keys(), ...returns.keys()].map(Number);
  const start = reported.length ? Math.min(...reported) : null,
    end = reported.length ? Math.max(...reported) : null;
  const displayYears = [
    ...reported,
    ...events.flatMap((e) => (e.year === null ? [] : [e.year])),
  ];
  const from = displayYears.length ? Math.min(...displayYears) : null,
    to = displayYears.length ? Math.max(...displayYears) : null;
  const years: Year[] = [];
  const eventGroups = group(
    events.filter((e) => e.year !== null),
    (e) => String(e.year),
  );
  if (from !== null && to !== null)
    for (let y = from; y <= to; y++) {
      const list = accounts.get(String(y)) ?? [];
      let chosen: Source | undefined;
      const refs = list.map((s) => s.key);
      if (list.length === 1 && list[0]?.status !== "Conflicting")
        chosen = list[0];
      if (list.length > 1 && !list.some((s) => s.status === "Conflicting")) {
        const sorted = [...list].sort((a, b) =>
          (b.date ?? "").localeCompare(a.date ?? ""),
        );
        const newest = sorted[0],
          before = sorted[1];
        if (
          newest?.date &&
          before?.date &&
          newest.date > before.date &&
          sorted.every((s) => s.date !== null) &&
          /\b(revised|amended)\b/i.test(text(object(newest.raw)?.note) ?? "")
        ) {
          chosen = newest;
          for (const s of sorted.slice(1)) s.status = "Superseded";
          add(
            "revision",
            "Revised financial accounts selected",
            refs,
            `FY ${yearLabel(y)}: ${newest.id} is explicitly revised and later than other supplied versions.`,
            "Use revised figures; retain historical records.",
            "Annual metrics and comparisons use the selected version.",
            true,
          );
        }
      }
      let revenue = missing("No Accounts record supplied"),
        profit = missing("No Accounts record supplied");
      if (chosen) {
        const r = object(chosen.raw) ?? {};
        revenue = money(r.revenue, r.unit, chosen.key);
        profit = money(r.profit, r.unit, chosen.key);
      } else if (list.length) {
        revenue = conflict(refs);
        profit = conflict(refs);
        add(
          "accounts-conflict",
          "Unresolved accounts conflict",
          refs,
          `Multiple incompatible accounts for FY ${yearLabel(y)}.`,
          "No financial version selected.",
          "Revenue and profit unavailable.",
          false,
          "error",
        );
      } else if (start !== null && end !== null && y >= start && y <= end)
        add(
          "missing-year",
          "Financial accounts unavailable",
          [],
          `No Accounts record for FY ${yearLabel(y)}.`,
          "Keep an explicit gap; do not estimate.",
          "Revenue, profit and dependent YoY comparisons unavailable.",
        );
      const annual = returns.get(String(y)) ?? [];
      const aRefs = annual.map((s) => s.key);
      if (annual.length > 1 || annual.some((s) => s.status === "Conflicting"))
        add(
          "annual-conflict",
          "Unresolved annual return conflict",
          aRefs,
          `Multiple or conflicting annual returns for FY ${yearLabel(y)}.`,
          "Retain all source records without selecting a shareholder count.",
          "Shareholder information for this period remains unresolved.",
          false,
          "error",
        );
      const shareholders =
        annual.length === 1 && annual[0]?.status !== "Conflicting"
          ? count(object(annual[0]?.raw)?.shareholders, annual[0]?.key ?? "")
          : annual.length
            ? conflict(aRefs)
            : missing("No annual return supplied");
      const ev = eventGroups.get(String(y)) ?? [];
      const year: Year = {
        start: y,
        label: yearLabel(y),
        revenue,
        profit,
        margin: margin(revenue, profit),
        revenueGrowth: compare(undefined, revenue, "revenue"),
        profitGrowth: compare(undefined, profit, "profit"),
        accountRefs: refs,
        events: ev,
        shareholders,
        title: "",
        narrative: "",
        refs: unique([...refs, ...aRefs, ...ev.flatMap((e) => e.refs)]),
        notes: [],
        hasAccounts: list.length > 0,
      };
      if (chosen && list.length > 1) year.notes.push("Revised accounts used.");
      if (!list.length) year.notes.push("Financial accounts unavailable.");
      years.push(year);
    }
  const annualYears = [...returns.keys()].length;
  const expectedYears = start !== null && end !== null ? end - start + 1 : 0;
  if (expectedYears > annualYears)
    add(
      "annual-coverage",
      "Incomplete annual return coverage",
      active.filter((s) => s.form === "Annual return").map((s) => s.key),
      `${annualYears} of ${expectedYears} reporting periods have annual returns.`,
      "Do not estimate or carry forward shareholder counts.",
      "Only period-specific shareholder information is supported.",
    );
  function flag(y: Year, reason: string) {
    if (y.revenue.status === "flagged") return;
    for (const val of [y.revenue, y.profit])
      if (val.value !== null) {
        val.status = "flagged";
        val.reason = reason;
      }
    y.notes.push(reason);
    for (const s of sources)
      if (
        y.revenue.refs.includes(s.key) &&
        s.status !== "Superseded" &&
        s.status !== "Duplicate"
      )
        s.status = "Flagged";
    add(
      "anomaly",
      "Unusual reported financial figures",
      y.accountRefs,
      `FY ${y.label}: ${currency(y.revenue.value)} revenue; ${currency(y.profit.value)} profit. ${reason}`,
      "Retain values; no unit correction or estimates.",
      "Dependent metrics are qualified.",
    );
  }
  // Detect isolated reversals first, so a rebound from a flagged base does not flag the later year itself.
  for (let i = 1; i < years.length - 1; i++) {
    const a = years[i - 1],
      b = years[i],
      c = years[i + 1];
    if (!a || !b || !c) continue;
    const av = a.revenue.value,
      bv = b.revenue.value,
      cv = c.revenue.value;
    if (
      av !== null &&
      bv !== null &&
      cv !== null &&
      av > 0 &&
      bv > 0 &&
      cv > 0 &&
      ((bv / av <= 0.1 && cv / bv >= 6) || (bv / av >= 6 && cv / bv <= 0.1))
    )
      flag(
        b,
        "Extreme revenue change followed by a substantial reversal; possible scale inconsistency.",
      );
  }
  for (let i = 0; i < years.length; i++) {
    const y = years[i],
      p = years[i - 1];
    if (!y) continue;
    const a = p?.revenue.value,
      b = y.revenue.value;
    if (b !== null && b < 0)
      flag(y, "Negative revenue requires accounting context.");
    if (
      a !== null &&
      a !== undefined &&
      b !== null &&
      a > 0 &&
      b >= 0 &&
      p?.revenue.status !== "flagged" &&
      (b / a <= 0.1 || b / a >= 6)
    )
      flag(y, "Revenue changed by at least 90% downward or 500% upward.");
    y.margin = margin(y.revenue, y.profit);
    if (
      y.margin.status === "flagged" &&
      y.revenue.status !== "flagged" &&
      y.profit.status !== "flagged"
    )
      add(
        "margin",
        "Unusual reported margin",
        y.accountRefs,
        "Profit exceeds positive revenue.",
        "Retain and flag calculated margin.",
        "Additional accounting context required.",
      );
    y.revenueGrowth = compare(p?.revenue, y.revenue, "revenue");
    y.profitGrowth = compare(p?.profit, y.profit, "profit");
  }
  const incorporation = events.find((e) => e.type === "Incorporation") ?? null;
  if (incorporation?.date) {
    const y = years.find(
      (y) => y.start === eventYear(incorporation.date) && y.hasAccounts,
    );
    if (y && incorporation.date > `${y.start}-04-01`) {
      const next = years.find((n) => n.start === y.start + 1);
      y.notes.push("Potentially partial first operating year.");
      if (next) {
        next.notes.push(
          "Previous period may be shorter than a full operating year.",
        );
        if (next.revenueGrowth.status === "valid") {
          next.revenueGrowth.status = "flagged";
          next.revenueGrowth.text += " · unequal operating periods possible";
        }
        if (next.profitGrowth.status === "valid") {
          next.profitGrowth.status = "flagged";
          next.profitGrowth.text += " · unequal operating periods possible";
        }
      }
      add(
        "partial-year",
        "First operating-year comparison limitation",
        unique([...incorporation.refs, ...y.accountRefs]),
        "Incorporation follows the beginning of the April–March reporting period.",
        "Do not annualize; qualify comparison.",
        "First year may not cover a full operating period.",
      );
    }
  }
  for (let i = 0; i < years.length; i++) {
    const y = years[i];
    if (y) Object.assign(y, describeYear(y, years[i - 1]));
  }
  const latest = [...years].reverse().find((y) => y.hasAccounts) ?? null;
  const summary = companySummary(years, incorporation, latest);
  return {
    ok: true,
    report: {
      company: text(company) ?? "Company name unavailable",
      note: text(note) ?? "",
      incorporation,
      sources,
      issues,
      years,
      events,
      latest,
      summary,
      summaryRefs: unique([
        ...years.flatMap((y) => y.refs),
        ...events.flatMap((e) => e.refs),
      ]),
      accountYears: accounts.size,
      expectedYears,
      annualYears,
      distinctCount: new Set(
        sources.filter((s) => text(object(s.raw)?.id)).map((s) => s.id),
      ).size,
      analyticalCount: active.filter(
        (s) => s.status !== "Superseded" && s.status !== "Conflicting",
      ).length,
      from,
      to,
      raw,
    },
  };
}
