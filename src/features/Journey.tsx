import { useState } from "react";
import {
  Heading,
  Empty,
  Expand,
  Sources,
  ValueText,
} from "../components/Common";
import type { OpenSource } from "../components/Common";
import type { Report } from "../domain/types";
import { dateLabel } from "../utils";
export default function Journey({
  report,
  onOpen,
}: {
  report: Report;
  onOpen: OpenSource;
}) {
  const [descending, setDescending] = useState(false),
    [limit, setLimit] = useState(10),
    [eventLimit, setEventLimit] = useState(10);
  const sorted = descending ? [...report.years].reverse() : report.years;
  return (
    <section id="journey" className="section">
      <Heading
        title="Company journey"
        description="Understand the annual financial story alongside recorded corporate events."
      >
        <select
          aria-label="Timeline order"
          value={descending ? "new" : "old"}
          onChange={(e) => setDescending(e.target.value === "new")}
        >
          <option value="old">Oldest first</option>
          <option value="new">Newest first</option>
        </select>
      </Heading>
      <div className="journey-layout">
        <div className="timeline">
          {!sorted.length && (
            <Empty title="No dated annual history available" />
          )}
          {sorted.slice(0, limit).map((y) => (
            <article className="timeline-item" key={y.start}>
              <div className="timeline-date">{y.label}</div>
              <div className="timeline-content">
                <h3>{y.title}</h3>
                <div className="timeline-financials">
                  <div>
                    <span>Revenue</span>
                    <strong>
                      <ValueText data={y.revenue} />
                    </strong>
                  </div>
                  <div>
                    <span>Profit</span>
                    <strong>
                      <ValueText data={y.profit} />
                    </strong>
                  </div>
                </div>
                <p>{y.narrative}</p>
                {y.notes.length > 0 && (
                  <div className="year-note">{y.notes.join(" ")}</div>
                )}
                {y.refs.length > 0 && (
                  <Expand label={`Supporting filings (${y.refs.length})`}>
                    <Sources
                      refs={y.refs}
                      sources={report.sources}
                      onOpen={onOpen}
                    />
                    {y.events.map((e) => (
                      <p key={e.key} className="small">
                        {dateLabel(e.date)} — {e.description}
                        {e.warning && " " + e.warning}
                      </p>
                    ))}
                  </Expand>
                )}
              </div>
            </article>
          ))}
          {sorted.length > limit && (
            <button
              className="outline-button"
              onClick={() => setLimit((v) => v + 10)}
            >
              Show more years ({sorted.length - limit} remaining)
            </button>
          )}
        </div>
        <aside className="milestones" aria-label="Corporate milestones">
          <h3>Corporate milestones</h3>
          <p className="muted small">
            Recorded filing dates, not verified effective dates.
          </p>
          {!report.events.length && (
            <Empty title="No corporate events supplied" />
          )}
          {report.events.slice(0, eventLimit).map((e) => (
            <div key={e.key} className="milestone">
              <time>{dateLabel(e.date)}</time>
              <h4>{e.title}</h4>
              <p>{e.description}</p>
              {e.warning && <p className="flag-text">{e.warning}</p>}
              <Sources refs={e.refs} sources={report.sources} onOpen={onOpen} />
            </div>
          ))}
          {report.events.length > eventLimit && (
            <button
              className="outline-button"
              onClick={() => setEventLimit((v) => v + 10)}
            >
              Show more events
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}
