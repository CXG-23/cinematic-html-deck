// Node.js 18+ · no network or npm packages required.
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname,'..')
const read = name => fs.readFileSync(path.join(root,name),'utf8').replace(/\r\n/g,'\n')
const examples = require('../src/data.cjs')
const chooseDeck=require('../src/choose.cjs')
const themes = ['kin','folio','offset','prism','ink','swiss','solar']
const images = ['gilt','sumi','offset',...themes.slice(3)]
const json = value => JSON.stringify(value,null,2).replaceAll('<','\\u003c')
function build({doc=examples[0],theme='auto',studio=true}={}){
  const n=theme==='auto'?chooseDeck(doc).index:themes.indexOf(theme)
  if(n<0)throw Error('Use auto or '+themes.join(', '))
  if(!Array.isArray(doc.slides)||doc.slides[0]?.type!=='cover'||doc.slides.at(-1)?.type!=='end'||doc.chapters?.length!==7)throw Error('Expected cover, content, end and seven chapter records')
  const assets = images.map((name,i)=>studio||i===n?'data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',name+'.webp')).toString('base64'):null)
  return `<!doctype html>
<html lang="zh-CN">
<head>
<!-- cinematic-html-deck
${read('LICENSE').trim()}
-->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cinematic HTML Deck</title>
<style>
${['main','ui','direction','print','scenes'].map(file=>read('src/'+file+'.css')).join('\n')}
</style>
</head>
<body>
<div id="toolbar"></div>
<div id="desk"><div id="board"><main id="stage"></main><div id="fxStage" hidden></div></div></div>
<aside id="panel" hidden></aside><dialog id="qaModal"></dialog><div id="printBook"></div>
<!-- Edit model.doc to replace content. Keep data as JSON, with < escaped as \\u003c. -->
<script id="model" type="application/json">${json({theme:n,auto:studio&&theme==='auto',studio,doc:studio?doc:{...doc,audience:undefined,purpose:undefined}})}</script>
<script id="examples" type="application/json">${json(studio?examples:[])}</script>
<script id="assets" type="application/json">${json(assets)}</script>
<script>
const plates=JSON.parse(document.getElementById('assets').textContent)
${read('src/choose.cjs')}
${read('src/atelier.js')}
const renderers=[${require('./scenes.cjs')(read)}]
${['art','render','engine','scenes'].map(file=>read('src/'+file+'.js')).join('\n')}
</script>
${studio?'<script id="authoring">\n'+read('src/studio.js')+'\n</script>':''}
<script>
if(studio){
  let selected=${JSON.stringify(themes)}.indexOf(new URLSearchParams(location.search).get('theme'))
  if(selected>=0){theme=selected;automatic=false}
  mountStudio()
}
document.title=studio?'Cinematic HTML Deck · '+doc.title:doc.title
style(theme);map();fit();resetTime();show(0,true)
new ResizeObserver(fit).observe($('#desk'))
if(prints){document.body.classList.add('printing');paintPrint()}
window.addEventListener('load',()=>{if(prints)paintPrint()})
</script>
</body>
</html>
`
}
module.exports=build
if(require.main===module){
 if(!process.argv[2])require('./enhance.cjs')()
 const [input,theme='auto',out]=process.argv.slice(2)
 const output=input?out:path.join(root,'templates','Cinematic-Deck.html')
 if(!output||input&&path.resolve(input)===path.resolve(output))throw Error('Usage: node scripts/build.cjs talk.json kin talk.html')
 const doc=input?JSON.parse(fs.readFileSync(input,'utf8')):undefined
 if(input&&theme==='auto')console.log('Auto:',chooseDeck(doc).name,chooseDeck(doc).reason)
 const html=build({doc,theme,studio:!input})
 fs.writeFileSync(output,html)
 console.log('Built',output)
}
