/* Activation and growth: four numbered items + one stage that plays what the open item says.
   (5 Dec 2026, owner) The page's scroll walks through the four items: the block is held on screen (sticky) and each
   part of the scroll opens the next item, like the other held sections. Tablets and desktops are driven here; on
   phones the mobile layer holds the block and calls BridgifyAct.open(). Below desktop width the items are chosen from
   a row of 01-04 pills above the stage (built here, shown by CSS). With reduced motion, or when the block is taller
   than the screen, nothing is held: the items simply open on click and rotate on a timer as before.
   Without JS the first item is open and its scene shown. */
(function(){var s=document.getElementById('marketplace-activation');if(!s)return;
var items=[].slice.call(s.querySelectorAll('.act-item')),scenes=[].slice.call(s.querySelectorAll('.act-scene')),stage=s.querySelector('.act-stage'),canvas=s.querySelector('.act-canvas'),inner=s.querySelector('.act-inner'),body=s.querySelector('.act-body');
var still=matchMedia('(prefers-reduced-motion: reduce)'),wide=matchMedia('(min-width:600px)'),DUR=7000,cur=0,t=0,last=0,raf=0,seen=false,held=false,driven=false;
s.classList.add('act-js');
/* the scenes are drawn on a fixed canvas (720 wide; 360 on phones) and scaled to the stage */
/* (6 Dec 2026, owner) phones: the scene can be given less height than its width asks for (so the held block fits a
   short screen); it is then scaled to fit both ways and centred, never cut */
var phone=matchMedia('(max-width:599px)');
function fit(){var w=canvas.offsetWidth||720,h=canvas.offsetHeight||486,sc=stage.clientWidth/w;
  if(phone.matches&&stage.clientHeight){sc=Math.min(sc,stage.clientHeight/h);canvas.style.left=Math.max(0,(stage.clientWidth-w*sc)/2)+'px'}else canvas.style.removeProperty('left');
  canvas.style.setProperty('--s',sc)}
if('ResizeObserver' in window)new ResizeObserver(fit).observe(stage);fit();addEventListener('resize',fit);
/* 01-04 pills (tablet and phone) */
var nums=document.createElement('div');nums.className='act-nums';nums.setAttribute('role','tablist');
var pills=items.map(function(it,k){var b=document.createElement('button');b.type='button';b.textContent='0'+(k+1);b.setAttribute('role','tab');
  b.setAttribute('aria-label',it.querySelector('.act-h').textContent.trim());nums.appendChild(b);return b});
body.parentNode.insertBefore(nums,body);
function open(i){i=(i+items.length)%items.length;var same=i===cur&&items[i].classList.contains('is-open')&&scenes[i].classList.contains('is-on')&&pills[i].classList.contains('is-on');cur=i;t=0;
  items.forEach(function(it,k){var on=k===cur;it.classList.toggle('is-open',on);it.querySelector('.act-head').setAttribute('aria-expanded',on);it.style.setProperty('--f',on&&!still.matches?0:1)});
  pills.forEach(function(b,k){b.classList.toggle('is-on',k===cur);b.setAttribute('aria-selected',k===cur)});
  if(!same)scenes.forEach(function(sc,k){sc.classList.remove('is-on');if(k===cur){void sc.offsetWidth;sc.classList.add('is-on')}});
  s.dispatchEvent(new CustomEvent('act:open',{detail:cur}))}
/* timer (only when the scroll is not driving) */
function running(){return !driven&&seen&&!held&&!still.matches&&!document.hidden}
function tick(now){raf=0;if(!running()){last=0;return}if(last)t+=Math.min(64,now-last);last=now;
  items[cur].style.setProperty('--f',Math.min(1,t/DUR));if(t>=DUR)open(cur+1);raf=requestAnimationFrame(tick)}
function go(){if(running()&&!raf){last=0;raf=requestAnimationFrame(tick)}}
/* scroll hold, 600px and up */
var spacer=null,top=0,range=0,maxH=0;
var acc0=null,mw=-1;
function reserve(){acc0=acc0||s.querySelector('.act-acc');if(innerWidth===mw)return;mw=innerWidth;acc0.style.minHeight='';
  if(getComputedStyle(acc0).display==='contents')return;
  s.classList.add('act-measure');var m=0;items.forEach(function(it,k){items.forEach(function(o,j){o.classList.toggle('is-open',j===k)});m=Math.max(m,acc0.offsetHeight)});
  items.forEach(function(o,j){o.classList.toggle('is-open',j===cur)});acc0.style.minHeight=m+'px';void acc0.offsetWidth;s.classList.remove('act-measure')}
function layout(){if(!spacer)return;reserve();var vh=innerHeight,h=inner.offsetHeight;maxH=Math.max(maxH,h);
  var ok=wide.matches&&!still.matches&&maxH<=vh-96;
  driven=ok;s.classList.toggle('act-held',ok);
  if(!ok){spacer.style.height='0px';inner.style.removeProperty('top');go();return}
  top=Math.max(88,Math.round((vh-maxH)/2));range=Math.round(vh*.5)*3;inner.style.top=top+'px';spacer.style.height=range+'px';onScroll()}
function progress(){var r=s.getBoundingClientRect(),cs=parseFloat(getComputedStyle(s).paddingTop)||0;return (top-(r.top+cs))/range}
function onScroll(){if(!driven||!spacer)return;var p=Math.min(.9999,Math.max(0,progress())),i=Math.floor(p*items.length);
  if(i!==cur)open(i);items[cur].style.setProperty('--f',Math.min(1,p*items.length-i))}
function jump(i){if(!driven){open(i);go();return}
  var r=s.getBoundingClientRect(),cs=parseFloat(getComputedStyle(s).paddingTop)||0;
  scrollTo({top:Math.round(r.top+scrollY+cs-top+range*(i+.08)/items.length),behavior:'smooth'})}
function setup(){if(spacer)return;spacer=document.createElement('div');spacer.className='act-spacer';spacer.setAttribute('aria-hidden','true');s.appendChild(spacer);
  for(var a=s;a&&a!==document.body;a=a.parentElement){var c=getComputedStyle(a);if(/hidden|auto|scroll/.test(c.overflowX+c.overflowY))a.style.setProperty('overflow','clip','important')}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){maxH=0;layout()});
  if('ResizeObserver' in window)new ResizeObserver(layout).observe(inner);layout()}
items.forEach(function(it,k){it.querySelector('.act-head').addEventListener('click',function(){jump(k)})});
pills.forEach(function(b,k){b.addEventListener('click',function(){jump(k)})});
var acc=s.querySelector('.act-acc');['mouseenter','focusin'].forEach(function(e){acc.addEventListener(e,function(){held=true;go()})});['mouseleave','focusout'].forEach(function(e){acc.addEventListener(e,function(){held=false;go()})});
document.addEventListener('visibilitychange',go);
/* phones: the mobile layer takes over (it holds the block and passes the step) */
window.BridgifyAct={open:function(i){driven=true;if(i!==cur||!pills[i].classList.contains('is-on'))open(i)},count:items.length,onJump:null};
open(0);
if(wide.matches)setup();
(wide.addEventListener?wide.addEventListener.bind(wide,'change'):wide.addListener.bind(wide))(function(){if(wide.matches)setup();maxH=0;layout()});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){var was=seen;seen=e[0].isIntersecting;if(seen&&!was&&!driven&&t===0)open(cur);go()},{threshold:.15}).observe(stage)}else{seen=true;go()}
})();
