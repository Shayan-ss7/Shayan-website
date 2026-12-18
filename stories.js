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
