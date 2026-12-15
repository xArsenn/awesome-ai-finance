const fs=require('node:fs'),rows=require('./resources.json')
const groups=['票据与文档|Documents','账务与经营分析|Accounting & FP&A','金融数据|Financial data','模型与智能体|Models & agents','量化研究|Quant research','评测数据集|Benchmarks']
const cat=i=>rows[i][4]
const link=r=>'https://github.com/'+r[0]
const save=(p,s)=>fs.writeFileSync(p,s+'\n')
if(new Set(rows.map(r=>r[0])).size!==rows.length||rows.some(r=>r.length!==5||!r.slice(0,4).every(Boolean)||!groups[r[4]]))throw Error('Check catalog')
for(let l of [0,1]){
let t=(a,b)=>l?b:a
let md='# Awesome AI Finance\n\n'+t('[English](README.md) · 简体中文','English · [简体中文](README.zh-CN.md)')+' · [Web](index.html) · [JSON](resources.json) · [Contribute](CONTRIBUTING.md)\n\n'+t('为财务人员和开发者精选的 AI 工具、数据源和核验工具。每个条目都指向上游项目。','A field guide to AI tools, data sources and verification tools for finance teams and developers. Every entry links to its upstream project.')+'\n\n## '+t('从任务开始','Start with a task')+'\n\n'+t('- **月度经营分析** · [下载示例数据](budget.csv)，按[操作指南](demo.md)计算差异，再让模型解释。\n- **年报问答** · EdgarTools 找原文 → Docling 提取表格 → FinanceBench 评估回答依据。\n- **发票入账** · PaddleOCR 识别 → 人工核对税额与发票号 → Beancount 检查借贷平衡。','- **Monthly review** · Use the [sample CSV](budget.csv) and [walkthrough](demo.md) to compute variances before asking for commentary.\n- **Annual reports** · Find filings with EdgarTools, extract tables with Docling and use FinanceBench for grounding tests.\n- **Invoices** · Read with PaddleOCR, verify tax and invoice IDs manually, then check balance with Beancount.')+'\n\n'+groups.map((g,j)=>'['+g.split('|')[l]+'](#group-'+j+')').join(' · ')+'\n'
groups.forEach((g,j)=>{md+='\n<a id="group-'+j+'"></a>\n\n## '+g.split('|')[l]+'\n\n'+rows.filter((_,i)=>cat(i)===j).map(r=>'- **['+r[1]+']('+link(r)+')** — '+r[2+l]).join('\n')+'\n'})
save(l?'README.md':'README.zh-CN.md',md+'\n> '+t('仅供学习和研究。先用脱敏样本，核查上游许可、数据条款与 API 费用。模拟结果不代表未来收益。下载后双击 index.html 可搜索。','For education and research. Use redacted samples and check licenses, data terms and API costs. Simulations do not predict returns. Open index.html locally to search.'))
}
let html=fs.readFileSync('template.html','utf8').replace('/*DATA*/',JSON.stringify([groups,rows.map((r,i)=>r)]).replaceAll('<','\\u003c'))
save('index.html',html)
