const fs=require('node:fs'),rows=require('./resources.json')
const groups=['票据与文档|Documents','账务与经营分析|Accounting & FP&A','金融数据|Financial data','模型与智能体|Models & agents','量化研究|Quant research','评测数据集|Benchmarks']
const cat=i=>rows[i][4]
const link=r=>'https://github.com/'+r[0]
const save=(p,s)=>fs.writeFileSync(p,s+'\n')
if(new Set(rows.map(r=>r[0])).size!==rows.length||rows.some(r=>r.length!==5||!r.slice(0,4).every(Boolean)||!groups[r[4]]))throw Error('Check catalog')
const pack=require('./skills.cjs')
for(const l of [0,1])save(l?'README.md':'README.zh-CN.md',require('./guide.cjs')(l,groups,rows,pack))
let html=fs.readFileSync('template.html','utf8').replace('/*DATA*/',JSON.stringify([[...groups,...pack.groups],[...pack.cards.map(r=>[...r.slice(0,4),r[4]+groups.length]),...rows]]).replaceAll('<','\\u003c'))
save('index.html',html)
