const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],body=document.body,deck=q('.deck'),dialog=q('dialog'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let items=[['profile.jpg','Graduation day'],['soccer-game.mp4','Match day'],['bowling.mp4','Going for a strike']],at=0;
function theme(dark){body.classList.toggle('night',dark);q('.theme').setAttribute('aria-pressed',dark);try{localStorage.setItem('keepsake-theme',dark?'dark':'light')}catch{}}
let dark=false;try{dark=localStorage.getItem('keepsake-theme')==='dark'}catch{}theme(dark);q('.theme').onclick=()=>theme(!body.classList.contains('night'));

function playback(){let m=q('[data-pos="0"]')?.firstChild,b=q('#play');b.hidden=!at;b.textContent=m?.paused?'▶':'Ⅱ';b.setAttribute('aria-label',m?.paused?'Play clip':'Pause clip')}
q('#play').onclick=()=>{let m=q('[data-pos="0"]').firstChild;if(m.paused)m.play().catch(()=>{});else m.pause()};
function populate(){deck.replaceChildren();items.forEach(([url,label,name],i)=>{
let card=document.createElement('button');card.className='card';let m=document.createElement(i?'video':'img');if(i){m.onpause=m.onplay=m.onended=playback;m.muted=true;m.playsInline=true;m.preload='auto';m.src=url+'#t=0.35';}else{m.alt='Shayan Siddiqui';m.src=url}
let cap=document.createElement('i');cap.textContent=label;card.append(m,cap);card.onclick=()=>{if(!dragged)select(i===at?at+1:i)};deck.append(card);

})}
function select(i){let n=items.length;at=(i+n)%n;let item=items[at];all('.card').forEach((card,k)=>{let pos=(k-at+n)%n;if(pos===n-1)pos=-1;card.dataset.pos=pos;card.tabIndex=0;card.setAttribute('aria-label',pos?'Show '+items[k][1]:'Next moment after '+item[1]);let m=card.firstChild;if(k){if(pos===0&&!reduce&&!dialog.open)m.play().catch(()=>{});else m.pause()}});
playback();let count=q('.controls span');count.className='';count.textContent='0'+(at+1)+' / 0'+n;count.setAttribute('aria-label',item[1]+', '+(at+1)+' of '+n);
}

let start,dragged=false;deck.onpointerdown=e=>{dragged=false;start=e.clientX;e.target.closest('button')?.setPointerCapture(e.pointerId)};deck.onpointermove=e=>{if(start==null)return;let d=e.clientX-start;if(Math.abs(d)>7){dragged=true;let card=q('[data-pos="0"]');card.style.translate=Math.max(-160,Math.min(160,d))+'px 0'}};function end(e){if(start==null)return;let d=e.clientX-start;start=null;all('.card').forEach(c=>c.style.translate='');if(e.type==='pointerup'&&Math.abs(d)>35)select(at-Math.sign(d));setTimeout(()=>dragged=false,80)}deck.onpointerup=deck.onpointercancel=end;deck.ondragstart=e=>e.preventDefault();
all('.controls button')[0].onclick=()=>select(at-1);all('.controls button')[1].onclick=()=>select(at+1);
document.onkeydown=e=>{if(e.target.tagName==='VIDEO'||dialog.open||e.altKey||e.metaKey||e.ctrlKey)return;if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();select(at+(e.key==='ArrowRight'?1:-1))}};
q('.expand').onclick=()=>{let m=q('[data-pos="0"]').firstChild;m.pause?.();let copy=m.cloneNode();q('dialog div').replaceChildren(copy);dialog.showModal();if(at){copy.controls=true;copy.muted=true;copy.play().catch(()=>{})}};
q('dialog button').onclick=()=>dialog.close();dialog.onclose=()=>{q('dialog div').replaceChildren();select(at)};

populate();select(0);
