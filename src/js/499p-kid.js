// ── KID EXPERIENCE (Phase 4) ─────────────────────────────────────────
// One clear next step per screen, skill search, celebrations that never cover stats,
// varied skill thumbnails, mistakes kept per grade, and a confirm + undo before restoring progress.

// ── mistakes belong to the grade they were made in ──
function missGrade(m){if(m.grade)return m.grade;const c=String(m.code||'');const d=c.match(/^(\d)\./);if(d)return +d[1];
  const pre=[[/^VS\b|^VS\./,4],[/^USII\b|^USII\./,6],[/^USI\b|^USI\./,5],[/^CE\b|^CE\./,7],[/^WG\b|^WG\./,8],[/^LS\b|^LS\./,7],[/^PS\b|^PS\./,8]];
  for(const [re,g] of pre)if(re.test(c))return g;return null;}
const _srNormK=srNorm;
srNorm=function(){_srNormK.apply(this,arguments);(ST.missed||[]).forEach(m=>{if(!m.grade)m.grade=missGrade(m)||ST.grade;});};
missDue=function(){srNorm();const t=todayKey();return ST.missed.filter(m=>m.grade===ST.grade&&m.due<=t);};
missLater=function(){srNorm();const t=todayKey();return ST.missed.filter(m=>m.grade===ST.grade&&m.due>t).sort((a,b)=>a.due<b.due?-1:1);};

// ── celebrations: inside the feedback card during practice, at the bottom elsewhere ──
let CELEB_Q=[];
function celebHTML(icon,kicker,title){return `<div class="celebrate" role="status"><span class="cb-i" aria-hidden="true">${icon}</span><span><b>${kicker}</b> ${title}</span></div>`;}
const _toastK=toast;
toast=function(icon,kicker,title){
  if(typeof SESSION!=='undefined'&&SESSION.active&&document.getElementById('actBody')){
    const fb=document.getElementById('fbCard');
    if(fb&&/\b(ok|err)\b/.test(fb.className))fb.insertAdjacentHTML('beforeend',celebHTML(icon,kicker,title));else CELEB_Q.push([icon,kicker,title]);return;}
  return _toastK.apply(this,arguments);};
const _recCeleb=record;
record=function(){const r=_recCeleb.apply(this,arguments);const fb=document.getElementById('fbCard');
  if(fb&&CELEB_Q.length){CELEB_Q.forEach(c=>fb.insertAdjacentHTML('beforeend',celebHTML(...c)));CELEB_Q=[];}return r;};

// ── skill thumbnails: Reading and Writing skills get pictures that match their kind ──
const _skArtK=skArt;
skArt=function(subj,code){if(SK_ART[subj+':'+code])return SK_ART[subj+':'+code];const c=String(code);
  if(subj==='read')return /\.RL/.test(c)?'r_fiction':/\.RI/.test(c)?'r_nonfic':'r_vocab';
  if(subj==='write')return /\.LU\.1/.test(c)?'w_sentence':/\.LU\.2|\.W\.3/.test(c)?'w_edit':/\.W\b|\.W\./.test(c)?'w_argue':'subj_write';
  return _skArtK.apply(this,arguments);};

// ── skill search ──
function skillSearch(q,onlySubj){q=String(q||'').toLowerCase().trim();if(q.length<2)return [];const words=q.split(/\s+/);
  return allSkills().filter(x=>!onlySubj||x.subj===onlySubj).map(x=>{const hay=`${x.st.name} ${x.st.code} ${x.st.desc||''} ${SUBJ[x.subj].short} ${SUBJ[x.subj].label}`.toLowerCase();
    if(!words.every(w=>hay.includes(w)))return null;const nm=x.st.name.toLowerCase();return {x,s:(nm.startsWith(q)?3:0)+(nm.includes(q)?2:0)+(x.st.code.toLowerCase()===q?4:0)};})
    .filter(Boolean).sort((a,b)=>b.s-a.s).map(o=>o.x);}
function searchRow(x){const s=SUBJ[x.subj];const r=getSkill(x.subj,x.st.code);const n=r?r.n:0;
  return `<li><button class="ss-row" onclick="startSkill('${x.subj}','${x.st.code}')"><span class="ss-chip" style="background:${s.lt};color:${s.dk}">${s.short}</span>
    <span class="ss-t"><b>${esc(x.st.name)}</b><small>SOL ${esc(x.st.code)} · ${mastR(r)?'Mastered':n?`SmartScore ${r.score} of 100`:'Not started'}</small></span><span class="ss-go">${n?'Continue':'Start'}</span></button></li>`;}
function searchBox(id,subj){return `<section class="cl-panel ss" role="search"><label class="ss-l" for="${id}">${ic('search')} Find a skill</label>
  <input id="${id}" class="ss-in" type="search" autocomplete="off" placeholder="${subj?`Search ${SUBJ[subj].short} skills`:'Try “fractions”, “commas”, or a code like 4.RV.1.H'}" oninput="searchRun('${id}',${subj?`'${subj}'`:'null'})">
  <p class="ss-count" id="${id}N" aria-live="polite"></p><ul class="ss-res" id="${id}R"></ul></section>`;}
function searchRun(id,subj){const v=document.getElementById(id).value;const res=skillSearch(v,subj);const out=document.getElementById(id+'R'),n=document.getElementById(id+'N');
  if(v.trim().length<2){out.innerHTML='';n.textContent='';return;}
  n.textContent=res.length?`${res.length} skill${res.length===1?'':'s'} found${res.length>12?' — showing the first 12':''}`:`No skills match “${v.trim()}”. Try another word, like “fractions” or “main idea”.`;
  out.innerHTML=res.slice(0,12).map(searchRow).join('');}

