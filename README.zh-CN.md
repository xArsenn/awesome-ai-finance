![Awesome AI Finance — 105 Skills](cover.png)

# Awesome AI Finance

[105 个财务技能](skills/README.md) · 24 个外部项目

试用 [三单匹配](skills/finance-three-way/SKILL.md) · [预算执行率](skills/finance-budget-usage/SKILL.md) · [银行余额调节](skills/finance-bank-match/SKILL.md)

[English](README.md) · 简体中文 · [Web](index.html) · [JSON](resources.json) · [Contribute](CONTRIBUTING.md)

为财务人员和开发者精选的 AI 工具、数据源和核验工具。每个条目都指向上游项目。

## 从任务开始

- **月度经营分析** · [下载示例数据](budget.csv)，按[操作指南](demo.md)计算差异，再让模型解释。
- **年报问答** · EdgarTools 找原文 → Docling 提取表格 → FinanceBench 评估回答依据。
- **发票入账** · PaddleOCR 识别 → 人工核对税额与发票号 → Beancount 检查借贷平衡。

[票据与文档](#group-0) · [账务与经营分析](#group-1) · [金融数据](#group-2) · [模型与智能体](#group-3) · [量化研究](#group-4) · [评测数据集](#group-5)

<a id="group-0"></a>

## 票据与文档

- **[Docling](https://github.com/docling-project/docling)** — 把年报 PDF 转成 Markdown，保留表格结构
- **[PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)** — 识别扫描发票上的中文和金额，抽查小数点
- **[pdfplumber](https://github.com/jsvine/pdfplumber)** — 按坐标提取固定版式银行对账单，适合文字型 PDF
- **[Unstructured](https://github.com/Unstructured-IO/unstructured)** — 将混合格式的财务档案拆成可检索的段落和表格

<a id="group-1"></a>

## 账务与经营分析

- **[PandasAI](https://github.com/Sinaptik-AI/pandas-ai)** — 用自然语言查询费用明细，复核生成的代码后再使用
- **[DuckDB](https://github.com/duckdb/duckdb)** — 用 SQL 汇总多个 CSV，独立核对模型给出的合计
- **[Metabase](https://github.com/metabase/metabase)** — 把已核对的经营指标做成可筛选的看板
- **[Beancount](https://github.com/beancount/beancount)** — 用复式记账规则检查 AI 草拟的文本分录是否平衡

<a id="group-2"></a>

## 金融数据

- **[OpenBB](https://github.com/openbq-org/OpenBB)** — 通过统一接口为研究助手接入多个金融数据源
- **[AKShare](https://github.com/akfamily/akshare)** — 用 Python 获取中国市场数据，先核对字段单位
- **[EdgarTools](https://github.com/dgunning/edgartools)** — 按公司和报告期读取 SEC 文件与 XBRL 科目
- **[yfinance](https://github.com/ranaroussi/yfinance)** — 快速获取历史行情做原型，注意数据使用条款

<a id="group-3"></a>

## 模型与智能体

- **[FinGPT](https://github.com/AI4Finance-Foundation/FinGPT)** — 研究金融语言模型的训练和微调流程
- **[FinBERT](https://github.com/ProsusAI/finBERT)** — 为英文财务新闻标注正面、中性或负面情绪
- **[TradingAgents](https://github.com/TauricResearch/TradingAgents)** — 观察多个研究角色如何针对同一家公司辩论
- **[AI Hedge Fund](https://github.com/virattt/ai-hedge-fund)** — 比较不同投资风格的模拟分析意见
- **[FinRobot](https://github.com/AI4Finance-Foundation/FinRobot)** — 拆解自动撰写公司研究报告的智能体流程

<a id="group-4"></a>

## 量化研究

- **[Qlib](https://github.com/microsoft/qlib)** — 组织因子、训练模型并按时间段评估预测
- **[FinRL](https://github.com/AI4Finance-Foundation/FinRL)** — 在模拟市场中测试强化学习策略
- **[vectorbt](https://github.com/polakowo/vectorbt)** — 批量比较参数组合，留出样本检验过拟合
- **[LEAN](https://github.com/QuantConnect/Lean)** — 用 Python 或 C# 编写事件驱动回测

<a id="group-5"></a>

## 评测数据集

- **[FinanceBench](https://github.com/patronus-ai/financebench)** — 检查模型能否根据公司披露文件给出有依据的答案
- **[FinQA](https://github.com/czyssrs/FinQA)** — 逐步检查财报问答中的运算过程
- **[TAT-QA](https://github.com/NExTplusplus/TAT-QA)** — 测试需要同时阅读表格和正文的问题

> 仅供学习和研究。先用脱敏样本，核查上游许可、数据条款与 API 费用。模拟结果不代表未来收益。下载后双击 index.html 可搜索。
