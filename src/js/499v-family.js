// ═══════════════════════════════════════════════════════════════
// MULTI-CHILD FAMILIES (one device, several learners)
//  • Switching learners clears everything held in memory for the last child
//    (practice pack, worksheet, test in progress, Sparky help, study-guide tries).
//  • “Who’s learning” cards show each child’s grade, stars, mastered skills and last practice.
//  • “Manage learners” (grown-ups): edit or delete any child, behind the grown-up check.
//  • Parent report and practice pack: switch between children without leaving the page.
//  Each child’s saved data already lives in its own profile (PROFILES.list[id]); nothing is shared.
// ═══════════════════════════════════════════════════════════════

// ── 1. nothing from the last child stays in memory ──
function famClearMemory(){
  try{PK.qs=null;PK.key=false;PK.skills=[];}catch(e){}
  try{WS.qs=null;WS.codes=[];WS.subj=null;}catch(e){}
  try{for(const k of Object.keys(T))delete T[k];}catch(e){}
  try{ASK.msgs=[];ASK.ctx=null;ASK.img=null;ASK.hints=0;ASK.practice=null;ASK.open=false;}catch(e){}
  try{SGS.tried={};}catch(e){}
  try{SMART.i=0;SMART.right=0;SMART.answered=false;SMART.order=[];}catch(e){}
  try{for(const k of Object.keys(FAM))delete FAM[k];}catch(e){}
  try{if(SESSION.active)SESSION.active=false;}catch(e){}
  try{RT.from={};}catch(e){}
  try{GATE_OK_UNTIL=0;}catch(e){}   // a grown-up pass never carries over to another child
  try{const u=document.getElementById('undoBar');if(u)u.remove();}catch(e){}
}
{const o=activateProfile;activateProfile=function(id){const was=PROFILES.active,had=ST.id;const r=o.apply(this,arguments);
  if(r&&(id!==had||id!==was))famClearMemory();return r;};}

// ── 2. per-child summary, read straight from the saved profile ──
function famStats(p){const g=normGrade(p.grade);let mastered=0;
  for(const [k,r] of Object.entries(p.skills||{}))if(k.split(':')[0]===String(g)&&mastR(r))mastered++;
  const days=Object.keys(p.days||{}).filter(d=>p.days[d]&&(p.days[d].q||p.days[d].rsec)).sort();const last=days[days.length-1]||null;
  return {grade:g,stars:p.stars||0,mastered,last};}
function famLast(d){if(!d)return 'Not started yet';const t=todayKey();if(d===t)return 'Practiced today';
  const y=new Date();y.setDate(y.getDate()-1);const yk=todayKey(y);if(d===yk)return 'Practiced yesterday';
  const dt=new Date(d+'T12:00:00');return 'Last practiced '+dt.toLocaleDateString(undefined,{month:'short',day:'numeric'});}

const _rwFam=renderWho;
renderWho=function(){const r=_rwFam.apply(this,arguments);const list=Object.values(PROFILES.list);
  document.querySelectorAll('.who-grid .who-card:not(.who-add)').forEach((c,i)=>{const p=list[i];if(!p)return;const s=famStats(p);
    const g=c.querySelector('.who-g');if(g)g.innerHTML=`Grade ${s.grade} · ⭐ ${s.stars} · 🏅 ${s.mastered}`;
    if(!c.querySelector('.who-last'))c.insertAdjacentHTML('beforeend',`<span class="who-last">${famLast(s.last)}</span>`);
    c.setAttribute('aria-label',`${p.name}, grade ${s.grade}, ${s.stars} stars, ${s.mastered} skills mastered. ${famLast(s.last)}.`);});
  const host=document.querySelector('.screen.active .who-in');
  if(host&&list.length&&!document.getElementById('whoManage'))host.insertAdjacentHTML('beforeend',
    `<p class="who-sync" id="whoManage"><button class="btn btn-sec who-manage" onclick="famManage()">👪 Manage learners <small>(grown-ups)</small></button></p>
     <p class="who-note">Each child has their own grade, progress, stars, coins and report on this device. Nothing leaves the device.</p>`);
  return r;};

