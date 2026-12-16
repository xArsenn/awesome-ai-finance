const flow=require('./figures.cjs')
const fs=require('fs'),assert=require('assert')
let groups=[],cards=[],index=['![Research notebook](../notebook.png)','# Finance Skills · 财务技能','Each folder works independently. Copy one folder into ~/.codex/skills/ and start a new session, or paste its instructions into your assistant. Use dummy data first.','将所需子目录复制到 ~/.codex/skills/ 后开启新会话，也可直接复制指令。示例：用 $finance-spend-gap 分析本月费用，spend=120，budget=100，单位万元。','Ratios use decimals. In the examples 0.25 means 25%. 比率按小数输入，金额和数量采用一致单位。']
const names=new Set()
for(const line of fs.readFileSync('metrics.txt','utf8').trim().split(/\r?\n/)){
if(line.startsWith('#')){groups.push(line.slice(1));index.push('<a id="field-'+(groups.length-1)+'"></a>','## '+line.slice(1).replace('|',' · '));continue}
const [id,title,formula,values,expected,check]=line.split(' ')
const name='finance-'+id,dir='skills/'+name,en=id.replaceAll('-',' ')
assert(!names.has(name)&&check);names.add(name)
const fields=[...new Set(formula.match(/[a-zA-Z][a-zA-Z0-9]*/g).filter(x=>!['min','max','abs'].includes(x)))]
const nums=values.split(',').map(Number)
assert.equal(fields.length,nums.length,id)
assert(/^[a-zA-Z0-9+*/(),.-]+$/.test(formula))
const actual=Function(...fields,'min','max','abs','return '+formula)(...nums,Math.min,Math.max,Math.abs)
assert(Math.abs(actual-Number(expected))<1e-8,id)
const sample=fields.map((k,i)=>k+'='+nums[i]).join(', ')
fs.mkdirSync(dir,{recursive:true})
flow(dir+'/example.svg',[['FORMULA',formula],['SUBSTITUTE',formula.replace(/[a-zA-Z][a-zA-Z0-9]*/g,k=>fields.includes(k)?(nums[fields.indexOf(k)]<0?'('+nums[fields.indexOf(k)]+')':nums[fields.indexOf(k)]):k)],['RESULT',expected]])
fs.writeFileSync(dir+'/SKILL.md',`---
name: ${name}
description: "Use for ${en} analysis (${title}) using ${fields.join(', ')}. Calculate and reconcile the result for a finance review."
---

# ${title} · ${en}

1. 确认分析期间、主体与单位。将原始列映射到 ${fields.join(', ')}，列出来源。缺项先询问，不能用示例代填。
2. ${check}。同笔交易去重，币种或期间不一致时先分组。百分比转小数。
3. 用计算器或代码计算 \`${formula}\`。分母非正时标记 N/A 并解释。保留中间精度，最终展示时再舍入。
4. 输出范围、来源、代入式、结果及单位、待核实事项。区分已知事实和推测。仅做分析，不改账。

## Example · 自测

![${title} · ${en}](example.svg)

${sample} → ${expected}

## English

Map the supplied records to the named inputs for one entity and period. Ask for missing fields. Keep currencies separate and use decimal rates. Evaluate the formula above with a calculator, flag nonpositive denominators as N/A and round only at presentation. Show sources, substitution, units and one check specific to ${en}. Reply in the user's language. Do not post entries.
`)
index.push('- ['+title+' · '+en+']('+name+'/SKILL.md) — '+check)
cards.push(['xArsenn/awesome-ai-finance/blob/main/'+dir+'/SKILL.md',title+' · '+en,check,formula,groups.length-1])
}
fs.writeFileSync('skills/README.md',index.join('\n\n').replaceAll('\n\n- ','\n- ')+'\n')
console.log(cards.length,'examples passed')
module.exports={groups,cards}
