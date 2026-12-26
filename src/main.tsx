import { createRoot } from "react-dom/client";
import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { FileText, Upload, RotateCcw } from "lucide-react";
import type { Report, Result } from "./domain/types";
import { processDataset } from "./domain/process";
import { loadDataset, readDataset, datasetUrl } from "./services/loadDataset";
import Overview from "./features/Overview";
const Financials = lazy(() => import("./features/Financials"));
import Journey from "./features/Journey";
import { Quality, SourceExplorer } from "./features/Evidence";
import { FilingDialog, Empty } from "./components/Common";
import "./styles/index.css";

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }
  render() {
    return this.state.failed ? (
      <main className="page">
        <Empty
          title="Unable to display the report"
          description="An unexpected rendering error occurred."
        />
        <button className="outline-button" onClick={() => location.reload()}>
          Reload report
        </button>
      </main>
    ) : (
      this.props.children
    );
  }
}
function processAsync(raw: unknown): Promise<Result> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(
      new URL("./services/report.worker.ts", import.meta.url),
      { type: "module" },
    );
    worker.onmessage = (event: MessageEvent<Result>) => {
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = () => {
      worker.terminate();
      reject(new Error("Unable to process the dataset."));
    };
    worker.postMessage(raw);
  });
}
function App() {
  const [report, setReport] = useState<Report | null>(null),
    [error, setError] = useState<string | null>(null),
    [loading, setLoading] = useState(true),
    [sourceKey, setSourceKey] = useState<string | null>(null),
    [revision, setRevision] = useState(0),
    [local, setLocal] = useState(false);
  const input = useRef<HTMLInputElement>(null),
    original = useRef<File | null>(null),
    sequence = useRef(0);
  async function install(loader: () => Promise<unknown>, file: File | null) {
    const job = ++sequence.current;
    setLoading(true);
    setError(null);
    setReport(null);
    setSourceKey(null);
    try {
      const raw = await loader();
      const list =
        typeof raw === "object" && raw !== null && "filings" in raw
          ? raw.filings
          : null;
      const result =
        Array.isArray(list) && list.length > 1000
          ? await processAsync(raw)
          : processDataset(raw);
      if (job !== sequence.current) return;
      if (!result.ok) throw new Error(result.error);
      setReport(result.report);
      setRevision((v) => v + 1);
      setLocal(!!file);
      original.current = file;
    } catch (e) {
      if (job === sequence.current)
        setError(e instanceof Error ? e.message : "Unexpected dataset error.");
    } finally {
      if (job === sequence.current) setLoading(false);
    }
  }
  useEffect(() => {
    void install(loadDataset, null);
  }, []);
  function download() {
    const url = original.current
      ? URL.createObjectURL(original.current)
      : datasetUrl;
    const a = document.createElement("a");
    a.href = url;
    a.download = original.current?.name ?? "filings.json";
    document.body.append(a);
    a.click();
    a.remove();
    if (original.current) setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const source = report?.sources.find((s) => s.key === sourceKey) ?? null;
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to report
      </a>
      <header className="app-header">
        <div className="header-inner">
          <a className="brand" href="#overview">
            <span className="brand-mark">
              <FileText size={20} />
            </span>
            <span>
              Company<span className="brand-accent">Story</span>
              <small>FILING INTELLIGENCE</small>
            </span>
          </a>
          <div className="header-actions">
            <span className="header-label">FileSure assignment</span>
            <input
              type="file"
              ref={input}
              accept=".json,application/json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void install(() => readDataset(f), f);
                e.target.value = "";
              }}
            />
            <button
              className="outline-button"
              onClick={() => input.current?.click()}
            >
              <Upload size={16} />
              <span>Load JSON</span>
            </button>
            {(local || error) && (
              <button
                className="icon-button"
                aria-label="Restore sample dataset"
                onClick={() => void install(loadDataset, null)}
              >
                <RotateCcw size={17} />
              </button>
            )}
          </div>
        </div>
      </header>
      {report && (
        <nav className="section-nav" aria-label="Report sections">
          <div>
            {[
              ["overview", "Overview"],
              ["financials", "Financials"],
              ["journey", "Company journey"],
              ["quality", "Data quality"],
              ["filings", "Source filings"],
            ].map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
      <main id="main" className="page">
        {loading ? (
          <div role="status" className="loading">
            <div className="skeleton wide" />
            <div className="skeleton medium" />
            <div className="skeleton block" />
            <p>Preparing company report…</p>
          </div>
        ) : error ? (
          <div role="alert">
            <Empty title="Unable to process this dataset" description={error} />
            <button
              className="outline-button"
              onClick={() => void install(loadDataset, null)}
            >
              Restore sample dataset
            </button>
          </div>
        ) : (
          report && (
            <div key={revision}>
              <Overview report={report} onOpen={setSourceKey} />
              <Suspense
                fallback={
                  <section id="financials" className="section" aria-busy="true">
                    <div className="skeleton block" />
                  </section>
                }
              >
                <Financials report={report} onOpen={setSourceKey} />
              </Suspense>
              <Journey report={report} onOpen={setSourceKey} />
              <Quality report={report} onOpen={setSourceKey} />
              <SourceExplorer
                report={report}
                onOpen={setSourceKey}
                onDownload={download}
              />
            </div>
          )
        )}
      </main>
      <footer className="footer">
        <div>Company Story · Filing intelligence</div>
        <p>
          Derived from supplied filings. Not an independent financial or legal
          assessment.
        </p>
      </footer>
      <FilingDialog
        source={source}
        onClose={() => setSourceKey(null)}
        related={
          report?.issues
            .filter((i) => sourceKey && i.refs.includes(sourceKey))
            .map((i) => i.title + ": " + i.action) ?? []
        }
      />
    </>
  );
}
const root = document.getElementById("root");
if (root)
  createRoot(root).render(
    <Boundary>
      <App />
    </Boundary>,
  );
