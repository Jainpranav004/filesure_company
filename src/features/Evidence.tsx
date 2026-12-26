import { useMemo, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Search,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { Heading, Empty, Expand, Sources } from "../components/Common";
import type { OpenSource } from "../components/Common";
import type { Report } from "../domain/types";
import { dateLabel } from "../utils";

export function Quality({
  report,
  onOpen,
}: {
  report: Report;
  onOpen: OpenSource;
}) {
  const [tab, setTab] = useState<"review" | "resolved">("review"),
    [limit, setLimit] = useState(12);
  const issues = report.issues.filter(
    (i) => i.resolved === (tab === "resolved"),
  );
  return (
    <section id="quality" className="section">
      <Heading
        title="Data quality & methodology"
        description="What we changed, what we retained and where the evidence is incomplete."
      />
      <div className="quality-metrics">
        <div>
          <span>Original records</span>
          <strong>{report.sources.length}</strong>
        </div>
        <div>
          <span>Distinct identified filings</span>
          <strong>{report.distinctCount}</strong>
        </div>
        <div>
          <span>Annual return coverage</span>
          <strong>
            {report.annualYears} / {report.expectedYears}
          </strong>
        </div>
      </div>
      <div className="quality-panel">
        <div className="segmented">
          <button
            aria-pressed={tab === "review"}
            onClick={() => {
              setTab("review");
              setLimit(12);
            }}
          >
            Needs review ({report.issues.filter((i) => !i.resolved).length})
          </button>
          <button
            aria-pressed={tab === "resolved"}
            onClick={() => {
              setTab("resolved");
              setLimit(12);
            }}
          >
            Processing actions ({report.issues.filter((i) => i.resolved).length}
            )
          </button>
        </div>
        {!issues.length && (
          <Empty
            title={
              tab === "review"
                ? "No unresolved issues detected by the implemented checks"
                : "No normalization or reconciliation actions recorded"
            }
          />
        )}
        {issues.slice(0, limit).map((issue) => (
          <div className="issue" key={issue.id}>
            <div
              className={issue.resolved ? "issue-icon" : "issue-icon flag-text"}
            >
              {issue.resolved ? (
                <CheckCircle2 size={19} />
              ) : (
                <AlertTriangle size={19} />
              )}
            </div>
            <div className="issue-body">
              <h3>{issue.title}</h3>
              <p>{issue.evidence}</p>
              <Expand label="Handling & impact">
                <dl>
                  <dt>Action taken</dt>
                  <dd>{issue.action}</dd>
                  <dt>Effect on report</dt>
                  <dd>{issue.impact}</dd>
                </dl>
              </Expand>
              <Sources
                refs={issue.refs}
                sources={report.sources}
                onOpen={onOpen}
              />
            </div>
          </div>
        ))}
        {issues.length > limit && (
          <button
            className="outline-button"
            onClick={() => setLimit((n) => n + 12)}
          >
            Show more issues
          </button>
        )}
        <p className="method-note">
          All source records are preserved. Missing filings in this dataset do
          not establish non-compliance. The report does not assess solvency,
          current debt or legal status.
        </p>
      </div>
    </section>
  );
}
export function SourceExplorer({
  report,
  onOpen,
  onDownload,
}: {
  report: Report;
  onOpen: OpenSource;
  onDownload: () => void;
}) {
  const [search, setSearch] = useState(""),
    [form, setForm] = useState("All"),
    [page, setPage] = useState(0);
  const forms = useMemo(
    () => [...new Set(report.sources.map((s) => s.originalForm))].sort(),
    [report.sources],
  );
  const filtered = useMemo(
    () =>
      report.sources
        .filter(
          (s) =>
            (form === "All" || s.originalForm === form) &&
            `${s.id} ${s.originalForm} ${s.date ?? ""} ${s.year ?? ""} ${s.status} ${s.year === null ? "" : s.year + "-" + String((s.year + 1) % 100).padStart(2, "0")}`
              .toLowerCase()
              .includes(search.toLowerCase().trim()),
        )
        .sort(
          (a, b) =>
            (b.date ?? "").localeCompare(a.date ?? "") || a.index - b.index,
        ),
    [report.sources, form, search],
  );
  return (
    <section id="filings" className="section">
      <Heading
        title="Source filings"
        description="Inspect the original records, including duplicates and superseded versions."
      >
        <button className="outline-button" onClick={onDownload}>
          <Download size={16} /> Original JSON
        </button>
      </Heading>
      <div className="source-panel">
        <div className="filters">
          <label className="search-field">
            <Search size={17} />
            <input
              aria-label="Search filings"
              placeholder="Search filing ID, year or type"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
          </label>
          <select
            aria-label="Filter filing type"
            value={form}
            onChange={(e) => {
              setForm(e.target.value);
              setPage(0);
            }}
          >
            <option value="All">All filing types</option>
            {forms.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
        {filtered.length ? (
          <>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Filing ID / type</th>
                    <th>Recorded date</th>
                    <th>Financial year</th>
                    <th>Processing status</th>
                    <th>
                      <span className="sr-only">Details</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice(page * 10, page * 10 + 10).map((s) => (
                    <tr key={s.key}>
                      <td>
                        <strong>{s.id}</strong>
                        <small>
                          {s.originalForm} · record {s.index + 1}
                        </small>
                      </td>
                      <td>{dateLabel(s.date)}</td>
                      <td>
                        {s.year === null
                          ? "—"
                          : s.year +
                            "–" +
                            String((s.year + 1) % 100).padStart(2, "0")}
                      </td>
                      <td>
                        <span
                          className={
                            ["Flagged", "Conflicting", "Invalid"].includes(
                              s.status,
                            )
                              ? "status flag-text"
                              : "status"
                          }
                        >
                          {s.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="icon-button"
                          aria-label={`Inspect ${s.id}, record ${s.index + 1}`}
                          onClick={() => onOpen(s.key)}
                        >
                          <ArrowUpRight size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <span>
                {page * 10 + 1}–{Math.min(page * 10 + 10, filtered.length)} of{" "}
                {filtered.length}
              </span>
              <div>
                <button
                  disabled={page === 0}
                  onClick={() => setPage((n) => n - 1)}
                >
                  Previous
                </button>
                <button
                  disabled={(page + 1) * 10 >= filtered.length}
                  onClick={() => setPage((n) => n + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        ) : (
          <Empty
            title="No matching source records"
            description="Try a different search or filing type."
          />
        )}
        {(search || form !== "All") && (
          <button
            className="text-button"
            onClick={() => {
              setSearch("");
              setForm("All");
              setPage(0);
            }}
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
