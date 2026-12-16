module.exports=(l,groups,rows,pack)=>{
const t=(zh,en)=>l?en:zh
const examples=['spend-gap','profit-bridge','cash-recon','three-way','count-gap','nrr','bank-match']
const table=pack.groups.map((g,i)=>{
const id=examples[i],r=pack.cards.find(c=>c[0].includes('/finance-'+id+'/'))
return '| ['+g.split('|')[l]+'](skills/README.md#field-'+i+') | ['+r[1].split(' · ')[l]+'](skills/finance-'+id+'/SKILL.md) | '+r[2+l]+' |'
}).join('\n')
return [
'![Awesome AI Finance](cover.png)',
'# Awesome AI Finance',
t('简体中文 · [English](README.md)','English · [简体中文](README.zh-CN.md)')+' · ['+pack.cards.length+t(' 个技能',' skills')+'](skills/README.md) · ['+rows.length+t(' 个外部项目',' projects')+'](#tools)',
t('一本可以复算的 AI 财务研究手册。选一个业务问题，核对原始数据和公式，再让 AI 解释结果。','A field notebook for finance teams working with AI. Start with a question, check the source data and arithmetic, then ask AI to explain the result.'),
t('## 观察记录 01 · 哪个部门拉高了费用？','## Field note 01 · Which team drove the overrun?'),
t('这份模拟月报中，预算 **23 万元**，实际支出 **24.6 万元**。按部门拆开，能看到哪些差异互相抵消。','In this synthetic monthly report, teams spent **CNY 246,000** against a **230,000** budget. The breakdown reveals an offset hidden in the total.'),
'![Marketing +12,000 · Operations −4,000 · Engineering +5,000 · Pilot +3,000 CNY](figures/variance.svg)',
t('市场部超支最多。运营部节省的 4,000 元将总超支从 20,000 元降至 **16,000 元**。试点项目预算为零，无法计算超支率。下一步可核对这笔支出的审批记录。','Marketing had the largest overrun. Operations saved 4,000, bringing the net overrun to **16,000**. Pilot had zero budget, so its percentage variance is undefined. Check the approval record for that expense.'),
t('[查看原始数据](budget.csv) · [用 SQL 复算并生成汇报](demo.md)','[Inspect the data](budget.csv) · [Run the SQL and draft a briefing](demo.md)'),
t('## 方法 02 · 试用一个技能','## Method 02 · Try a skill'),
t('打开[费用超支](skills/finance-spend-gap/SKILL.md)，把指令和下面这段话一起交给 AI。也可以按[安装说明](skills/README.md)在 Codex 中使用。','Paste the [spend gap instructions](skills/finance-spend-gap/SKILL.md) into your assistant with the request below, or [install the skill](skills/README.md) in Codex.'),
t('> 用 $finance-spend-gap 核对市场部月度费用。spend=62000，budget=50000，单位为人民币元。列出算式，并指出需要补查的证据。','> Use $finance-spend-gap for Marketing this month. spend=62000, budget=50000, both in CNY. Show the arithmetic and identify evidence needed to explain the difference.'),
t('**复核点**　62,000 − 50,000 = 12,000 元。仅凭汇总金额无法判断超支原因。','**Cross-check**　62,000 − 50,000 = 12,000 CNY. Totals alone cannot establish the cause.'),
t('| 研究方向 | 示例技能 | 复核要点 |','| Area | Example | Formula |')+'\n|---|---|---|\n'+table,
'<a id="tools"></a>',
t('## 工具柜 03 · 按研究步骤选工具','## Toolkit 03 · Choose a research tool'),
groups.map((g,i)=>'['+g.split('|')[l]+'](#group-'+i+')').join(' · '),
t('复核年报时，用 EdgarTools 找到原始披露，用 Docling 提取表格，再用 DuckDB 重算合计。记录报告期、页码和单位，方便回查。','Locate a filing with EdgarTools, extract tables with Docling and recompute totals in DuckDB. Record the period, page and units for review.'),
...groups.map((g,i)=>'<a id="group-'+i+'"></a>\n\n### '+g.split('|')[l]+'\n\n'+rows.filter(r=>r[4]===i).map(r=>'- **['+r[1]+'](https://github.com/'+r[0]+')** — '+r[2+l]).join('\n')),
t('## 附录 · 复现与贡献','## Appendix · Reproduce and contribute'),
t('下载并解压[项目](https://github.com/xArsenn/awesome-ai-finance/archive/refs/heads/main.zip)，打开 index.html 即可搜索。运行 node build.cjs 可复算示例并生成目录。','[Download the archive](https://github.com/xArsenn/awesome-ai-finance/archive/refs/heads/main.zip), unzip and open index.html to search. Run node build.cjs to check examples and rebuild the catalog.'),
'[Skills](skills/README.md) · [JSON](resources.json) · [Contributing](CONTRIBUTING.md)',
t('使用脱敏数据，核查第三方许可和费用。样例仅验证给定输入，实际业务结果仍需复核。','Use redacted data and check provider licenses and costs. Sample tests cover the supplied inputs. Review results before using them in practice.')
].join('\n\n')
}