// ── 3. manage learners (grown-ups) ──
function famManage(){grownUpGate('Managing learners is for grown-ups.',famManageSheet,()=>renderWho());}
function famManageSheet(){closeSheet();const list=Object.values(PROFILES.list);
  const el=document.createElement('div');el.className='sheet-wrap';el.id='sheet';el.onclick=e=>{if(e.target===el){closeSheet();renderWho();}};
  el.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="fmH"><div class="sheet-h" id="fmH">Manage learners <button class="icon-btn" onclick="closeSheet();renderWho()" aria-label="Close">✕</button></div>
    <p class="muted">Edit a child’s name, grade or picture, see their report, or remove them from this device. Deleting asks once more, offers a backup file, and can be undone for 24 hours.</p>
    <ul class="fm-list">${list.map(p=>{const s=famStats(p);return `<li class="fm-row"><span class="fm-av">${avImg(p.avatar)}</span>
      <span class="fm-t"><b>${esc(p.name)}</b><small>Grade ${s.grade} · ⭐ ${s.stars} · 🏅 ${s.mastered} mastered · ${famLast(s.last)}</small></span>
      <span class="fm-b"><button class="btn btn-sec" onclick="famEdit('${p.id}')" aria-label="Edit ${esc(p.name)}">Edit</button>
      <button class="btn btn-sec" onclick="famReport('${p.id}')" aria-label="${esc(p.name)}’s report">Report</button>
      <button class="btn btn-danger" onclick="famDelete('${p.id}')" aria-label="Delete ${esc(p.name)}">Delete</button></span></li>`;}).join('')}</ul>
    <div class="sheet-acts"><button class="btn btn-sec" onclick="closeSheet();renderAddLearner()">＋ Add a learner</button>
      <button class="btn btn-sec" onclick="closeSheet();renderWho()">Done</button></div></div>`;
  document.body.appendChild(el);}
let FAM_EDIT_BACK=false;
function famEdit(id){FAM_EDIT_BACK=true;closeSheet();renderAddLearner(id);}
{const o=formSave;formSave=function(){const back=FAM_EDIT_BACK&&_form.id;FAM_EDIT_BACK=false;
  if(!back)return o.apply(this,arguments);if(!(_form.name&&_form.grade))return;
  const p=PROFILES.list[_form.id];p.name=_form.name;p.grade=_form.grade;p.avatar=_form.avatar;
  if(ST.id===_form.id){ST.name=p.name;ST.grade=p.grade;ST.avatar=p.avatar;save();}else persistProfiles();
  renderWho();famManageSheet();};}
function famReport(id){closeSheet();activateProfile(id);renderDash();renderReport();}
function famDelete(id){const p=PROFILES.list[id];if(!p)return;closeSheet();
  // deleteLearner works on the active child; switch quietly first (the grown-up pass from Manage is kept for this step)
  const keep=GATE_OK_UNTIL;activateProfile(id);GATE_OK_UNTIL=keep;
  deleteLearner();
  // Cancel on the confirm returns to Manage
  const no=document.getElementById('dzNo');if(no)no.onclick=()=>{closeSheet();renderWho();famManageSheet();};}

// ── 4. switch child inside the parent report and the practice pack ──
function famChips(where){const list=Object.values(PROFILES.list);if(list.length<2)return '';
  return `<div class="fam-sw no-print" role="group" aria-label="Choose a child"><span class="fam-l">${where==='pack'?'Pack for':'Report for'}</span>${list.map(p=>`<button class="fam-c${p.id===ST.id?' on':''}" aria-pressed="${p.id===ST.id}" onclick="famSwitch('${p.id}','${where}')">${avImg(p.avatar)}<span>${esc(p.name)} · G${normGrade(p.grade)}</span></button>`).join('')}</div>`;}
function famSwitch(id,where){if(id===ST.id)return;activateProfile(id);renderDash();
  if(where==='pack'){openPack();}else{renderReport();}
  toast('👪','Switched',`Now showing ${esc(ST.name)}`);}
const _rrFam=renderReport;
renderReport=function(){const r=_rrFam.apply(this,arguments);const tb=document.querySelector('.report .topbar');
  if(tb&&!document.querySelector('.report .fam-sw'))tb.insertAdjacentHTML('afterend',famChips('report'));return r;};
const _pkScrFam=pkScreen;
pkScreen=function(){const r=_pkScrFam.apply(this,arguments);const tb=document.querySelector('.ws-screen .topbar');
  if(tb&&!document.querySelector('.ws-screen .fam-sw'))tb.insertAdjacentHTML('afterend',famChips('pack'));
  // the printed pack carries the child's first name, so two kids' packs don't get mixed up
  const nm=document.querySelector('.pk-page .ws-name .ws-line');if(nm&&!nm.textContent)nm.textContent=ST.name||'';
  return r;};
