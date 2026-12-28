function picture(n){return plates[n]}
const artLabels=['扇面流金','撕开套色','错版拼贴']
const artFields=['光幅','纸纹','切幅']
const decoded=plates.map(url=>{const im=new Image();if(url)im.src=url;return im})
function lightControls(){
 return `<button type="button" class="artMode" title="拖动画面，调整背景" data-light="open"><svg viewBox="0 0 24 24"><path d="M12 1Q13 10 22 12Q13 13 12 23Q11 13 2 12Q11 10 12 1Z"/></svg>${artLabels[theme]}</button>
 <div class="artDock" hidden><label>${artFields[theme]}<input aria-label="${artFields[theme]}" type="range" min="1" max="100"></label>
 <button data-light="reset">原图</button><button data-light="cancel">取消</button><button data-light="apply">定格</button></div>
 <div class="artTip" hidden>${['沿扇骨拖动光源，定格后用于封面与尾页','在画面上拖动，定格后用于封面与尾页','上下选取切面，左右移动色版，定格后用于封面与尾页'][theme]}</div>`
}
function indexArt(el,print){
 let box=document.createElement('div')
 box.className='indexArt';box.setAttribute('aria-hidden','true')
 box.innerHTML='<i></i><i></i><i></i>'
 $('.copy',el).append(box)
 if(!print)all('.entry',el).forEach((b,i)=>{
  function focus(){box.style.setProperty('--pan',(40+14*i)+'%');box.style.setProperty('--shift',(i-2)*10+'px')}
  b.onpointerenter=b.onfocus=focus
 })
}
function artwork(el,print){
 const n=theme,source=decoded[n],root=$('.poster',el),cv=$('.optics',el),ctx=cv.getContext('2d'),dock=$('.artDock',el),tip=$('.artTip',el),input=$('input',dock),op=$('.artMode',el)
 const stored=()=>doc.light?.[n]||null
 const defaults=[{x:.64,y:.36,v:68},{x:.77,y:.41,v:52},{x:.86,y:.578,v:42}]
 let active=false,p=stored(),raf=0,blue=null
 cv.width=1440;cv.height=810
 function renderArt(){
  raf=0;ctx.clearRect(0,0,1440,810)
  if(!p||!source.naturalWidth)return
  ctx.save()
  let {x,y,v}=p;v/=100
  if(n===0){
   // Align the gilding with the vanishing point of the ribs.
   const X=x*1440,Y=y*810,origin=[1166,855],a=Math.atan2(Y-origin[1],X-origin[0])
   ctx.globalCompositeOperation='screen'
   ctx.translate(...origin);ctx.rotate(a)
   for(let j=-9;j<=9;j++){
    ctx.save();ctx.rotate(j*.053)
    let energy=Math.exp(-Math.pow(j/(1.9+v*4),2))*(.68+.28*Math.cos(a*89+j*3.2))
    let foil=ctx.createLinearGradient(0,-35,0,35)
    foil.addColorStop(0,'#ffac3200');foil.addColorStop(.49,'#ffca62a0');foil.addColorStop(.51,'#fff6cfdb');foil.addColorStop(1,'#ffe08c00')
    ctx.globalAlpha=energy;ctx.fillStyle=foil
    ctx.beginPath();ctx.moveTo(244,-3);ctx.lineTo(883,-34);ctx.lineTo(888,38);ctx.lineTo(244,7);ctx.fill();ctx.restore()
   }
   ctx.setTransform(1,0,0,1,0,0)
   let l=ctx.createRadialGradient(X,Y,2,X,Y,55+230*v)
   l.addColorStop(0,'#fffaca99');l.addColorStop(.32,'#ffda6847');l.addColorStop(1,'#fdb75000')
   ctx.fillStyle=l;ctx.fillRect(0,0,1440,810)
   for(let j=1;j<380;j++){
    let r=(j*.8+15)*v+.09*j,t=j*4.4885,u=X+r*Math.cos(t)*1.23,w=Y+r*Math.sin(t)-.42*(u-X)
    let size=.55+Math.pow(Math.sin(j*101.3),10)*3
    ctx.fillStyle=j%4?'#ffe68aac':'#fffbdacc';ctx.fillRect(u,w,size,size*.91)
   }


  }else if(n===1){
   if(!blue){
    blue=document.createElement('canvas');blue.width=1440;blue.height=810
    let c=blue.getContext('2d');c.drawImage(source,0,0,1440,810)
    let img=c.getImageData(0,0,1440,810),a=img.data
    for(let k=0;k<a.length;k+=4){
     let d=(a[k]*.36+a[k+1]*.54+a[k+2]*.10)/255
     a[k]=8+240*d*d;a[k+1]=21+220*d**1.55;a[k+2]=46+185*Math.min(1,d*2.05)
    }
    c.putImageData(img,0,0)
   }
   const rip=new Path2D()
   for(let i=-2;i<816;i+=2){
    let jag=Math.sin(i*.068)*7+Math.cos(i*.023)*15+Math.sin(91*i)*3+Math.sin(i*.46)*4+Math.sin(.33*i)
    let u=x*1440+(y-.5)*(i-405)*1.7+jag*(.27+1.6*v)
    if(i<0)rip.moveTo(u,i);else rip.lineTo(u,i)
   }
   rip.lineTo(1500,820);rip.lineTo(1500,-2);rip.closePath()
   ctx.strokeStyle='#fff4d7';ctx.lineWidth=6+v*10;ctx.stroke(rip)
   ctx.clip(rip);ctx.drawImage(blue,0,0)
  }else{
   // Set a diagonal cut, then offset alternate strips like two plates on a press.
   const Y=y*810,offset=(x-.62)*340, width=30+125*v
   ctx.beginPath();ctx.rect(550,0,890,810);ctx.clip()
   for(let i of [-1,1,0]){
    ctx.save()
    let top=Y+(i<0?-.83:i>0?.54:-.5)*width,h=width*(i===0?1:i<0?.24:.105)
    let sx=offset*(i===0?1:i===1?.8:-.65)
    ctx.beginPath();ctx.moveTo(420,top+94);ctx.lineTo(1460,top-76)
    ctx.lineTo(1460,top-76+h);ctx.lineTo(420,top+94+h);ctx.closePath();ctx.clip()
    ctx.fillStyle='#edff03';ctx.fillRect(0,0,1440,810)
    ctx.drawImage(source,sx,0,1440,810)
    if(i<0){
     ctx.globalCompositeOperation='multiply';ctx.fillStyle='#f0ff10';ctx.fillRect(0,0,1440,810)
    }
    if(!i){
     ctx.globalCompositeOperation='difference';ctx.fillStyle='#ffffff';ctx.fillRect(0,0,1440,810)
     ctx.globalCompositeOperation='multiply';ctx.fillStyle='#f0ff00';ctx.fillRect(0,0,1440,810)
    }
    ctx.restore()
   }


  }
  ctx.restore()
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(renderArt)}
 if(source.naturalWidth){if(p)renderArt()}else source.addEventListener('load',()=>{if(el.isConnected&&p)renderArt()},{once:true})
 if(print)return
 function setMode(show){
  active=show;el.classList.toggle('exploring',show)
  dock.hidden=tip.hidden=!show;op.hidden=show
  for(let s of ['header','footer','.coverText'])$(s,el).inert=show
  if(show){p={...(stored()||defaults[n])};input.value=p.v;input.focus({preventScroll:true})}
  else{p=stored();op.focus({preventScroll:true})}
  renderArt()
 }
 op.onclick=()=>setMode(true)
 dock.onclick=e=>{
  let k=e.target.dataset.light
  if(k==='reset'){p=null;renderArt();return}
  if(k==='apply'){doc.light??={};doc.light[n]=p?{...p}:null;book.replaceChildren()}
  if(k==='cancel'||k==='apply')setMode(false)
 }
 input.oninput=()=>{p={...(p||defaults[n]),v:+input.value};schedule()}
 function locate(e){
  if(!active||e.target.closest('button,.artDock'))return
  const r=root.getBoundingClientRect()
  p={x:Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)),v:+input.value}
  schedule()
 }
 root.onpointerdown=e=>{if(active&&!e.target.closest('button,.artDock')){root.setPointerCapture(e.pointerId);locate(e)}}
 root.onpointermove=e=>{
  if(active){if(root.hasPointerCapture(e.pointerId))locate(e);return}
  if(stored()||reduced()||e.pointerType!=='mouse')return
  if(e.target.closest('button,.coverText')){if(p){p=null;schedule()}return}
  let r=root.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  let over=n===0?x>.28:n===2?x>.44:x>.56
  p=over?{x,y,v:34}:null;schedule()
 }
 root.onpointerleave=()=>{if(!active&&!stored()){p=null;schedule()}}
}

