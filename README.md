# Company Story — FileSure assignment

A single-page corporate intelligence report, built with React, TypeScript, Vite, Tailwind CSS and Recharts. No backend, database, API keys or AI service.

## Run locally

Use Node.js 20+ (Node 22 LTS recommended).

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To verify and build:

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

## What the product does

- Company overview, plain-English deterministic summary and latest reported financial metrics.
- Interactive revenue, profit and margin charts, exact-value table, period inspection.
- Annual company journey and separately indexed corporate events.
- Contextual data-quality warnings, processing actions and a source explorer with searchable original filing details.
- Local JSON loading (no upload to a server), restore sample, download original JSON, responsive layouts.

## Source integrity

`public/data/filings.json` is the original file retrieved from https://careers.filesure.in/public/data/filings.json . The values are fictional. The source bytes and record order are preserved. Processing creates a separate typed report and references original array positions. Repeated IDs do not identify unique source records.

## Architecture

- `src/domain/normalize.ts`: explicit ISO and DD/MM/YYYY date parsing, fiscal years, exact integer-paise conversion and field checks.
- `src/domain/process.ts`: root Zod validation, record validation, canonicalization, revisions, coverage, warnings, report assembly.
- `src/domain/calculations.ts`: sign-aware profit comparison, revenue growth and margin.
- `src/domain/events.ts` and `narrative.ts`: evidence-bound milestone and narrative generation.
- `src/services/`: data loading and worker for larger histories.
- `src/features/`: report sections; `src/components/`: shared controls and source dialog.
- `src/styles/index.css`: restrained corporate light theme and responsive layout.
- `tests/`: deterministic regression and edge-case tests.

## Actual data decisions

- S1081: equivalent duplicate after date normalization, counted once; both original records accessible.
- S1166/S1171: explicitly revised later accounts selected, original version retained.
- Units normalized to INR. Date representation standardized independently of source.
- FY 2020–21: missing, never zero. No false YoY comparison with the preceding available year.
- S1239: unusual revenue and profit preserved as reported. Flagged growth calculations do not appear as unqualified headlines.
- Loan repayment/registration chronology: uncertain relationship, both events preserved; no outstanding debt estimate.
- Annual return coverage is separate. Filing dates are not verified effective dates. No claim of compliance, current board, cash flow, solvency or investment prospects.

Anomaly screening thresholds (90% decline, 500% increase, isolated reversal) are project heuristics, not accounting standards. April–March financial-year grouping is a display assumption. Numeric strings are rejected rather than guessed. The input supports up to 50,000 records and 15 MB; explicit errors prevent silent truncation. Large reports use a worker; history and source records are progressively revealed / paginated.

## Deploy free

Import the project into Vercel or Netlify as a Vite project. Install: `npm ci`; build: `npm run build`; output: `dist`. No environment variables are required. GitHub Pages can also serve the dist output using the configured relative base path; configure the host's build workflow. This archive is source code, not an already published deployment.

## Limitations

The prototype supports the supplied single-company schema and common variations, not arbitrary MCA forms. Unrecognized records remain in the explorer. Financial figures are limited to what the source provides. Usability and accessibility conformance should be validated with real users and assistive technologies; there is no claim of a formal audit. No real company is assessed.
