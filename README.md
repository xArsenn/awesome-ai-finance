![Awesome AI Finance — 105 Skills](cover.png)

# Awesome AI Finance

[105 finance skills](skills/README.md) · 24 upstream projects

Try [three-way matching](skills/finance-three-way/SKILL.md) · [budget utilization](skills/finance-budget-usage/SKILL.md) · [bank reconciliation](skills/finance-bank-match/SKILL.md)

English · [简体中文](README.zh-CN.md) · [Web](index.html) · [JSON](resources.json) · [Contribute](CONTRIBUTING.md)

A field guide to AI tools, data sources and verification tools for finance teams and developers. Every entry links to its upstream project.

## Start with a task

- **Monthly review** · Use the [sample CSV](budget.csv) and [walkthrough](demo.md) to compute variances before asking for commentary.
- **Annual reports** · Find filings with EdgarTools, extract tables with Docling and use FinanceBench for grounding tests.
- **Invoices** · Read with PaddleOCR, verify tax and invoice IDs manually, then check balance with Beancount.

[Documents](#group-0) · [Accounting & FP&A](#group-1) · [Financial data](#group-2) · [Models & agents](#group-3) · [Quant research](#group-4) · [Benchmarks](#group-5)

<a id="group-0"></a>

## Documents

- **[Docling](https://github.com/docling-project/docling)** — Convert annual reports to Markdown with tables
- **[PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)** — Read scanned invoices and spot-check decimal places
- **[pdfplumber](https://github.com/jsvine/pdfplumber)** — Extract fixed-layout statements from text PDFs by coordinates
- **[Unstructured](https://github.com/Unstructured-IO/unstructured)** — Split mixed-format archives into searchable text and tables

<a id="group-1"></a>

## Accounting & FP&A

- **[PandasAI](https://github.com/Sinaptik-AI/pandas-ai)** — Ask questions about expense data and review generated code
- **[DuckDB](https://github.com/duckdb/duckdb)** — Recompute totals across CSV files with SQL
- **[Metabase](https://github.com/metabase/metabase)** — Build filterable dashboards from reconciled metrics
- **[Beancount](https://github.com/beancount/beancount)** — Check whether proposed plain-text journal entries balance

<a id="group-2"></a>

## Financial data

- **[OpenBB](https://github.com/openbq-org/OpenBB)** — Connect research assistants to multiple data providers
- **[AKShare](https://github.com/akfamily/akshare)** — Retrieve Chinese market data and check field units
- **[EdgarTools](https://github.com/dgunning/edgartools)** — Read SEC filings and XBRL facts by issuer and period
- **[yfinance](https://github.com/ranaroussi/yfinance)** — Prototype with historical Yahoo Finance data subject to usage terms

<a id="group-3"></a>

## Models & agents

- **[FinGPT](https://github.com/AI4Finance-Foundation/FinGPT)** — Study financial language model training and adaptation
- **[FinBERT](https://github.com/ProsusAI/finBERT)** — Classify sentiment in English financial headlines
- **[TradingAgents](https://github.com/TauricResearch/TradingAgents)** — Inspect multi-agent debates about a company
- **[AI Hedge Fund](https://github.com/virattt/ai-hedge-fund)** — Compare simulated analyses across investing styles
- **[FinRobot](https://github.com/AI4Finance-Foundation/FinRobot)** — Explore agent workflows for company research reports

<a id="group-4"></a>

## Quant research

- **[Qlib](https://github.com/microsoft/qlib)** — Organize factors and evaluate models across time periods
- **[FinRL](https://github.com/AI4Finance-Foundation/FinRL)** — Experiment with reinforcement learning in simulated markets
- **[vectorbt](https://github.com/polakowo/vectorbt)** — Sweep parameters and check results on held-out data
- **[LEAN](https://github.com/QuantConnect/Lean)** — Run event-driven backtests in Python or C#

<a id="group-5"></a>

## Benchmarks

- **[FinanceBench](https://github.com/patronus-ai/financebench)** — Check whether answers are grounded in corporate disclosures
- **[FinQA](https://github.com/czyssrs/FinQA)** — Inspect arithmetic steps in financial question answering
- **[TAT-QA](https://github.com/NExTplusplus/TAT-QA)** — Test questions requiring both tables and prose

> For education and research. Use redacted samples and check licenses, data terms and API costs. Simulations do not predict returns. Open index.html locally to search.
