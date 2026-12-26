import { Building2, ArrowUpRight, FileCheck2 } from "lucide-react";
import type { Report } from "../domain/types";
import { ValueText, Notice, Sources, Empty } from "../components/Common";
import type { OpenSource } from "../components/Common";
import { dateLabel } from "../utils";
import { yearLabel } from "../domain/normalize";
export default function Overview({
  report,
  onOpen,
}: {
  report: Report;
  onOpen: OpenSource;
}) {
  const l = report.latest,
    range =
      report.from === null || report.to === null
        ? "Reporting period unavailable"
        : report.from === report.to
          ? yearLabel(report.from)
          : yearLabel(report.from) + " to " + yearLabel(report.to);
  const needsReview = report.issues.filter((i) => !i.resolved);
  return (
    <section id="overview" className="overview">
      <div className="breadcrumb">
        Company intelligence <span>/</span> Company story
      </div>
      <div className="company-title">
        <div className="company-icon">
          <Building2 size={27} />
        </div>
        <div>
          <h1>{report.company}</h1>
          <div className="company-meta">
            <span>
              Incorporation: {dateLabel(report.incorporation?.date ?? null)}
            </span>
            <span>FY {range}</span>
            <span>{report.sources.length} source records</span>
          </div>
        </div>
      </div>
      {report.note && <p className="dataset-note">{report.note}</p>}
      <div className="overview-grid">
        <div className="summary">
          <h2>The company at a glance</h2>
          <p>
            {report.sources.length
              ? report.summary
              : "No filings are available to generate a company story."}
          </p>
          <a href="#journey" className="text-link">
            Explore the company journey <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="coverage-panel">
          <FileCheck2 size={20} />
          <div>
            <span className="muted">Accounts coverage</span>
            <strong>
              {report.accountYears}
              <span> / {report.expectedYears}</span>
            </strong>
            <div className="coverage-track">
              <div
                style={{
                  width: report.expectedYears
                    ? Math.min(
                        100,
                        (report.accountYears / report.expectedYears) * 100,
                      ) + "%"
                    : "0%",
                }}
              />
            </div>
            <a href="#quality" className="text-link">
              {needsReview.length
                ? needsReview.length + " items need review"
                : "Review processing details"}{" "}
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
      {l ? (
        <div className="metrics-panel">
          <div className="metrics-top">
            <span className="eyebrow">
              LATEST REPORTED ACCOUNTS · FY {l.label}
            </span>
            <Sources
              refs={l.accountRefs}
              sources={report.sources}
              onOpen={onOpen}
            />
          </div>
          <div className="metric-grid">
            <div>
              <span className="metric-label">Revenue</span>
              <strong>
                <ValueText data={l.revenue} />
              </strong>
              <small>
                {l.revenueGrowth.status === "valid"
                  ? l.revenueGrowth.text
                  : l.revenueGrowth.status === "flagged"
                    ? "Comparison requires verification"
                    : "Year-on-year comparison unavailable"}
              </small>
            </div>
            <div>
              <span className="metric-label">Profit / loss</span>
              <strong>
                <ValueText data={l.profit} />
              </strong>
              <small>
                {l.profit.value === null
                  ? "Reported profit unavailable"
                  : l.profit.value < 0
                    ? "Reported loss"
                    : l.profit.value === 0
                      ? "Zero reported profit"
                      : "Reported profit"}
              </small>
            </div>
            <div>
              <span className="metric-label">Reported profit margin</span>
              <strong>
                <ValueText data={l.margin} isPercent />
              </strong>
              <small>
                {l.margin.value === null
                  ? l.margin.reason
                  : "Profit as a share of revenue"}
              </small>
            </div>
          </div>
          {(l.revenueGrowth.status === "flagged" ||
            l.profitGrowth.status === "flagged" ||
            l.revenue.status === "flagged" ||
            l.profit.status === "flagged") && (
            <Notice>
              Recent comparisons require verification. The report retains the
              original figures. <a href="#quality">See data quality.</a>
            </Notice>
          )}
        </div>
      ) : (
        <Empty
          title="Financial accounts unavailable"
          description="Corporate records can still be explored below."
        />
      )}
    </section>
  );
}
