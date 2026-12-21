![Awesome AI Finance](cover.png)

# Awesome AI Finance

English · [简体中文](README.zh-CN.md) · [105 skills](skills/README.md) · [24 projects](#tools)

A field notebook for finance teams working with AI. Start with a question, check the source data and arithmetic, then ask AI to explain the result.

## Field note 01 · Which team drove the overrun?

In this synthetic monthly report, teams spent **CNY 246,000** against a **230,000** budget. The breakdown reveals an offset hidden in the total.

![Marketing +12,000 · Operations −4,000 · Engineering +5,000 · Pilot +3,000 CNY](figures/variance.svg)

Marketing had the largest overrun. Operations saved 4,000, bringing the net overrun to **16,000**. Pilot had zero budget, so its percentage variance is undefined. Check the approval record for that expense.

[Inspect the data](budget.csv) · [Run the SQL and draft a briefing](demo.md)

## Method 02 · Try a skill

Paste the [spend gap instructions](skills/finance-spend-gap/SKILL.md) into your assistant with the request below, or [install the skill](skills/README.md) in Codex.

> Use $finance-spend-gap for Marketing this month. spend=62000, budget=50000, both in CNY. Show the arithmetic and identify evidence needed to explain the difference.

**Cross-check**　62,000 − 50,000 = 12,000 CNY. Totals alone cannot establish the cause.

| Area | Example | Formula |
|---|---|---|
| [Budget variance](skills/README.md#field-0) | [spend gap](skills/finance-spend-gap/SKILL.md) | spend-budget |
| [Profitability](skills/README.md#field-1) | [profit bridge](skills/finance-profit-bridge/SKILL.md) | profitChange-salesChange+costChange+expenseChange |
| [Cash and liquidity](skills/README.md#field-2) | [cash recon](skills/finance-cash-recon/SKILL.md) | closing-opening-operating-investing-financing-fx |
| [Receivables and payables](skills/README.md#field-3) | [three way](skills/finance-three-way/SKILL.md) | billed-min(ordered,accepted)*unitPrice |
| [Inventory and production](skills/README.md#field-4) | [count gap](skills/finance-count-gap/SKILL.md) | (counted-book)*unitCost |
| [Customer economics](skills/README.md#field-5) | [nrr](skills/finance-nrr/SKILL.md) | (opening+expansion-contraction-churn)/opening |
| [Close and controls](skills/README.md#field-6) | [bank match](skills/finance-bank-match/SKILL.md) | bank+inTransit-outstanding-adjustedLedger |

<a id="tools"></a>

## Toolkit 03 · Choose a research tool

[Documents](#group-0) · [Accounting & FP&A](#group-1) · [Financial data](#group-2) · [Models & agents](#group-3) · [Quant research](#group-4) · [Benchmarks](#group-5)

Locate a filing with EdgarTools, extract tables with Docling and recompute totals in DuckDB. Record the period, page and units for review.

<a id="group-0"></a>

### Documents

- **[Docling](https://github.com/docling-project/docling)** — Convert annual reports to Markdown with tables
- **[PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)** — Read scanned invoices and spot-check decimal places
- **[pdfplumber](https://github.com/jsvine/pdfplumber)** — Extract fixed-layout statements from text PDFs by coordinates
- **[Unstructured](https://github.com/Unstructured-IO/unstructured)** — Split mixed-format archives into searchable text and tables

<a id="group-1"></a>

### Accounting & FP&A

- **[PandasAI](https://github.com/Sinaptik-AI/pandas-ai)** — Ask questions about expense data and review generated code
- **[DuckDB](https://github.com/duckdb/duckdb)** — Recompute totals across CSV files with SQL
- **[Metabase](https://github.com/metabase/metabase)** — Build filterable dashboards from reconciled metrics
- **[Beancount](https://github.com/beancount/beancount)** — Check whether proposed plain-text journal entries balance

<a id="group-2"></a>

### Financial data

- **[OpenBB](https://github.com/openbq-org/OpenBB)** — Connect research assistants to multiple data providers
- **[AKShare](https://github.com/akfamily/akshare)** — Retrieve Chinese market data and check field units
- **[EdgarTools](https://github.com/dgunning/edgartools)** — Read SEC filings and XBRL facts by issuer and period
- **[yfinance](https://github.com/ranaroussi/yfinance)** — Prototype with historical Yahoo Finance data subject to usage terms
- **[AI K-Stock Data](https://github.com/na77tech-creator/aikstockdata)** — Free remote MCP for Korean equities: confirmed closes, DART disclosures and earnings, no API key

<a id="group-3"></a>

### Models & agents

- **[FinGPT](https://github.com/AI4Finance-Foundation/FinGPT)** — Study financial language model training and adaptation
- **[FinBERT](https://github.com/ProsusAI/finBERT)** — Classify sentiment in English financial headlines
- **[TradingAgents](https://github.com/TauricResearch/TradingAgents)** — Inspect multi-agent debates about a company
- **[AI Hedge Fund](https://github.com/virattt/ai-hedge-fund)** — Compare simulated analyses across investing styles
- **[FinRobot](https://github.com/AI4Finance-Foundation/FinRobot)** — Explore agent workflows for company research reports

<a id="group-4"></a>

### Quant research

- **[Qlib](https://github.com/microsoft/qlib)** — Organize factors and evaluate models across time periods
- **[FinRL](https://github.com/AI4Finance-Foundation/FinRL)** — Experiment with reinforcement learning in simulated markets
- **[vectorbt](https://github.com/polakowo/vectorbt)** — Sweep parameters and check results on held-out data
- **[LEAN](https://github.com/QuantConnect/Lean)** — Run event-driven backtests in Python or C#

<a id="group-5"></a>

### Benchmarks

- **[FinanceBench](https://github.com/patronus-ai/financebench)** — Check whether answers are grounded in corporate disclosures
- **[FinQA](https://github.com/czyssrs/FinQA)** — Inspect arithmetic steps in financial question answering
- **[TAT-QA](https://github.com/NExTplusplus/TAT-QA)** — Test questions requiring both tables and prose

## Appendix · Reproduce and contribute

[Download the archive](https://github.com/xArsenn/awesome-ai-finance/archive/refs/heads/main.zip), unzip and open index.html to search. Run node build.cjs to check examples and rebuild the catalog.

[Skills](skills/README.md) · [JSON](resources.json) · [Contributing](CONTRIBUTING.md)

Use redacted data and check provider licenses and costs. Sample tests cover the supplied inputs. Review results before using them in practice.
