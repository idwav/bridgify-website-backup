(()=>{const s=document.querySelector('.rc-section');if(!s)return;new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('rc-visible',e.isIntersecting)),{threshold:.08}).observe(s);s.querySelector('.rc-add').addEventListener('click',e=>{const added=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',String(added));e.currentTarget.textContent=added?'Added ✓':'Add to trip';s.querySelector('.rc-added-label').textContent=added?'London Eye ✓':'Not added';s.querySelector('.rc-status').textContent=added?'London Eye added to this example trip.':''})})();
/* Six moments: one is "on" at a time. Desktop shows only that screen (see otas-recommend.css); it moves on by itself
   every 6s while the section is on screen, until the visitor picks a moment. */
(()=>{const s=document.querySelector('.rc-section .rc-six');if(!s)return;const st=[...s.querySelectorAll('.rc-stages>div')],sc=[...s.querySelectorAll('.rc-screens>article'),...s.querySelectorAll('.rc-stage>.rs-scene')];
let on=0,auto=true,seen=false,timer=0,wrap=null;const set=i=>{on=(i+st.length)%st.length;st.forEach((e,k)=>{e.classList.toggle('rc-on',k===on);e.setAttribute('aria-pressed',String(k===on))});sc.forEach((e,k)=>e.classList.toggle('rc-on',k%st.length===on))};
const wide=matchMedia('(min-width:600px)'),calm=matchMedia('(prefers-reduced-motion:reduce)'),held=()=>!!s.querySelector('.ad-pin.is-on');/* held: the phone layer has pinned the bar and steps it with the scroll */
const tick=()=>{clearInterval(timer);if(auto&&seen&&wide.matches&&!calm.matches)timer=setInterval(()=>set(on+1),6000)};
st.forEach((e,i)=>{e.setAttribute('role','button');e.tabIndex=0;const pick=()=>{if(wrap||held())return;auto=false;tick();set(i)};e.addEventListener('click',pick);e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick()}})});
new IntersectionObserver(es=>{seen=es[0].isIntersecting;tick()},{threshold:.3}).observe(s.closest('section'));wide.addEventListener('change',tick);set(0);s.querySelector('.rc-stages').addEventListener('rc-step',e=>set(e.detail));
/* Desktop and tablet with room (600+ wide since 4 Dec 2026, owner: the iPad did not step with the scroll; 701+ tall): the section pins under the header and the page's scroll steps through the
   six moments, as on Hotels. The wrapper exists only while that holds, so tablet and phone keep their own DOM. */
const sec=s.closest('section'),pinMQ=matchMedia('(min-width:600px) and (min-height:701px) and (prefers-reduced-motion:no-preference)');
const range=()=>wrap.offsetHeight-sec.offsetHeight;
const onScroll=()=>{if(!wrap)return;const p=Math.min(1,Math.max(0,(64-wrap.getBoundingClientRect().top)/range()));const i=Math.min(st.length-1,Math.floor(p*st.length));if(i!==on)set(i)};
const sync=()=>{if(pinMQ.matches&&!wrap){wrap=document.createElement('div');wrap.className='rc-pinwrap';sec.before(wrap);wrap.append(sec);auto=false;tick()}else if(!pinMQ.matches&&wrap){wrap.before(sec);wrap.remove();wrap=null;auto=true;tick()}onScroll()};
st.forEach((e,i)=>e.addEventListener('click',ev=>{if(ev.detail)e.blur();if(wrap)scrollTo({top:wrap.getBoundingClientRect().top+scrollY-64+(i+.2)*range()/st.length,behavior:'smooth'})}));
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);pinMQ.addEventListener('change',sync);sync()})();

/* 06 On the itinerary document: the wire from the scanned code into the phone, with the shared BridgifyFlow motion. */
/* brand-flow-motion.js loads after this file, so wait for the document */
const rcFlow=()=>{const F=window.BridgifyFlow,sc=document.querySelector('.rc-stage .rs-docs');if(!F||!sc)return;const N='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const svg=mk('svg',{class:'ota-motion-svg rs-flow','aria-hidden':'true'});sc.append(svg);let path=null,dots=[],t0=0,was=false;
const layout=()=>{const r=sc.getBoundingClientRect(),qe=sc.querySelector('.rs-qr'),pe=sc.querySelector('.rs-store');if(!r.width||!qe||!pe)return;const q=qe.getBoundingClientRect(),p=pe.getBoundingClientRect(),down=p.top>q.bottom,/* phone: the store sits under the paper, so the wire runs down */a=down?{x:q.left+q.width/2-r.left,y:q.bottom+5-r.top}:{x:q.right+5-r.left,y:q.top+q.height/2-r.top},b=down?{x:a.x,y:p.top-r.top}:{x:p.left-r.left,y:p.top+p.height*.5-r.top},dx=down?0:b.x-a.x,dy=down?b.y-a.y:0;
svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);svg.replaceChildren();path=mk('path',{d:`M${a.x} ${a.y}C${a.x+dx*.48} ${a.y+dy*.48} ${b.x-dx*.48} ${b.y-dy*.48} ${b.x} ${b.y}`});svg.append(path);
[a,b].forEach(k=>svg.append(mk('circle',{cx:k.x,cy:k.y,r:3,fill:'#fff8f1',stroke:'#f46649','stroke-width':1})));
dots=Array.from({length:9},(_,i)=>{const c=mk('circle',{class:'ota-motion-particle',r:F.radius(i),fill:'#fff8f1',stroke:'#f46649','stroke-width':.7});c.style.opacity=0;svg.append(c);return c})};
new ResizeObserver(layout).observe(sc);layout();
F.run(sc,t=>{const on=sc.classList.contains('rc-on');if(on&&!was)t0=t;was=on;if(!on||!path)return;const time=t-t0-2300,L=path.getTotalLength();dots.forEach((d,i)=>{const u=((time%2600)-i*F.delay)/1100;if(time<0||u<0||u>1){d.style.opacity=0;return}const pt=path.getPointAtLength(L*F.smooth(u));d.setAttribute('cx',pt.x);d.setAttribute('cy',pt.y);d.style.opacity=Math.min(1,u*10,(1-u)*18)*(1-i*.065)})},()=>dots.forEach(d=>d.style.opacity=0))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',rcFlow);else rcFlow();
