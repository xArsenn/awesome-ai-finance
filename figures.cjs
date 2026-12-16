const fs=require('fs')
fs.mkdirSync('figures',{recursive:true})
const ink='#102d41',teal='#087477',red='#b44023'
const text=(x,y,s,size=19,color=ink,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="monospace" font-size="${size}" fill="${color}">${s}</text>`
function save(file,height,body){
fs.writeFileSync(file,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 ${height}" width="960" height="${height}">
<defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#dae1d9"/></pattern></defs>
<rect width="100%" height="100%" fill="#fff9eb"/><rect width="100%" height="100%" fill="url(#grid)"/>
${body}</svg>\n`)
}
function flow(file,steps){
let w=930/steps.length
save(file,110,steps.map(([a,b],i)=>{
let x=15+w*(i+.5)
return text(x,39,a,Math.min(18,(w-16)/a.length*1.55),teal)+text(x,79,b,Math.min(24,(w-15)/b.length*1.5),i===steps.length-1?red:ink)+(i?text(x-w/2,65,'→',24):'')
}).join(''))
}
flow('figures/contribute.svg',[['01','Choose a source'],['02','Add an example'],['03','Run build.cjs'],['04','Review changes']])
let data=fs.readFileSync('budget.csv','utf8').trim().split(/\r?\n/).slice(1).map(line=>{let [name,b,a]=line.split(',');return [name,+b,+a]})
let gap=data.reduce((s,[,b,a])=>s+a-b,0)
let scale=290/Math.max(...data.map(([,b,a])=>Math.abs(a-b)),1)
let sign=n=>(n>0?'+':'')+n.toLocaleString('en-US')
save('figures/variance.svg',322,text(32,40,'ACTUAL − BUDGET   /   CNY',21,ink,'start')+text(925,40,'TOTAL  '+sign(gap),22,red,'end')+
'<path d="M500 62V289" stroke="#102d41" stroke-dasharray="4 3"/>'+text(500,307,'0',16)+
data.map(([name,b,a],i)=>{
let y=91+54*i,x=500+(a-b)*scale,c=a>b?red:teal
return text(32,y+7,name,20,ink,'start')+`<path d="M500 ${y}H${x}" stroke="${c}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`+text(925,y+7,sign(a-b),21,c,'end')
}).join(''))
module.exports=flow
