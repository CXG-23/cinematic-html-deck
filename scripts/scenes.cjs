// Reuse the four original canvas renderers without their demo text or global navigation.
const files=['01-optical-prism','02-mineral-ink-scroll','03-swiss-monolith','04-solar-horizon']
module.exports=function scenes(read){
 return files.map((file,index)=>{
  const html=read('originals/'+file+'.html')
  const start=html.lastIndexOf('const canvas = document.getElementById(')
  const end=html.indexOf('function slideHTML',start)
  if(start<0||end<=start)throw Error('Renderer not found in '+file)
  const main=['renderPrism','renderInk','renderField','renderSea'][index]
  let code=html.slice(start,end).replace(/^const canvas = [^\n]+\n/,'')
    .replaceAll('innerWidth','1440').replaceAll('innerHeight','810')
    .replace(/Math.min\(devicePixelRatio \|\| 1, 2\)/g,'1')
    .replace("addEventListener('resize', resize);",'')
    .replace(/(?:canvas\.)?addEventListener\('pointer/g,"bind('pointer")
    .replace(/document.body.classList.contains\('[^']+'\)/g,'alternate')
    .replace("params.get('theme') === 'alt'",'alternate')
    .replace(/document.getElementById\('[^']+'\)/g,'null')
    .replace('if (isPrint) return;','')
    .replace('requestAnimationFrame('+main+');','')
    .replace('  '+main+'();','  return '+main+';')
  if(!code.includes('return '+main+';')||code.includes('addEventListener('))throw Error('Unrecognized canvas setup in '+file)
  return 'function(canvas,bind,alternate,curSlide){\n'+code+'\n}'
 }).join(',\n')
}
