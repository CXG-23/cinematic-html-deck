const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm')
const build=require('./build.cjs'),samples=require('../src/data.cjs')
const studio=fs.readFileSync(path.join(__dirname,'../templates/Cinematic-Deck.html'),'utf8').replace(/\r\n/g,'\n')
assert.equal(studio,build(),'Rebuild the studio after changing its source')
function check(html,editable){
 assert.ok(html.includes('MIT License'))
 assert.ok(!/<(?:script|img|link)\b[^>]*\s(?:src|href)=["']https?:/i.test(html))
 const scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
 for(const [,tag,body] of scripts){
  if(tag.includes('application/json'))JSON.parse(body)
  else new vm.Script(body)
 }
 const assets=JSON.parse(scripts.find(x=>x[1].includes('id="assets"'))[2])
 assert.equal(assets.filter(Boolean).length,editable?7:1)
 assert.equal(html.includes('id="authoring"'),editable)
}
check(studio,true)
for(const theme of ['kin','folio','offset','prism','ink','swiss','solar','auto'])for(const doc of samples)check(build({theme,doc,studio:false}),false)
const test=build({doc:{...samples[0],title:'x</script><script>invalid()'},studio:false})
assert.ok(!test.includes('<script>invalid()'))
console.log('OK: studio, 24 offline decks, script syntax, model encoding and notices')


const choose=require('../src/choose.cjs')
const cases={'博物馆馆藏':'kin','社区阅读':'folio','品牌海报':'offset','量子光学实验':'prism','生态保护区':'ink','机器人制造':'swiss','海岛旅行':'solar','未定题目':'folio'}
for(const [title,id] of Object.entries(cases))assert.equal(choose({title}).id,id)
assert.equal(choose({title:'阶段总结',audience:'机器人制造工程师'}).id,'swiss')
const folder=path.join(__dirname,'../templates')
const files=fs.readdirSync(folder).filter(f=>/^0.*\.html$/.test(f))
assert.equal(files.length,4)
for(const file of files){
 const html=fs.readFileSync(path.join(folder,file),'utf8')
 assert.ok(html.includes('data:image/webp;base64,')&&html.includes('function decorated()'))
 assert.ok(html.includes('Julian Garnier')&&html.includes('MIT License'))
 for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1])
 const b=html.match(/const BEATS = \[([\s\S]*?)\];/)
 assert.ok(b,file+' lacks beat array')
 const states=vm.runInNewContext('['+b[1]+']',{}, {timeout:500})
 assert.equal(states.length,10)
 assert.equal(new Set(states.map(b=>b.slide)).size,6)
}
console.log('OK: 9 selection cases and 4 native galleries with 6 screens and 10 beats each.')
