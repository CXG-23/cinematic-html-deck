const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..')
const names=['prism','ink','swiss','solar']
const gallery=['紫晶光室','青绿山河','磁力构成','晴海放映']
const heads=['紫晶<br>光室','青绿山河','磁力<br>构成','晴海放映']
const lead=['移动指针改变光线方向，轻点晶体激发光脉冲。','在纸上划过，墨色沿着笔尖慢慢晕开。','移动指针牵引磁针，轻点盘面触发冲击波。','拖动太阳调节天色，轻点海面泛起涟漪。']
const style=`
.cover-anchor,.cover-left,.cover-top-left{margin-left:2vw}
.cover-asym{justify-content:center}.cover-hint,.cover-right-rail,.drag-cue{display:none}
.hero-display{font-size:clamp(82px,9vw,146px);font-weight:400;letter-spacing:.08em;line-height:1.1}
.hero-num{color:#daaffb}.cover-anchor .btn-bar{gap:7px}
body:not(.daylight-mode) .machined-cta{background:#ecd8ff;color:#23142c}
.hero-lead,.cover-lead,.poster-desc,.cine-lead{font-size:clamp(15px,1.32vw,23px);max-width:36vw;margin-top:20px}
.cover-left{padding-top:10vh;max-width:42vw}.cover-title{font-size:clamp(50px,7.35vw,120px);letter-spacing:.05em;font-weight:500}
.cover-tag{letter-spacing:.18em}.cover-left .ink-btn{background:#8c301e;color:#fff6dd}
.poster-cover{grid-template-columns:33vw 1fr}.poster-left{border:0;padding-right:0}
.poster-title{font-size:clamp(62px,8.2vw,140px);line-height:1.03}.poster-desc{max-width:29vw}
.poster-index{letter-spacing:.05em}.poster-left .keycap{padding:12px}
.cover-top-left{padding-top:9vh}.cine-title{font-size:clamp(54px,7.4vw,126px);text-shadow:none;letter-spacing:.035em}
.cine-title,.cine-lead{color:#102f40;text-shadow:0 1px 10px #ffffef50}
.slide-layer h2{letter-spacing:.005em;text-wrap:balance}.slide-layer h2:after{display:block;content:'';width:54px;height:3px;background:currentColor;margin-top:12px;opacity:.7}
.slide-layer .interactive button{transition:transform .25s,box-shadow .25s}
.slide-layer .interactive button:hover{transform:translateY(-2px)}
@media screen and (max-width:1100px){.cover-left{max-width:48vw}.poster-cover{grid-template-columns:34vw 1fr}.poster-left .keycap{font-size:12px;padding:8px}}
@media print{.print-page:first-child{background:var(--poster-image) center/100% 100%!important}.print-page:first-child .cover-left{padding-top:68px}.print-page:first-child .poster-cover{grid-template-columns:34% 1fr}}
`
function enhance(){
 const dir=path.join(root,'originals')
 fs.readdirSync(dir).filter(f=>f.endsWith('.html')).sort().forEach((f,i)=>{
 let s=fs.readFileSync(path.join(dir,f),'utf8').replace(/\r\n/g,'\n')
 const url='data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',names[i]+'.webp')).toString('base64')
 const program=fs.readFileSync(path.join(root,'src/atelier.js'),'utf8').replace(/\r\n/g,'\n')
 const alt=["document.body.classList.contains('daylight-mode')","document.body.classList.contains('lacquer-mode')","document.body.classList.contains('anodized-mode')",'false'][i]
 const render=['renderPrism','renderInk','renderField','renderSea'][i]
 const insert=`
 ${program}
 const heroArt=new Image(), tool=instrument(${i+3})
 heroArt.src=getComputedStyle(document.documentElement).getPropertyValue('--poster-image').trim().slice(5,-2)
 function track(e){
   if(e.target.closest('button,input'))return
   tool.move(e.clientX/innerWidth*1440,e.clientY/innerHeight*810,e.type==='pointerdown')
 }
 addEventListener('pointermove',track)
 addEventListener('pointerdown',track)
 function decorated(){
   if(!heroArt.naturalWidth||${alt})return
   ctx.save();ctx.setTransform(canvas.width/1440,0,0,canvas.height/810,0,0)
   ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
   if(curSlide!==0){
    ctx.globalAlpha=curSlide===5?.44:.17
    ctx.drawImage(heroArt,0,0,1440,810)
    ctx.globalAlpha=.48;ctx.fillStyle=['#090818','#f9eed6','#fff8ee','#143a59'][${i}]
    ctx.fillRect(0,0,1440,810);ctx.restore();return
   }
   ctx.drawImage(heroArt,0,0,1440,810)
   tool.draw(ctx${i===3?',sunX,sunY':''});ctx.restore()
   const dial=document.getElementById('compassDeg');if(dial)dial.textContent=String(tool.heading()).padStart(3,'0')+'°'
 }
 `
 s=s.replace('<head>',()=>'<head>\n<!--\n'+fs.readFileSync(path.join(root,'LICENSE'),'utf8').replace(/\r/g,'')+'\n'+fs.readFileSync(path.join(root,'THIRD-PARTY-NOTICES.md'),'utf8').replace(/\r/g,'')+'\n-->').replace('</head>',()=>'<style>:root{--poster-image:url("'+url+'")}\n'+style+'</style></head>')
 .replace("if (a === 'pulse') { pulseWave = 1.0; }","if (a === 'pulse') { pulseWave = 1.0; tool.move(1320,120,true); }")
 .replace('const canvas = document.getElementById',()=>insert+'\n  const canvas = document.getElementById')
 .replace('requestAnimationFrame('+render+');','decorated(); requestAnimationFrame('+render+');')
 .replace(/<h1 class="([^"]+)">.*?<\/h1>/,(_,c)=>'<h1 class="'+c+'">'+heads[i]+'</h1>')
 .replace(/<p class="(hero-lead|cover-lead|poster-desc|cine-lead)">.*?<\/p>/,(_,c)=>'<p class="'+c+'">'+lead[i]+'</p>')
 .replace(/<title>.*?<\/title>/,'<title>'+gallery[i]+' · Cinematic HTML Deck</title>')
 .replace('SWIPE ON XUAN PAPER TO PAINT INK &amp; GOLD · 划动宣纸晕染墨韵','壹　／　山色　　MINERAL INK')
 .replace('01 / OPTICAL REFRACTION MONOLITH · 16:9','01　 /　 AMETHYST')
 .replace('SWISS KINETIC INSTALLATION','BAUHAUS').replace('CLICK CANVAS FOR SHOCKWAVE','KINETIC STUDY')
 .replace('进入光谱拆解','展开光谱').replace('启动工业矩阵','开始演示')
 .replace('切回折射暗室','切回紫晶光室')
 .replaceAll('升至正午钴蓝海','升至正午').replaceAll('降至熔金橘子海','降至日落')
 .replace(/(<h2 class="s-title">[^<·]+) · [^<]+<\/h2>/g,'$1</h2>')

 .replace(/(const guard = setTimeout[^\n]*?), 1800\)/g,'$1, 2600)')
 .replace(/(class="(?:machined-cta|silica-btn|paper-btn|keycap|glass-btn)"[^>]*>)([💎🤍🏔🌑⬜⬛🌅☀]️? )/gu,'$1')
 fs.writeFileSync(path.join(root,'templates',f),s)
 })
}
module.exports=enhance
if(require.main===module)enhance()


