// Adjacent panels sample one continuous noise field in document coordinates.
;(()=>{
const stone=document.createElement('div')
stone.id='stone'
stone.setAttribute('aria-hidden','true')
document.body.prepend(stone)
function marble(canvas,offset){
 const w=canvas.width=Math.min(1120,Math.max(480,canvas.clientWidth)),h=canvas.height=740,ctx=canvas.getContext('2d'),field=ctx.createImageData(w,h);
 let seed=71;const values=Float32Array.from({length:65536},()=>((seed=seed*16807%2147483647)/2147483647-.5));
 function noise(x,y){
 let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,k=a+b*256;
 u*=u*(3-2*u);v*=v*(3-2*v);
 return (values[k&65535]*(1-u)+values[(k+1)&65535]*u)*(1-v)+(values[(k+256)&65535]*(1-u)+values[(k+257)&65535]*u)*v
 }
 for(let y=0,p=0;y<h;y++)for(let x=0;x<w;x++){
 let u=x/w,v=offset+y/h,z=0;
 for(let f=1;f<256;f*=2)z+=noise(4*f*u,3*f*v)/f;
 let d=Math.abs(Math.sin(8*(u+.52*v+.25*z)+.3)),edge=Math.min(1,Math.abs(u-.5)*2+.15*Math.abs(Math.cos(Math.PI*v)));
 field.data[p++]=255;field.data[p++]=255;field.data[p++]=255;field.data[p++]=edge*edge*(15+24*z+64/(1+2500*d*d)+25/(1+50*d*d))
 }
 ctx.putImageData(field,0,0);
}
// Draw just ahead of the viewport, without a scroll handler.
const nearby=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  const panel=entry.target
  nearby.unobserve(panel)
  marble(panel,Number(panel.dataset.row))
 }
},{rootMargin:'850px 0px'})
function addPanel(){
 const panel=document.createElement('canvas')
 panel.dataset.row=stone.childElementCount
 stone.append(panel)
 nearby.observe(panel)
 return panel
}
const first=addPanel()
function fit(){
 const height=first.getBoundingClientRect().height
 if(!height)return
 const count=Math.max(1,Math.ceil(stone.clientHeight/height))
 while(stone.childElementCount<count)addPanel()
 while(stone.childElementCount>count){
  nearby.unobserve(stone.lastElementChild)
  stone.lastElementChild.remove()
 }
}
new ResizeObserver(fit).observe(stone)
fit()
})();
(()=>{
 const get=s=>document.querySelector(s),list=s=>Array.from(document.querySelectorAll(s))
 if(!document.body.classList.contains('detail')){
  for(const a of list('.teaser')){
   const v=a.querySelector('video')
   if(!v)continue
   function play(){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{})}
   function stop(){v.pause();if(v.readyState)v.currentTime=0}
   a.onpointerenter=e=>{if(e.pointerType==='mouse')play()}
   a.onpointerleave=a.onblur=stop
   a.onfocus=play
  }
  return
 }
 const toggle=get('.theme')
 function setNight(night){
  document.body.classList.toggle('night',night)
  toggle.setAttribute('aria-pressed',night)
  try{localStorage.setItem('keepsake-theme',night?'dark':'light')}catch{}
 }
 try{setNight(localStorage.getItem('keepsake-theme')==='dark')}catch{setNight(false)}
 toggle.onclick=()=>setNight(!document.body.classList.contains('night'))
 window.addEventListener('pageshow',()=>{try{setNight(localStorage.getItem('keepsake-theme')==='dark')}catch{}})
 const dialog=get('dialog'),images=list('.zoom img'),large=dialog.querySelector('img')
 let pos=0
 function show(i){
  pos=(i+images.length)%images.length
  large.src=images[pos].src;large.alt=images[pos].alt
  get('dialog span').textContent=(pos+1)+' / '+images.length+' · '+large.alt
  if(!dialog.open)dialog.showModal()
 }
 images.forEach((image,i)=>image.parentNode.onclick=()=>show(i))
 get('.close').onclick=()=>dialog.close()
 list('dialog div button').forEach((b,i)=>b.onclick=()=>show(pos+(i?1:-1)))
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
 const parts=list('.chapter'),links=list('aside a')
 function highlight(){
  const i=parts.reduce((active,part,j)=>part.getBoundingClientRect().top<innerHeight*.32?j:active,0)
  links.forEach((a,k)=>{if(k===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
 }
 highlight();addEventListener('scroll',highlight,{passive:true})
 const videos=list('video')
 videos.forEach(v=>v.onplay=()=>videos.forEach(other=>{if(v!==other)other.pause()}))
})()
window.addEventListener('pageshow',()=>{
 try{
 const night=localStorage.getItem('keepsake-theme')==='dark'
 document.body.classList.toggle('night',night)
 document.querySelector('.theme').setAttribute('aria-pressed',night)
 }catch{}
})
