export type Status =
  "valid" | "missing" | "invalid" | "conflicting" | "flagged";
export type Value = {
  value: number | null;
  status: Status;
  reason: string;
  refs: string[];
};
export type Comparison = {
  value: number | null;
  status: Status;
  text: string;
  refs: string[];
  absolute: number | null;
};
export type FilingType =
  | "Accounts"
  | "Annual return"
  | "Incorporation"
  | "Share allotment"
  | "Loan registered"
  | "Loan repaid"
  | "Director joined"
  | "Director left"
  | "Unknown";
export type Source = {
  key: string;
  index: number;
  raw: unknown;
  id: string;
  form: FilingType;
  originalForm: string;
  date: string | null;
  year: number | null;
  status:
    | "Accepted"
    | "Normalized"
    | "Duplicate"
    | "Superseded"
    | "Flagged"
    | "Invalid"
    | "Unclassified"
    | "Conflicting";
  normalized: Record<string, unknown>;
};
export type Issue = {
  id: string;
  code: string;
  title: string;
  severity: "info" | "warning" | "error";
  refs: string[];
  evidence: string;
  action: string;
  impact: string;
  resolved: boolean;
};
export type Event = {
  key: string;
  date: string | null;
  year: number | null;
  type: FilingType;
  title: string;
  description: string;
  refs: string[];
  warning: string | null;
};
export type Year = {
  start: number;
  label: string;
  revenue: Value;
  profit: Value;
  margin: Value;
  revenueGrowth: Comparison;
  profitGrowth: Comparison;
  accountRefs: string[];
  events: Event[];
  shareholders: Value;
  title: string;
  narrative: string;
  refs: string[];
  notes: string[];
  hasAccounts: boolean;
};
export type Report = {
  company: string;
  note: string;
  incorporation: Event | null;
  sources: Source[];
  issues: Issue[];
  years: Year[];
  events: Event[];
  latest: Year | null;
  summary: string;
  summaryRefs: string[];
  accountYears: number;
  expectedYears: number;
  annualYears: number;
  distinctCount: number;
  analyticalCount: number;
  from: number | null;
  to: number | null;
  raw: unknown;
};
export type Result =
  { ok: true; report: Report } | { ok: false; error: string };
