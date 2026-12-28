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
 assert.equal(assets.filter(Boolean).length,editable?3:1)
 assert.equal(html.includes('id="authoring"'),editable)
}
check(studio,true)
for(const theme of ['kin','folio','offset'])for(const doc of samples)check(build({theme,doc,studio:false}),false)
const test=build({doc:{...samples[0],title:'x</script><script>invalid()'},studio:false})
assert.ok(!test.includes('<script>invalid()'))
console.log('OK: studio, nine offline decks, script syntax, model encoding and notices')