// ── home: one clear next step, plus search ──
const _rtKid=renderTab;
renderTab=function(){_rtKid.apply(this,arguments);if(ST.tab!=='learn')return;const c=document.getElementById('tabContent');if(!c)return;
  // search goes just above "Choose a subject"
  const subj=c.querySelector('.cl-subjects');const head=subj&&subj.previousElementSibling;
  if(head&&!document.getElementById('ssHome'))head.insertAdjacentHTML('beforebegin',searchBox('ssHome'));
  // the first unfinished plan step is the one primary action; everything else is secondary
  const next=c.querySelector('.dp-step:not(.done)');
  if(next){next.classList.add('dp-next');const b=next.querySelector('.dp-b b');if(b&&!next.querySelector('.dp-here'))b.insertAdjacentHTML('beforebegin','<span class="dp-here">Start here</span>');
    c.querySelectorAll('.cl-up .cl-btn-lg, .cl-next .cl-row .cl-btn').forEach(x=>x.classList.add('cl-btn-ghost'));}
};
// subject page: search within the subject
const _osKid=openSubject;
openSubject=function(subj){const r=_osKid.apply(this,arguments);const chips=document.querySelector('#strands .chips');
  if(chips)chips.insertAdjacentHTML('beforebegin',searchBox('ssSubj',subj));return r;};
// session summary: one primary action ("Next skill"), the rest secondary
const _endKid=endSession;
endSession=function(){const mode=SESSION.mode,subj=SESSION.subj,code=SESSION.code;const r=_endKid.apply(this,arguments);
  const btns=document.querySelector('.summary .btns');if(!btns)return r;
  if(mode==='skill'){const nx=recommended(3).find(x=>!(x.subj===subj&&x.st.code===code));
    btns.querySelectorAll('.btn-pri').forEach(b=>{b.classList.remove('btn-pri');b.classList.add('btn-sec');b.style.background='';});
    if(nx)btns.insertAdjacentHTML('beforeend',`<button class="btn btn-pri" style="background:${SUBJ[nx.subj].color}" onclick="startSkill('${nx.subj}','${nx.st.code}')">Next: ${esc(nx.st.name)} →</button>`);
    else{const h=[...btns.querySelectorAll('.btn-sec')].find(b=>/Home/.test(b.textContent));if(h){h.classList.add('btn-pri');h.classList.remove('btn-sec');}}}
  return r;};

// ── restore: confirm before replacing a learner already on this device, with undo for 24 hours ──
function undoSaveMany(ids,added){try{const profiles={};ids.forEach(id=>{if(PROFILES.list[id])profiles[id]=JSON.parse(JSON.stringify(PROFILES.list[id]));});
  localStorage.setItem('ls_undo',JSON.stringify({kind:'restore',at:Date.now(),id:ST.id,name:Object.values(profiles).map(p=>p.name).join(', '),profiles,added:added||[]}));}catch(e){}}
const _undoRestoreK=undoRestore;
undoRestore=function(){const u=undoGet();if(!u||!u.profiles)return _undoRestoreK.apply(this,arguments);
  Object.entries(u.profiles).forEach(([id,p])=>{PROFILES.list[id]=p;});(u.added||[]).forEach(id=>{delete PROFILES.list[id];});persistProfiles();
  try{localStorage.removeItem('ls_undo');}catch(e){}activateProfile(PROFILES.list[u.id]?u.id:Object.keys(PROFILES.list)[0]);toast('↩️','Restored',`${u.name||'Progress'} is back the way it was`);renderDash();};
const _syncPrevK=syncPreview;
syncPreview=function(txt){window.__syncTxt=txt;return _syncPrevK.apply(this,arguments);};
function syncApply(picks){save();const b=blankLearner();
  picks.forEach(p=>{for(const k of SAVE_FIELDS)if(p[k]===undefined)p[k]=JSON.parse(JSON.stringify(b[k]===undefined?null:b[k]));PROFILES.list[p.id]=p;});
  const cur=ST.id&&PROFILES.list[ST.id]?ST.id:picks[0].id;persistProfiles();activateProfile(cur);closeSheet();renderDash();}
syncImport=function(){const picks=[...document.querySelectorAll('.sync-prev input:checked')].map(x=>SYNC_IN[+x.dataset.i]);if(!picks.length)return;
  const rep=picks.filter(p=>PROFILES.list[p.id]),added=picks.filter(p=>!PROFILES.list[p.id]).map(p=>p.id);
  const done=()=>{undoSaveMany(rep.map(p=>p.id),added);syncApply(picks);undoBar(`Loaded ${picks.map(p=>esc(p.name)).join(', ')}.`);};
  if(!rep.length)return done();
  const back=()=>{openSync();if(window.__syncTxt)syncPreview(window.__syncTxt);};
  dangerSheet(`Replace progress on this device?`,`${rep.map(p=>`<b>${esc(p.name)}</b>: ${PROFILES.list[p.id].totalQ||0} questions on this device will be replaced by ${p.totalQ||0} from the file.`).join('<br>')}<br>You can save a backup file first, and you can undo this for 24 hours.`,'Replace progress',done,back);};
// a Fact Sprint quest already picked today for a grade where Fact Sprint is not offered becomes a thinking-game quest
const _dqStoreK=dqStore;
dqStore=function(){const d=_dqStoreK.apply(this,arguments);if(!fsGradeOk())d.list.forEach(it=>{if(it.id==='sprint'&&!d.list.some(x=>x.id==='think')){it.id='think';it.p=0;it.claimed=false;}});return d;};
// only one sheet at a time (opening Settings again replaces it instead of stacking)
const _osSheet=openSettings;openSettings=function(){closeSheet();return _osSheet.apply(this,arguments);};
