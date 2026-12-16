![Awesome AI Finance](cover.png)

# Awesome AI Finance

简体中文 · [English](README.md) · [105 个技能](skills/README.md) · [24 个外部项目](#tools)

一本可以复算的 AI 财务研究手册。选一个业务问题，核对原始数据和公式，再让 AI 解释结果。

## 观察记录 01 · 哪个部门拉高了费用？

这份模拟月报中，预算 **23 万元**，实际支出 **24.6 万元**。按部门拆开，能看到哪些差异互相抵消。

![Marketing +12,000 · Operations −4,000 · Engineering +5,000 · Pilot +3,000 CNY](figures/variance.svg)

市场部超支最多。运营部节省的 4,000 元将总超支从 20,000 元降至 **16,000 元**。试点项目预算为零，无法计算超支率。下一步可核对这笔支出的审批记录。

[查看原始数据](budget.csv) · [用 SQL 复算并生成汇报](demo.md)

## 方法 02 · 试用一个技能

打开[费用超支](skills/finance-spend-gap/SKILL.md)，把指令和下面这段话一起交给 AI。也可以按[安装说明](skills/README.md)在 Codex 中使用。

> 用 $finance-spend-gap 核对市场部月度费用。spend=62000，budget=50000，单位为人民币元。列出算式，并指出需要补查的证据。

**复核点**　62,000 − 50,000 = 12,000 元。仅凭汇总金额无法判断超支原因。

| 研究方向 | 示例技能 | 复核要点 |
|---|---|---|
| [预算与差异](skills/README.md#field-0) | [费用超支](skills/finance-spend-gap/SKILL.md) | 核实追加预算生效日期 |
| [盈利与定价](skills/README.md#field-1) | [利润桥残差](skills/finance-profit-bridge/SKILL.md) | 追查其他损益及税费变化 |
| [现金与偿债](skills/README.md#field-2) | [现金流勾稽](skills/finance-cash-recon/SKILL.md) | 使用带符号净流量并核查汇率影响 |
| [应收与应付](skills/README.md#field-3) | [三单匹配超额](skills/finance-three-way/SKILL.md) | 按行匹配并累计历史开票 |
| [库存与生产](skills/README.md#field-4) | [盘点差额金额](skills/finance-count-gap/SKILL.md) | 按库位冻结时点核查在途 |
| [客户与订阅](skills/README.md#field-5) | [净收入留存](skills/finance-nrr/SKILL.md) | 仅跟踪期初客户 |
| [月结与核验](skills/README.md#field-6) | [银行余额调节](skills/finance-bank-match/SKILL.md) | 在途存款与未兑现支票逐笔核销 |

<a id="tools"></a>

## 工具柜 03 · 按研究步骤选工具

[票据与文档](#group-0) · [账务与经营分析](#group-1) · [金融数据](#group-2) · [模型与智能体](#group-3) · [量化研究](#group-4) · [评测数据集](#group-5)

复核年报时，用 EdgarTools 找到原始披露，用 Docling 提取表格，再用 DuckDB 重算合计。记录报告期、页码和单位，方便回查。

<a id="group-0"></a>

### 票据与文档

- **[Docling](https://github.com/docling-project/docling)** — 把年报 PDF 转成 Markdown，保留表格结构
- **[PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)** — 识别扫描发票上的中文和金额，抽查小数点
- **[pdfplumber](https://github.com/jsvine/pdfplumber)** — 按坐标提取固定版式银行对账单，适合文字型 PDF
- **[Unstructured](https://github.com/Unstructured-IO/unstructured)** — 将混合格式的财务档案拆成可检索的段落和表格

<a id="group-1"></a>

### 账务与经营分析

- **[PandasAI](https://github.com/Sinaptik-AI/pandas-ai)** — 用自然语言查询费用明细，复核生成的代码后再使用
- **[DuckDB](https://github.com/duckdb/duckdb)** — 用 SQL 汇总多个 CSV，独立核对模型给出的合计
- **[Metabase](https://github.com/metabase/metabase)** — 把已核对的经营指标做成可筛选的看板
- **[Beancount](https://github.com/beancount/beancount)** — 用复式记账规则检查 AI 草拟的文本分录是否平衡

<a id="group-2"></a>

### 金融数据

- **[OpenBB](https://github.com/openbq-org/OpenBB)** — 通过统一接口为研究助手接入多个金融数据源
- **[AKShare](https://github.com/akfamily/akshare)** — 用 Python 获取中国市场数据，先核对字段单位
- **[EdgarTools](https://github.com/dgunning/edgartools)** — 按公司和报告期读取 SEC 文件与 XBRL 科目
- **[yfinance](https://github.com/ranaroussi/yfinance)** — 快速获取历史行情做原型，注意数据使用条款

<a id="group-3"></a>

### 模型与智能体

- **[FinGPT](https://github.com/AI4Finance-Foundation/FinGPT)** — 研究金融语言模型的训练和微调流程
- **[FinBERT](https://github.com/ProsusAI/finBERT)** — 为英文财务新闻标注正面、中性或负面情绪
- **[TradingAgents](https://github.com/TauricResearch/TradingAgents)** — 观察多个研究角色如何针对同一家公司辩论
- **[AI Hedge Fund](https://github.com/virattt/ai-hedge-fund)** — 比较不同投资风格的模拟分析意见
- **[FinRobot](https://github.com/AI4Finance-Foundation/FinRobot)** — 拆解自动撰写公司研究报告的智能体流程

<a id="group-4"></a>

### 量化研究

- **[Qlib](https://github.com/microsoft/qlib)** — 组织因子、训练模型并按时间段评估预测
- **[FinRL](https://github.com/AI4Finance-Foundation/FinRL)** — 在模拟市场中测试强化学习策略
- **[vectorbt](https://github.com/polakowo/vectorbt)** — 批量比较参数组合，留出样本检验过拟合
- **[LEAN](https://github.com/QuantConnect/Lean)** — 用 Python 或 C# 编写事件驱动回测

<a id="group-5"></a>

### 评测数据集

- **[FinanceBench](https://github.com/patronus-ai/financebench)** — 检查模型能否根据公司披露文件给出有依据的答案
- **[FinQA](https://github.com/czyssrs/FinQA)** — 逐步检查财报问答中的运算过程
- **[TAT-QA](https://github.com/NExTplusplus/TAT-QA)** — 测试需要同时阅读表格和正文的问题

## 附录 · 复现与贡献

下载并解压[项目](https://github.com/xArsenn/awesome-ai-finance/archive/refs/heads/main.zip)，打开 index.html 即可搜索。运行 node build.cjs 可复算示例并生成目录。

[Skills](skills/README.md) · [JSON](resources.json) · [Contributing](CONTRIBUTING.md)

使用脱敏数据，核查第三方许可和费用。样例仅验证给定输入，实际业务结果仍需复核。
