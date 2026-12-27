// ═══════════════════════════════════════════════════════════════
// PHONE NAVIGATION POLISH (bottom bar, phone-sized screens only)
//   • Floating pill: the bar lifts off the edge; only the active tab shows its label.
//   • Shrinks while scrolling down, grows back when scrolling up or near the top.
//   • Swipe left/right on the page to move between tabs.
// ═══════════════════════════════════════════════════════════════
function navPhone(){return typeof matchMedia==='function'&&matchMedia('(max-width:700px)').matches;}
function navTabs(){return [...document.querySelectorAll('.cl-bot [data-tab]')].map(b=>b.dataset.tab);}
function navMark(){document.querySelectorAll('.cl-bot button').forEach(b=>{const on=b.classList.contains('active');if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
const _rdNav=renderDash;renderDash=function(){const r=_rdNav.apply(this,arguments);navMark();NAV.lastY=window.scrollY||0;return r;};
const _swNav=switchTab;
switchTab=function(t,dir){const before=ST.tab;const r=_swNav.apply(this,arguments);navMark();
  const bar=document.querySelector('.cl-bot');if(bar)bar.classList.remove('shrunk');
  if(dir&&before!==t){const c=document.getElementById('tabContent');if(c){c.classList.remove('nav-in-l','nav-in-r');void c.offsetWidth;c.classList.add(dir>0?'nav-in-r':'nav-in-l');}}
  return r;};
// ---- shrink on scroll ----
const NAV={lastY:0,tick:false,sx:0,sy:0,dx:0,track:false,decided:false};
addEventListener('scroll',()=>{if(NAV.tick)return;NAV.tick=true;requestAnimationFrame(()=>{NAV.tick=false;const bar=document.querySelector('.cl-bot');if(!bar||!navPhone())return;
  const y=window.scrollY||0,d=y-NAV.lastY;if(y<60)bar.classList.remove('shrunk');else if(d>6)bar.classList.add('shrunk');else if(d<-6)bar.classList.remove('shrunk');if(Math.abs(d)>6)NAV.lastY=y;});},{passive:true});
// ---- swipe between tabs ----
function navSkip(t){const host=document.getElementById('tabContent');if(!host||!host.contains(t))return true;
  if(t.closest('input,textarea,select,canvas,[contenteditable="true"],.no-swipe,.blocklySvg'))return true;
  for(let el=t;el&&el!==host;el=el.parentElement){const cs=getComputedStyle(el);if(/(auto|scroll)/.test(cs.overflowX)&&el.scrollWidth>el.clientWidth+2)return true;}
  return false;}
document.addEventListener('touchstart',e=>{NAV.track=false;if(!navPhone()||e.touches.length!==1||navSkip(e.target))return;const p=e.touches[0];NAV.sx=p.clientX;NAV.sy=p.clientY;NAV.dx=0;NAV.track=true;NAV.decided=false;},{passive:true});
document.addEventListener('touchmove',e=>{if(!NAV.track)return;const p=e.touches[0],mx=p.clientX-NAV.sx,my=p.clientY-NAV.sy;
  if(!NAV.decided){if(Math.abs(mx)<12&&Math.abs(my)<12)return;NAV.decided=true;if(Math.abs(my)>Math.abs(mx)*0.8){NAV.track=false;return;}}
  NAV.dx=mx;const c=document.getElementById('tabContent');if(c){c.style.transition='none';c.style.transform=`translateX(${mx*0.35}px)`;c.style.opacity=String(1-Math.min(Math.abs(mx)/600,0.3));}},{passive:true});
function navEnd(){if(!NAV.track)return;NAV.track=false;const c=document.getElementById('tabContent');if(c){c.style.transition='';c.style.transform='';c.style.opacity='';}
  const dx=NAV.dx;NAV.dx=0;if(Math.abs(dx)<70)return;const tabs=navTabs(),i=tabs.indexOf(ST.tab);if(i<0)return;const j=i+(dx<0?1:-1);
  if(j<0||j>=tabs.length){try{navigator.vibrate&&navigator.vibrate(8);}catch(e){}return;}
  scrollTo({top:0});switchTab(tabs[j],dx<0?1:-1);}
document.addEventListener('touchend',navEnd,{passive:true});document.addEventListener('touchcancel',()=>{NAV.dx=0;navEnd();},{passive:true});
