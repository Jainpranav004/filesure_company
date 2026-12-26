import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, ChevronDown, AlertTriangle, X } from "lucide-react";
import type { Source, Value } from "../domain/types";
import { currency, dateLabel, percent } from "../utils";

export type OpenSource = (key: string) => void;
export function Sources({
  refs,
  sources,
  onOpen,
}: {
  refs: string[];
  sources: Source[];
  onOpen: OpenSource;
}) {
  const map = new Map(sources.map((s) => [s.key, s.id]));
  return (
    <span className="source-links">
      {refs.slice(0, 4).map((k) => (
        <button key={k} className="source-link" onClick={() => onOpen(k)}>
          {map.get(k) ?? k}
          <ArrowUpRight size={12} />
        </button>
      ))}
      {refs.length > 4 && (
        <a className="source-link" href="#filings">
          +{refs.length - 4} records
        </a>
      )}
    </span>
  );
}
export function Heading({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice">
      <AlertTriangle size={17} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
export function Empty({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {description && <p>{description}</p>}
    </div>
  );
}
export function ValueText({
  data,
  isPercent = false,
  exact = false,
}: {
  data: Value;
  isPercent?: boolean;
  exact?: boolean;
}) {
  if (data.value === null)
    return (
      <span className="unavailable" title={data.reason}>
        {data.status === "invalid"
          ? "Invalid / undefined"
          : data.status === "conflicting"
            ? "Conflicting"
            : "N/A"}
      </span>
    );
  return (
    <span
      className={
        data.status === "flagged"
          ? "flag-text"
          : data.value < 0
            ? "loss-text"
            : ""
      }
    >
      {isPercent ? percent(data.value) : currency(data.value, !exact)}
      {data.status === "flagged" && (
        <span className="flag-marker" title={data.reason}>
          {" "}
          †<span className="sr-only"> flagged</span>
        </span>
      )}
    </span>
  );
}
export function Expand({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <details className="expand">
      <summary>
        {label}
        <ChevronDown size={16} />
      </summary>
      <div className="expand-content">{children}</div>
    </details>
  );
}
export function FilingDialog({
  source,
  onClose,
  related,
}: {
  source: Source | null;
  onClose: () => void;
  related: string[];
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (source && !d.open) d.showModal();
    if (!source && d.open) d.close();
  }, [source]);
  return (
    <dialog
      ref={ref}
      className="filing-dialog"
      onCancel={onClose}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="dialog-title"
    >
      {source && (
        <div className="dialog-inner">
          <div className="dialog-top">
            <div>
              <div className="eyebrow">SOURCE RECORD {source.index + 1}</div>
              <h2 id="dialog-title">
                {source.id} · {source.originalForm}
              </h2>
            </div>
            <button
              className="icon-button"
              aria-label="Close source details"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>
          <p className="muted">
            {dateLabel(source.date)} · {source.status}
          </p>
          <h3>Original filing</h3>
          <pre>{JSON.stringify(source.raw, null, 2)}</pre>
          <h3>Normalized fields</h3>
          <pre>{JSON.stringify(source.normalized, null, 2)}</pre>
          {related.length > 0 && (
            <>
              <h3>Processing notes</h3>
              <ul>
                {related.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
