/* Activation and growth: numbered accordion + stage. The open item's scene plays, its coral bar fills, then the next
   item opens. Stops out of view, on hover/focus and with Pause. Without JS the first item is open and its scene shown. */
(function(){var s=document.getElementById('marketplace-activation');if(!s)return;
var items=[].slice.call(s.querySelectorAll('.act-item')),scenes=[].slice.call(s.querySelectorAll('.act-scene')),stage=s.querySelector('.act-stage'),canvas=s.querySelector('.act-canvas'),pause=s.querySelector('.act-pause'),count=s.querySelector('.act-count span');
var still=matchMedia('(prefers-reduced-motion: reduce)'),DUR=7000,cur=0,t=0,last=0,raf=0,seen=false,held=false,paused=false;
s.classList.add('act-js');
function fit(){canvas.style.setProperty('--s',stage.clientWidth/720)}
if('ResizeObserver' in window)new ResizeObserver(fit).observe(stage);fit();
function open(i){cur=(i+items.length)%items.length;t=0;
  items.forEach(function(it,k){var on=k===cur;it.classList.toggle('is-open',on);it.querySelector('.act-head').setAttribute('aria-expanded',on);it.style.setProperty('--f',on&&!still.matches?0:1)});
  scenes.forEach(function(sc,k){sc.classList.remove('is-on');if(k===cur){void sc.offsetWidth;sc.classList.add('is-on')}});
  if(count)count.textContent='0'+(cur+1)}
function running(){return seen&&!held&&!paused&&!still.matches&&!document.hidden}
function tick(now){raf=0;if(!running()){last=0;return}if(last)t+=Math.min(64,now-last);last=now;
  items[cur].style.setProperty('--f',Math.min(1,t/DUR));if(t>=DUR)open(cur+1);raf=requestAnimationFrame(tick)}
function go(){stage.classList.toggle('is-paused',paused);if(running()&&!raf){last=0;raf=requestAnimationFrame(tick)}}
items.forEach(function(it,k){it.querySelector('.act-head').addEventListener('click',function(){open(k);go()})});
if(pause)pause.addEventListener('click',function(){paused=!paused;pause.setAttribute('aria-pressed',paused);pause.textContent=paused?'Play animation':'Pause animation';go()});
var acc=s.querySelector('.act-acc');['mouseenter','focusin'].forEach(function(e){acc.addEventListener(e,function(){held=true;go()})});['mouseleave','focusout'].forEach(function(e){acc.addEventListener(e,function(){held=false;go()})});
document.addEventListener('visibilitychange',go);
if('IntersectionObserver' in window){new IntersectionObserver(function(e){var was=seen;seen=e[0].isIntersecting;if(seen&&!was&&t===0)open(cur);go()},{threshold:.15}).observe(stage)}else{seen=true;go()}
})();
