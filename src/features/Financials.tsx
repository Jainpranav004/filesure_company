import { useState } from "react";
import {
  BarChart,
  Bar,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import {
  Heading,
  Empty,
  Notice,
  Sources,
  ValueText,
} from "../components/Common";
import type { OpenSource } from "../components/Common";
import type { Report, Year } from "../domain/types";
import { number, percent } from "../utils";

type Metric = "revenue" | "profit" | "margin";
const metrics: { key: Metric; label: string }[] = [
  { key: "revenue", label: "Revenue" },
  { key: "profit", label: "Profit" },
  { key: "margin", label: "Margin" },
];
export default function Financials({
  report,
  onOpen,
}: {
  report: Report;
  onOpen: OpenSource;
}) {
  const [metric, setMetric] = useState<Metric>("revenue"),
    [view, setView] = useState<"chart" | "table">("chart"),
    [range, setRange] = useState("recent"),
    [selection, setSelection] = useState<number | null>(
      report.latest?.start ?? null,
    );
  const [page, setPage] = useState(0);
  if (!report.years.some((y) => y.hasAccounts))
    return (
      <section id="financials" className="section">
        <Heading title="Financial performance" />
        <Empty title="No financial accounts to visualize" />
      </section>
    );
  const years =
    report.years.length > 10 && range === "recent"
      ? report.years.slice(-10)
      : report.years;
  const selected =
    years.find((y) => y.start === selection) ?? years[years.length - 1];
  const values = years.map((y) => ({
    year: y.label,
    amount:
      y[metric].value === null
        ? null
        : metric === "margin"
          ? y[metric].value
          : y[metric].value / 1e5,
    status: y[metric].status,
    start: y.start,
  }));
  const formatted = (value: number) =>
    metric === "margin" ? percent(value) : "₹" + number(value) + " L";
  const selectYear = (year: Year) => setSelection(year.start);
  return (
    <section id="financials" className="section">
      <Heading
        title="Financial performance"
        description="Compare reported financial results across the available years."
      >
        <div className="segmented" aria-label="View">
          <button
            aria-pressed={view === "chart"}
            onClick={() => setView("chart")}
          >
            Chart
          </button>
          <button
            aria-pressed={view === "table"}
            onClick={() => setView("table")}
          >
            Table
          </button>
        </div>
      </Heading>
      <div className="financial-panel">
        <div className="chart-toolbar">
          <div className="segmented" aria-label="Financial metric">
            {metrics.map((m) => (
              <button
                key={m.key}
                aria-pressed={metric === m.key}
                onClick={() => setMetric(m.key)}
              >
                {m.label}
              </button>
            ))}
          </div>
          {report.years.length > 10 && (
            <label className="field-label">
              Period
              <select
                value={range}
                onChange={(e) => {
                  setRange(e.target.value);
                  setPage(0);
                }}
              >
                <option value="recent">Last 10 years</option>
                <option value="all">All years</option>
              </select>
            </label>
          )}
        </div>
        {view === "chart" ? (
          <>
            <p className="chart-unit">
              {metric === "margin"
                ? "Reported profit margin (%)"
                : "Amount in ₹ lakh"}{" "}
              · Financial years
            </p>
            <div className="chart-scroll">
              <div
                className="chart-area"
                style={{ minWidth: Math.max(0, years.length * 36) }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={values}
                    margin={{ top: 12, right: 12, bottom: 12, left: 0 }}
                    barCategoryGap="30%"
                  >
                    <CartesianGrid
                      vertical={false}
                      stroke="#e4e8ef"
                      strokeDasharray="3 4"
                    />
                    <XAxis
                      dataKey="year"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      interval={years.length > 15 ? "preserveStartEnd" : 0}
                      tickFormatter={(v) => String(v).slice(2)}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickFormatter={(v) => number(Number(v), 1)}
                      width={52}
                    />
                    <ReferenceLine y={0} stroke="#aeb9c8" />
                    <Tooltip
                      cursor={{ fill: "#eef2f7" }}
                      labelFormatter={(label) => "FY " + String(label)}
                      formatter={(value) => [
                        typeof value === "number"
                          ? formatted(value)
                          : "Unavailable",
                        metrics.find((m) => m.key === metric)?.label ?? metric,
                      ]}
                    />
                    <Bar
                      dataKey="amount"
                      maxBarSize={68}
                      radius={[2, 2, 0, 0]}
                      isAnimationActive={false}
                      onClick={(_, i) => {
                        const y = years[i];
                        if (y) selectYear(y);
                      }}
                    >
                      {values.map((v) => (
                        <Cell
                          key={v.year}
                          fill={
                            v.status === "flagged"
                              ? "#b45309"
                              : (v.amount ?? 0) < 0
                                ? "#b91c1c"
                                : v.start === selected?.start
                                  ? "#174b9e"
                                  : "#7294c6"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div
              className="chart-year-status"
              aria-label="Financial year status"
            >
              {years
                .filter(
                  (y) =>
                    y[metric].value === null ||
                    y[metric].value === 0 ||
                    y[metric].status === "flagged",
                )
                .map((y) => (
                  <button
                    key={y.start}
                    className={
                      y[metric].status === "flagged" ? "flag-text" : "muted"
                    }
                    onClick={() => selectYear(y)}
                  >
                    {y.label}:{" "}
                    {y[metric].status === "flagged"
                      ? "flagged"
                      : y[metric].value === 0
                        ? "₹0 / zero"
                        : y[metric].status === "missing"
                          ? "N/A"
                          : y[metric].status}
                  </button>
                ))}
            </div>
            <div className="legend">
              <span>
                <i className="legend-blue" /> Reported
              </span>
              <span>
                <i className="legend-red" /> Loss
              </span>
              <span>
                <i className="legend-amber" /> † Needs review
              </span>
              <span>
                <i className="legend-gap" /> N/A / invalid: gap
              </span>
            </div>
            {years.length === 1 && (
              <p className="muted">
                Only one reporting period is available. There is no historical
                trend to calculate.
              </p>
            )}
            {selected && (
              <div className="year-detail">
                <div className="year-detail-top">
                  <label className="field-label">
                    Inspect financial year
                    <select
                      value={selected.start}
                      onChange={(e) => setSelection(Number(e.target.value))}
                    >
                      {years.map((y) => (
                        <option key={y.start} value={y.start}>
                          {y.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <Sources
                    refs={selected.accountRefs}
                    sources={report.sources}
                    onOpen={onOpen}
                  />
                </div>
                <div className="detail-metrics">
                  {metrics.map((m) => (
                    <div key={m.key}>
                      <span>{m.label}</span>
                      <strong>
                        <ValueText
                          data={selected[m.key]}
                          isPercent={m.key === "margin"}
                          exact={m.key !== "margin"}
                        />
                      </strong>
                    </div>
                  ))}
                </div>
                <p className="muted">
                  Revenue: {selected.revenueGrowth.text}. Profit:{" "}
                  {selected.profitGrowth.text}.
                </p>
                {selected.notes.length > 0 && (
                  <p className="flag-text small">{selected.notes.join(" ")}</p>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Financial year</th>
                    <th>Revenue (INR)</th>
                    <th>Profit (INR)</th>
                    <th>Margin</th>
                    <th>Revenue YoY</th>
                  </tr>
                </thead>
                <tbody>
                  {years.slice(page * 12, page * 12 + 12).map((y) => (
                    <tr key={y.start}>
                      <td>
                        <button
                          className="text-button"
                          onClick={() => {
                            selectYear(y);
                            setView("chart");
                          }}
                        >
                          {y.label}
                        </button>
                      </td>
                      <td>
                        <ValueText data={y.revenue} exact />
                      </td>
                      <td>
                        <ValueText data={y.profit} exact />
                      </td>
                      <td>
                        <ValueText data={y.margin} isPercent />
                      </td>
                      <td
                        className={
                          y.revenueGrowth.status === "flagged"
                            ? "flag-text"
                            : ""
                        }
                      >
                        {y.revenueGrowth.value === null
                          ? "N/A"
                          : percent(y.revenueGrowth.value, true) +
                            (y.revenueGrowth.status === "flagged" ? " †" : "")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {years.length > 12 && (
              <div className="pagination">
                <button
                  disabled={page === 0}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>
                <span>
                  Page {page + 1} of {Math.ceil(years.length / 12)}
                </span>
                <button
                  disabled={(page + 1) * 12 >= years.length}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
        {years.some(
          (y) =>
            y.revenue.status === "flagged" || y.profit.status === "flagged",
        ) && (
          <Notice>
            † Reported figures requiring verification are retained. Related
            growth rates are not unqualified business-performance claims.
          </Notice>
        )}
      </div>
    </section>
  );
}
