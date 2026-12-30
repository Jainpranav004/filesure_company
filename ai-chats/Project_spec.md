# Company Filing Analysis

**User:** Anonymous  
**Created:** 12/26/2026 14:52:15  
**Updated:** 12/26/2026 16:37:34  
**Exported:** 12/26/2026 16:42:50  
**Link:** [https://chatgpt.com/c/6b2f8746-a0a4-83e8-9c8d-6403228bd11c](https://chatgpt.com/c/6b2f8746-a0a4-83e8-9c8d-6403228bd11c)  

## Prompt:
12/26/2026, 2:53:08 PM

Hey gpt , I am working on an assignment for FileSure, basically the task is to convert raw company filings into a meaningful story which even a non technical business owner can understand within a minute.

Here is the dataset:\
[https://careers.filesure.in/public/data/filings.json](https://careers.filesure.in/public/data/filings.json)

I dont want to directly jump into coding. firstly lets understand the problem properly.

Target users are CAs, lawyers and business owners.

Requirements: 
year wise journey of the company , revenue and profit analysis , identifying hidden problems in the data , transparency about how those problems are handled ,responsive design , proper handling of empty, invalid and large inputs

Think from both a product designer and software engineer perspective. tell me what the actual user needs, what problems we are solving and what should be our approach.

Dont write any code yet.

## Response:
12/26/2026, 2:53:14 PM · gpt-6-2

> **Searched ⁨careers.filesure.in⁩**
>
> 
>
> Worked for 5s

Hey Pranav\! This is a good assignment because FileSure is not simply asking you to build a financial dashboard. They are testing whether you can understand a real business problem, work with imperfect data and convert complex information into a simple, trustworthy product.

We should approach this as a **product-first, engineering-second problem.** Before deciding on frameworks, charts or UI components, we need to understand why someone would use this product in the first place.

# 1\. Understanding the actual problem

Company filings contain valuable information, but information alone does not provide understanding.

Imagine a business owner opening a company's filing history. They might encounter dozens of forms, financial figures, filing dates, technical terminology and inconsistent records.

What they actually want to know is\:

- What has happened to this company over the years?
- Is the business growing or struggling financially?
- Is the company profitable?
- Are there any irregularities or missing records?
- Can I trust the information being presented?

Currently, answering these questions from raw filings requires time, effort and financial knowledge.

**Our objective is to reduce the gap between accessing information and understanding it.**

**Raw company filings**

JSON records · Financial figures · Dates · Forms · Missing values

**Data intelligence layer**

Validation · Cleaning · Classification · Financial analysis · Event detection

**A meaningful company story**

Business journey · Financial health · Important events · Transparent data quality

Our product should turn something that might take 20-30 minutes to manually investigate into something understandable within 60 seconds.

# 2\. Understanding our target users

We have three different types of users accessing the same information but with different intentions.

**Chartered accountants**

Interested in financial performance, accuracy, revised accounts, inconsistencies and missing financial years.

Primary need: Accurate and verifiable information.

---

**Lawyers**

Interested in company history, director changes, loans, share allotments and the sequence of corporate events.

Primary need: Traceability and chronological accuracy.

---

**Business owners**

Interested in growth, profitability, major setbacks, recovery and the overall direction of the company.

Primary need: Simple language and quick understanding.

We should not build three separate interfaces. Instead, we should use a design principle called **progressive disclosure** - show simple insights first and allow users to explore technical details when required.

# 3\. Understanding the actual dataset

I have inspected the supplied [careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\. It is intentionally designed to contain data-quality challenges, which are likely an important part of FileSure's evaluation.

Company under analysis · Fictional dataset

# Tarangini Packaging Private Limited

Incorporated

## 11 July 2016

Raw filing records

## 19

Latest reported revenue

# ₹11.25 Cr

Latest reported profit

# ₹1.02 Cr

Latest financial year: 2024-25

The dataset includes accounts, annual returns, incorporation, director changes, share allotments and loan-related events. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

## What story is hidden inside the data?

2016-17

**The beginning**

Company incorporated with ₹1 lakh capital. It reported a loss during its first financial year.

2017-19

**Growth and expansion**

Revenue increased, the company became profitable and raised ₹45 lakh through share allotment.

2019-20

**Financial setback**

Revenue declined and the company returned to losses. A ₹1.2 crore loan was registered.

2020-21

**Leadership change and missing accounts**

One director departed and another joined. Financial accounts for this year are unavailable in the dataset.

2021-23

**Recovery**

The company returned to profitability, with revenue reaching ₹6.38 crore.

2023-24

**Unusual financial figures**

Reported revenue dropped by approximately 98.6%. This requires verification.

2024-25

**Highest reported revenue**

Revenue reached ₹11.25 crore with approximately ₹1.02 crore profit. Comparison with the previous year requires caution.

These are interpretations of the supplied filings, not verified real-world company events. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

Notice how we have already converted technical records into a business narrative without requiring the user to understand any filing terminology.

# 4\. Identifying hidden problems in the dataset

This is arguably the most important engineering part of the assignment.

A normal developer might simply load the JSON and display charts. But that could produce misleading information.

| Problem | Actual example | Our approach |
|--------|--------|--------|
| Inconsistent financial units | Rupees, lakhs and crores | Convert internally to INR |
| Duplicate records | S1081 appears twice | Normalize and deduplicate |
| Inconsistent date formats | YYYY-MM-DD and DD/MM/YYYY | Parse and standardize dates |
| Revised accounts | FY 2021-22 has two versions | Use explicitly revised accounts and preserve the original |
| Missing financial year | FY 2020-21 | Show unavailable data, not zero |
| Unordered records | Events are not chronologically arranged | Sort by appropriate dates |
| Contradictory chronology | Loan repayment predates registration | Flag for manual verification |
| Suspicious financial values | FY 2023-24 revenue of ₹8.91 lakh | Flag anomaly without silently changing it |
| Nullable financial years | Director and loan events | Group corporate events using filing dates |

All these issues are present in the supplied dataset. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

## Data cleaning vs data manipulation

We must understand the difference between problems that can be safely corrected and problems that require human verification.

**Automatically resolve**

- Duplicate records
- Date formats
- Currency units
- Explicit revisions
- Record ordering

**Flag for verification**

- Suspicious revenue
- Missing accounts
- Contradictory loan dates
- Conflicting records

For example, FY 2023-24 revenue is reported as 8.91 lakhs. Looking at surrounding years, we might suspect that the intended unit was crores.

But we cannot prove that.

We should retain the original value, flag it and explain why it appears unusual.

**Never sacrifice accuracy to make a chart look better.**

# 5\. Financial analysis - what should we actually show?

We should not just display revenue and profit. We should explain what those numbers mean.

Here is how the normalized financial data looks.

## Financial performance

- Revenue
- Profit
Current selection unavailable.

All values in ₹ lakh · Revised accounts used

Reported value

Needs verification

Loss

---

Latest profit margin

# 9.10%

Latest revenue

# ₹11.25 Cr

FY 2020-21 has no available accounts. FY 2023-24 contains unusually low reported figures.

Illustrative interactive visualization using the supplied financial records. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

### Important metrics to calculate

| Metric | What it tells the user |
|--------|--------|
| Revenue | How much business the company generated |
| Profit or loss | Whether the business made money |
| Profit margin | How efficiently revenue translates into profit |
| Year-on-year growth | How performance changed from the previous year |
| Revenue trend | Long-term business direction |
| Profitability history | Years of profit, loss and recovery |

We should suppress or clearly qualify growth comparisons when the previous year's data is missing or suspicious.

# 6\. Product design approach

The page should feel like a professional company intelligence report, not a generic admin dashboard or a college project.

## The 60-second user journey

1. **0-5 seconds - Company identity**
   
   Which company am I looking at? When was it established?
2. **5-15 seconds - Executive summary**
   
   How is the company performing? What should I know immediately?
3. **15-30 seconds - Financial performance**
   
   Understand revenue, profit, growth and unusual figures.
4. **30-45 seconds - Company journey**
   
   Explore important events and business milestones.
5. **45-60 seconds - Data transparency**
   
   Understand missing records, anomalies and how the data was processed.

## Proposed page structure

Here is a conceptual wireframe, not the final design.

### filesure.

Company intelligence

---

Company overview / Tarangini Packaging

# Tarangini Packaging Pvt. Ltd.

Established 2016 · Financial records through FY 2024-25

**Company at a glance**

From an early loss-making business to its highest reported revenue in FY 2024-25, with periods of setbacks and recovery. Some records require verification.

**Financial performance**

Revenue · Profit · Margin

**Company journey**

**Data quality &amp; transparency**

See how duplicates, revised filings, missing data and unusual values were handled.

View processing details

Source: Company filings · Fictional demonstration data

## Visual design principles

| Element | Design direction |
|--------|--------|
| Colour palette | Professional navy, teal, white and neutral grey |
| Typography | Clean, readable, modern sans-serif |
| Green | Positive financial performance |
| Red | Losses and negative performance |
| Amber | Uncertainty and data anomalies |
| Spacing | Generous whitespace and consistent alignment |
| Charts | Minimal, readable and purposeful |
| Animations | Subtle transitions, no distracting effects |

This is a proposed visual direction, not a confirmed FileSure brand palette. Before implementation, we should align it with their existing website.

# 7\. Software engineering approach

We should separate the data-processing logic from the presentation layer.

### Should we use AI for story generation?

For this assignment, I would recommend **rule-based story generation instead of an LLM**\.

Although AI could generate summaries, financial information needs to be reliable and reproducible.

A deterministic system can identify the first profitable year, highest revenue, financial setbacks, director changes and anomalies, and convert them into human-readable sentences using templates.

This gives us zero LLM hallucination risk, no API costs, faster loading, easier testing and transparent calculations.

The story should also be dynamic, not hardcoded specifically for Tarangini Packaging.

# 8\. Transparency as a core feature

Instead of silently cleaning the dataset, we should maintain a processing log.

For every detected issue, the application should explain\:

- What was detected?
- Which filing was affected?
- What was the original value?
- What action was taken?
- Does it require further verification?

An example of how this could appear in the interface\:

## Data quality report

Interactive concept · Select an issue to understand how it was handled.

This feature could differentiate our submission because it demonstrates that we understand the importance of trust in financial and legal products.

# 9\. Responsive design strategy

We should follow a mobile-first approach rather than designing for desktop and shrinking everything later.

| Desktop | Mobile |
|--------|--------|
| Four-column KPI cards | Two-column KPI cards |
| Side-by-side sections | Vertically stacked sections |
| Detailed chart labels | Compact chart labels |
| Hover and keyboard tooltips | Touch-friendly tooltips |
| Expanded timeline | Compact expandable timeline |
| Detailed data table | Expandable record cards |

We should also ensure accessible colour contrast, keyboard navigation, readable font sizes and that important information is never communicated through colour alone.

# 10\. Handling edge cases

A production-ready application should be designed for failure as well as success.

**Empty dataset**

No company filings available.

There are no records to generate a company story. Try loading another dataset.

---

**Invalid JSON**

Unable to read the filing data.

Explain the validation error instead of crashing or showing a blank page.

---

**Partially available data**

Financial information is incomplete.

Display valid records and clearly identify unavailable information.

---

**Very large dataset**

Keep the overview concise.

Aggregate by year, paginate filings, collapse older events and render detailed records only when needed.

---

**Network failure**

Unable to load company information.

Provide a clear error message and retry option if loading remotely.

Additional engineering considerations include unknown filing types, unsupported currency units, invalid dates, conflicting duplicate IDs, division by zero, negative profits and companies with only one financial year.

# 11\. Proposed technology stack

We don't need to overengineer this assignment.

| Technology | Purpose |
|--------|--------|
| React + TypeScript | Component-based, type-safe frontend |
| Vite | Lightweight development and build setup |
| Tailwind CSS | Responsive design and consistent styling |
| Recharts | Interactive financial visualizations |
| Zod | Runtime JSON schema validation |
| Vitest | Testing financial calculations and data cleaning |
| Lucide | Consistent interface icons |
| Vercel | Free static deployment |

A separate backend, database, authentication system or AI API is unnecessary for the current scope. The entire data-processing pipeline can run in the browser for this dataset.

# 12\. What will make our submission stand out?

Rather than adding dozens of features, we should focus on five things.

| Ordinary submission | Our submission |
|--------|--------|
| Displays financial figures | Explains financial performance |
| Lists filings | Builds a meaningful company journey |
| Silently cleans data | Provides a transparent processing log |
| Shows suspicious numbers normally | Flags uncertainty and explains it |
| Looks like a dashboard | Feels like a finished business intelligence product |

A particularly useful feature would be **source traceability**\. Whenever a user reads an insight, they should be able to inspect the original filing behind it.

That would serve business owners, CAs and lawyers simultaneously.

# 13\. Our development roadmap

1. **Requirement analysis** (Current stage)
   
   Understand the problem, users and dataset.
2. **Product specification**
   
   Finalize features, scope, business rules and acceptance criteria.
3. **UI/UX design**
   
   Create desktop and mobile layouts, design system and user journey.
4. **Data engine design**
   
   Define validation, normalization, reconciliation and anomaly-detection rules.
5. **Implementation**
   
   Build the data engine, components, charts and timeline.
6. **Testing**
   
   Verify calculations, edge cases, responsiveness, accessibility and usability.
7. **Deployment and documentation**
   
   Publish the website and prepare a README explaining our decisions and limitations.

---

# Final product vision

**A company's entire filing history, understood in 60 seconds.**

The product should answer three fundamental questions\:

**What happened?**

Company history and important milestones.

---

**How is the company performing?**

Financial growth, profitability and setbacks.

---

**Can I trust this information?**

Data quality, source traceability and transparent handling.

My recommendation is that our next step should be creating a proper **Product Requirement Document (PRD)** with finalized features, user stories, functional requirements, data-processing rules and acceptance criteria.

After that, we should design the complete UI/UX before writing a single line of code.

## Prompt:
12/26/2026, 2:56:30 PM

Great , 
Now lets focus completely on the dataset.

Go through the complete json file, not just the first few records. understand its structure, different filing types and how they are related to each other.

I want you to check for: 
duplicate filings, missing values and missing years, inconsistent dates and financial years , incorrect or inconsistent data types, conflicting financial values, unusual financial numbers, amended or revised filings or  any other hidden problems which i might have missed
For every actual issue found, give me the original record, reason why its a problem, how it affects our output and possible ways to handle it.

Dont assume missing values as zero or silently remove records. also dont invent issues just because i mentioned them above.

Give me a proper data audit report with evidence from the json. we will decide the cleaning rules after that.

## Response:
12/26/2026, 2:56:32 PM · gpt-6-2

> **Searched ⁨careers.filesure.in⁩**
>
> 
>
> Worked for 14s

# FileSure - Complete Dataset Audit Report

**Company\:** Tarangini Packaging Private Limited
**Source\:** [careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)
**Audit scope\:** Complete JSON file, all 167 lines and 19 filing records
**Stage\:** Data investigation - before cleaning and implementation

I have gone through the complete JSON file, from the incorporation record to the latest financial accounts. This audit distinguishes confirmed data problems, suspected anomalies, intentional missing values and limitations of the available information.

The objective is not to make the data look correct. It is to understand what the data actually says, what we can reliably conclude from it and where we need to be careful.

All record IDs, dates and original financial values below are taken from the supplied JSON. Calculated percentages and interpretations are part of our audit. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

---

# 1\. Dataset overview

## Dataset at a glance

Total filing records

# 19

Unique filing IDs

# 18

Different filing types

# 7

Financial years covered

# 8 / 9

Earliest filing

## 11 Jul 2016

Latest filing

## 30 Oct 2025

---

Distribution of raw filing records

One important detail: there are **8 distinct filing types**, including 7 types other than Accounts. There are 10 Accounts records, but only 8 distinct financial years represented because of a duplicate and a revision.

The dataset explicitly states that the company and every figure are fictional. Therefore, our audit concerns internal consistency, not external verification of a real company.

# 2\. Understanding the JSON structure

The dataset contains a single root object with three properties.

**filings.json**

note String - fictional data disclaimer

company String - company name

filings Array - 19 objects

├─ Common filing properties

├─ Financial information

├─ Corporate event information

└─ Optional metadata

## 2.1 Common fields

Every filing contains the following four fields.

| Field | Observed data type | Purpose |
|--------|--------|--------|
| `id` | String | Filing identifier |
| `form` | String | Type of filing |
| `filed` | String | Filing date |
| `financial_year` | String or null | Associated financial reporting period |

The remaining fields depend on the type of filing.

This means we are working with a **heterogeneous dataset**\: the objects share common properties but do not all follow an identical structure.

## 2.2 Filing-specific fields

| Filing type | Additional fields | Records |
|--------|--------|--------|
| Incorporation | `directors`, `capital_inr` | 1 |
| Accounts | `unit`, `revenue`, `profit`, optional `note` | 10 |
| Annual return | `shareholders` | 3 |
| Share allotment | `shares`, `raised_inr` | 1 |
| Loan registered | `lender`, `amount_inr` | 1 |
| Loan repaid | `lender`, `amount_inr` | 1 |
| Director joined | `name` | 1 |
| Director left | `name` | 1 |
| **Total** |  | **19** |

### Important engineering observation

We cannot apply the same mandatory-field validation to every record.

For example, revenue is mandatory for a complete Accounts record, but it is not applicable to a Director joined record.

Treating every absent field as missing data would generate false errors.

# 3\. How different filings are related

Understanding these relationships is essential for building a meaningful company story.

**Company**

Tarangini Packaging Private Limited

```svg
<svg viewBox="0 0 320 38" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M160 0 V18 H80 V38 M160 18 H240 V38" fill="none" stroke="currentColor" opacity=".4" stroke-width="1.5" /></svg>
```

**Financial records**

Linked by financial year

---

Accounts

Annual returns

Revised accounts

**Corporate events**

Linked primarily by dates

---

Incorporation

Director changes

Loans

Share allotment

| Relationship | Linking information | Reliability |
|--------|--------|--------|
| Accounts ↔ Annual return | Financial year | Direct |
| Original ↔ Revised accounts | Financial year and revision note | Strong |
| Duplicate filings | Filing ID and equivalent content | Direct |
| Incorporation ↔ Director changes | Director names and dates | Strong within supplied data |
| Loan registration ↔ Repayment | Lender and amount | Possible, not conclusive |
| Share allotment ↔ Shareholder count | Dates and ownership context | Indirect |

There is no explicit foreign-key system connecting these records. Some relationships must be inferred, and our product must distinguish confirmed relationships from inferred ones.

---

# 4\. Complete filing inventory

Before identifying issues, we should account for every record in the original dataset.

The following table preserves the original JSON ordering.

| \# | Filing ID | Filing type | Original filing date | Financial year |
|--------|--------|--------|--------|--------|
| 1 | S1001 | Incorporation | 2016-07-11 | null |
| 2 | S1014 | Accounts | 2017-10-28 | 2016-17 |
| 3 | S1015 | Annual return | 2017-11-26 | 2016-17 |
| 4 | S1042 | Accounts | 2018-10-30 | 2017-18 |
| 5 | S1043 | Annual return | 2018-11-29 | 2017-18 |
| 6 | S1077 | Share allotment | 2019-02-15 | null |
| 7 | S1081 | Accounts | 29/10/2019 | 2018-19 |
| 8 | S1081 | Accounts | 2019-10-29 | 2018-19 |
| 9 | S1102 | Loan registered | 2020-01-20 | null |
| 10 | S1129 | Accounts | 2021-01-12 | 2019-20 |
| 11 | S1130 | Director left | 2020-12-02 | null |
| 12 | S1131 | Director joined | 2020-12-02 | null |
| 13 | S1166 | Accounts | 2022-10-27 | 2021-22 |
| 14 | S1171 | Accounts (Revised) | 2022-12-15 | 2021-22 |
| 15 | S1190 | Loan repaid | 2019-06-30 | null |
| 16 | S1204 | Accounts | 2023-10-29 | 2022-23 |
| 17 | S1205 | Annual return | 2023-11-28 | 2022-23 |
| 18 | S1239 | Accounts | 2024-10-30 | 2023-24 |
| 19 | S1266 | Accounts | 2025-10-30 | 2024-25 |

Source: complete filings array. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

We can already observe repeated IDs, inconsistent date formats, gaps in reporting years and records that are not chronologically ordered.

---

# 5\. Detailed data quality audit

## Issue 01 - Duplicate filing

(High impact) Confirmed duplication · Records 7 and 8

### Original records

**Record 7**

```json
{
  "id": "S1081",
  "form": "Accounts",
  "filed": "29/10/2019",
  "financial_year": "2018-19",
  "unit": "lakhs",
  "revenue": 214.7,
  "profit": 18.2
}
```

**Record 8**

```json
{
  "id": "S1081",
  "form": "Accounts",
  "filed": "2019-10-29",
  "financial_year": "2018-19",
  "unit": "lakhs",
  "revenue": 214.7,
  "profit": 18.2
}
```

### Why is it a problem?

Both records have the same filing ID, financial year, revenue, profit and equivalent filing date.

The only difference is the date representation.

This is a semantic duplicate rather than an exact textual duplicate. A simple object equality check would fail to detect it.

### Impact on our output

Actual reported revenue

# ₹2.147 Cr

Profit: ₹18.2 lakh

If incorrectly aggregated

# ₹4.294 Cr

Profit: ₹36.4 lakh

It could inflate financial totals, distort growth calculations, produce repeated timeline events and cause duplicate component keys in React.

### Possible handling approaches

- Normalize the dates and then compare the complete records.
- Use the filing ID to identify potential duplicates, followed by content verification.
- Maintain both original records in the source data but use one logical filing in the analytical view.
- Record the duplication in the data quality report.

**Important\:** We should not blindly remove every repeated ID. In another dataset, two records with the same ID might contain conflicting financial information.

---

## Issue 02 - Inconsistent date formats

(Medium impact) Confirmed format inconsistency

### Original evidence

| Filing ID | Original date | Format |
|--------|--------|--------|
| S1081 | 29/10/2019 | DD/MM/YYYY |
| S1081 | 2019-10-29 | YYYY-MM-DD |
| S1001 | 2016-07-11 | YYYY-MM-DD |

Out of 19 records, 18 use the ISO-style date format and one uses the slash-separated format.

### Why is it a problem?

Different environments may interpret non-standard date strings differently. JavaScript's default date parser may fail to interpret `29/10/2019`\.

### Impact on our output

The filing may disappear from the timeline, be assigned to the wrong year, fail duplicate detection or appear as an invalid date.

### Possible handling approaches

Explicitly recognize supported date formats, validate actual calendar dates and convert them into a common internal representation.

Original format A

**29/10/2019**

Original format B

**2019-10-29**

Possible normalized representation

## 2019-10-29

The original date strings should remain available for auditing.

**Audit finding\:** No impossible calendar dates, such as 31 February, were found.

---

## Issue 03 - Inconsistent financial units

(High impact) Confirmed normalization requirement

### Original records

| Filing ID | FY | Unit | Revenue | Profit |
|--------|--------|--------|--------|--------|
| S1014 | 2016-17 | rupees | 1840000 | \-310000 |
| S1042 | 2017-18 | lakhs | 96.4 | 4.1 |
| S1204 | 2022-23 | crores | 6.38 | 0.54 |

### Why is it a problem?

The numerical values are expressed at different scales, even though all represent Indian currency.

The values cannot be directly compared.

For example, comparing `1840000` with `96.4` would suggest a massive revenue decline, when the business actually reported substantial growth.

### Impact on our output

Almost every financial feature could become incorrect\:

- Revenue and profit charts.
- Year-on-year growth calculations.
- Highest and lowest revenue identification.
- Financial summaries.
- Long-term business performance.

### Possible handling approaches

Convert all financial amounts to a common internal unit before performing calculations.

| Original unit | Conversion to INR |
|--------|--------|
| rupees | × 1 |
| lakhs | × 100,000 |
| crores | × 10,000,000 |

### Illustrative unit normalization

We should also distinguish fields such as `capital_inr`, `raised_inr` and `amount_inr`, which already explicitly represent rupees.

**Audit finding\:** All three observed units are valid and recognizable. There are no unsupported unit labels in the current dataset. The inconsistency is in representation, not necessarily in correctness.

---

## Issue 04 - Revised accounts with conflicting financial values

(High impact) Confirmed revision · FY 2021-22

### Original records

**Original accounts**

```json
{
  "id": "S1166",
  "form": "Accounts",
  "filed": "2022-10-27",
  "financial_year": "2021-22",
  "unit": "lakhs",
  "revenue": 402.9,
  "profit": 31.5
}
```

**Revised accounts**

```json
{
  "id": "S1171",
  "form": "Accounts",
  "filed": "2022-12-15",
  "financial_year": "2021-22",
  "unit": "lakhs",
  "revenue": 412.9,
  "profit": 29.8,
  "note": "Revised"
}
```

### What changed?

Original revenue

## ₹402.9 L

Revised revenue

## ₹412.9 L

\+₹10 lakh (+2.48%)

Original profit

## ₹31.5 L

Revised profit

## ₹29.8 L

-₹1.7 lakh (-5.40%)

---

Profit margin changed from 7.82% to 7.22%.

### Why is it a problem?

There are two different sets of financial figures for the same reporting period.

Unlike the duplicate filing, these records are distinct documents with different IDs, filing dates and financial values.

The revision note strongly indicates that the second record is intended to update the earlier accounts.

### Impact on our output

If both are aggregated, the application would incorrectly report FY 2021-22 revenue as ₹815.8 lakh and profit as ₹61.3 lakh.

If we select the original record without considering the revision, we may present outdated information.

### Possible handling approaches

| Approach | Advantages | Limitations |
|--------|--------|--------|
| Use earliest filing | Preserves original disclosure | Ignores revision |
| Use latest filing | Simple selection rule | Latest does not always mean revised |
| Prefer explicitly revised filing | Uses available revision evidence | Requires revision identification |
| Display both versions | Maximum transparency | More complex presentation |

A possible analytical view would use the explicitly revised accounts while retaining both documents and their differences.

**Additional limitation\:** The JSON does not contain an explicit `replaces_id` or `revision_of` field. The relationship is inferred from the matching form, financial year, later date and revision note.

---

## Issue 05 - Missing financial accounts for FY 2020-21

(High impact) Confirmed reporting gap

### Original evidence

The Accounts records contain the following sequence of distinct financial years.

---

Financial year coverage

**88.9%**

The surrounding financial records are\:

| Filing ID | FY | Revenue (₹ lakh) | Profit (₹ lakh) |
|--------|--------|--------|--------|
| S1129 | 2019-20 | 198.3 | \-22.6 |
| - | 2020-21 | Unavailable | Unavailable |
| S1166 | 2021-22 | 402.9 | 31.5 |
| S1171 | 2021-22 | 412.9 | 29.8 |

### Why is it a problem?

There is no Accounts record associated with FY 2020-21.

However, corporate events exist during that period, including the director changes dated 2 December 2020.

This means the company has recorded activity during the year, but financial information is unavailable in this dataset.

### Impact on our output

We cannot reliably determine revenue, profitability, financial growth or the exact timing of the company's financial recovery during FY 2020-21.

We also cannot calculate conventional year-on-year growth for FY 2021-22.

### Possible handling approaches

Incorrect: Treat as zero

Creates a false business collapse and recovery.

Possible: Show a gap

```svg
<svg viewBox="0 0 160 105" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M15 8 V85 H150" stroke="currentColor" opacity=".25" fill="none" /><rect x="59" y="8" width="42" height="77" fill="#d97706" opacity=".08" /><circle cx="25" cy="50" r="4" fill="#16877d" /><circle cx="140" cy="15" r="4" fill="#16877d" /><text x="80" y="49" font-size="11" fill="#d97706" text-anchor="middle">N/A</text><text x="25" y="100" font-size="9" text-anchor="middle" fill="currentColor">2020</text><text x="80" y="100" font-size="9" text-anchor="middle" fill="currentColor">2021</text><text x="140" y="100" font-size="9" text-anchor="middle" fill="currentColor">2022</text></svg>
```

Accurately communicates unavailable information.

We could also compare FY 2019-20 and FY 2021-22, provided we explicitly label it as a two-year comparison rather than year-on-year growth.

**Important\:** Missing from this dataset does not mean the company failed to file its accounts. We do not have sufficient evidence to make a compliance-related claim.

---

## Issue 06 - Unusual revenue and profit figures in FY 2023-24

(High impact) Confirmed statistical anomaly · Cause unverified

### Original record

```json
{
  "id": "S1239",
  "form": "Accounts",
  "filed": "2024-10-30",
  "financial_year": "2023-24",
  "unit": "lakhs",
  "revenue": 8.91,
  "profit": 0.77
}
```

### Comparison with surrounding years

| Financial year | Revenue | Profit | Profit margin |
|--------|--------|--------|--------|
| 2022-23 | ₹638 L | ₹54 L | 8.46% |
| 2023-24 | ₹8.91 L | ₹0.77 L | 8.64% |
| 2024-25 | ₹1,124.6 L | ₹102.3 L | 9.10% |

## Reported revenue anomaly

All values expressed in ₹ lakh

---

Reported revenue decline

# -98.60%

FY 2022-23 → 2023-24

Reported revenue increase

# \+12,522%

FY 2023-24 → 2024-25

### Why is it suspicious?

Three observations make this record unusual\:

- Revenue drops by approximately 98.60% in one year.
- Profit simultaneously drops by approximately 98.57%.
- Despite both amounts collapsing, the profit margin remains close to the surrounding years.

The third observation is particularly interesting. Revenue and profit appear to have changed by almost the same proportion.

This could indicate a financial unit error rather than an actual business collapse. However, that remains a hypothesis.

### Hypothesis: Incorrect unit label

Suppose the intended unit was crores instead of lakhs.

## Explore the unit-error hypothesis

- Original data
- Hypothetical crores
Current selection unavailable.

Revenue in ₹ lakh

FY 2023-24 revenue

FY 2023-24 profit

Growth entering FY 2023-24

Growth entering FY 2024-25

---

The hypothetical correction produces a smoother growth pattern, but a smoother chart is not evidence of correctness.

### Possible explanations

It could be an incorrect unit label, an incorrect numerical entry, a genuine temporary reduction in business activity or a change in the scope of financial reporting.

The dataset does not establish which explanation is correct.

### Impact on our output

This record affects the growth story for two consecutive financial years, revenue trends, profit trends and any conclusions about business recovery.

### Possible handling approaches

| Approach | Assessment |
|--------|--------|
| Automatically change lakhs to crores | Unsupported assumption |
| Remove the record | Hides available information |
| Keep the value without warning | Potentially misleading |
| Retain and flag the value | Preserves source integrity |
| Show an explicitly hypothetical scenario | Useful for investigation, not official reporting |

This is probably the most interesting data-quality challenge in the assignment because it tests whether we can distinguish **detecting an anomaly from correcting an anomaly.**

---

## Issue 07 - Loan repayment predates loan registration

(High impact) Potential chronological conflict

### Original records

**Loan registration**

```json
{
  "id": "S1102",
  "form": "Loan registered",
  "filed": "2020-01-20",
  "financial_year": null,
  "lender": "Sample Bank",
  "amount_inr": 12000000
}
```

**Loan repayment**

```json
{
  "id": "S1190",
  "form": "Loan repaid",
  "filed": "2019-06-30",
  "financial_year": null,
  "lender": "Sample Bank",
  "amount_inr": 12000000
}
```

### What the dates show

Chronological order of recorded filing dates

30 June 2019

**Loan repaid**

## ₹1.2 Cr

204 days

20 January 2020

**Loan registered**

## ₹1.2 Cr

Potential inconsistency if both filings refer to the same loan.

### Why is it a problem?

Both records have the same lender and amount, suggesting they might relate to the same loan.

However, the repayment filing date is earlier than the registration filing date.

There are two separate uncertainties\:

1. The chronology appears inconsistent if the records refer to the same loan.
2. There is no unique loan identifier proving that they refer to the same loan.

Also, `filed` represents a filing date, not necessarily the date on which the loan was issued or repaid.

### Impact on our output

An application might incorrectly conclude that the loan has been fully repaid, that the company has no outstanding debt or that the loan was taken and repaid within a particular period.

None of these conclusions can be established from the available records.

### Possible handling approaches

Preserve both events, display them according to their recorded dates, flag the possible relationship and mark the loan status as undetermined.

We should not swap dates, delete a record or calculate outstanding debt as zero.

**This is a particularly important issue for lawyers and CAs because an incorrect loan-status claim could influence a business decision.**

---

## Issue 08 - Records are not chronologically ordered

(Medium impact) Confirmed ordering inconsistency

### Original evidence

| Position in JSON | Filing ID | Filing date |
|--------|--------|--------|
| 10 | S1129 | 2021-01-12 |
| 11 | S1130 | 2020-12-02 |
| 12 | S1131 | 2020-12-02 |
| 14 | S1171 | 2022-12-15 |
| 15 | S1190 | 2019-06-30 |
| 16 | S1204 | 2023-10-29 |

### Why is it a problem?

The array order does not represent the actual chronological sequence.

The filing IDs also cannot be relied upon as chronological indicators. S1190, for example, has a higher numerical suffix than several records filed after it.

### Impact on our output

The timeline may jump backward and forward in time. Business milestones may appear in the wrong sequence, and event relationships may be incorrectly inferred.

### Possible handling approaches

Maintain the original source order for auditing and create a separate chronologically sorted view using normalized dates.

For financial analysis, sort by financial year rather than filing date.

For records with identical dates, such as the two director changes, preserve a stable ordering without claiming which event occurred first.

---

## Issue 09 - Filing date and financial year represent different timelines

(Medium impact) Semantic modeling issue, not invalid source data

### Original evidence

| Filing ID | Filed | Financial year |
|--------|--------|--------|
| S1014 | 2017-10-28 | 2016-17 |
| S1129 | 2021-01-12 | 2019-20 |
| S1166 | 2022-10-27 | 2021-22 |
| S1266 | 2025-10-30 | 2024-25 |

Consider S1129\:

Accounts for FY 2019-20

```svg
<svg viewBox="0 0 320 105" width="100%" xmlns="http://www.w3.org/2000/svg"><line x1="15" x2="305" y1="51" y2="51" stroke="currentColor" opacity=".25" stroke-width="2" /><rect x="18" y="41" width="159" height="20" rx="4" fill="#16877d" opacity=".25" /><text x="97" y="31" font-size="11" fill="currentColor" text-anchor="middle">Financial reporting period</text><circle cx="177" cy="51" r="4" fill="#16877d" /><circle cx="286" cy="51" r="5" fill="#64748b" /><line x1="286" x2="286" y1="25" y2="45" stroke="#64748b" stroke-dasharray="3 3" /><text x="286" y="18" font-size="11" fill="currentColor" text-anchor="middle">Filed</text><text x="18" y="78" font-size="9" fill="currentColor">Apr 2019</text><text x="177" y="78" font-size="9" fill="currentColor" text-anchor="middle">Mar 2020</text><text x="286" y="78" font-size="9" fill="currentColor" text-anchor="middle">Jan 2021</text></svg>
```

The filing date is different from the period whose performance is being reported.

### Why is it a problem?

If we group all records by the calendar year extracted from `filed`, the FY 2019-20 loss would incorrectly appear as financial performance for 2021.

### Impact on our output

It could create incorrect financial-year labels, inaccurate annual summaries and misleading relationships between financial performance and corporate events.

### Possible handling approaches

| Information | Appropriate time dimension |
|--------|--------|
| Revenue and profit | Financial year |
| Annual return information | Financial year |
| Filing history | Filing date |
| Corporate events | Recorded filing date |
| Revised accounts | Financial year plus revision filing date |

For corporate events without a financial year, we could derive an April-March reporting-period grouping for presentation, provided it is clearly identified as derived rather than originally reported.

**Audit finding\:** All supplied non-null financial-year strings follow a consistent format and represent consecutive year pairs. No invalid financial-year string or clearly impossible financial reporting period was found.

---

## Issue 10 - Null financial-year values

(Expected missingness) 6 records contain null financial\_year

### Original evidence

| Filing ID | Form | Financial year |
|--------|--------|--------|
| S1001 | Incorporation | null |
| S1077 | Share allotment | null |
| S1102 | Loan registered | null |
| S1130 | Director left | null |
| S1131 | Director joined | null |
| S1190 | Loan repaid | null |

# 31.6%

of records contain a null financial year

6 null

13 populated

### Is this actually a data error?

Not necessarily.

Every record with a null financial year is a corporate event rather than an Accounts or Annual return record.

A director appointment is a dated event. It does not inherently require a financial reporting period.

### Impact on our output

A system that filters out all records with null financial years would lose six important corporate events, including the company's incorporation.

### Possible handling approaches

Preserve the null values, use filing dates for event placement and optionally derive a separate display-only financial-year grouping.

**Classification\:** Expected, type-dependent missingness. This should not be presented as a serious data-quality warning.

---

## Issue 11 - Incomplete annual return coverage

(Medium impact) Confirmed information gap

### Original records

| Filing ID | Financial year | Shareholders |
|--------|--------|--------|
| S1015 | 2016-17 | 2 |
| S1043 | 2017-18 | 2 |
| S1205 | 2022-23 | 5 |

Only three annual return records are present across the nine-year reporting window.

### Annual return coverage

3 of 9 financial years represented in annual returns.

### Why is it a problem?

We cannot reconstruct a continuous history of shareholder counts.

The latest shareholder count available is five, but that information belongs to FY 2022-23, not FY 2024-25.

### Impact on our output

Displaying "Current shareholders: 5" would be misleading because more recent information is unavailable.

Similarly, we cannot determine the exact year in which the shareholder count increased from two to five.

### Possible handling approaches

Display the latest reported shareholder count with its associated financial year, preserve gaps and avoid interpolating missing counts.

**Important\:** The absence of annual returns from the dataset is not proof that the company did not submit them.

---

# 6\. Additional hidden limitations

The following are not necessarily corrupt records. They are limitations that could cause our application to generate misleading conclusions if we ignore them.

## 6.1 Share allotment does not establish shareholder count

### Original record

```json
{
  "id": "S1077",
  "form": "Share allotment",
  "filed": "2019-02-15",
  "financial_year": null,
  "shares": 15000,
  "raised_inr": 4500000
}
```

The company recorded an allotment of 15,000 shares and raised ₹45 lakh.

From this, we can calculate an implied amount raised of ₹300 per allotted share.

However, we cannot determine the number of investors, their ownership percentages, whether existing shareholders purchased the shares or how much of the amount represents nominal share capital versus share premium.

### Potential mistake

Adding ₹45 lakh to the original ₹1 lakh incorporation capital and claiming that the company has ₹46 lakh of paid-up share capital.

The data does not establish that.

### Possible handling

Report capital at incorporation and funds raised through share allotment as separate metrics. Do not infer current share capital or company valuation.

## 6.2 Director changes are valid but incomplete as a current-status record

### Original evidence

| Filing ID | Event | Person | Date |
|--------|--------|--------|--------|
| S1001 | Incorporation | Meera Joshi, Arvind Rao | 11 Jul 2016 |
| S1130 | Director left | Arvind Rao | 2 Dec 2020 |
| S1131 | Director joined | Farah Khan | 2 Dec 2020 |

At incorporation - July 2016

**Meera Joshi**

**Arvind Rao**

Recorded changes - December 2020

**Arvind Rao**

Departed

**Farah Khan**

Joined

Last known director list inferred from supplied records

**Meera Joshi · Farah Khan**

There is no contradiction in these records. Arvind Rao was an original director and subsequently departed.

However, there are no later director records to independently confirm the current board composition.

We can show the last known director list based on supplied records, but we should not present it as a verified current director list.

## 6.3 The first financial year is a partial operating year

The company was incorporated on 11 July 2016.

Its first financial accounts relate to FY 2016-17.

Assuming the conventional Indian April-March financial year, the company existed for less than nine months of that reporting period.

| Financial year | Revenue |
|--------|--------|
| 2016-17 | ₹18.4 lakh |
| 2017-18 | ₹96.4 lakh |

The reported revenue increase is approximately 423.91%.

The calculation is mathematically correct, but the periods may not represent equal durations of business operations.

We could report the increase with a note that the first financial year began after incorporation. We should not automatically annualize the revenue without knowing the company's accounting period and business activity.

## 6.4 Missing event dates

The dataset provides filing dates but no separate fields for effective dates, transaction dates, loan issue dates or director appointment dates.

For example, a director-change document filed on 2 December does not necessarily establish that the change became effective on 2 December.

Our timeline should use language such as "Director appointment recorded" or "Loan registration filed" rather than making unsupported claims about exact transaction dates.

## 6.5 Insufficient information to determine overall financial health

The dataset provides revenue and profit, but does not include cash flow, total assets, total liabilities, operating expenses, outstanding debt or detailed balance sheets.

We can describe reported growth and profitability. We cannot reliably calculate liquidity, solvency, debt-to-equity ratios or the company's creditworthiness.

A company being profitable does not necessarily mean it is financially healthy in every respect.

---

# 7\. Data type and schema validation audit

I checked the observed field types across all 19 records.

| Field | Observed type | Finding |
|--------|--------|--------|
| `id` | String | Valid; one repeated ID |
| `form` | String | Valid; eight distinct types |
| `filed` | String | Two date formats |
| `financial_year` | String / null | Expected nullable field |
| `unit` | String | Three recognized units |
| `revenue` | Number | Integers and decimals |
| `profit` | Number | Positive and negative values |
| `shareholders` | Integer | Valid |
| `directors` | Array of strings | Valid |
| `capital_inr` | Integer | Valid |
| `shares` | Integer | Valid |
| `raised_inr` | Integer | Valid |
| `lender` | String | Valid |
| `amount_inr` | Integer | Valid |
| `name` | String | Valid |
| `note` | String | Optional revision metadata |

### Actual findings

There are no observed incorrect primitive data types in the supplied dataset.

Integers and decimals are both valid JSON numbers. Negative profits are valid financial values. Nullable financial years are expected for corporate events.

There are also no observed numeric values stored as strings, empty mandatory strings, null revenues, null profits, unsupported currency units or malformed filing objects.

These cases should be tested during implementation because the assignment requires invalid-input handling, but they must not be reported as existing problems in this particular dataset.

---

# 8\. Complete financial reconciliation

For investigation purposes, the following table expresses every Accounts record in lakh rupees.

This is a temporary analytical representation, not a cleaned dataset. Both duplicate records and both versions of the revised accounts are retained.

| FY | Filing ID | Revenue (₹ L) | Profit (₹ L) | Observation |
|--------|--------|--------|--------|--------|
| 2016-17 | S1014 | 18.40 | \-3.10 | Original unit: rupees |
| 2017-18 | S1042 | 96.40 | 4.10 | Valid |
| 2018-19 | S1081 | 214.70 | 18.20 | Duplicate pair |
| 2018-19 | S1081 | 214.70 | 18.20 | Duplicate pair |
| 2019-20 | S1129 | 198.30 | \-22.60 | Reported loss |
| 2020-21 | - | N/A | N/A | Missing accounts |
| 2021-22 | S1166 | 402.90 | 31.50 | Original |
| 2021-22 | S1171 | 412.90 | 29.80 | Revised |
| 2022-23 | S1204 | 638.00 | 54.00 | Original unit: crores |
| 2023-24 | S1239 | 8.91 | 0.77 | Suspicious figures |
| 2024-25 | S1266 | 1124.60 | 102.30 | Valid |

## 8.1 Profit margin analysis

Profit margin helps us detect unusual relationships between revenue and profit.

## Reported profit margins by financial year

Illustrative comparison using one copy of S1081 and the explicitly revised FY 2021-22 accounts.

The FY 2023-24 profit margin remains consistent with nearby years despite an extreme reduction in reported revenue and profit.

### What this tells us

The negative margins in FY 2016-17 and FY 2019-20 represent reported business losses. They are not automatically data errors.

The FY 2023-24 margin provides additional evidence for investigating a possible scale or unit issue, but it does not prove that such an error occurred.

## 8.2 Revenue growth analysis

| Financial year | Calculated YoY growth | Interpretation |
|--------|--------|--------|
| 2016-17 | N/A | No preceding year |
| 2017-18 | \+423.91% | First-year comparability limitation |
| 2018-19 | \+122.72% | Duplicate must not be counted twice |
| 2019-20 | -7.64% | Reported revenue decline |
| 2020-21 | N/A | Missing accounts |
| 2021-22 | N/A | Previous year unavailable |
| 2022-23 | \+54.52% | Based on revised preceding accounts |
| 2023-24 | -98.60% | Anomalous reported figures |
| 2024-25 | \+12,521.77% | Anomalous comparison base |

These are calculated observations, not final display rules.

For example, the FY 2024-25 growth percentage is mathematically correct based on the original reported values. Whether it should appear prominently in the final product is a separate product decision.

---

# 9\. Master data issue register

We should maintain a centralized issue register during development.

Confirmed data issues / gaps

# 7

Suspected source errors

# 2

Information limitations

# 6

Expected missingness

# 1

---

Audit findings

Current selection unavailable.

findings shown · Select a category to filter

[Copy issue register as CSV]

These 16 findings are not 16 independent corrupted records. Some are related observations, some are coverage gaps, and others describe limitations on what we can infer.

---

# 10\. Issues checked but not found

To ensure the audit remains evidence-based, we should explicitly document the checks that passed.

| Validation check | Result |
|--------|--------|
| Invalid JSON syntax | Not found |
| Missing common filing properties | Not found |
| Empty filing IDs | Not found |
| Unknown filing types | Not found |
| Numeric values stored as strings | Not found |
| Invalid calendar dates | Not found |
| Invalid financial-year formats | Not found |
| Financial periods wholly before incorporation | Not found |
| Negative revenue | Not found |
| Profit exceeding revenue | Not found |
| Unsupported financial units | Not found |
| Missing revenue in Accounts records | Not found |
| Missing profit in Accounts records | Not found |
| Conflicting values under the same filing ID | Not found |
| Duplicate director appointment | Not found |
| Director departure without a known appointment | Not found |
| Negative shareholder counts | Not found |
| Negative loan amounts | Not found |

This distinction is important. We should not artificially generate warnings just to demonstrate more validation features.

---

# 11\. Classifying data before deciding cleaning rules

Based on the audit, I would divide the dataset into four conceptual categories.

**Category A - Safely normalizable data**

Mixed date formats, mixed currency units, unordered records and verified duplicates.

Can be transformed without changing the underlying business meaning.

---

**Category B - Versioned information**

Original and revised financial accounts.

Requires a version-selection policy while retaining the original documents.

---

**Category C - Uncertain information**

Unusual FY 2023-24 figures and the possible loan chronology conflict.

Requires warnings or further verification, not automatic correction.

---

**Category D - Missing or limited information**

Missing accounts, missing annual returns, nullable fields and unavailable event details.

Requires appropriate representation without fabricating information.

This classification will help us decide which transformations are safe and which require explicit product-level decisions.

# 12\. Decisions pending before implementation

As requested, we are not finalizing cleaning rules yet.

| Decision | Options to evaluate |
|--------|--------|
| Duplicate handling | Canonical record with source references, or grouped duplicate records |
| Revision selection | Prefer explicit revision, or provide version selection |
| Suspicious financial figures | Retain with warning, or provide an additional hypothetical comparison |
| Missing financial years | Chart gaps, unavailable labels or clearly qualified multi-year comparisons |
| Loan relationships | Independent events or tentatively linked events |
| Financial-year grouping | Separate financial and event timelines, or a combined view with derived periods |
| Growth calculations | Show flagged growth values or suppress unreliable comparisons |
| Shareholder information | Latest reported count with reporting year |
| Director information | Last known composition with appropriate qualification |
| Data transparency | Record-level warnings, centralized audit log or both |

No original records have been removed, modified or corrected during this audit.

---

# 13\. Final audit conclusion

The dataset is small but deliberately challenging. Its primary difficulty is not invalid JSON or incorrect primitive data types. It is the **interpretation, reconciliation and reliability of business information.**

The most critical findings are the duplicate Accounts filing, revised financial statements, mixed financial units, missing FY 2020-21 accounts, suspicious FY 2023-24 figures and the potential loan chronology conflict.

The most important distinction we have discovered is that our application needs to maintain three separate layers of information.

**Layer 1 - Original source data**

All 19 records preserved exactly as supplied.

**Layer 2 - Validated analytical data**

Normalized values, identified duplicates, version relationships and uncertainty flags.

**Layer 3 - Business story**

Human-readable insights, financial trends, company milestones and explanations of limitations.

Every statement in the business story should be traceable back through the analytical layer to the original filing.

The audit is limited to the supplied fictional dataset. We cannot independently establish the intended FY 2023-24 currency unit, the relationship between the two loan records or the reasons behind missing filings.

**Our next step should be designing a Data Processing Specification\:** deciding the exact validation, normalization, deduplication, revision-selection, anomaly-detection and missing-data rules based on these findings.

Only after those rules are finalized should we begin implementing the data-processing engine.

## Prompt:
12/26/2026, 2:58:22 PM

Okay now based on the data audit lets decide how we are going to handle each problem.

I want the original dataset to remain untouched and have a separate data processing layer which converts raw filings into clean structured data.

For every issue define:

1. how we detect it
2. how we handle it
3. what happens if we cannot confidently resolve it
4. what information should be shown to the user

Also explain how we will calculate revenue growth, profit growth, profit margin and year wise summaries. consider negative values, zero revenue and missing previous year data.

We should clearly differentiate between missing, zero, invalid and conflicting values.

Dont make any financial or legal conclusion which cannot be supported by the filings.

Give me the final data processing specification before implementation.

## Response:
12/26/2026, 2:59:35 PM · gpt-6-2

# FileSure - Data Processing Specification

Version 1.0 · Pre-implementation specification · Based on the completed dataset audit

## 1\. Objective

The purpose of the data processing layer is to convert raw company filings into structured, reliable and understandable business information without modifying the original dataset or introducing unsupported assumptions.

Our system will follow five fundamental principles\:

- **Source integrity\:** The original JSON remains untouched.
- **Accuracy over appearance\:** We will not correct suspicious figures simply to produce a smoother chart.
- **Transparency\:** Every transformation, exclusion and unresolved issue must be explainable.
- **Traceability\:** Every calculated metric and generated insight must reference its source filings.
- **Deterministic processing\:** The same input and processing rules must always produce the same output.

The processing logic should work for other companies with a similar filing structure, rather than being hardcoded for Tarangini Packaging.

---

# 2\. Data processing architecture

We will maintain three independent layers.

**Layer 1 - Raw data**

Original filings.json

Immutable source · All original records · Original values and formats

**Layer 2 - Data processing engine**

---

**Structured data**

Canonical records and metrics

**Audit log**

Transformations and unresolved issues

**Layer 3 - Presentation**

Company overview · Financial charts · Year-wise journey · Data transparency · Original filing details

The UI should never calculate financial metrics directly from raw JSON. It should consume the structured output produced by the processing engine.

This separation allows us to independently test our calculations, modify the interface and support additional datasets later.

---

# 3\. Data classification system

Before defining individual cleaning rules, we need a consistent way to represent the state of every important value.

## 3.1 Value states

| State | Meaning | Example | Display |
|--------|--------|--------|--------|
| Valid | Available and passes validation | Revenue of ₹96.4 lakh | ₹96.4 L |
| Zero | Explicitly reported numerical zero | Profit = 0 | ₹0 |
| Missing | Required information unavailable | FY 2020-21 revenue | Not available |
| Invalid | Value cannot be reliably interpreted | Revenue = `"abc"` | Invalid value |
| Conflicting | Multiple unresolved values exist | Two different accounts without revision evidence | Conflicting records |
| Suspicious | Valid value with unusual characteristics | FY 2023-24 revenue | ₹8.91 L - flagged |
| Not applicable | Field is irrelevant to the filing type | Revenue in director appointment | Not applicable |

**Zero is a valid numerical value, not a substitute for missing information.**

Similarly, suspicious information is not necessarily invalid information.

Example of how different revenue states should appear

## 3.2 Record-level states

A filing itself can have a different state from the individual values it contains.

| Record state | Meaning |
|--------|--------|
| Accepted | Available for normal processing |
| Normalized | Representation standardized without changing meaning |
| Duplicate | Equivalent to another filing |
| Superseded | Replaced in the analytical view by revised information |
| Flagged | Contains an unresolved anomaly |
| Partially valid | Some fields are usable, others are not |
| Quarantined | Cannot be reliably interpreted or associated with the company |

A record can have multiple flags. For example, a duplicate filing can also contain a non-standard date.

These states determine how records participate in calculations, not whether they are retained in the source.

---

# 4\. Processing order

The order of operations matters because later steps depend on earlier transformations.

1. **Load and preserve raw data**
   
   Assign source references without modifying any original record.
2. **Validate dataset and filing schemas**
   
   Identify usable, invalid and partially valid records.
3. **Normalize dates, financial years and monetary units**
   
   Create consistent representations for comparisons.
4. **Detect duplicates and identifier conflicts**
   
   Prevent repeated records from influencing calculations.
5. **Reconcile original and revised filings**
   
   Determine the appropriate analytical version for each reporting period.
6. **Build financial-year and corporate-event indexes**
   
   Establish reporting coverage and chronological relationships.
7. **Detect anomalies and unresolved conflicts**
   
   Identify suspicious financial figures and inconsistent event relationships.
8. **Calculate financial metrics**
   
   Use validated and reconciled values with appropriate uncertainty flags.
9. **Generate year-wise summaries**
   
   Convert supported observations into understandable business language.
10. **Return structured data and audit report**
    
    Provide everything required by the presentation layer.

For example, detecting financial anomalies before normalizing monetary units would incorrectly flag perfectly valid changes in numerical representation.

---

# 5\. Detailed data processing rules

## Rule 01 - Dataset and schema validation

**Detection\:** Validate the root object, company name, filings array, common filing fields and type-specific properties.

**Handling\:** Validate each filing independently. A problem in one record should not prevent other valid records from being processed.

**If unresolved\:** Quarantine structurally unusable records. Preserve partially valid records and use only the fields that can be interpreted independently.

**User display\:** “Some filings contain invalid information. Available records are shown, and affected records can be reviewed in the data quality report.”

### Type-specific validation

| Filing type | Expected business fields |
|--------|--------|
| Accounts | Financial year, unit, revenue, profit |
| Annual return | Financial year, shareholders |
| Incorporation | Directors, capital in INR |
| Share allotment | Shares, amount raised |
| Loan registered | Lender, amount in INR |
| Loan repaid | Lender, amount in INR |
| Director joined | Director name |
| Director left | Director name |

Optional fields such as revision notes should not be treated as mandatory.

For future datasets, strictly formatted numeric strings may be converted only through an explicit, logged conversion rule. Ambiguous strings must remain invalid.

---

## Rule 02 - Date normalization

**Affected record\:** S1081

| Original value | Processed value |
|--------|--------|
| `29/10/2019` | `2019-10-29` |
| `2019-10-29` | `2019-10-29` |

**Detection\:** Identify supported date formats and validate the actual calendar date.

**Handling\:** Convert supported formats to ISO-style `YYYY-MM-DD` strings. Preserve the original date separately.

**If unresolved\:** Mark the date invalid. Do not place the filing at an invented position in the timeline. Other independently valid information may still be used.

**User display\:** “One filing date was standardized to ensure accurate chronological ordering.”

For future inputs, ambiguous dates should not be guessed unless the source format is explicitly established.

---

## Rule 03 - Monetary unit normalization

**Affected records\:** Accounts with rupees, lakhs and crores.

**Detection\:** Inspect the `unit` field and verify that the monetary values are valid numbers.

**Handling\:** Convert all monetary amounts to INR internally.

| Source unit | Multiplier |
|--------|--------|
| Rupees | 1 |
| Lakhs | 100,000 |
| Crores | 10,000,000 |

Example transformation - S1204

Raw revenue

## 6.38 crores

Processed revenue

## ₹63,800,000

Presentation format: ₹6.38 Cr

Fields ending in `_inr` are already expressed in rupees and must not be multiplied again.

**If unresolved\:** If the unit is missing or unsupported, retain the original amount but mark its normalized monetary value unavailable. Exclude it from calculations requiring a known currency scale.

**User display\:** “Financial amounts have been converted to a common currency scale for accurate comparison.”

Calculations should use unrounded values. Rounding should happen only during presentation. Decimal-safe arithmetic should be used to avoid unnecessary floating-point errors.

---

## Rule 04 - Duplicate filing detection

**Affected records\:** Both S1081 entries.

**Detection\:** Compare filing IDs and normalized business content, including filing type, financial year, normalized date and financial values.

Two records are considered confirmed duplicates when their identities and meaningful content agree after safe normalization.

**Handling\:** Create one canonical analytical record referencing both original entries.

**S1081 - Source A**

29/10/2019

Revenue: ₹214.7 L

**S1081 - Source B**

2019-10-29

Revenue: ₹214.7 L

**Canonical filing S1081**

## ₹214.7 L

One analytical record · Two preserved source references

**If unresolved\:** If the same ID contains different meaningful values, classify it as an identifier conflict rather than a duplicate. Do not arbitrarily choose the first or last record.

Identical content under different filing IDs should be treated as a potential duplicate unless there is sufficient evidence to establish equivalence.

**User display\:** “Two equivalent filings were identified. Financial calculations count them once. Both original records remain available.”

---

## Rule 05 - Revised and amended filings

**Affected records\:** S1166 and S1171, FY 2021-22.

**Detection\:** Look for filings covering the same reporting period and financial scope, with explicit revision metadata and a consistent revision chronology.

**Handling\:** Prefer the explicitly revised filing when the relationship is sufficiently supported.

| Metric | Original S1166 | Revised S1171 | Analytical value |
|--------|--------|--------|--------|
| Revenue | ₹402.9 L | ₹412.9 L | ₹412.9 L |
| Profit | ₹31.5 L | ₹29.8 L | ₹29.8 L |

The original filing becomes superseded in the analytical view, but remains available in the filing history.

**If unresolved\:** When multiple filings disagree and there is no reliable revision relationship, mark the affected financial values as conflicting. Do not sum, average or automatically select the latest filing.

If a revised filing is invalid, do not silently fall back to the original and present it as current. The earlier version may be shown as historical information.

**User display\:** “FY 2021-22 accounts were revised in December 2022. Financial charts use the revised figures. The original figures remain available for comparison.”

---

## Rule 06 - Missing financial years

**Affected period\:** FY 2020-21.

**Detection\:** Generate the expected sequence of financial years within the observed reporting window and compare it against available Accounts records.

For this dataset, the reporting window is FY 2016-17 through FY 2024-25.

**Handling\:** Create a financial-year summary for the missing period, with revenue and profit marked as unavailable.

**FY 2020-21**

Accounts unavailable

Revenue

# -

Profit

# -

---

**Available corporate events**

Arvind Rao's departure and Farah Khan's appointment were recorded during this period.

**If unresolved\:** Leave financial values missing. Do not interpolate, estimate or copy values from neighboring years.

A year containing invalid or conflicting Accounts records should be distinguished from a year containing no Accounts records at all.

**User display\:** “Financial accounts for FY 2020-21 are not available in the supplied dataset. Corporate events for this period are still shown.”

We must not claim that the company failed to file its accounts.

---

## Rule 07 - Unusual financial figures

**Affected record\:** S1239, FY 2023-24.

This rule requires particular care because the values are structurally valid but economically unusual.

### Detection

We will use explainable, rule-based anomaly detection rather than an opaque AI model.

Proposed initial thresholds\:

| Condition | Trigger |
|--------|--------|
| Extreme revenue decline | Decline of 90% or more |
| Extreme revenue increase | Increase of 500% or more |
| Possible unit-scale anomaly | Revenue and profit change proportionally while margins remain similar |
| Isolated financial outlier | A sharp change followed by a substantial reversal |

These are configurable screening thresholds, not established accounting standards. They identify records requiring attention, not proven errors.

A comparison involving zero, missing, invalid or conflicting values must not produce a percentage-based anomaly.

## FY 2023-24 anomaly

Reported revenue in ₹ lakh

Revenue decline

# -98.60%

Reported profit margin

# 8.64%

Revenue and profit declined sharply, but their ratio remained similar to neighboring years.

### Handling

Retain the reported revenue of ₹8.91 lakh and profit of ₹0.77 lakh. Attach an anomaly flag to the record and propagate that flag to dependent metrics.

### If unresolved

Do not change the unit from lakhs to crores, remove the record, substitute an estimated value or claim that the company experienced a confirmed business collapse.

The possible unit mismatch can be mentioned as a hypothesis in the detailed audit report.

### User display

“Reported revenue and profit for FY 2023-24 are unusually low compared with neighboring years. The original figures have been retained and require verification.”

The following year's growth comparison must also carry a warning because it depends on the flagged value.

---

## Rule 08 - Potential loan chronology conflict

**Affected records\:** S1102 and S1190.

**Detection\:** Identify potentially related loan events using lender, amount and available identifiers. Compare their recorded dates.

30 Jun 2019

**Repayment filed**

## ₹1.2 Cr

20 Jan 2020

**Registration filed**

## ₹1.2 Cr

Same lender and amount, but no unique loan identifier establishes a relationship.

**Handling\:** Preserve both records as independent events. Create a possible relationship with an unresolved chronology flag.

**If unresolved\:** Do not change dates, merge the events into a confirmed loan lifecycle or calculate an outstanding loan balance.

**User display\:** “Two potentially related loan filings have inconsistent recorded chronology. Their relationship and current loan status cannot be determined from the available information.”

---

## Rule 09 - Unordered records

**Detection\:** Compare the original array sequence against normalized filing dates.

**Handling\:** Create separate sorted views for financial periods and corporate filing dates.

The source array must remain in its original order.

**If unresolved\:** Records with invalid dates should appear in a separate undated-filings section. Events sharing a date should use stable source ordering without implying an exact sequence of occurrence.

**User display\:** “Filings have been arranged chronologically for easier understanding.”

This is a processing action, not a serious business risk.

---

## Rule 10 - Financial year versus filing date

**Detection\:** Identify records where the reporting period differs from the calendar year of filing.

**Handling\:** Maintain both dimensions independently.

| Information | Grouping rule |
|--------|--------|
| Revenue and profit | Reported financial year |
| Annual returns | Reported financial year |
| Corporate events | Recorded filing date |
| Filing activity | Recorded filing date |
| Revision history | Reporting period and revision filing date |

For an Indian April-March financial year, an event filed between April and December belongs to the financial year beginning in that calendar year. An event filed between January and March belongs to the financial year beginning in the preceding calendar year.

**If unresolved\:** If a financial year is invalid or missing for an Accounts record, do not infer its reporting period solely from the filing date.

**User display\:** “Financial performance is grouped by reporting period, while corporate events are grouped by their recorded filing dates.”

---

## Rule 11 - Nullable financial years

**Affected records\:** Six corporate-event filings.

**Detection\:** Check whether a null financial year is appropriate for the filing type.

**Handling\:** For corporate events, preserve the null value and derive a separate display period using the filing date when available.

For Accounts and Annual returns, a missing financial year is an actual information problem.

**If unresolved\:** If both the reporting period and usable filing date are unavailable, retain the event in an unassigned section.

**User display\:** No prominent warning for expected null values. The source detail can explain that the financial year is not applicable.

---

## Rule 12 - Incomplete annual returns

**Detection\:** Compare available Annual return records with the reporting window.

**Handling\:** Maintain annual return coverage separately from financial account coverage.

Financial account coverage

# 8 / 9

Financial years represented

Annual return coverage

# 3 / 9

Financial years represented

**If unresolved\:** Do not estimate missing shareholder counts or carry forward an old count as a current value.

**User display\:** “Latest reported shareholder count: 5, as of FY 2022-23. More recent shareholder information is unavailable.”

Missing annual returns in the dataset must not be described as statutory non-compliance.

---

## Rule 13 - Share allotment limitations

**Affected record\:** S1077.

**Detection\:** Identify the available share allotment fields and determine which ownership-related information is absent.

**Handling\:** Report the number of shares allotted and the amount raised as separate factual observations.

The amount raised per allotted share can be calculated when the share count is positive and valid.

**If unresolved\:** Do not infer current paid-up capital, company valuation, investor count or ownership percentages.

**User display\:** “A filing dated 15 February 2019 records an allotment of 15,000 shares, raising ₹45 lakh.”

---

## Rule 14 - Director history

**Detection\:** Identify original directors and subsequent appointment and departure filings.

**Handling\:** Build a recorded director history using names and normalized filing dates.

For this dataset, the last known composition can be inferred from the supplied events, with an explicit qualification.

**If unresolved\:** Flag ambiguous names, departures without a known prior appointment, repeated appointments or uncertain event ordering. Do not invent missing director records.

**User display\:** “The last known directors based on the supplied filings are Meera Joshi and Farah Khan. Current board composition has not been independently verified.”

---

## Rule 15 - Partial operating year

**Detection\:** Compare the incorporation date with the beginning of the first reported financial year.

**Handling\:** Mark the first reporting period as potentially shorter than a full operating year.

**If unresolved\:** Do not annualize financial values without a verified accounting period.

**User display\:** “The first reported financial year began before the company's incorporation. Growth comparisons with the following year may reflect unequal operating periods.”

---

## Rule 16 - Missing effective dates and financial information

**Detection\:** Identify conclusions that require fields not present in the dataset.

**Handling\:** Restrict analysis to available reported facts and supported calculations.

**If unresolved\:** Return the requested information as unavailable rather than generating an inferred conclusion.

**User display\:** Use specific explanations, such as “Cash flow information is unavailable” or “The effective date of this director change is not provided.”

The absence of detailed financial statements means we cannot assess solvency, liquidity, creditworthiness or overall legal compliance.

---

# 6\. Financial calculation specification

All calculations will use canonical, normalized financial values after duplicate detection and revision reconciliation.

A calculated metric should contain its value, calculation status, source references and any applicable warnings.

## 6.1 Revenue growth

Revenue growth measures the percentage change in reported revenue between two consecutive financial years.

$$
\text{Revenue Growth}=
\frac{R_{\text{current}}-R_{\text{previous}}}
{R_{\text{previous}}}\times100
$$

### Example: FY 2022-23

Previous revenue: ₹412.9 lakh
Current revenue: ₹638 lakh

$$
\frac{638-412.9}{412.9}\times100
=54.52\%
$$

### Edge-case rules

| Previous revenue | Current revenue | Result |
|--------|--------|--------|
| ₹100 L | ₹150 L | \+50% growth |
| ₹100 L | ₹80 L | -20% decline |
| ₹100 L | ₹0 | -100% decline |
| ₹0 | ₹100 L | Percentage unavailable; revenue increased from zero |
| ₹0 | ₹0 | Percentage unavailable; revenue remained zero |
| Missing | ₹100 L | Growth unavailable |
| ₹100 L | Missing | Growth unavailable |
| Invalid | ₹100 L | Growth unavailable |
| Conflicting | ₹100 L | Growth unavailable |
| Suspicious | ₹100 L | Calculated with warning |
| Negative | Any value | Flag for review; standard growth unavailable |

Negative revenue is not automatically proof of a source error, but it requires additional accounting context. We should not present conventional growth percentages for such cases.

### Missing previous year

For FY 2021-22, the previous year's accounts are unavailable.

We must not use FY 2019-20 as the previous year and call the result year-on-year growth.

We may provide a separately labeled two-year comparison\:

$$
\frac{412.9-198.3}{198.3}\times100
=108.22\%
$$

User-facing statement\:

“Reported revenue increased by 108.22% between FY 2019-20 and FY 2021-22. Financial information for the intervening year is unavailable.”

---

## 6.2 Profit growth

Profit growth is more complicated than revenue growth because profit can be negative.

When the previous profit is positive and the current profit is non-negative, conventional percentage growth can be calculated.

$$
\text{Profit Growth}=
\frac{P_{\text{current}}-P_{\text{previous}}}
{P_{\text{previous}}}\times100
$$

However, this formula can produce misleading results when the previous profit is negative.

For example, moving from a ₹20 lakh loss to a ₹10 lakh profit would produce -150% using the conventional formula, even though financial performance improved.

### Final profit comparison rules

| Previous profit | Current profit | User-facing interpretation |
|--------|--------|--------|
| ₹20 L | ₹30 L | Profit increased by 50% |
| ₹20 L | ₹10 L | Profit declined by 50% |
| ₹20 L | ₹0 | Profit declined by 100% |
| ₹20 L | -₹10 L | Moved from profit to loss |
| -₹20 L | ₹10 L | Returned to profitability |
| -₹20 L | -₹10 L | Loss reduced by 50% |
| -₹10 L | -₹20 L | Loss increased by 100% |
| -₹20 L | ₹0 | Reached zero reported profit |
| ₹0 | ₹20 L | Moved from zero profit to profitability |
| ₹0 | -₹20 L | Moved from zero profit to loss |
| ₹0 | ₹0 | Profit remained zero |
| Missing | Any value | Comparison unavailable |
| Invalid/conflicting | Any value | Comparison unavailable |

For two negative profit values, calculate the change in loss magnitude\:

$$
\text{Loss Reduction}=
\frac{|P_{\text{previous}}|-|P_{\text{current}}|}
{|P_{\text{previous}}|}\times100
$$

A positive result represents a reduction in losses. A negative result represents an increase in losses.

For transitions between profit and loss, use the absolute monetary change and a meaningful description instead of a potentially confusing growth percentage.

### Interactive calculation example

## Profit comparison simulator

Change the values to test our proposed calculation rules.

Previous profit (₹ lakh)

[Input value unavailable]

Current profit (₹ lakh)

[Input value unavailable]

---

Generated business insight

This approach communicates financial improvement or deterioration without misleading users through negative-base percentages.

---

## 6.3 Profit margin

Profit margin represents reported profit as a percentage of reported revenue.

$$
\text{Profit Margin}=
\frac{\text{Profit}}{\text{Revenue}}\times100
$$

### Example: FY 2024-25

$$
\frac{102.3}{1124.6}\times100=9.10\%
$$

This means that for every ₹100 of reported revenue, the company reported approximately ₹9.10 in profit.

Since the dataset does not specify the exact accounting definition of profit, we should label this metric **reported profit margin**, rather than assuming it is net profit margin or operating profit margin.

### Edge-case rules

| Revenue | Profit | Margin |
|--------|--------|--------|
| ₹100 L | ₹20 L | 20% |
| ₹100 L | -₹20 L | -20% |
| ₹100 L | ₹0 | 0% |
| ₹0 | ₹20 L | Undefined |
| ₹0 | -₹20 L | Undefined |
| ₹0 | ₹0 | Undefined |
| Missing | ₹20 L | Unavailable |
| ₹100 L | Missing | Unavailable |
| Invalid/conflicting | Any value | Unavailable |
| Negative revenue | Any value | Not calculated; review required |

A negative profit margin is valid and represents a reported loss relative to revenue.

A margin greater than 100% should be flagged for investigation rather than automatically rejected, since other income or accounting circumstances could explain it.

## 6.4 Change in profit margin

Profit margin changes should be expressed in **percentage points**, not ordinary percentage growth.

For example\:

| Period | Profit margin |
|--------|--------|
| FY 2021-22 | 7.22% |
| FY 2022-23 | 8.46% |

The margin increased by approximately **1.24 percentage points**\.

This is easier to interpret and avoids confusing changes in percentages with percentage changes.

---

# 7\. Handling uncertainty in calculated metrics

Uncertainty must propagate from source records to derived calculations.

For example, if FY 2023-24 revenue is suspicious, then the following information also requires qualification\:

**S1239 - Suspicious financial record**

FY 2023-24

### Calculation eligibility

| Input state | Calculate metric? | Output status |
|--------|--------|--------|
| Valid | Yes | Calculated |
| Zero | If mathematically defined | Calculated or undefined |
| Missing | No, if required | Unavailable |
| Invalid | No, if required | Invalid dependency |
| Conflicting | No, if required | Unresolved conflict |
| Suspicious | Yes, if mathematically defined | Calculated with warning |
| Superseded | Not in default current analysis | Historical only |
| Duplicate | Use canonical record once | Calculated |

For metrics dependent on suspicious values, our final policy is to retain the mathematical result in the detailed analysis but avoid promoting it as an unqualified headline.

For example\:

Latest reported revenue · FY 2024-25

# ₹11.25 Cr

**Year-on-year comparison requires verification**

The preceding year's revenue is flagged as unusual.

---

Detailed mathematical comparison

Approximately +12,522%

Calculated from the reported values; not a verified measure of business growth.

---

# 8\. Financial-year summary generation

Every financial year should have a structured summary, including years with missing accounts.

## 8.1 Information included per year

| Category | Information |
|--------|--------|
| Identity | Financial year and reporting period |
| Financials | Revenue, profit and profit margin |
| Comparisons | Revenue growth and profit comparison |
| Corporate events | Incorporation, loans, directors, share allotments |
| Annual returns | Shareholder information when available |
| Data quality | Missing values, revisions and anomalies |
| Narrative | Short human-readable summary |
| Evidence | Source filing references |

## 8.2 Narrative generation rules

We will use deterministic sentence templates driven by validated financial metrics and corporate events.

| Condition | Generated insight |
|--------|--------|
| Incorporation record available | Company incorporation was recorded |
| First available profitable year | First reported profitable year in the dataset |
| Revenue increased | Reported revenue increased by X% |
| Revenue decreased | Reported revenue declined by X% |
| Positive profit becomes negative | Company moved from reported profit to loss |
| Negative profit becomes positive | Company returned to reported profitability |
| Previous accounts unavailable | Previous-year comparison is unavailable |
| Revised accounts selected | Financial figures reflect revised accounts |
| Share allotment available | Filing records shares allotted and funds raised |
| Suspicious figures | Reported financial values require verification |
| No records available | No information is available for this period |

We should avoid hardcoded labels such as “expansion phase” or “financial crisis” unless the available information supports that interpretation.

## 8.3 Expected year-wise output for our dataset

These are the expected narrative outputs based on the previous audit. During implementation, the summaries must be generated dynamically rather than stored as predefined company-specific text.

---

# 9\. Structured output specification

The processing engine should return six main groups of information.

**Processed company dataset**

## 9.1 Canonical filing structure

Conceptually, every processed filing should contain the following information.

| Property | Purpose |
|--------|--------|
| Canonical record ID | Unique internal identity |
| Original filing ID | Identifier from source JSON |
| Source references | Original array positions and source identity |
| Filing type | Recognized filing category |
| Original filing date | Unmodified source value |
| Normalized filing date | Validated date representation |
| Reported financial year | Original reporting period |
| Derived display period | Optional period derived from filing date |
| Normalized financial values | Monetary values in INR |
| Record status | Accepted, duplicate, superseded, etc. |
| Value statuses | Valid, missing, invalid, conflicting, etc. |
| Related filings | Revision or possible event relationships |
| Issue references | Associated audit entries |
| Calculation eligibility | Whether and how the record can be used |

The original filing ID alone cannot be used as a unique source reference because S1081 appears twice.

## 9.2 Financial metric structure

Every calculated metric should provide more than just a number.

| Property | Example |
|--------|--------|
| Metric name | Revenue growth |
| Value | 54.52% |
| Status | Calculated |
| Current period | FY 2022-23 |
| Comparison period | FY 2021-22 |
| Source filings | S1204, S1171 |
| Calculation method | Conventional YoY growth |
| Warning | Revised preceding accounts used |
| Display text | Revenue increased by 54.52% |

For unavailable calculations, the numeric value remains null and the status explains why.

We must never return zero as a generic fallback for an unavailable calculation.

---

# 10\. Audit log specification

Every meaningful transformation or unresolved issue should generate a structured audit entry.

## 10.1 Required audit fields

| Field | Description |
|--------|--------|
| Issue ID | Unique audit entry identifier |
| Rule ID | Processing rule that detected the issue |
| Category | Duplicate, normalization, anomaly, conflict, etc. |
| Severity | Information, warning or error |
| Affected records | Original source references |
| Original value | Value before processing |
| Processed value | Result, if applicable |
| Detection reason | Why the issue was identified |
| Action taken | What the engine did |
| Resolution status | Resolved, unresolved or expected |
| Metric impact | Affected calculations |
| User explanation | Human-readable description |

## 10.2 Example audit entries

## Processing audit log

Illustrative interface for the structured audit output.

## 10.3 Severity classification

| Severity | Meaning | Examples |
|--------|--------|--------|
| Information | Safe transformation or resolved issue | Date normalization, resolved duplicate |
| Warning | Usable information with limitations | Missing accounts, suspicious revenue |
| Error | Information cannot be reliably processed | Invalid monetary value, unresolved financial conflict |

An error in a single filing does not necessarily mean the entire dataset is unusable.

We should also distinguish data-quality warnings from business-performance observations. A reported loss is a financial observation, not a data error.

---

# 11\. Rules for financial and legal conclusions

This is particularly important because our target audience includes CAs and lawyers.

The story generation engine must follow strict boundaries.

| Avoid this conclusion | Use this instead |
|--------|--------|
| The company is financially healthy | The latest accounts report positive profit |
| The company is debt-free | Outstanding debt cannot be determined |
| The company failed to file accounts | Accounts are unavailable in the dataset |
| The company committed financial fraud | Reported figures contain an unresolved anomaly |
| The company collapsed in FY 2023-24 | Reported revenue declined substantially and requires verification |
| The company grew by 12,522% | The reported comparison is approximately 12,522%, but the preceding figure is suspicious |
| The company currently has five shareholders | The latest available annual return reports five shareholders |
| The company is legally compliant | Legal compliance cannot be determined |
| The loan caused financial losses | Loan-related filings and reported losses occurred within the observed period |
| New directors caused the recovery | Director changes were recorded before later profitable accounts |
| Current paid-up capital is ₹46 lakh | Incorporation capital and funds raised are reported separately |

**Correlation must never be presented as causation.**

Our product describes what the filings establish. It does not provide financial ratings, legal opinions or unsupported explanations of why business events occurred.

---

# 12\. Empty, invalid and large dataset handling

The processing engine should return a predictable result even when the input is not ideal.

| Input condition | Processing behavior | User-facing result |
|--------|--------|--------|
| Empty filings array | Return empty structured result | No filings available |
| Invalid JSON syntax | Stop parsing | Unable to read the dataset |
| Invalid root structure | Reject dataset | Unsupported dataset structure |
| Missing company name | Process otherwise usable single-company records with identity warning | Company name unavailable |
| One invalid filing | Isolate affected record | Partial results available |
| All filings invalid | Return validation report | No usable filings |
| Unknown filing type | Preserve as unclassified | Unrecognized filing type |
| No financial accounts | Process corporate events | Financial information unavailable |
| Only one financial year | Calculate available metrics | Growth comparison unavailable |
| Very large input | Indexed processing and progressive rendering | Responsive summary and paginated details |

## Large dataset strategy

The engine should use indexed lookups for filing IDs, financial years and event relationships instead of repeatedly scanning the complete dataset.

Duplicate detection and grouping should generally require linear processing time, while chronological sorting will require approximately $O(n\log n)$ time.

For sufficiently large datasets, processing can move into a Web Worker to avoid blocking the user interface.

The application should also establish configurable limits for input size, record count and financial-year range. If a limit is exceeded, it must explicitly explain the limitation rather than silently truncate the dataset.

No backend is required for the initial assignment, but the processing engine should remain independent enough to move to a backend later if necessary.

---

# 13\. Expected processed financial output

Based on our previous dataset audit and the rules defined above, this is the expected canonical financial view.

| Financial year | Revenue (₹ L) | Profit (₹ L) | Margin | Revenue growth |
|--------|--------|--------|--------|--------|
| 2016-17 | 18.40 | -3.10 | -16.85% | N/A |
| 2017-18 | 96.40 | 4.10 | 4.25% | \+423.91%\* |
| 2018-19 | 214.70 | 18.20 | 8.48% | \+122.72% |
| 2019-20 | 198.30 | -22.60 | -11.40% | -7.64% |
| 2020-21 | N/A | N/A | N/A | N/A |
| 2021-22 | 412.90 | 29.80 | 7.22% | N/A |
| 2022-23 | 638.00 | 54.00 | 8.46% | \+54.52% |
| 2023-24 | 8.91 | 0.77 | 8.64%† | -98.60%† |
| 2024-25 | 1124.60 | 102.30 | 9.10% | \+12,522%† |

\* Potentially unequal operating periods. † Calculated from financial information requiring verification.

## Expected financial visualization

## Reported financial performance

Revenue and profit in ₹ lakh

- Revenue
- Profit
Current selection unavailable.

Reported

Loss

Flagged

Unavailable

---

Missing financial years remain gaps. Suspicious values remain visible and are explicitly marked.

## Expected record reconciliation

All 19 original records remain preserved.

The 17 default analytical records include flagged records. Flagging does not automatically exclude a record from the analytical view.

---

# 14\. Testing and acceptance criteria

Before integrating the processing engine with the UI, we should verify its behavior independently.

## Implementation acceptance checklist

of  criteria verified

# %

[Copy testing checklist]

These are acceptance criteria for future implementation, not tests that have already been executed.

---

# 15\. Finalized processing decisions

This table summarizes the policies we will follow during development.

| Problem | Final processing decision |
|--------|--------|
| Original data | Immutable |
| Duplicate filings | Group equivalent records; count once |
| Conflicting IDs | Flag; no arbitrary selection |
| Mixed dates | Normalize explicitly supported formats |
| Mixed monetary units | Convert internally to INR |
| Revised filings | Prefer supported explicit revisions |
| Unresolved financial conflicts | No canonical value selected for affected metrics |
| Missing financial years | Preserve gaps |
| Zero values | Preserve as valid numerical values |
| Invalid values | Isolate and explain |
| Suspicious financial figures | Retain and flag |
| Loan chronology | Preserve independent events; relationship uncertain |
| Unordered filings | Sort separate analytical views |
| Nullable financial years | Type-dependent handling |
| Incomplete annual returns | Show coverage and last reported information |
| Revenue growth | Consecutive-year comparison only |
| Profit growth | Sign-aware comparison |
| Profit margin | Profit divided by positive revenue |
| Dependent metrics | Propagate source uncertainty |
| Business summaries | Deterministic, evidence-based generation |
| Legal and financial conclusions | Restricted to supported facts |
| Audit trail | Mandatory for meaningful transformations |

## Specification assumptions and limitations

The proposed anomaly thresholds are engineering defaults selected for this assignment, not verified industry standards. They should remain configurable.

April-March financial-year grouping is an explicit assumption for this Indian company dataset. The source does not establish separate effective dates or complete accounting periods.

The expected financial outputs in this specification are based on our previous dataset audit; they have not yet been independently verified by an implemented processing engine.

---

# 16\. Definition of done

The data processing engine will be considered complete when it can take the original dataset and independently produce\:

---

## Final engineering philosophy

We are not building a system that tries to make imperfect data perfect.

We are building a system that makes imperfect data **understandable, usable and transparent without compromising its integrity.**

That distinction is especially valuable for FileSure, where users may rely on company information for important business, financial and legal decisions.

Our problem analysis, dataset audit and data processing specification are now complete at the planning level.

**The next stage should be product feature finalization and UI/UX design** - deciding exactly how this processed information will be presented so that a business owner can understand the company within one minute, while a CA or lawyer can investigate the underlying details whenever necessary.

No implementation code is required at this stage.

## Prompt:
12/26/2026, 3:02:27 PM

Now lets work on the design part.

First go through filesure.in and understand its existing design language, colours, typography and the type of users they are targeting.

I dont want our page to look like a typical AI generated dashboard with too many cards, gradients, emojis and unnecessary animations.

It should look like a real production ready corporate intelligence product.

My expectations:
clean and premium light theme, proper visual hierarchy and whitespace ,professional typograp  , meaningful use of colours ,financial information understandable at first glance, year wise company story etc

Suggest 3 different layout approaches and explain their pros and cons. also tell me what information should be visible in the first screen and what can be shown later.

Dont implement anything yet, lets finalise the design first.

## Response:
12/26/2026, 3:02:29 PM · gpt-6-2

> **Searched ⁨filesure.in⁩**
>
> 
>
> Worked for 5s

# FileSure - Product Design &amp; UI/UX Specification

The design direction should be **a corporate intelligence report, not a conventional analytics dashboard.**

We want users to feel that they are reading a carefully structured company profile backed by financial records, rather than interacting with a collection of charts and statistics.

Our design should communicate three qualities: clarity, credibility and transparency.

---

# 1\. Understanding FileSure's existing product

I reviewed the [filesure.in](https://www.filesure.in/?utm_source=chatgpt.com), including its product positioning and interactive company-profile examples.

Its central value proposition is making Indian company filings accessible and useful for business decisions.

FileSure already organizes company information into sections such as Overview, Directors, Documents, Financials, Funding, Charges and Annual Returns. Its existing product emphasizes source-linked information, historical records, financial comparisons and detailed tables. \[[FileSure - Instant Access to Indian Company Compliance and Business Profiles](https://www.filesure.in/?utm_source=chatgpt.com)\]

## What we should learn from FileSure

| Existing product approach | Our design implication |
|--------|--------|
| Company-centric information | Company identity should anchor the page |
| Section-based navigation | Organize content by user intent |
| Financial comparisons | Make reporting periods and units explicit |
| Source-linked values | Allow users to inspect supporting filings |
| Historical records | Preserve original and revised information |
| Business-oriented questions | Explain what the numbers mean |
| Detailed tables | Provide analytical depth when requested |

Our page should feel like an additional **Company Story** feature that could naturally exist inside FileSure's current product.

The website content is accessible, but I haven't verified its exact rendered font family, CSS colour tokens or pixel-level styling. The visual system proposed below is therefore a design recommendation, not a claim about FileSure's exact brand specifications.

# 2\. Understanding the design expectations of our users

Unlike a consumer-facing application, this product will be used by people who value accuracy more than visual entertainment.

| User | What they want immediately | What they may explore later |
|--------|--------|--------|
| Business owner | Revenue, profit, important milestones | Business performance history |
| Chartered accountant | Financial figures and reporting periods | Revisions, calculations, original records |
| Lawyer | Corporate events and recorded dates | Director history, loan filings, evidence |

All three users should be able to use the same page without selecting a separate user mode.

The solution is **progressive disclosure**\: simple information at the surface, detailed evidence underneath.

---

# 3\. Proposed visual design system

## 3.1 Colour palette

I would use a restrained, slightly cool light theme with navy typography and a single primary accent colour.

---

**Semantic colours**

### Colour usage rules

Blue should indicate interaction and navigation. Green and red should communicate financial changes. Amber should indicate uncertain information. Grey should represent neutral or unavailable information.

We should not make every positive financial number green. Most numbers should remain dark navy, with colour reserved for meaningful changes and exceptions.

## 3.2 Typography

My recommendation is **Inter** as the primary font, with tabular numerals for financial figures.

Company heading · 28-32px / Semibold

# Tarangini Packaging Private Limited

---

Financial metric · 28-32px / Semibold

# ₹11.25 Cr

---

Section heading · 20px / Semibold

## Financial performance

---

Body text · 14-16px / Regular

The latest available accounts report the highest revenue and profit in the company's recorded history.

---

Supporting metadata · 12-13px / Regular

FY 2024-25 · Source: Filing S1266

We should use one font family throughout the application. Typography, spacing and alignment should create the visual hierarchy rather than decorative elements.

## 3.3 Spacing and layout

| Design property | Proposed value |
|--------|--------|
| Maximum content width | 1280px |
| Desktop horizontal padding | 32px |
| Mobile horizontal padding | 16px |
| Major section spacing | 32-40px |
| Component spacing | 16-24px |
| Border radius | 6-8px |
| Borders | Subtle 1px |
| Shadows | Minimal or none |
| Mobile touch targets | At least 44px |

We should use horizontal dividers and whitespace to separate sections instead of putting everything inside individual cards.

---

# 4\. Three possible layout approaches

The following are conceptual wireframes using our actual company data. They represent layout directions, not implemented interfaces.

## Approach A - Executive intelligence report

**Design philosophy\:** Financial overview first, company story second, supporting evidence third.

## filesure.

Company intelligence

---

Companies / Company story

# Tarangini Packaging Private Limited

Incorporated 11 July 2016 · Fictional demonstration data

Overview Financials Journey Data quality

---

Latest reported financials · FY 2024-25

Revenue

# ₹11.25 Cr

Profit

# ₹1.02 Cr

Profit margin

# 9.10%

---

The latest accounts report record revenue and profit, following a history of losses and subsequent profitability.

One financial year is missing. Previous-year growth requires verification.

**Financial performance**

FY 2016-25

Revenue · Financial year ending · ₹ lakh

**Company journey**

### Advantages

- Fastest way to understand current reported performance.
- Strong balance between storytelling and financial analysis.
- Familiar structure for all three target users.
- Easy to adapt to mobile screens.
- Important data warnings remain visible from the beginning.

### Disadvantages

- The timeline is not the first thing users encounter.
- Requires careful prioritization of headline information.
- Could resemble a generic dashboard if we add too many KPI cards.

**Best suited for\:** A balanced company intelligence product serving multiple user types.

---

## Approach B - Company story first

**Design philosophy\:** Present the company as a chronological business narrative, with financial information embedded into each year.

## filesure.

Company story

---

Company history · 2016-2025

# Tarangini Packaging Private Limited

Nine financial years of reported performance and corporate milestones.

Latest revenue

## ₹11.25 Cr

Latest profit

## ₹1.02 Cr

---

**The company journey**

Oldest first

Continue company journey

### Advantages

- Directly addresses the assignment's storytelling requirement.
- Highly intuitive for non-technical business owners.
- Financial changes and corporate events appear in context.
- Naturally suited to mobile scrolling.
- More distinctive than a standard dashboard.

### Disadvantages

- Difficult to compare financial performance across multiple years quickly.
- Long histories can require substantial scrolling.
- CAs may prefer a financial table instead.
- Latest information may become less prominent.

**Best suited for\:** A narrative-driven company history feature.

---

## Approach C - Professional research workspace

**Design philosophy\:** A structured company research interface with persistent navigation, financial information and detailed filing analysis.

## filesure.

Company research

---

COMPANY

Overview

## Tarangini Packaging Pvt. Ltd.

2016-2025 · 19 source records

**Financial overview**

Revenue

## ₹11.25 Cr

Profit

## ₹1.02 Cr

---

| FY | Revenue | Profit |
|--------|--------|--------|

**Data quality**

Missing financial accounts

Unusual reported figures

Loan chronology uncertainty

Inspect source records

**Recent recorded events**

---

30 Oct 2025

FY 2024-25 accounts filed

### Advantages

- Feels like an established enterprise research platform.
- Excellent for CAs and lawyers.
- Easy access to source records and specialized information.
- Scales well to companies with hundreds of filings.
- Supports more advanced filtering and investigation.

### Disadvantages

- Higher cognitive load for first-time users.
- More complex responsive navigation.
- Excessive for a dataset containing only 19 records.
- Risks losing the one-minute storytelling objective.

**Best suited for\:** A full corporate due-diligence and research platform.

---

# 5\. Comparing all three approaches

| Evaluation criteria | A: Executive report | B: Story first | C: Workspace |
|--------|--------|--------|--------|
| One-minute understanding | Excellent | Excellent | Moderate |
| Financial comparison | Excellent | Moderate | Excellent |
| Storytelling | Very good | Excellent | Moderate |
| Professional appearance | Excellent | Very good | Excellent |
| Mobile experience | Excellent | Excellent | Moderate |
| CA usability | Excellent | Good | Excellent |
| Lawyer usability | Very good | Good | Excellent |
| Large dataset scalability | Very good | Moderate | Excellent |
| Implementation complexity | Moderate | Low-moderate | High |

## My recommendation: Approach A + Approach B

We should combine the executive report's information hierarchy with the chronological narrative of the story-first approach.

Approach C is attractive from an enterprise perspective, but we should avoid building a miniature version of the entire FileSure platform when the assignment specifically asks us to tell one company's story.

Our product should have\:

**The clarity of an executive report, the flow of a business story and the reliability of a research tool.**

---

# 6\. Recommended final page structure

This will be a continuous, scrollable report with section navigation rather than multiple disconnected pages.

# 7\. What should be visible on the first screen?

The first screen is the most important part of our design. Users should receive meaningful information before interacting with anything.

## Proposed first-screen design

## filesure.

Company story

---

Company intelligence / Overview

# Tarangini Packaging Private Limited

Incorporated 11 July 2016 · FY 2016-17 to 2024-25

Fictional company · 19 source filings

View source

---

## The company at a glance

From its first reported loss in FY 2016-17, Tarangini Packaging moved into profitability, experienced a subsequent setback and later reported its highest revenue and profit in FY 2024-25. Some historical figures require verification.

Latest reported accounts · FY 2024-25

Revenue

# ₹11.25 Cr

Profit

# ₹1.02 Cr

Profit margin

# 9.10%

---

Year-on-year growth requires verification due to unusual FY 2023-24 figures.

Financial coverage: 8 of 9 years

Missing accounts, unusual figures and uncertain loan chronology.

Review details

---

Overview Financial performance Company journey Data quality

Notice that we are not using three separate decorative KPI cards. The financial metrics belong to a single financial summary section.

This makes the page feel more like a professional report.

### Information priority

| Priority | Information | Placement |
|--------|--------|--------|
| P0 | Company name and reporting period | First screen |
| P0 | Short executive summary | First screen |
| P0 | Latest revenue and profit | First screen |
| P0 | Important data limitations | First screen |
| P1 | Profit margin | First screen |
| P1 | Historical financial charts | Immediately below |
| P1 | Year-wise business journey | Main content |
| P2 | Director and shareholder details | Within relevant years |
| P2 | Detailed audit report | Later section |
| P3 | Raw JSON and individual filing details | On demand |

We should not hide critical uncertainty at the bottom of the page. Users need to know immediately if a headline metric or comparison depends on questionable data.

---

# 8\. Designing the financial performance section

We should avoid using pie charts, gauges, financial health scores and unrelated visualizations.

Our data primarily represents changes over time. Therefore, time-series charts and financial tables are the most appropriate.

## Recommended financial chart design

## Financial performance

2016-2025

- Revenue
- Profit
- Margin
Current selection unavailable.

Reported

Flagged

Loss

Unavailable

---

Inspect financial year

Current selection unavailable.

Revenue

Profit

Margin

Interactive design concept - not the implemented product.

### Chart design decisions

Revenue and profit should not share a misleading dual-axis chart. Since their scales are significantly different, we should use a simple metric selector or separate aligned charts.

Missing years should remain visibly empty. Suspicious values should be marked with amber and an explanatory label. Negative profits should extend below the zero baseline.

A financial table should also be available for users who prefer exact figures.

---

# 9\. Designing the year-wise company story

This should be the signature feature of our submission.

Rather than displaying a vertical list of raw filings, we should organize each year around a meaningful business observation.

## Company journey

9 financial years

Financial performance and recorded corporate events, year by year.

---

### 2018-19

**Higher revenue and capital raised**

Revenue

## ₹2.15 Cr

\+122.72% YoY

Profit

## ₹18.2 L

Reported revenue more than doubled. A share allotment filing records ₹45 lakh raised.

15 February 2019 · Share allotment

View supporting filings

### 2019-20

**Revenue decline and reported loss**

Revenue

## ₹1.98 Cr

-7.64% YoY

Profit

## -₹22.6 L

The company moved from reported profit to loss. Two potentially related loan filings have uncertain chronology.

### 2020-21

**Director changes recorded**

Financial accounts unavailable

Arvind Rao's departure and Farah Khan's appointment were recorded on 2 December 2020.

No financial values have been estimated.

### Why this design works

Each year answers four questions: what happened, what the financial performance was, whether any information requires caution, and where the evidence comes from.

We should avoid enclosing every year in a separate large card. A continuous timeline with subtle separators will feel more coherent and editorial.

---

# 10\. Designing data transparency

We should separate data quality from business performance.

A loss is not a data-quality issue. A missing record is not proof of non-compliance. A suspicious figure is not proof of fraud.

The interface should reinforce these distinctions.

## Data quality &amp; methodology

How the original filings were interpreted and prepared for this report.

Source records

# 19

Distinct filings

# 18

Accounts coverage

# 8 / 9

---

- Needs review
- Processing actions
Current selection unavailable.

All original filings remain unchanged and accessible.

We should not introduce a data reliability score such as 85/100. There is no established scoring methodology in our dataset to justify such a number.

Instead, we should show measurable coverage and specific explanations.

---

# 11\. Desktop and mobile design

The mobile version should be deliberately designed, not simply a smaller desktop page.

Desktop

Wide report layout, horizontal metrics and full-width charts.

Mobile

Single-column reading flow with compact financial information.

| Desktop experience | Mobile experience |
|--------|--------|
| Horizontal section navigation | Compact section navigation |
| Three financial metrics in one row | Primary revenue metric with profit and margin below |
| Full financial chart | Responsive chart with fewer axis labels |
| Year and story side by side | Year above each story |
| Detailed financial tables | Compact rows with expandable details |
| Source details in side panel | Source details in full-width sheet |
| Hover and click interactions | Touch and tap interactions |

On mobile, the first viewport may not contain every desktop summary element. Company identity, the short summary, latest revenue and profit, and a concise warning should take priority.

---

# 12\. Important interaction decisions

We should keep interactions purposeful.

| Interaction | Purpose |
|--------|--------|
| Section navigation | Jump directly to relevant information |
| Revenue/profit/margin selector | Change financial perspective |
| Select financial year | Inspect exact figures |
| Expand year details | Reveal corporate events and supporting filings |
| Expand audit entry | Understand what was detected and handled |
| View original filing | Verify source information |
| Filter source records | Investigate specific filing types |
| Show more years | Manage long company histories |

We should avoid unnecessary entrance animations, animated counters, bouncing icons, carousels, auto-playing content and decorative charts.

Subtle hover states and short transitions are sufficient.

---

# 13\. Designing failure and empty states

A production-ready design must remain usable even when the data is incomplete or invalid.

**No company filings available**

There are no records in this dataset to generate a company story.

---

**Unable to process this dataset**

The input does not match the expected filing structure. Review the validation details.

---

**Some information is unavailable**

Usable filings are displayed. Invalid or missing values have been identified in the data quality report.

---

**Extensive company history**

Show a concise overview first, followed by grouped years, filters and paginated source records.

Loading states should use simple skeleton placeholders that match the final content layout.

---

# 14\. What we should deliberately avoid

| Avoid | Prefer |
|--------|--------|
| Too many floating cards | Continuous report sections |
| Purple and blue gradients | Solid, neutral surfaces |
| Huge decorative headings | Professional typography |
| Emojis for financial events | Text labels and restrained icons |
| Financial health scores | Reported financial facts |
| Excessive rounded corners | Subtle rectangular components |
| Charts for every metric | Relevant time-series visualizations |
| Large decorative hero section | Compact company identity |
| Hidden data-quality problems | Contextual warnings |
| Generic AI-generated summaries | Evidence-based business narratives |
| Unnecessary sidebar navigation | Simple section navigation |
| Excessive animations | Responsive, predictable interactions |

---

# 15\. Final design recommendation

I would finalize the following direction\:

PRODUCT CONCEPT

# Company Story

A concise, evidence-backed view of a company's financial and corporate journey.

---

## The one-minute experience

This is our usability target, which should eventually be validated with actual first-time users.

---

## Where we stand

High-fidelity desktop and mobile design

Our next step should be creating a high-fidelity visual mockup of the selected hybrid layout, including the exact section placement, typography, colours, charts and mobile adaptation.

Before implementation, we should also verify FileSure's actual rendered brand styling so that our proposed design feels native to its existing product.

No application code has been written yet.

## Prompt:
12/26/2026, 3:04:48 PM

Lets finalise the complete product spec now based on our discussion.

I want a single page company intelligence dashboard where the user can understand the company within 60 seconds.

Sections i am thinking of:
company identity and overview, a short plain english company summary, important financial metrics, interactive revenue and profit charts, year wise company journey, important corporate events etc For each section define its purpose, content, interactions, data source and empty state.

Also define desktop and mobile layout separately. think about what happens when the company has 1 year of data or 30 years of data.

Keep the scope realistic for this assignment. avoid features which look good but dont actually solve the problem.

Give me the final product requirement specification with acceptance criteria.

## Response:
12/26/2026, 3:04:49 PM · gpt-6-2

# FileSure - Product Requirements Specification (PRD)

# Company Story

An evidence-backed company intelligence dashboard that turns raw corporate filings into an understandable business story.

---

Version

**1.0 - Final specification**

Product type

**Single-page web application**

Target audience

**Business owners, CAs, lawyers**

Primary usability target

**Understand within 60 seconds**

Data source

[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

Design direction

**Premium corporate light theme**

This specification consolidates our problem analysis, dataset audit, data processing rules and UI/UX decisions. It will serve as the reference document throughout implementation.

---

# 1\. Product vision

Company filings contain valuable business information, but understanding them requires time, financial knowledge and manual investigation.

Our product transforms these disconnected records into a structured, chronological and transparent company story.

A first-time user should be able to answer the following questions within 60 seconds\:

- What is this company, and when was it established?
- How much revenue and profit did it last report?
- How has its financial performance changed over time?
- What important corporate events have occurred?
- Which information is missing or requires verification?
- Where can I verify the underlying information?

The product should simplify understanding without oversimplifying facts.

# 2\. Target users and their needs

| User | Primary requirement | Secondary requirement |
|--------|--------|--------|
| Business owner | Understand the company's overall journey and performance | Identify important milestones and limitations |
| Chartered accountant | Accurate financial figures and comparisons | Inspect revisions, units and source records |
| Lawyer | Understand corporate history and recorded events | Verify directors, loan filings and chronology |

We will not create separate dashboards for each user type. A common interface with progressive disclosure will serve all three audiences.

---

# 3\. Product scope

## 3.1 Must-have features - P0

These features are essential for completing the assignment.

| Feature | Purpose |
|--------|--------|
| Company identity | Establish company context |
| Executive summary | Explain the company in plain English |
| Financial metrics | Communicate latest reported performance |
| Interactive financial charts | Visualize historical changes |
| Year-wise company journey | Connect financials and corporate events |
| Important corporate events | Highlight significant recorded milestones |
| Data quality report | Explain detected issues and processing decisions |
| Source filing explorer | Provide evidence and traceability |
| Responsive interface | Support desktop and mobile |
| Robust data processing | Handle empty, invalid and large inputs |

## 3.2 Should-have features - P1

Useful improvements that remain within a realistic assignment scope.

| Feature | Purpose |
|--------|--------|
| Financial table view | Access exact historical values |
| Financial year selection | Inspect specific periods |
| Timeline ordering | Switch between oldest and newest first |
| Filing type filter | Find relevant source documents |
| Original JSON download | Allow independent verification |
| Section navigation | Reduce unnecessary scrolling |

## 3.3 Out of scope

We will deliberately exclude authentication, databases, multi-company comparisons, AI chatbots, financial forecasting, investment recommendations, compliance scores, PDF report generation, live MCA integration and complex administrative panels.

These features would increase development effort without materially improving the core one-minute company understanding experience.

---

# 4\. Information architecture

The product will be a single-page, vertically scrollable report with section-based navigation.

Important data warnings will also appear contextually within the overview, charts and timeline. Users should not have to reach the bottom of the page to discover that a financial comparison is unreliable.

---

# 5\. Detailed functional requirements

## 5.1 Company identity and overview

**Requirement ID\:** FR-01 · Priority P0

**Purpose\:** Immediately establish which company the user is viewing and the scope of available information.

Company intelligence / Company story

# Tarangini Packaging Private Limited

Incorporated 11 July 2016 · FY 2016-17 to 2024-25

19 source filings · Fictional demonstration data

View source filings

| Requirement | Specification |
|--------|--------|
| Content | Company name, incorporation date, reporting period, source record count and fictional data disclaimer |
| Interactions | Navigate to original source filings |
| Data source | Root company property, incorporation filing, processed metadata |
| Empty state | Company name unavailable; incorporation information unavailable |
| Desktop | Full-width compact company header |
| Mobile | Stacked heading and metadata with natural text wrapping |

### Acceptance criteria

- Company information is dynamically derived from the dataset.
- Long company names wrap without breaking the layout.
- Missing incorporation dates are not replaced with the earliest filing date.
- The fictional nature of the dataset is clearly communicated.
- No unsupported company status, CIN, industry or registration information is displayed.

---

## 5.2 Executive company summary

**Requirement ID\:** FR-02 · Priority P0

**Purpose\:** Explain the company's overall journey without requiring the user to interpret financial charts.

## The company at a glance

Tarangini Packaging was incorporated in 2016 and moved from its first reported loss to profitability. Following a later loss, available accounts again show positive profit. Its latest accounts report the highest revenue and profit in the supplied history.

One financial year is missing, and unusual FY 2023-24 figures limit some growth comparisons.

| Requirement | Specification |
|--------|--------|
| Content | Incorporation, major financial transitions, latest performance and important limitations |
| Length | Approximately 50-80 words |
| Interactions | Links to relevant financial, timeline and data quality sections |
| Data source | Processed financial-year summaries and corporate events |
| Generation | Deterministic, rule-based sentence templates |
| Empty state | Insufficient information to generate a company summary |

### Summary generation priority

The summary should select the most meaningful available observations: establishment, first reported profitability, major financial transitions, latest performance and material data limitations.

It should not attempt to mention every filing.

### Acceptance criteria

- Summary is understandable without accounting knowledge.
- Every factual statement can be traced to source records.
- Summary changes dynamically when input data changes.
- Missing years and suspicious figures are appropriately qualified.
- No unsupported causal, legal or financial-health conclusions are generated.
- A one-year dataset produces a short factual summary rather than an invented historical journey.

---

## 5.3 Important financial metrics

**Requirement ID\:** FR-03 · Priority P0

**Purpose\:** Communicate the latest available financial performance at a glance.

Latest reported accounts · FY 2024-25

Revenue

# ₹11.25 Cr

Profit

# ₹1.02 Cr

Profit margin

# 9.10%

---

Previous-year comparison requires verification

FY 2023-24 contains unusually low reported financial figures.

Source: S1266 · Filed 30 October 2025

| Requirement | Specification |
|--------|--------|
| Content | Revenue, profit, reported profit margin, reporting year and source |
| Secondary information | Revenue growth and profit comparison when meaningful |
| Interactions | Inspect source filing and calculation details |
| Data source | Latest reconciled Accounts period |
| Empty state | Financial information unavailable |
| Invalid metric | Display reason instead of a numerical fallback |

### Metric selection rules

The metrics must belong to the same financial year. We must not combine revenue from one year with profit from another.

If the latest reporting period contains invalid or conflicting information, show that limitation. Earlier usable figures may be displayed separately with their actual reporting year.

Growth percentages dependent on suspicious values should not be promoted as headline indicators.

### Acceptance criteria

- Monetary values use consistent Indian currency formatting.
- Explicit zero is displayed as ₹0.
- Missing, invalid and conflicting values remain distinguishable.
- Negative profit is clearly represented as a loss.
- Profit margin is unavailable when revenue is zero.
- Growth is unavailable when the preceding financial year is missing.
- The latest reporting period is always visible.
- Revised accounts are used according to the data processing specification.

---

## 5.4 Interactive financial performance

**Requirement ID\:** FR-04 · Priority P0

**Purpose\:** Help users understand financial trends, compare reporting periods and identify unusual changes.

## Financial performance

- Chart
- Table
Current selection unavailable.

Interactive product concept illustrating the intended chart and table behavior.

| Requirement | Specification |
|--------|--------|
| Default view | Revenue bar chart |
| Available metrics | Revenue, profit and reported profit margin |
| Chart type | Single-scale bar charts with appropriate zero baselines |
| Interactions | Metric switching, year selection, hover/tap details |
| Additional view | Exact-value financial table |
| Data source | Processed financial-year series |
| Empty state | No financial accounts available to visualize |
| Single-year state | Show one reported value and explain that trends are unavailable |

### Chart behavior

The chart should maintain a consistent financial-year axis when switching metrics.

Missing years must appear as gaps, not zero-height financial values. Explicit zero values should have a distinguishable zero marker. Negative profit must extend below the baseline.

Suspicious figures should remain visible with a warning indicator. Conflicting or invalid values must not be plotted as verified amounts.

### Acceptance criteria

- Revenue, profit and margin can be switched without reloading.
- Exact values are accessible on both mouse and touch devices.
- FY 2020-21 appears as unavailable.
- FY 2023-24 remains visible and flagged.
- Revised FY 2021-22 values are displayed.
- Chart units are consistent within each view.
- The chart does not rely exclusively on colour to communicate status.
- Users can inspect all available reporting periods.
- No dual-axis visualization creates misleading comparisons.

---

## 5.5 Year-wise company journey

**Requirement ID\:** FR-05 · Priority P0

**Purpose\:** Transform individual financial filings and corporate records into a coherent chronological business story.

This is the central feature of our assignment.

## Company journey

9 financial years

- Oldest first
- Newest first
Current selection unavailable.

---

| Requirement | Specification |
|--------|--------|
| Content | Financial year, narrative headline, revenue, profit, meaningful comparisons, corporate events and limitations |
| Default ordering | Oldest to newest |
| Interactions | Change ordering, expand supporting records, navigate to source |
| Data source | Financial-year summaries and grouped corporate events |
| Empty state | No available reporting periods or dated events |
| Missing accounts | Display available corporate events without financial estimates |

### Timeline grouping

Financial accounts belong to their reported financial year, even if they were filed later.

Corporate events belong to a display period derived from their recorded filing date. Their effective dates must not be assumed.

### Acceptance criteria

- Every reporting year within the defined range is represented.
- Missing financial years are not skipped.
- Duplicate records do not create repeated business events.
- Revised filings do not create duplicate annual performance summaries.
- Corporate events remain visible when accounts are unavailable.
- Narrative headlines are dynamically generated.
- Every year provides access to supporting records.
- Long histories can be explored without rendering an excessively long page initially.

---

## 5.6 Important corporate events

**Requirement ID\:** FR-06 · Priority P0

**Purpose\:** Allow users to quickly identify significant non-financial milestones without reading the complete annual story.

## Corporate milestones

Significant events recorded in the supplied filings.

Dates represent recorded filing dates, not independently verified effective dates.

| Requirement | Specification |
|--------|--------|
| Content | Incorporation, share allotments, loan-related filings and director changes |
| Interactions | Filter by event type when useful; inspect source |
| Data source | Normalized corporate-event records |
| Empty state | No corporate events available |
| Ordering | Recorded filing date |

### Avoiding repetition

The year-wise journey explains events in context. The milestones section provides a compact index of significant corporate activity.

It should not repeat the complete financial narrative or create separate full dashboards for directors, funding and loans.

On desktop, it may sit beside the company journey. On mobile, it will appear below the journey as a compact section.

### Acceptance criteria

- All supported corporate-event types are represented.
- Same-day director changes may be grouped while preserving both records.
- Events are chronologically ordered.
- Uncertain loan relationships remain explicitly qualified.
- No outstanding debt or current ownership is inferred.
- Each event links to its source evidence.

---

## 5.7 Data quality and transparency

**Requirement ID\:** FR-07 · Priority P0

**Purpose\:** Build trust by explaining what was detected, what was safely resolved and what remains uncertain.

## Data quality &amp; methodology

Source records

# 19

Distinct filings

# 18

Accounts coverage

# 8 / 9

---

- Needs review
- Processing actions
Current selection unavailable.

All original source records remain unchanged.

| Requirement | Specification |
|--------|--------|
| Content | Coverage, detected issues, processing actions, unresolved limitations |
| Categories | Needs review and processing actions |
| Interactions | Expand issue details, inspect affected records |
| Data source | Structured processing audit log |
| Empty state | No data quality issues detected by the implemented checks |
| Invalid dataset state | Display validation errors and available recovery options |

Each audit entry should explain the affected source, original information, detection reason, action taken, resolution status and impact on the output.

### Acceptance criteria

- Every meaningful processing transformation is documented.
- Unresolved anomalies are distinguishable from resolved issues.
- Missing information is not described as legal non-compliance.
- Financial losses are not classified as data-quality errors.
- Users can access the original records associated with an issue.
- No arbitrary reliability or financial-health score is introduced.
- Audit information is generated dynamically by the processing engine.

---

## 5.8 Original source filing explorer

**Requirement ID\:** FR-08 · Priority P0

**Purpose\:** Allow professional users to independently verify the evidence behind the company story.

## Source filings

19 original records · Illustrative explorer

[Input placeholder: Search filing ID, year or type] (Current value unavailable.)

Current selection unavailable.

| Filing | Period | Status |
|--------|--------|--------|

---

[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

| Requirement | Specification |
|--------|--------|
| Content | Filing ID, type, original date, financial year and processing status |
| Interactions | Search, filter, paginate, inspect original record |
| Record details | Original fields, normalized fields, processing actions and related issues |
| Data source | Immutable raw dataset and processing metadata |
| Empty state | No source filings available |
| Search empty state | No matching filings; clear filters |

### Acceptance criteria

- All 19 original records remain accessible.
- Duplicate and superseded records are not hidden from the source explorer.
- Records with identical filing IDs have distinct internal identities.
- Original values are distinguishable from normalized values.
- Searching and filtering do not modify the dataset.
- Source details are accessible from financial metrics, timeline entries and audit issues.
- The original dataset is available for independent inspection.

---

# 6\. Desktop layout specification

The desktop design will use a centered report layout with a maximum width of approximately 1280px.

Conceptual desktop wireframe showing the recommended visual hierarchy.

## Desktop structure

| Area | Layout |
|--------|--------|
| Header | Minimal brand and product identity |
| Company overview | Full-width |
| Navigation | Sticky horizontal section links |
| Executive summary | Full-width, readable text measure |
| Financial metrics | Three columns within one unified section |
| Data warning | Compact contextual notice |
| Financial chart | Full-width |
| Journey and milestones | Approximately 65:35 split |
| Data quality | Full-width |
| Source explorer | Full-width table |
| Filing details | Right-side detail panel |

### First viewport priorities

On a typical 1440 × 900 desktop viewport, the user should see company identity, executive summary, latest financial metrics, material data warnings and the beginning of financial performance.

There should be no large decorative hero section occupying the first screen.

---

# 7\. Mobile layout specification

Mobile should prioritize readability and one-handed interaction rather than reproducing the desktop layout at a smaller scale.

Mobile - overview

Mobile - financials &amp; story

## Mobile-specific requirements

| Component | Mobile behavior |
|--------|--------|
| Company name | Wrap naturally across lines |
| Navigation | Compact horizontally scrollable section links |
| Summary | Full-width readable paragraph |
| Financial metrics | Revenue prominent; profit and margin below |
| Charts | Responsive width and simplified axis labels |
| Chart details | Tap selection instead of hover dependency |
| Company journey | Single-column chronological timeline |
| Corporate milestones | Below the journey |
| Financial tables | Compact rows or controlled horizontal scrolling |
| Filing details | Full-width dialog or bottom sheet |
| Audit report | Expandable vertical rows |

### Responsive breakpoints

| Screen width | Layout |
|--------|--------|
| Below 640px | Mobile, single column |
| 640-1023px | Tablet, flexible stacked sections |
| 1024px and above | Desktop report layout |

These are proposed implementation breakpoints. They should be adjusted if actual content testing reveals layout problems.

### Mobile acceptance criteria

- No page-level horizontal overflow at 320px width.
- All essential information is accessible without hover.
- Interactive touch targets are at least 44 × 44 CSS pixels.
- Financial values remain legible without zooming.
- Sticky navigation does not obscure content.
- No functionality is removed solely because the device is mobile.

---

# 8\. Scalability across different company histories

The interface must be driven by the dataset rather than assuming exactly nine financial years.

## Adaptive company history

- 1 year
- 9 years
- 30 years
Current selection unavailable.

## 8.1 One year of data

The product should still be meaningful even without historical comparisons.

| Section | Behavior |
|--------|--------|
| Summary | Describe available reported performance and events |
| Metrics | Show latest revenue, profit and margin |
| Growth | Unavailable |
| Chart | Single reported year |
| Journey | Single financial-year entry |
| Corporate events | Display available events |
| Data quality | Do not invent missing historical years |

The interface should not show an empty historical chart or imply growth based on a single observation.

## 8.2 Two to ten years of data

This is the normal experience and includes our assignment dataset.

Display all financial years in the chart, maintain gaps and provide a continuous company journey. Supporting details remain collapsed by default.

## 8.3 More than ten years of data

For a company with 30 years of filings, showing everything at once would undermine the 60-second objective.

| Component | Scaling strategy |
|--------|--------|
| Executive summary | Remains 50-80 words |
| Latest metrics | Unchanged |
| Financial chart | Latest 10 years by default; full-history and range selection |
| Financial table | Paginated |
| Company journey | Grouped into manageable year ranges |
| Milestones | Compact overview with access to all events |
| Audit report | Group recurring issues by category |
| Source filings | Search, filter and pagination |

For the complete 30-year chart, the application may reduce axis label frequency but must not silently remove financial observations.

### Important coverage rule

A company with one year of available records does not automatically have 29 missing years.

The expected reporting window must be based on supported reporting-period information. Years outside that window should not be classified as missing without evidence.

---

# 9\. Data processing integration

The product will follow the previously finalized data processing specification.

**Immutable raw filings.json**

Original values, records and source order

**Independent processing engine**

Validation · Normalization · Deduplication · Revision reconciliation · Anomaly detection · Calculations

**Company Story interface**

Presentation and interaction only

### Integration requirements

The UI must consume processed data rather than directly interpreting raw financial records.

All calculations, record reconciliation, issue detection and narrative generation belong to the processing layer.

The UI is responsible for formatting, layout, interaction state and communicating the statuses supplied by the engine.

## Expected handling of our actual dataset

| Source issue | Expected product behavior |
|--------|--------|
| Duplicate S1081 | Count once in financial analysis; retain both originals |
| Mixed monetary units | Consistent normalized financial comparisons |
| Mixed date formats | Consistent chronological display |
| Revised S1171 | Use revised FY 2021-22 financials |
| Missing FY 2020-21 | Visible gap and unavailable financial values |
| Suspicious S1239 | Original figures retained and flagged |
| Loan chronology | Both events shown without unsupported debt conclusions |
| Missing annual returns | Show last reported shareholder information with its period |
| Null event financial years | Group using recorded filing dates |
| Unordered source records | Sorted analytical views |

---

# 10\. Application states and error handling

The application should have explicitly designed states rather than relying on generic error messages.

**Loading company information**

---

**No filings available**

The dataset contains no records from which to generate a company story.

---

**Unable to process the dataset**

The input does not match the expected filing structure.

---

**Partial information available**

Usable records are displayed. Review the data quality report for affected information.

---

**Unable to load company information**

The dataset could not be retrieved. Provide a retry action when network loading is used.

| Condition | Expected behavior |
|--------|--------|
| Empty filings array | Show company identity if available and meaningful empty state |
| Invalid JSON | Show dataset parsing error |
| Invalid root schema | Explain unsupported structure |
| Some invalid records | Display valid information and warnings |
| All records invalid | Display validation report without misleading metrics |
| No financial accounts | Show corporate history and financial empty state |
| No corporate events | Show financial history normally |
| Unknown filing type | Preserve record as unclassified |
| Search returns no results | Show clear-filter option |
| Input exceeds supported limits | Explain the limit without silent truncation |

For the deployed assignment, I recommend bundling an unchanged copy of the original JSON with the application. This avoids making the primary experience dependent on an external API or cross-origin network request.

---

# 11\. Visual design requirements

## Design tokens

| Property | Specification |
|--------|--------|
| Font | Inter, system sans-serif fallback |
| Company heading | 28-32px desktop; 24-28px mobile |
| Section heading | 20-22px |
| Financial values | 28-32px |
| Body text | 14-16px |
| Supporting text | 12-13px |
| Border radius | 6-8px |
| Spacing system | Multiples of 4px and 8px |
| Desktop padding | 32px |
| Mobile padding | 16px |
| Shadows | Minimal |
| Animations | Short functional transitions only |

The proposed colours and typography are our selected design direction, not verified official FileSure brand tokens.

### Design principles

Use whitespace and typography to establish hierarchy. Reserve colours for interactions, financial changes and data uncertainty. Keep financial information visually dominant without turning every value into a separate card.

The product should resemble a professional company research report, not an AI-generated SaaS dashboard.

---

# 12\. Non-functional requirements

## 12.1 Performance

| Requirement | Target |
|--------|--------|
| Largest Contentful Paint | ≤ 2.5 seconds under representative mobile test conditions |
| Interaction to Next Paint | ≤ 200ms target |
| Cumulative Layout Shift | ≤ 0.1 |
| Processing | Avoid blocking the main thread for large datasets |
| Rendering | Paginate or progressively render extensive records |
| Network dependency | Core report works with bundled dataset |

These are performance targets to measure during testing, not guarantees before implementation.

## 12.2 Accessibility

Target WCAG 2.2 AA for applicable components.

The application should support keyboard navigation, visible focus indicators, semantic headings, labelled controls, accessible dialogs, sufficient colour contrast and reduced-motion preferences.

Charts must have an accessible textual or tabular alternative. Warnings, losses and missing values must not be distinguished solely by colour.

## 12.3 Reliability and maintainability

The same input should produce equivalent analytical output. The processing engine should be independently testable, with reusable UI components and strongly typed data contracts.

Invalid data should not cause uncaught exceptions or break the entire page.

## 12.4 Security

Treat all filing content as untrusted input. Render strings safely, avoid injecting raw HTML, validate input structure and impose configurable processing limits.

The assignment does not require authentication, API keys, personal data collection or a backend.

---

# 13\. Recommended technical architecture

For this assignment, a lightweight frontend application is sufficient.

| Technology | Purpose |
|--------|--------|
| React | Component-based interface |
| TypeScript | Data contracts and type safety |
| Vite | Development and production build |
| Tailwind CSS | Responsive design and styling |
| Recharts | Financial charts |
| Zod | Input schema validation |
| Lucide | Consistent professional icons |
| Vitest | Processing and calculation tests |
| React Testing Library | Component behavior tests |
| Vercel | Free static deployment |

## Logical application modules

No global state management library is necessary initially. React state and derived values should be sufficient for the limited interaction complexity.

No LLM is required because deterministic summaries are more predictable, testable and traceable for this use case.

---

# 14\. User interaction specification

Every interaction must solve a meaningful user problem.

| Interaction | Expected result |
|--------|--------|
| Click section navigation | Scroll to the relevant section |
| Switch financial metric | Update chart and selected-year information |
| Hover or tap chart value | Show exact value and applicable status |
| Switch chart/table | Present the same financial data differently |
| Select financial range | Display selected reporting periods |
| Change timeline ordering | Reorder year summaries |
| Expand year details | Reveal events, warnings and supporting filings |
| Expand audit issue | Explain detection, handling and impact |
| Click source reference | Open the corresponding original record |
| Search filings | Find matching records |
| Filter filing type | Narrow the source explorer |
| Paginate records | Navigate extensive source histories |

All interactions should remain within the single-page experience. No unnecessary page transitions or multi-step navigation flows are needed.

---

# 15\. Complete acceptance criteria

The following checklist will be used to evaluate the finished application.

## Product acceptance checklist

of  criteria verified

# %

[Copy acceptance checklist]

These criteria are pending implementation and testing.

---

# 16\. Measuring the 60-second experience

The one-minute requirement should be evaluated through usability testing, not simply assumed from the page design.

## Usability test

Give the application to at least three first-time users without instructions. After 60 seconds, ask them the following questions.

| Question | Expected understanding |
|--------|--------|
| When was the company established? | 2016 |
| What is its latest reported revenue? | Approximately ₹11.25 crore |
| Is its latest reported profit positive or negative? | Positive |
| Was the company profitable throughout its history? | No |
| Is any financial information missing? | FY 2020-21 |
| Why should recent growth be interpreted carefully? | Unusual FY 2023-24 figures |
| Can the original filings be inspected? | Yes |

A reasonable initial success target is that each user answers at least six of the seven questions correctly within the test experience.

This is a proposed usability acceptance threshold for the assignment, not a validated industry benchmark.

---

# 17\. Implementation roadmap

We should implement the product in a logical sequence rather than developing the entire UI and processing logic simultaneously.

1. **Project foundation**
   
   Configure React, TypeScript, Vite, styling, dependencies and the immutable dataset.
2. **Data processing engine**
   
   Implement validation, normalization, duplicate handling, revision reconciliation and audit generation.
3. **Financial analytics and narrative generation**
   
   Implement financial calculations, anomaly propagation, corporate-event grouping and year-wise summaries.
4. **Core UI foundation**
   
   Establish design tokens, responsive layout, company header, navigation, summary and financial metrics.
5. **Financial visualization**
   
   Build interactive charts, exact-value tables and reporting-period selection.
6. **Company story and milestones**
   
   Build chronological summaries, event presentation and source references.
7. **Transparency and source explorer**
   
   Implement audit details, original record inspection, search and filtering.
8. **Robustness and responsive testing**
   
   Test empty, invalid, conflicting, single-year and large datasets.
9. **Final polish and deployment**
   
   Verify usability, accessibility, performance, documentation and public hosting.

---

# 18\. Final deliverables

| Deliverable | Description |
|--------|--------|
| Live application | Publicly accessible deployed company intelligence page |
| GitHub repository | Complete, organized source code |
| README | Setup instructions, architecture and design decisions |
| Original dataset | Unmodified supplied JSON |
| Data processing engine | Independent, reusable processing logic |
| Test suite | Financial, validation and reconciliation tests |
| Data quality report | Dynamically generated within the application |

The README should particularly explain why we retained suspicious values, how duplicates and revisions were handled, how missing values differ from zero, and what limitations remain.

---

# 19\. Final product decisions

FINAL PRODUCT DIRECTION

# Company Story

Understand the company. Explore its journey. Verify the evidence.

---

## Planning status

---

**Technical architecture and folder structure**

The product scope is now finalized at the specification level. The numerical examples are based on our previous audit, and the visual concepts are not implemented or tested interfaces. Exact FileSure brand styling, usability targets and performance targets still require verification.

**Our differentiating feature should not be the number of features we build. It should be how effectively we turn imperfect corporate data into a clear, credible and evidence-backed business story.**

The next step is to finalize the technical architecture, folder structure, component responsibilities and data contracts before writing implementation code.

## Prompt:
12/26/2026, 3:10:37 PM

Now lets decide the technical architecture.

I am thinking of using React with Typescript, Vite, Tailwind CSS and Recharts. since its a static dataset i dont think we need a backend or database, but tell me if there is any genuine requirement for it.

Requirements:

- modular and readable code ,separate data processing and UI logic, reusable components, proper types instead of using any everywhere, deterministic financial calculations, easy to test and maintain ,lightweight dependencies ,easy deployment on a free hosting platform

Give me the folder structure, component hierarchy, data flow and responsibilities of each module.

Also explain why we are choosing this stack and what alternatives we are avoiding.

Dont generate the entire codebase at once. we will build it phase wise.

## Response:
12/26/2026, 3:10:38 PM · gpt-6-2

# FileSure - Technical Architecture Specification

**Product\:** Company Story
**Architecture\:** Client-side, modular, data-driven single-page application
**Version\:** 1.0

Our technical architecture should follow the same philosophy as our product design: simple where possible, structured where necessary.

The main engineering challenge is not building the dashboard. It is transforming imperfect financial data into reliable, structured information while maintaining complete source traceability.

---

## 1\. Final technology stack

| Technology | Responsibility | Why we are choosing it |
|--------|--------|--------|
| React | User interface | Reusable components and predictable rendering |
| TypeScript | Type safety | Reliable data contracts and fewer runtime errors |
| Vite | Build tooling | Fast development and lightweight production builds |
| Tailwind CSS | Styling | Consistent design system and responsive layouts |
| Recharts | Financial visualization | React-native charts with responsive containers |
| Zod | Runtime validation | Validate external JSON before processing |
| Lucide React | Icons | Consistent, professional iconography |
| Vitest | Unit testing | Fast testing with native Vite integration |
| React Testing Library | UI testing | Test actual user interactions |
| ESLint + Prettier | Code quality | Consistent and maintainable code |
| Vercel | Deployment | Simple static hosting and GitHub integration |

### Do we need a backend?

**No. A backend is not genuinely required for this assignment.**

Our dataset is static, financial calculations are deterministic, and the application does not require authentication, persistent user data or server-side operations.

| Requirement | Backend needed? |
|--------|--------|
| Loading JSON | No |
| Data validation | No |
| Financial calculations | No |
| Duplicate detection | No |
| Anomaly detection | No |
| Company summary generation | No |
| Interactive charts | No |
| Searching and filtering | No |
| Source filing inspection | No |
| Processing 30 years of company history | No, for ordinary filing volumes |

A backend would become useful if we introduced live MCA integrations, confidential company documents, millions of records, authenticated users or persistent reports.

None of these are currently within our scope.

### Do we need a database?

No. The original JSON is our source of truth. The processed dataset can remain in browser memory throughout the session.

Adding MongoDB, PostgreSQL or Firebase would introduce unnecessary infrastructure and maintenance.

---

# 2\. High-level system architecture

**Raw dataset**

Original filings.json - unchanged

**Data ingestion layer**

Loading · JSON parsing · Runtime schema validation

### Data processing layer

### Analytics &amp; narrative layer

**Processed company report**

Single typed data contract with source references and audit log

### React presentation layer

Everything runs client-side. No backend, database or external AI service.

The architecture follows **unidirectional data flow**\. Raw data flows through processing and analytics before reaching the UI. User interactions do not modify the original dataset.

---

# 3\. Final folder structure

We will use a lightweight, feature-based architecture with an independent domain layer.

```text
filesure-company-story/
│
├── public/
│   ├── data/
│   │   └── filings.json
│   └── favicon.svg
│
├── src/
│   │
│   ├── app/
│   │   ├── App.tsx
│   │   └── CompanyStoryPage.tsx
│   │
│   ├── domain/
│   │   │
│   │   ├── types/
│   │   │   ├── filing.types.ts
│   │   │   ├── financial.types.ts
│   │   │   ├── company.types.ts
│   │   │   ├── audit.types.ts
│   │   │   └── report.types.ts
│   │   │
│   │   ├── validation/
│   │   │   ├── filing.schema.ts
│   │   │   ├── dataset.schema.ts
│   │   │   └── validateDataset.ts
│   │   │
│   │   ├── processing/
│   │   │   ├── normalizeDates.ts
│   │   │   ├── normalizeAmounts.ts
│   │   │   ├── normalizeFilings.ts
│   │   │   ├── deduplicateFilings.ts
│   │   │   ├── reconcileAccounts.ts
│   │   │   ├── detectAnomalies.ts
│   │   │   ├── buildFinancialYears.ts
│   │   │   └── processDataset.ts
│   │   │
│   │   ├── analytics/
│   │   │   ├── financialCalculations.ts
│   │   │   ├── buildFinancialSeries.ts
│   │   │   ├── buildCorporateEvents.ts
│   │   │   ├── buildYearSummaries.ts
│   │   │   └── buildCompanyProfile.ts
│   │   │
│   │   ├── narrative/
│   │   │   ├── generateCompanySummary.ts
│   │   │   └── generateYearNarrative.ts
│   │   │
│   │   ├── audit/
│   │   │   └── buildAuditReport.ts
│   │   │
│   │   └── config/
│   │       └── processingRules.ts
│   │
│   ├── services/
│   │   └── loadDataset.ts
│   │
│   ├── features/
│   │   │
│   │   ├── overview/
│   │   │   ├── CompanyHeader.tsx
│   │   │   ├── ExecutiveSummary.tsx
│   │   │   └── FinancialMetrics.tsx
│   │   │
│   │   ├── financials/
│   │   │   ├── FinancialSection.tsx
│   │   │   ├── FinancialChart.tsx
│   │   │   ├── FinancialTable.tsx
│   │   │   ├── ChartControls.tsx
│   │   │   └── FinancialYearDetails.tsx
│   │   │
│   │   ├── journey/
│   │   │   ├── CompanyJourney.tsx
│   │   │   ├── YearTimelineItem.tsx
│   │   │   └── CorporateMilestones.tsx
│   │   │
│   │   ├── data-quality/
│   │   │   ├── DataQualitySection.tsx
│   │   │   ├── CoverageSummary.tsx
│   │   │   └── AuditIssueItem.tsx
│   │   │
│   │   └── source-filings/
│   │       ├── SourceFilingsSection.tsx
│   │       ├── FilingTable.tsx
│   │       ├── FilingFilters.tsx
│   │       └── FilingDetails.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppHeader.tsx
│   │   │   ├── PageContainer.tsx
│   │   │   ├── SectionNavigation.tsx
│   │   │   └── AppFooter.tsx
│   │   │
│   │   └── ui/
│   │       ├── SectionHeading.tsx
│   │       ├── MetricValue.tsx
│   │       ├── StatusLabel.tsx
│   │       ├── DataNotice.tsx
│   │       ├── EmptyState.tsx
│   │       ├── ErrorState.tsx
│   │       ├── LoadingSkeleton.tsx
│   │       ├── Accordion.tsx
│   │       ├── Pagination.tsx
│   │       ├── Dialog.tsx
│   │       └── SourceLink.tsx
│   │
│   ├── hooks/
│   │   ├── useCompanyReport.ts
│   │   └── usePagination.ts
│   │
│   ├── utils/
│   │   ├── formatCurrency.ts
│   │   ├── formatDate.ts
│   │   └── formatPercentage.ts
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   └── main.tsx
│
├── tests/
│   ├── fixtures/
│   │   ├── empty.json
│   │   ├── invalid.json
│   │   ├── single-year.json
│   │   ├── conflicting.json
│   │   └── generateLargeDataset.ts
│   │
│   ├── unit/
│   │   ├── validation.test.ts
│   │   ├── normalization.test.ts
│   │   ├── deduplication.test.ts
│   │   ├── reconciliation.test.ts
│   │   ├── anomalies.test.ts
│   │   └── calculations.test.ts
│   │
│   ├── integration/
│   │   └── processDataset.test.ts
│   │
│   └── components/
│       ├── FinancialMetrics.test.tsx
│       └── FinancialSection.test.tsx
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
├── .prettierrc
├── .gitignore
└── README.md
```

This is our intended structure, not a requirement to create every file immediately. Small related functions can remain together until their complexity justifies separation. We should not create empty abstractions simply to make the project appear larger.

---

# 4\. Architecture layers and responsibilities

## 4.1 Data source and ingestion layer

**Location\:** `public/data/` and `src/services/`

| File | Responsibility |
|--------|--------|
| `filings.json` | Preserve the exact original dataset |
| `loadDataset.ts` | Load JSON and handle loading or parsing failures |

The dataset will be bundled with the deployed application instead of fetched directly from FileSure's external server on every visit.

This avoids external availability and CORS problems.

The loader should return untrusted data typed as `unknown`\. Only after runtime validation should the application treat it as structured filing data.

**Important\:** TypeScript alone cannot guarantee that an external JSON file contains valid values.

## 4.2 Type system

**Location\:** `src/domain/types/`

We will define different types for different stages of processing rather than using a single interface throughout the application.

### Important domain types

| Type | Purpose |
|--------|--------|
| `RawDataset` | Original input structure |
| `FilingType` | Supported filing categories |
| `NormalizedFiling` | Standardized filing representation |
| `SourceReference` | Unique reference to an original record |
| `FinancialValue` | Financial amount with validity information |
| `FinancialYearData` | Annual revenue, profit and calculated metrics |
| `CorporateEvent` | Structured corporate milestone |
| `YearSummary` | Financial and narrative information for a year |
| `AuditIssue` | Detected issue and processing decision |
| `CompanyProfile` | Company identity and metadata |
| `CompanyReport` | Final report consumed by React |

We will use discriminated unions for filing types so that an Accounts filing has financial fields, while a Director joined filing has director-specific fields.

This is safer than creating one large interface containing dozens of optional properties.

### Financial value states

A simple `number | null` is not sufficient because it cannot explain why a value is unavailable.

| State | Meaning | Example |
|--------|--------|--------|
| Valid | Usable reported value | ₹96.4 lakh |
| Valid zero | Explicitly reported zero | ₹0 |
| Missing | Value or record unavailable | FY 2020-21 |
| Invalid | Cannot be interpreted safely | Unsupported monetary unit |
| Conflicting | Multiple unresolved values | Contradictory accounts |
| Flagged | Usable reported value requiring caution | FY 2023-24 |

Zero is a valid numerical value, not an error state. Flagged values retain their reported amount but carry uncertainty metadata.

We will avoid `any` and unsafe type assertions. Unknown input will be narrowed through validation and type guards.

---

## 4.3 Validation layer

**Location\:** `src/domain/validation/`

This layer determines whether the input can be safely interpreted.

| Module | Responsibility |
|--------|--------|
| `dataset.schema.ts` | Validate root structure and required properties |
| `filing.schema.ts` | Define common and filing-specific schemas |
| `validateDataset.ts` | Validate records individually and collect errors |

We should validate the root dataset first, followed by individual filings.

If one filing is invalid, the entire dataset should not automatically be rejected.

Incoming JSON

Root schema validation

Valid structure

Validate individual records

Invalid structure

Return dataset error

---

**Usable records**

Continue processing

**Invalid records**

Preserve originals and record validation issues

Unknown filing types should be preserved as unclassified records rather than silently discarded.

Where possible, an invalid individual field should not invalidate unrelated usable fields in the same record.

---

## 4.4 Data processing layer

**Location\:** `src/domain/processing/`

This is the most important part of our architecture.

It must be completely independent of React, Tailwind, Recharts and browser UI components.

| Module | Responsibility |
|--------|--------|
| `normalizeDates.ts` | Parse supported date formats and reject invalid dates |
| `normalizeAmounts.ts` | Convert rupees, lakhs and crores into INR |
| `normalizeFilings.ts` | Create normalized records with source references |
| `deduplicateFilings.ts` | Identify equivalent duplicates and conflicting IDs |
| `reconcileAccounts.ts` | Select appropriate original or revised accounts |
| `detectAnomalies.ts` | Identify unusual financial values and corporate inconsistencies |
| `buildFinancialYears.ts` | Construct the reporting-year range and identify gaps |
| `processDataset.ts` | Coordinate the complete processing pipeline |

### Processing order

1. Validate dataset structure and individual records.
2. Assign unique internal source identities.
3. Normalize dates, financial years and monetary amounts.
4. Detect equivalent duplicates and conflicting records.
5. Reconcile original and revised accounts.
6. Build the expected financial-year range.
7. Detect missing periods and financial anomalies.
8. Calculate financial metrics and propagate uncertainty.
9. Generate corporate events and annual summaries.
10. Generate company narrative and consolidated audit report.

The order matters. For example, duplicate detection must happen after normalization because two equivalent filings may represent dates differently.

Similarly, financial growth should be calculated after revision reconciliation, not before it.

### Processing principles

Every processing function should ideally be pure: it receives input and returns output without modifying the original object.

It should not depend on the current time, random values, browser state or external APIs.

The same dataset and processing configuration must produce the same report.

---

## 4.5 Analytics layer

**Location\:** `src/domain/analytics/`

The processing layer determines which information can be used. The analytics layer derives meaningful observations from that information.

| Module | Responsibility |
|--------|--------|
| `financialCalculations.ts` | Revenue growth, profit growth, margins and absolute changes |
| `buildFinancialSeries.ts` | Prepare annual financial series for presentation |
| `buildCorporateEvents.ts` | Extract and organize corporate events |
| `buildYearSummaries.ts` | Combine financial data, events and warnings by year |
| `buildCompanyProfile.ts` | Derive company identity, latest reporting period and coverage |

### Financial calculation rules

| Metric | Calculation |
|--------|--------|
| Revenue growth | \(Current revenue - Previous revenue) / Previous revenue × 100 |
| Profit growth | \(Current profit - Previous profit) / Previous profit × 100, when meaningful |
| Profit margin | Profit / Revenue × 100 |
| Absolute change | Current value - Previous value |

Calculations must use consecutive financial years, not merely consecutive available records.

For profit comparisons involving losses, we will prefer meaningful descriptions and absolute changes rather than potentially misleading growth percentages.

| Previous profit | Current profit | Display |
|--------|--------|--------|
| ₹10 L | ₹15 L | Profit increased 50% |
| ₹10 L | -₹5 L | Moved from profit to loss |
| -₹10 L | ₹5 L | Turned profitable |
| -₹10 L | -₹5 L | Loss narrowed by ₹5 L |
| -₹5 L | -₹10 L | Loss widened by ₹5 L |
| ₹0 | ₹5 L | Profit increased by ₹5 L; growth % unavailable |
| Missing | ₹5 L | Previous-year comparison unavailable |

### Financial precision

We will normalize monetary values into integer INR amounts wherever the input supports exact representation. If fractional rupees occur, they should be represented in integer paise.

Conversions must be checked for safe integer bounds and unsupported precision.

Percentage calculations can use JavaScript numbers, but rounding should happen only when formatting values for display.

We do not need a heavy financial arithmetic library for the supplied dataset.

---

## 4.6 Narrative generation layer

**Location\:** `src/domain/narrative/`

| Module | Responsibility |
|--------|--------|
| `generateCompanySummary.ts` | Generate the overall company summary |
| `generateYearNarrative.ts` | Generate annual headlines and descriptions |

We will use deterministic sentence templates and conditional rules rather than an LLM.

Structured analytical input

Previous profit: -₹3.1 lakh

Current profit: ₹4.1 lakh

Transition: loss\_to\_profit

**Narrative rule**

Detect transition from negative to positive profit

Generated narrative

The company moved from a reported loss to a reported profit of ₹4.1 lakh.

Narrative rules should prioritize uncertainty before strong financial observations.

For example, if the current year contains flagged financial values, the narrative should explain that the reported figures require verification instead of celebrating exceptional growth.

Every generated insight should carry supporting source references.

---

## 4.7 Audit layer

**Location\:** `src/domain/audit/`

The audit layer consolidates issues produced throughout the processing pipeline.

Each audit entry should contain the following information\:

| Field | Purpose |
|--------|--------|
| Issue ID | Stable internal identifier |
| Issue code | Machine-readable issue category |
| Severity | Informational, warning or error |
| Resolution status | Resolved, unresolved or not applicable |
| Description | What was detected |
| Source references | Affected original records |
| Original values | Evidence before processing |
| Processed values | Result, if applicable |
| Action taken | How the issue was handled |
| Output impact | Effect on calculations or presentation |

For example, duplicate detection should return both the deduplicated analytical records and an audit entry explaining what happened.

We should not implement the audit report as a hardcoded list of known problems in the dataset.

---

# 5\. Final data contract

The entire UI should consume one structured `CompanyReport` object.

## CompanyReport

---

This contract provides a clean boundary between business logic and presentation.

If we later change our charting library or redesign the entire interface, the data processing engine should remain unaffected.

Similarly, changes to financial processing rules should not require rewriting individual React components.

---

# 6\. React component hierarchy

```text
App
│
└── CompanyStoryPage
    │
    ├── AppHeader
    │
    ├── PageContainer
    │   │
    │   ├── CompanyHeader
    │   ├── SectionNavigation
    │   │
    │   ├── ExecutiveSummary
    │   ├── FinancialMetrics
    │   │   ├── MetricValue
    │   │   └── DataNotice
    │   │
    │   ├── FinancialSection
    │   │   ├── SectionHeading
    │   │   ├── ChartControls
    │   │   ├── FinancialChart
    │   │   ├── FinancialTable
    │   │   └── FinancialYearDetails
    │   │
    │   ├── JourneyLayout
    │   │   ├── CompanyJourney
    │   │   │   └── YearTimelineItem
    │   │   │       ├── MetricValue
    │   │   │       ├── DataNotice
    │   │   │       └── SourceLink
    │   │   │
    │   │   └── CorporateMilestones
    │   │
    │   ├── DataQualitySection
    │   │   ├── CoverageSummary
    │   │   └── AuditIssueItem
    │   │
    │   └── SourceFilingsSection
    │       ├── FilingFilters
    │       ├── FilingTable
    │       └── Pagination
    │
    ├── FilingDetails
    └── AppFooter
```

## Component responsibilities

| Component | Responsibility |
|--------|--------|
| `App` | Application entry and top-level error boundary |
| `CompanyStoryPage` | Load report, coordinate sections and shared interactions |
| `CompanyHeader` | Display company identity |
| `ExecutiveSummary` | Render generated narrative |
| `FinancialMetrics` | Display latest financial values |
| `FinancialSection` | Manage chart and table interactions |
| `FinancialChart` | Render processed financial series |
| `FinancialTable` | Display exact financial values |
| `CompanyJourney` | Manage ordering and visible year range |
| `YearTimelineItem` | Display a single annual summary |
| `CorporateMilestones` | Present significant corporate events |
| `DataQualitySection` | Present issues and processing actions |
| `SourceFilingsSection` | Manage search, filters and pagination |
| `FilingDetails` | Display original and normalized filing information |

`JourneyLayout` can initially be a simple layout wrapper inside `CompanyStoryPage`, rather than a separate component file.

### Reusable components

Components such as `MetricValue`, `DataNotice`, `StatusLabel`, `SourceLink` and `EmptyState` will be reused across different features.

This ensures that a missing financial value looks and behaves consistently whether it appears in the overview, financial table or company journey.

---

# 7\. State management strategy

We do not need Redux, Zustand or another global state management library.

The application has relatively simple state requirements.

| State | Owner |
|--------|--------|
| Processed company report | `useCompanyReport` |
| Loading and error state | `useCompanyReport` |
| Selected chart metric | `FinancialSection` |
| Chart or table view | `FinancialSection` |
| Selected financial year | `FinancialSection` |
| Financial date range | `FinancialSection` |
| Timeline ordering | `CompanyJourney` |
| Expanded year entries | `CompanyJourney` |
| Audit category | `DataQualitySection` |
| Search and filing filters | `SourceFilingsSection` |
| Pagination | `usePagination` |
| Selected source record | `CompanyStoryPage` |

### Server data versus UI state

**Report data**

Processed once per dataset

---

Company profile

Financial values

Corporate events

Audit issues

Source records

---

Read-only during UI interactions

**UI state**

Changes during interaction

---

Selected metric

Selected year

Expanded sections

Search filters

Pagination

---

Managed locally using React hooks

Switching from revenue to profit should not trigger the entire data processing pipeline again.

The chart simply selects a different metric from the already processed report.

We should also avoid storing derived information in separate React state when it can be calculated from existing state.

---

# 8\. Complete application data flow

## 8.1 Initial page load

The report should be processed once per loaded dataset and reused during subsequent interactions.

## 8.2 User switches chart metric

User selects Profit

Update local state

Select profit series from existing report

Re-render chart and selected-year details

No data reprocessing or network request required.

## 8.3 User inspects a source filing

Click source reference in any section

Resolve unique internal source identity

Retrieve original record and processing metadata

Open filing details panel

This is why source references must use a unique internal identity rather than relying exclusively on the original filing ID. Our dataset contains duplicate IDs.

---

# 9\. Walkthrough using actual dataset problems

This demonstrates how our architecture will work in practice, using the records identified in our earlier audit.

### Example 1 - Duplicate filing S1081

Original records

**S1081**

29/10/2019

Revenue: 214.7 lakh

Profit: 18.2 lakh

**S1081**

2019-10-29

Revenue: 214.7 lakh

Profit: 18.2 lakh

**Date and amount normalization**

Both records now have equivalent analytical values

**Duplicate detection**

Group equivalent records without deleting either original

Financial output

**One analytical filing**

₹2.147 Cr revenue

Audit output

**Duplicate grouped**

Both originals preserved

### Example 2 - Revised accounts

| Stage | Result |
|--------|--------|
| Original Accounts S1166 | Revenue ₹402.9 L, profit ₹31.5 L |
| Revised Accounts S1171 | Revenue ₹412.9 L, profit ₹29.8 L |
| Reconciliation | Select explicitly revised accounts |
| Analytics | Calculate margin using revised values |
| Audit | Record selection reason and changed amounts |
| UI | Display revised figures with access to both filings |

### Example 3 - Suspicious FY 2023-24 values

| Stage | Result |
|--------|--------|
| Normalization | Revenue ₹8.91 L, profit ₹0.77 L |
| Anomaly detection | Unusual decline compared with surrounding years |
| Processing | Retain original reported amounts |
| Analytics | Qualify dependent growth comparisons |
| Narrative | Explain that figures require verification |
| UI | Amber warning indicator and supporting evidence |

Notice that the UI does not decide whether a record is suspicious. It simply communicates the status determined by the processing engine.

---

# 10\. Dependency rules

We need clear rules about which modules can depend on other modules.

App and page components

Features · Shared UI · Hooks

Services · Domain processing · Analytics

Domain types · Validation · Configuration

Dependencies point inward toward the business logic, never back toward the UI.

| Allowed | Not allowed |
|--------|--------|
| React components importing domain types | Domain modules importing React components |
| Analytics using normalized records | Analytics modifying raw records |
| UI formatting financial amounts | UI calculating financial growth |
| Processing modules generating audit entries | UI hardcoding detected data issues |
| Features using shared UI components | Shared components depending on specific features |
| Tests importing domain functions | Production code importing test fixtures |

These rules make the architecture easier to test and prevent circular dependencies.

---

# 11\. Styling and responsive architecture

We will use Tailwind CSS with centralized design tokens defined in `styles/index.css`\.

| Token category | Examples |
|--------|--------|
| Colours | Background, surface, text, accent, warning, loss |
| Typography | Font family, heading sizes, financial numerals |
| Spacing | Section gaps, container padding |
| Borders | Border colour, radius |
| Layout | Maximum content width |
| Interaction | Focus rings, transition duration |

We should avoid repeatedly hardcoding hexadecimal colours throughout individual components.

The financial charts should use the same semantic colour tokens as the rest of the application.

### Responsive implementation

We will maintain one component hierarchy for desktop and mobile.

CSS Grid, Flexbox and responsive Tailwind utilities will handle layout differences.

We do not need separate `DesktopDashboard.tsx` and `MobileDashboard.tsx` implementations because that would duplicate logic and increase maintenance effort.

---

# 12\. Error handling architecture

Errors should be handled at the appropriate layer.

| Error | Responsible module | Expected behavior |
|--------|--------|--------|
| Dataset unavailable | Loader | Loading error and retry |
| Malformed JSON | Loader | Parsing error |
| Invalid root schema | Validation | Dataset error state |
| Invalid individual filing | Validation | Preserve record and generate audit issue |
| Unsupported monetary unit | Normalization | Mark affected value invalid |
| Conflicting accounts | Reconciliation | Preserve candidates and suppress unsupported metrics |
| Missing previous year | Analytics | Return unavailable comparison |
| Zero denominator | Analytics | Return unavailable calculation |
| Unexpected rendering error | React error boundary | Show recoverable fallback interface |

The processing engine should distinguish expected data problems from unexpected programming errors.

An invalid financial amount is an expected data problem. It should not cause the entire application to crash.

---

# 13\. Testing architecture

We will prioritize testing the processing engine because it contains the most important business logic.

```svg
<svg viewBox="0 0 340 205" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M170 10 L215 65 L125 65 Z" fill="#64748B" /><path d="M121 70 L219 70 L263 125 L77 125 Z" fill="#4775AF" /><path d="M73 130 L267 130 L315 190 L25 190 Z" fill="#2563EB" /><text x="170" y="50" font-size="10" font-weight="bold" fill="#FFFFFF" text-anchor="middle">E2E</text><text x="170" y="103" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Integration tests</text><text x="170" y="157" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Unit tests</text><text x="170" y="173" font-size="9" fill="#FFFFFF" text-anchor="middle">Processing · Calculations · Validation</text></svg>
```

Testing priority: extensive business-logic tests, focused integration and UI verification.

## 13.1 Unit tests

| Module | Important test cases |
|--------|--------|
| Date normalization | ISO, DD/MM/YYYY, invalid calendar dates |
| Amount normalization | Rupees, lakhs, crores, zero, invalid units |
| Deduplication | Exact duplicates, equivalent duplicates, conflicting IDs |
| Reconciliation | Explicit revision, multiple revisions, unresolved conflicts |
| Revenue growth | Positive values, zero baseline, missing year |
| Profit comparison | Profit to loss, loss to profit, narrowing losses |
| Profit margin | Positive revenue, zero revenue, missing profit |
| Anomaly detection | Unusual changes, missing periods, flagged values |
| Narrative generation | Correct descriptions and uncertainty propagation |

## 13.2 Integration tests

The complete processing pipeline should be tested using the original dataset.

Expected assertions based on our audit\:

| Test | Expected result |
|--------|--------|
| Raw source records | 19 |
| Distinct filing IDs | 18 |
| Financial-year range | 9 years |
| Years with accounts | 8 |
| Missing accounts | FY 2020-21 |
| Revised FY 2021-22 revenue | ₹41,290,000 |
| Latest reported revenue | ₹112,460,000 |
| Latest reported profit | ₹10,230,000 |
| Latest profit margin | Approximately 9.10% |
| FY 2023-24 | Flagged |
| Original dataset | Unchanged after processing |

These expected values should be verified against the actual JSON before writing the integration assertions.

## 13.3 Component tests

Test user-facing behavior rather than internal component implementation.

Examples include switching financial metrics, displaying missing values correctly, expanding timeline entries, filtering source records and opening original filing details.

## 13.4 Manual and browser testing

Test the production application at 320px, 375px, 768px, 1024px and 1440px widths.

Automated end-to-end testing with Playwright can be added if time permits, but it is not necessary to introduce it as a mandatory dependency during the initial phase.

---

# 14\. Performance and scalability

For the assignment dataset, performance should not be a significant concern. Nevertheless, our architecture should support much larger histories.

| Operation | Approach |
|--------|--------|
| Duplicate detection | Map-based lookup |
| Grouping by financial year | Map-based grouping |
| Chronological sorting | Standard array sorting |
| Source record lookup | Indexed by unique internal ID |
| Financial calculations | Single traversal of financial years |
| Source filtering | Derived from existing processed records |
| Large source tables | Pagination |
| Long company journeys | Progressive rendering |
| Large financial histories | Range selection |

Most processing operations should be approximately $O(n)$, with chronological sorting requiring $O(n\log n)$\.

For a normal 30-year company history, client-side processing remains appropriate.

We should not introduce Web Workers, virtualization libraries or aggressive memoization prematurely. If profiling later identifies meaningful main-thread blocking, we can move the independent processing engine into a Web Worker without redesigning the UI.

---

# 15\. Alternatives we are deliberately avoiding

| Alternative | Why we are not choosing it |
|--------|--------|
| Next.js | SSR, server components and server routes are unnecessary for this static report |
| Express / FastAPI | No server-side business requirement |
| MongoDB / PostgreSQL | No persistent application data |
| Redux / Zustand | Local React state is sufficient |
| TanStack Query | No complex server synchronization or caching requirements |
| React Router | Single-page section navigation is sufficient |
| Axios | Native Fetch API handles dataset loading |
| Moment.js | Supported date formats can be parsed using small deterministic utilities |
| D3.js | More low-level visualization complexity than required |
| Chart.js | Recharts fits our declarative React component architecture better |
| Large UI frameworks | More styling overrides and dependencies than needed |
| LLM APIs | Introduce cost, nondeterminism and potential hallucinations |
| Microservices | Completely disproportionate to the project scope |
| Docker | Unnecessary for ordinary static frontend deployment |

These technologies are not inherently bad. They simply do not solve a genuine problem in our current assignment.

For accessibility-sensitive components such as dialogs, we should prefer native browser capabilities or a small established accessible primitive rather than building complicated focus management ourselves.

---

# 16\. Deployment architecture

**Local development**

React + TypeScript + Vite

**GitHub repository**

Source code · Tests · Original dataset · README

**Vercel build**

Install dependencies · Build static application

**Public application**

Static files served through hosting infrastructure

### Deployment configuration

| Property | Value |
|--------|--------|
| Framework | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None required |
| Backend service | None |
| Database | None |

We will also configure dataset loading to respect Vite's base path so that the application can be deployed on GitHub Pages if required.

Vercel is our preferred hosting option, subject to its available free-tier terms.

---

# 17\. Phase-wise implementation plan

We will build the application incrementally, with a clear completion criterion for every phase.

## Development roadmap

of 12 phases completed

# %

The most important milestone is Phase 6. At that point, we should be able to generate the entire structured company report without rendering a single dashboard component.

That will demonstrate that our business logic is genuinely independent of the frontend.

---

# 18\. Final engineering principles

Throughout implementation, we will follow these rules\:

- **Data integrity first\:** Never mutate the original dataset.
- **Separation of concerns\:** Financial calculations and reconciliation never belong inside React components.
- **Type safety\:** Use explicit domain types, runtime validation and discriminated unions.
- **Determinism\:** Identical inputs and configuration produce identical analytical outputs.
- **Traceability\:** Every important insight links back to its supporting filings.
- **Simplicity\:** Add abstractions and dependencies only when they solve real problems.
- **Testability\:** Business logic must be executable independently of the browser interface.
- **Progressive development\:** Complete and verify each phase before moving forward.

---

# 19\. Final architecture decisions

| Decision | Final choice |
|--------|--------|
| Architecture | Client-side layered architecture |
| Frontend | React + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Runtime validation | Zod |
| Data source | Bundled, immutable JSON |
| Backend | Not required |
| Database | Not required |
| State management | React hooks |
| Business logic | Independent TypeScript modules |
| Narrative generation | Deterministic rule-based templates |
| Testing | Vitest + React Testing Library |
| Deployment | Vercel static hosting |

## Current project status

---

**Next: Phase 1 - Project initialization**

No application code has been generated yet. The folder structure, module boundaries and dependency choices are finalized as our implementation blueprint, with minor adjustments permitted when actual code complexity warrants them.

**From the next phase onward, we will build the actual project step by step, explaining what each file does, why it is required and how it connects to the existing architecture.**

## Prompt:
12/26/2026, 3:15:34 PM

Now lets start building the complete frontend as per our approved design and product spec.

Requirements:
clean, premium and professional UI inspired by FileSure, not a typical AI generated dashboard.
company overview, key financial metrics, interactive revenue and profit charts and year wise company story.
data quality section explaining actual issues found and how we handled them, with original filing references.
proper handling of empty, invalid, missing and large datasets.
fully responsive layout, readable typography, consistent spacing and meaningful colours.
use actual processed data, no hardcoded values or misleading financial insights.
Keep components modular and reusable. avoid unnecessary animations, excessive cards and dependencies.

Start generating complete code files one by one in the correct implementation order. mention the file path and purpose briefly before each file.

Dont generate everything together, wait for my "next" before moving to another file. we will review and improve the design simultaneously as we build.

## Response:
12/26/2026, 3:15:37 PM · gpt-6-2

We will build the project **one file at a time**, following our approved architecture. First, we will establish the project foundation, then implement the data processing engine before connecting it to the frontend.

This ensures that our dashboard uses actual processed data from the beginning rather than hardcoded financial values.

# Phase 1 - Project initialization

## Step 1: Create the React project

Run the following commands in your terminal\:

```bash
npm create vite@latest filesure-company-story -- --template react-ts

cd filesure-company-story

npm install
```

## File 01 - `package.json`

**Purpose\:** Define the project dependencies, development commands, testing tools and production build configuration.

We will use Tailwind CSS v4 with its Vite integration, avoiding unnecessary PostCSS configuration.

Replace the generated `package.json` with\:

```json

{
  "name": "filesure-company-story",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "typecheck": "tsc -b --pretty",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "format": "prettier --write ."
  },
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "recharts": "^3.0.0",
    "lucide-react": "^0.468.0",
    "zod": "^4.0.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.25.0",
    "@tailwindcss/vite": "^4.1.0",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/node": "^22.15.0",
    "@types/react": "^19.1.0",
    "@types/react-dom": "^19.1.0",
    "@vitejs/plugin-react": "^4.5.0",
    "@vitest/coverage-v8": "^3.2.0",
    "eslint": "^9.25.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "globals": "^16.0.0",
    "jsdom": "^26.1.0",
    "prettier": "^3.5.0",
    "tailwindcss": "^4.1.0",
    "typescript": "~5.8.3",
    "typescript-eslint": "^8.30.0",
    "vite": "^6.3.5",
    "vitest": "^3.2.0"
  }
}
```

Now install the dependencies\:

```bash
npm install
```

## Why these dependencies?

| Dependency | Usage |
|--------|--------|
| React | Component-based frontend |
| TypeScript | Strict data contracts |
| Tailwind CSS | Professional responsive styling |
| Recharts | Interactive financial charts |
| Zod | Runtime JSON validation |
| Lucide React | Minimal professional icons |
| Vitest | Financial and processing tests |
| Testing Library | UI interaction testing |
| ESLint | Code quality |
| Prettier | Consistent formatting |

We are deliberately avoiding Redux, Axios, React Router, animation libraries and large UI frameworks.

The dependency versions are a proposed compatible baseline, not verified latest releases. We will retain the generated `package-lock.json` for reproducible builds and check compatibility during installation.

## Verify the setup

```bash
npm run dev
```

Open `http://localhost:5173` to verify that the initial Vite application runs.

---

PHASE 1 - PROJECT FOUNDATION

Project initialization and dependency specification

**Next: `vite.config.ts`**

TypeScript configuration

Global styling and design tokens

Original dataset setup

Domain types and validation

Data processing engine

Frontend components

Say **next** once the dependencies are installed. We will configure Vite, Tailwind, testing and import path aliases in the next file.

## Prompt:
12/26/2026, 4:04:07 PM

next

## Response:
12/26/2026, 4:04:10 PM · gpt-6-2

# Phase 1 - Project initialization

## File 02 - `vite.config.ts`

**Purpose\:** Configure React, Tailwind CSS v4, import aliases, the development server and Vitest.

**Location\:** Project root directory.

Replace the existing `vite.config.ts` with\:

```typescript

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  server: {
    port: 5173,
    host: true,
  },

  build: {
    outDir: "dist",
    sourcemap: false,
  },

  test: {
    environment: "node",
    globals: false,
    include: ["tests/**/*.test.{ts,tsx}"],

    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["src/domain/**/*.ts"],
      exclude: ["src/domain/types/**"],
    },
  },
});
```

## What this configuration does

| Configuration | Purpose |
|--------|--------|
| `react()` | Enables React and fast refresh |
| `tailwindcss()` | Integrates Tailwind CSS v4 directly |
| `@` alias | Simplifies imports from the `src` directory |
| `port: 5173` | Sets the preferred development port |
| `host: true` | Allows testing on mobile devices over the local network |
| `outDir: "dist"` | Defines the production build directory |
| `test` | Configures Vitest |
| `coverage` | Measures business logic test coverage |

### Why use import aliases?

Instead of writing long relative imports\:

```typescript
import { processDataset } from "../../../domain/processing/processDataset";
```

We can write\:

```typescript
import { processDataset } from "@/domain/processing/processDataset";
```

We will configure the corresponding TypeScript alias in the next file.

### Why use the Node testing environment?

Our financial calculations and data processing engine do not depend on the browser. Using Node as the default testing environment keeps these tests lightweight.

React component tests will explicitly use the `jsdom` environment when required.

## Verify configuration

```bash
npm run dev
```

The existing application should continue running normally. No additional Tailwind or PostCSS configuration file is required for our chosen integration.

Note that `host: true` exposes the development server to your local network for mobile testing. It is not a production server configuration.

---

PHASE 1 - PROGRESS

`package.json`

`vite.config.ts`

**Next: `tsconfig.app.json`**

tsconfig.node.json

Global styling and design tokens

HTML entry point

Original dataset setup

Say **next** to configure strict TypeScript rules and path aliases.

## Prompt:
12/26/2026, 4:08:00 PM

next

## Response:
12/26/2026, 4:08:02 PM · gpt-6-2

# Phase 1 - Project initialization

## File 03 - `tsconfig.app.json`

**Purpose\:** Configure strict TypeScript rules for the application, enforce type safety and enable the `@/` import alias.

**Location\:** Project root directory.

Replace the existing `tsconfig.app.json` with\:

```json

{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler configuration */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Type safety */
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,

    /* Code quality */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,

    /* Import aliases */
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },

    /* Vite types */
    "types": ["vite/client"]
  },
  "include": ["src"]
}
```

## Important configuration choices

| Setting | Purpose |
|--------|--------|
| `strict` | Enables strict TypeScript checks |
| `noImplicitAny` | Prevents implicitly untyped variables |
| `strictNullChecks` | Prevents treating missing values as valid data |
| `noUncheckedIndexedAccess` | Detects potentially unavailable array elements |
| `exactOptionalPropertyTypes` | Distinguishes absent properties from explicitly undefined values |
| `noUnusedLocals` | Detects unused variables and imports |
| `resolveJsonModule` | Supports importing JSON files |
| `noEmit` | Leaves JavaScript generation to Vite |
| `paths` | Enables clean `@/` imports |

## Why strict typing matters for our project

Consider a missing financial record\:

```typescript
const filing = financialYears[0];
```

With `noUncheckedIndexedAccess` enabled, TypeScript recognizes that `filing` could be undefined.

We must handle that possibility before accessing its properties\:

```typescript
if (filing !== undefined) {
  // Safely access the filing.
}
```

This is particularly important for our empty datasets, missing financial years and incomplete filing records.

**Note\:** These rules are deliberately stricter than the default Vite configuration. They may require additional checks during implementation, but that is preferable to silently producing incorrect financial information. Explicit `any` will be controlled separately through ESLint.

## Verify configuration

```bash
npm run typecheck
```

The command should complete without errors if the existing scaffold is compatible.

---

PHASE 1 - PROGRESS

package.json

vite.config.ts

tsconfig.app.json

**Next: `tsconfig.node.json`**

Global styling and design tokens

HTML entry point

Original dataset setup

Say **next** to configure TypeScript for Vite and Node.js tooling.

## Prompt:
12/26/2026, 4:09:49 PM

give comlplete files in zip

## Response:
12/26/2026, 4:09:52 PM · gpt-6-2-thinking-wm

I’ll bundle the complete React project into a ZIP, including the original dataset, processing engine, responsive UI, tests and deployment instructions.

I retrieved the original JSON successfully and preserved it byte-for-byte. The financial engine now separates reported values, missing data and flagged figures; I’m connecting that to the report and source explorer.

The complete interface is in place, and all eight processing tests pass. I’m now checking the production build and testing the chart, source details and mobile layout before packaging the ZIP.

The production build passes too. I’ve also split the chart code into a separate bundle to keep the initial company overview lightweight.

The browser checks now pass at 320px, 375px, 768px and 1024px, with no page-level horizontal overflow. I also verified that duplicate filings remain inspectable and that malformed, empty and larger JSON files are handled without crashing.

> **Switched to 6.2 Sol High for advanced file creation**
>
> 
>
> **Worked**
>
> 
>
> **Searched the web and ⁨ran⁩ ⁨⁨4⁩ commands⁩**
>
> 
>
> **⁨Ran⁩ ⁨⁨4⁩ commands⁩**
>
> 
>
> **⁨Ran⁩ ⁨⁨8⁩ commands⁩ and explored files**
>
> 
>
> **Explored files and ⁨ran⁩ ⁨⁨2⁩ commands⁩**
>
> 
>
> **⁨Ran⁩ ⁨⁨4⁩ commands⁩ and ⁨used⁩ ⁨Library⁩**
>
> 
>
> Switched to 6.2 Sol High for advanced file creation

Done, Pranav\! I've created the complete **FileSure Company Story** project according to our approved product specification.

**[FileSure-Company-Story.zip](sandbox:/workspace/scratch/e0cfff2986f2/FileSure-Company-Story.zip)**

Complete source code, original dataset, configuration files, tests and README.

### Included features

- Professional, responsive light-themed interface.
- Dynamic company overview and executive summary.
- Interactive revenue, profit and margin charts.
- Year-wise company journey and corporate milestones.
- Independent data processing engine.
- Duplicate, revision, anomaly and missing-data handling.
- Data quality report with original filing references.
- Searchable filing explorer.
- Custom JSON loading with large and invalid dataset handling.

### How to run

Extract the ZIP, open the project folder in VS Code and run\:

```bash
npm ci
npm run dev
```

### Testing and verification

| Check | Status |
|--------|--------|
| TypeScript compilation | Passed |
| Financial and processing tests | 8/8 passed |
| Production build | Passed |
| Desktop and mobile browser checks | Passed |
| Original dataset integrity | Verified |

The project requires no backend, database or API keys. It is ready for local review and subsequent deployment on Vercel.

**Note\:** Public deployment and formal accessibility/usability testing are still pending.

- `FileSure-Company-Story.zip`
- `FileSure-Company-Story.zip`



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)