// ═══════════════════════════════════════════════════════════════
// PARENT-TEST FIXES (Jan 2027)
//  1. Searching hides the skill lists below, so “no results” never shows a full list under it.
//  2. Send feedback and the answer key always ask for the grown-up check (no 5-minute pass).
//  3. The in-app ← returns to where the page was opened, every time (no browser-history guessing).
//  4. The story certificate says what really happened (read aloud to Sparky, or finished the book).
//  5. One mastery rule everywhere: SmartScore 90 or higher on two different days.
// ═══════════════════════════════════════════════════════════════

// 1 ── search mode: while a search is typed, the rest of the page steps aside
function ssRest(sec){const out=[];const stop=sec.closest('.act-body, #tabContent, .screen')||document.body;let el=sec;
  while(el&&el!==stop){let s=el.nextElementSibling;while(s){out.push(s);s=s.nextElementSibling;}el=el.parentElement;}return out;}
const _ssRunFx=searchRun;
searchRun=function(id){const r=_ssRunFx.apply(this,arguments);const inp=document.getElementById(id);if(!inp)return r;const sec=inp.closest('.ss');
  const on=inp.value.trim().length>=2;sec.classList.toggle('ss-on',on);
  document.querySelectorAll('[data-ss-hid="'+id+'"]').forEach(e=>{e.hidden=false;e.removeAttribute('data-ss-hid');});
  if(on)ssRest(sec).forEach(e=>{if(!e.hidden&&!e.matches('.cl-bot, nav, #noteBox, #sheet, .sheet-wrap')){e.hidden=true;e.setAttribute('data-ss-hid',id);}});
  let clr=sec.querySelector('.ss-clear');
  if(on&&!clr){sec.querySelector('.ss-count').insertAdjacentHTML('afterend',`<button class="btn btn-sec ss-clear" type="button" onclick="ssClear('${id}')">Clear search — show all skills</button>`);}
  else if(!on&&clr)clr.remove();return r;};
function ssClear(id){const i=document.getElementById(id);if(!i)return;i.value='';searchRun(id);i.focus();}

// 2 ── gates that never reuse an earlier pass
function grownUpGateFresh(why,onPass,onBack){const keep=GATE_OK_UNTIL;GATE_OK_UNTIL=0;
  grownUpGate(why,()=>{GATE_OK_UNTIL=keep;onPass();},onBack);}
openFeedback=function(){const back=document.getElementById('sheet')&&document.querySelector('#sheet .set-row')?()=>openSettings():null;
  grownUpGateFresh('Sending feedback is for grown-ups.',fbOpen,back);};
pkKey=function(){if(PK.key){PK.key=false;return pkScreen();}grownUpGateFresh('The answer key is for grown-ups.',()=>{PK.key=true;pkScreen();},()=>pkScreen());};

// 3 ── ← returns to the place the page was opened from, recorded when it opened.
//      It never uses browser history, so the same tap always lands in the same place.
//      Pages opened from a link (no opener) go to a fixed parent.
const RT_UP={tests:'learn',report:'learn',about:'learn',coverage:'about',accessibility:'about',checks:'about',pack:'learn'};
RT.from={};
{const o=rtSet;rtSet=function(r,replace){const prev=RT.cur;
  if(!RT.backing&&RT_PAGES[r]&&prev&&prev!==r&&!RT.silent&&ST.id)RT.from[r]=prev;return o.apply(this,arguments);};}
function rtUp(cur){cur=String(cur||'');let to=RT.from[cur]||RT_UP[cur];
  if(!to){const m=cur.split(/[\/~]/);to=(m[0]==='skill'||m[0]==='learn')&&m[1]&&m[2]?'subject'+(window.SG_AVA_ONLY?'~':'/')+m[1]:'learn';}
  return to;}
routeBack=function(){const to=rtUp(RT.cur);const m=to.split(/[\/~]/);RT.backing=true;
  try{if(m[0]==='subject'){openSubject(m[1]);return;}
    if(m[0]==='skill'||(m[0]==='learn'&&m[1])){openSubject(m[1]);return;}
    rtShow(RT_TABS.includes(to)||RT_PAGES[to]?to:'learn');rtSet(RT.cur,false);}
  finally{RT.backing=false;}};

// 4 ── honest certificate
function certLine(b,stars){const all=READ.pagesHeard>=b.pages.length&&b.pages.length>0,w=READ.wordsRead||0;
  const st=` and earned ${stars} star${stars===1?'':'s'}`;
  if(all)return `read the whole book out loud to Sparky${st}`;
  if(w>0)return `finished the book, reading ${w} word${w===1?'':'s'} out loud to Sparky${st}`;
  return `finished the book and answered its questions${st}`;}
{const o=finishBook;finishBook=function(){const r=o.apply(this,arguments);
  const btn=[...document.querySelectorAll('.btns button')].find(x=>/Certificate/.test(x.textContent));const b=READ.book;
  if(btn&&b){const stars=(String(btn.getAttribute('onclick')).match(/earned (\d) star/)||[])[1]|0;const title=b.title;
    btn.removeAttribute('onclick');btn.onclick=()=>showCertificate('Book Finished: '+title,certLine(b,stars));}
  const ws=document.querySelector('.sum-grid');if(ws&&!(READ.wordsRead>0)){const s=ws.querySelector('div span');if(s&&/words read aloud/.test(s.textContent))s.textContent='words read aloud (mic not used)';}
  return r;};}

// 5 ── one mastery rule: the First Mastery award text now matches MASTERY_RULE (changed in 160-platform.js)
