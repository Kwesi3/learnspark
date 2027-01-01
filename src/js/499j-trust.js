// ═══════════════════════════════════════════════════════════════
// TRUST FIXES (Phase 1)
//  • Routes: each section has a link (#/learn, #/stories, #/arcade, #/code, #/awards, #/tests,
//    #/report, #/about). Browser Back and the in-app ← both return to where you came from.
//    (The claude.ai copy uses #learn etc., since it only keeps plain #names.)
//  • Grown-up gate (press and hold) before reset, delete, backup and restore — with a
//    “save a backup first” step and an Undo for 24 hours.
//  • “You are leaving LearnSpark” screen before any outside website.
//  • Stars: one number to spend, plus stars earned in total, the same on every screen.
// ═══════════════════════════════════════════════════════════════
const RT_TABS=['learn','stories','arcade','code','awards'];
const RT_PAGES={tests:()=>renderTestSetup(),report:()=>renderReport(),about:()=>renderAbout()};
const RT={cur:null,pushed:0,silent:false,booted:false};
function rtHash(r){return (window.SG_AVA_ONLY?'#':'#/')+r;}
function rtParse(){const h=decodeURIComponent((location.hash||'').replace(/^#\/?/,'')).split(/[?/]/)[0];return RT_TABS.includes(h)||RT_PAGES[h]?h:null;}
function rtSet(r,replace){RT.cur=r;if(RT.silent||!ST.id)return;const h=rtHash(r);if(location.hash===h)return;
  try{if(replace)history.replaceState({ls:r},'',h);else{history.pushState({ls:r},'',h);RT.pushed++;}}catch(e){}}
// show a route without adding a history entry (used by browser Back/Forward and by links opened directly)
function rtShow(r){RT.silent=true;try{
    if(RT_TABS.includes(r)){if(r==='code'&&typeof codeOK==='function'&&!codeOK())r='learn';ST.tab=r;if(document.getElementById('dash'))switchTab(r);else renderDash();RT.cur=r;}
    else if(RT_PAGES[r]){RT_PAGES[r]();RT.cur=r;}}
  finally{RT.silent=false;}}
function routeBack(){if(RT.pushed>0&&history.state&&history.state.ls){RT.pushed--;history.back();return;}
  rtShow(RT.last&&RT.last!==RT.cur?RT.last:(ST.tab||'learn'));rtSet(RT.cur,true);}
addEventListener('popstate',()=>{if(!ST.id)return;const r=rtParse()||ST.tab||'learn';if(RT.pushed>0)RT.pushed--;closeSheet&&closeSheet();rtShow(r);});
const _rdRT=renderDash;
renderDash=function(){const out=_rdRT.apply(this,arguments);if(!ST.id)return out;
  if(!RT.booted){RT.booted=true;const want=rtParse();if(want&&want!==ST.tab){rtShow(want);return out;}rtSet(ST.tab,true);return out;}
  if(!RT.silent){RT.last=ST.tab;rtSet(ST.tab,!RT_PAGES[RT.cur]);}return out;};
const _swRT=switchTab;
switchTab=function(t){const r=_swRT.apply(this,arguments);if(!RT.silent){RT.last=t;rtSet(t,false);}return r;};
for(const [name,fn] of [['renderTestSetup','tests'],['renderReport','report'],['renderAbout','about']]){
  const orig=window[name];window[name]=function(){const from=RT.cur;const r=orig.apply(this,arguments);
    if(!RT.silent&&from!==fn){if(RT_TABS.includes(from))RT.last=from;rtSet(fn,false);}else RT.cur=fn;return r;};}
// the bottom-bar “Tests” button is a real route now: mark it and keep it highlighted on the Tests screen
const _rdRT2=renderDash;
renderDash=function(){const out=_rdRT2.apply(this,arguments);const t=[...document.querySelectorAll('.cl-bot button')].find(b=>!b.dataset.tab&&/Tests/.test(b.textContent));
  if(t){t.dataset.route='tests';t.setAttribute('aria-label','Practice tests');}return out;};

// ═══ Grown-up gate ═══
var GATE_OK_UNTIL=0;
// onBack: where Cancel/Close goes (for example back to Settings) instead of closing everything
function sheetBack(onBack){closeSheet();if(onBack)onBack();}
function grownUpGate(why,onPass,onBack){if(Date.now()<GATE_OK_UNTIL)return onPass();closeSheet();window.__gateBack=onBack||null;
  const el=document.createElement('div');el.className='sheet-wrap';el.id='sheet';el.onclick=e=>{if(e.target===el)sheetBack(onBack);};
  el.innerHTML=`<div class="sheet gate" role="dialog" aria-modal="true" aria-labelledby="gateH">
    <div class="sheet-h" id="gateH">🔒 Grown-ups only <button class="icon-btn" onclick="sheetBack(window.__gateBack)" aria-label="Close">✕</button></div>
    <p>${why}</p><p class="muted">A grown-up can press and hold the button for 2 seconds. (Keyboard: hold Enter or Space.)</p>
    <button class="btn btn-pri gate-hold" id="gateBtn"><span class="gate-fill"></span><span class="gate-t">Press and hold</span></button></div>`;
  document.body.appendChild(el);const b=document.getElementById('gateBtn');let t=null;
  const start=e=>{if(e&&e.type==='keydown'){if(!(e.key==='Enter'||e.key===' ')||e.repeat)return;e.preventDefault();}if(t)return;b.classList.add('holding');
    t=setTimeout(()=>{t=null;GATE_OK_UNTIL=Date.now()+5*60000;closeSheet();onPass();},2000);};
  const stop=()=>{if(t){clearTimeout(t);t=null;}b.classList.remove('holding');};
  b.onpointerdown=start;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=start;b.onkeyup=stop;b.oncontextmenu=e=>e.preventDefault();try{b.focus();}catch(e){}}
// keep a copy before anything destructive, so it can be undone for 24 hours
function undoSave(kind){try{localStorage.setItem('ls_undo',JSON.stringify({kind,at:Date.now(),id:ST.id,name:ST.name,profile:JSON.parse(JSON.stringify(PROFILES.list[ST.id]||ST))}));}catch(e){}}
function undoGet(){try{const u=JSON.parse(localStorage.getItem('ls_undo')||'null');return u&&Date.now()-u.at<24*3600e3?u:null;}catch(e){return null;}}
function undoRestore(){const u=undoGet();if(!u)return;PROFILES.list[u.id]=u.profile;persistProfiles();try{localStorage.removeItem('ls_undo');}catch(e){}
  activateProfile(u.id);toast('↩️','Restored',`${u.name}'s progress is back`);renderDash();}
function undoBar(msg){const old=document.getElementById('undoBar');if(old)old.remove();const d=document.createElement('div');d.id='undoBar';d.className='undo-bar';d.setAttribute('role','status');
  d.innerHTML=`<span>${msg}</span><button onclick="undoRestore();this.parentNode.remove()">Undo</button>`;document.body.appendChild(d);setTimeout(()=>d.remove(),20000);}
function dangerSheet(title,body,yes,onYes,onBack){closeSheet();window.__dzBack=onBack||null;const el=document.createElement('div');el.className='sheet-wrap';el.id='sheet';el.onclick=e=>{if(e.target===el)sheetBack(onBack);};
  el.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="dzH"><div class="sheet-h" id="dzH">${title}</div><p>${body}</p>
    <div class="sheet-acts"><button class="btn btn-sec" onclick="syncSave()">⬇ Save a backup file first</button><div id="syncOut"></div>
      <button class="btn btn-danger" id="dzYes">${yes}</button><button class="btn btn-sec" id="dzNo" onclick="sheetBack(window.__dzBack)">Cancel</button></div></div>`;
  document.body.appendChild(el);document.getElementById('dzYes').onclick=()=>{closeSheet();onYes();};}
const _resetL=resetLearner,_deleteL=deleteLearner;
resetLearner=function(){const name=ST.name;const back=document.getElementById('sheet')?()=>openSettings():null;grownUpGate(`Resetting erases all of ${esc(name)}'s progress on this device.`,()=>dangerSheet(`Reset ${esc(name)}'s progress?`,
  `Scores, stars, coins and history will start over. You can save a backup file first, and you can undo this for 24 hours.`,'Reset progress',()=>{undoSave('reset');window.__ok=1;try{_resetL();}finally{window.__ok=0;}undoBar(`${esc(name)}'s progress was reset.`);},back),back);};
deleteLearner=function(){const name=ST.name;grownUpGate(`Deleting removes ${esc(name)} and all progress from this device.`,()=>dangerSheet(`Delete ${esc(name)}?`,
  `The learner and all progress will be removed. You can save a backup file first, and you can undo this for 24 hours.`,'Delete learner',()=>{undoSave('delete');window.__ok=1;try{_deleteL();}finally{window.__ok=0;}undoBar(`${esc(name)} was deleted.`);}));};
const _openSyncG=openSync;
openSync=function(){grownUpGate('Backup and restore can copy or replace learners’ progress.',()=>_openSyncG.apply(this,arguments));};
const _rwUndo=renderWho;
renderWho=function(){_rwUndo.apply(this,arguments);const u=undoGet();const host=document.querySelector('.screen.active .who-in');
  if(u&&u.kind==='delete'&&!PROFILES.list[u.id]&&host&&!document.getElementById('whoUndo'))host.insertAdjacentHTML('beforeend',`<p class="who-sync" id="whoUndo"><button class="link-btn" onclick="undoRestore()">↩ Undo: bring back ${esc(u.name)}</button></p>`);};

// ═══ Leaving LearnSpark ═══
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.dataset.leaveOk)return;
  let u;try{u=new URL(a.href,location.href);}catch(x){return;}if(!/^https?:$/.test(u.protocol)||u.origin===location.origin)return;
  e.preventDefault();e.stopPropagation();leaveSheet(u.href,u.hostname);},true);
function leaveSheet(href,host){grownUpGate(`<b>You are leaving LearnSpark</b> to visit <b>${esc(host)}</b>, a website LearnSpark doesn’t control. Ask a grown-up first.`,()=>{closeSheet();
  const el=document.createElement('div');el.className='sheet-wrap';el.id='sheet';el.onclick=e=>{if(e.target===el)el.remove();};
  el.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="lvH"><div class="sheet-h" id="lvH">Leaving LearnSpark</div>
    <p>This opens <b>${esc(host)}</b> in a new tab. LearnSpark’s no-tracking promise doesn’t cover other websites.</p>
    <div class="sheet-acts"><a class="btn btn-pri" data-leave-ok="1" href="${esc(href)}" target="_blank" rel="noopener noreferrer" onclick="closeSheet()">Continue to ${esc(host)}</a>
    <button class="btn btn-sec" onclick="closeSheet()">Stay in LearnSpark</button></div></div>`;document.body.appendChild(el);});}

// ═══ Stars and coins: earned vs. to spend, the same everywhere ═══
function starsEarned(){if(ST.starsEarned==null){let spent=0;try{const x=xs();for(const k of x.owned||[]){const [kind,id]=k.split(':');const it=(kind==='hat'?HATS:COLORS)[id];if(it)spent+=it.c||0;}}catch(e){}ST.starsEarned=(ST.stars||0)+spent;}return ST.starsEarned;}
const _addXPStars=addXP;
addXP=function(xp,stars){starsEarned();if(stars>0){ST.starsEarned+=stars;SESS_STARS+=stars;}return _addXPStars.apply(this,arguments);};
let SESS_STARS=0;
const _bpStars=beginPractice;beginPractice=function(){SESS_STARS=0;return _bpStars.apply(this,arguments);};
const _esStars=endSession;
endSession=function(){const n=SESSION.n;const r=_esStars.apply(this,arguments);if(!n)return r;
  const pop=document.querySelector('.summary .xp-pop');if(pop)pop.insertAdjacentHTML('afterend',`<div class="earn-line">${SESS_STARS?`${ic('star','c-star')} <b>+${SESS_STARS} star${SESS_STARS===1?'':'s'}</b> earned this session`:'Stars: get 80% or better on 5+ questions to earn 2 stars'} · you have <b>${ST.stars}</b> stars to spend</div>`);
  SESS_STARS=0;return r;};
function walletHTML(){return `<div class="wallet" aria-label="Your rewards"><span>${ic('star','c-star')} <b>${ST.stars}</b> stars to spend <small>(${starsEarned()} earned in all)</small></span>
  <span><span aria-hidden="true">🪙</span> <b>${typeof coinStore==='function'?coinStore().bal:0}</b> coins to spend</span><span>${ic('bolt')} <b>${ST.xp}</b> XP points <small>(for levels, not spending)</small></span></div>`;}
const _rtWallet=renderTab;
renderTab=function(){_rtWallet.apply(this,arguments);const c=document.getElementById('tabContent');if(!c)return;
  if(ST.tab==='awards'){const h=c.querySelector('.cl-pagehead');if(h&&!c.querySelector('.wallet'))h.insertAdjacentHTML('afterend',walletHTML());
    c.querySelectorAll('.sec-title').forEach(el=>{if(/Sparky’s closet/.test(el.textContent))el.textContent=`Sparky’s closet · ${ST.stars} star${ST.stars===1?'':'s'} to spend`;});}
  if(ST.tab==='learn'){const k=c.querySelector('.cl-kpis');if(k&&!c.querySelector('.wallet'))k.insertAdjacentHTML('afterend',walletHTML());}};
// coins always say “coins” in words, not just 🪙
const _cc=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;
  (n.matches&&n.matches('.coin-chip')?[n]:[...n.querySelectorAll('.coin-chip')]).forEach(ch=>{if(ch.dataset.lab)return;ch.dataset.lab=1;ch.insertAdjacentHTML('beforeend','<span class="coin-word"> coins</span>');});}});
if(document.body)_cc.observe(document.body,{childList:true,subtree:true});else addEventListener('DOMContentLoaded',()=>_cc.observe(document.body,{childList:true,subtree:true}));

// ═══ About & privacy: version, date and contact ═══
const PRIVACY_VERSION='1.1',PRIVACY_DATE='January 1, 2027';
const _abTrust=renderAbout;
renderAbout=function(){const r=_abTrust.apply(this,arguments);const priv=document.querySelector('.cl-about .ab-list');
  if(priv&&!document.getElementById('privVer'))priv.insertAdjacentHTML('afterend',`<p class="ab-small" id="privVer">Privacy notice version ${PRIVACY_VERSION}, updated ${PRIVACY_DATE}. LearnSpark has no accounts, no ads, no chat with strangers, and no analytics or tracking.
    Questions or problems: a grown-up can <a href="https://github.com/Kwesi3/learnspark/issues">open an issue on LearnSpark’s GitHub page</a> (please don’t include a child’s name or other personal details).</p>`);
  return r;};
