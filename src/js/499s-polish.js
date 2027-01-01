// ── FINAL POLISH (after review) ──────────────────────────────────────
// 1. Notices never cover the page: outside practice they appear as a line at the top of the screen's
//    content (in practice they already go inside the answer card).
// 2. Report a problem: an email, phone number, or street address is flagged while typing and Save waits
//    until it is removed (and it is still scrubbed on save).
// 3. Weekly chart: weeks with no practice show "no practice", not a pale full-height bar.
// 4. Coins: every change is labeled; the Arcade shows a short coin history.
// 5. Subject, practice and lesson screens get their own link (#/subject/math, #/skill/math/4.NS.1,
//    #/learn/math/4.NS.1) so the address never shows a previous page.

// 1 ── inline notices
function noteHost(){return document.querySelector('#tabContent')||document.querySelector('.screen.active .ab-body, .screen.active .rep, .screen.active .act-body, .screen.active .strand-body')||document.querySelector('.screen.active');}
const _toastP=toast;
toast=function(icon,kicker,title){
  if(typeof SESSION!=='undefined'&&SESSION.active&&document.getElementById('actBody'))return _toastP.apply(this,arguments);   // answer card (Phase 4)
  if(document.querySelector('#agCv, .qb-arena canvas'))return;                                                           // never interrupt a game
  const host=noteHost();if(!host)return _toastP.apply(this,arguments);
  let box=document.getElementById('noteBox');if(!box||!host.contains(box)){if(box)box.remove();box=document.createElement('div');box.id='noteBox';box.className='note-box';box.setAttribute('role','status');box.setAttribute('aria-live','polite');host.prepend(box);}
  const n=document.createElement('div');n.className='note-inline';n.innerHTML=`<span class="cb-i" aria-hidden="true">${icon}</span><span><b>${kicker}</b> ${title}</span><button class="note-x" aria-label="Dismiss">✕</button>`;
  n.querySelector('.note-x').onclick=()=>n.remove();box.appendChild(n);while(box.children.length>3)box.firstChild.remove();
  setTimeout(()=>{n.classList.add('fade');setTimeout(()=>n.remove(),400);},6000);};

// 2 ── report a problem: flag personal details while typing
function piiKinds(s){const k=[];if(PII_RE[0].test(s))k.push('an email address');PII_RE[0].lastIndex=0;if(PII_RE[1].test(s))k.push('a phone number');PII_RE[1].lastIndex=0;if(PII_RE[2].test(s))k.push('a street address');PII_RE[2].lastIndex=0;return k;}
function qrCheck(){const ta=document.getElementById('qrNote');if(!ta)return true;const k=piiKinds(ta.value);const msg=document.getElementById('qrPii');const btn=document.querySelector('#sheet .sync-acts .btn-pri');
  if(k.length){ta.setAttribute('aria-invalid','true');if(msg)msg.textContent=`This looks like ${k.join(' and ')}. Please remove it — reports should not include personal details.`;if(btn){btn.disabled=true;btn.setAttribute('aria-disabled','true');}return false;}
  ta.removeAttribute('aria-invalid');if(msg)msg.textContent='';if(btn){btn.disabled=false;btn.removeAttribute('aria-disabled');}return true;}
const _qrOpenS=qrOpen;
qrOpen=function(){const r=_qrOpenS.apply(this,arguments);const ta=document.getElementById('qrNote');
  if(ta){ta.insertAdjacentHTML('afterend','<p class="qr-pii" id="qrPii" role="alert"></p>');ta.setAttribute('aria-describedby','qrPriv qrPii');ta.addEventListener('input',qrCheck);}return r;};
const _qrSaveS=qrSave;
qrSave=function(){if(!qrCheck()){const ta=document.getElementById('qrNote');if(ta)ta.focus();return;}return _qrSaveS.apply(this,arguments);};

// 3 ── weekly chart: empty weeks are clearly empty
const _rrS=renderReport;
renderReport=function(){const r=_rrS.apply(this,arguments);
  document.querySelectorAll('.wk-col').forEach(col=>{const v=col.querySelector('.wk-v');if(v&&!v.textContent.trim()){col.classList.add('wk-empty');v.textContent='0';const a=col.querySelector('.wk-a');if(a)a.textContent='no practice';}});return r;};

// 4 ── coin history in the Arcade
function coinHistHTML(){const L=(coinStore().log||[]).slice(-10).reverse();
  return `<details class="cl-panel coin-hist"><summary>🪙 Where your coins came from</summary>${L.length?`<ul>${L.map(x=>`<li><b class="${x.n>0?'plus':'minus'}">${x.n>0?'+':''}${x.n}</b> ${esc(x.why)}<small>${new Date(x.t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</small></li>`).join('')}</ul>`:'<p class="muted">No coins yet today. Right answers in practice earn 1 coin each; study guides, the daily plan, and quests earn more.</p>'}
    <p class="muted small">Coins to spend come only from learning. Each action-game round costs ${COIN.round} coins.</p></details>`;}
const _rtS=renderTab;
renderTab=function(){const r=_rtS.apply(this,arguments);if(ST.tab==='arcade'){const c=document.getElementById('tabContent');const head=c&&c.querySelector('.cl-pagehead');if(head&&!c.querySelector('.coin-hist'))head.insertAdjacentHTML('afterend',coinHistHTML());}return r;};

// 5 ── links for subject, practice and lesson screens
const RT_DEEP={subject:1,skill:1,learn:1};
function rtDeepParse(){const raw=decodeURIComponent((location.hash||'').replace(/^#\/?/,''));const parts=raw.includes('/')?raw.split('/'):raw.split('~');
  if(!RT_DEEP[parts[0]])return null;if(parts[0]==='subject'&&SUBJ[parts[1]])return {kind:'subject',subj:parts[1]};
  if(parts[1]&&SUBJ[parts[1]]&&parts[2]&&findSkill(parts[1],parts[2]))return {kind:parts[0],subj:parts[1],code:parts[2]};return null;}
function rtDeepKey(kind,subj,code){return window.SG_AVA_ONLY?[kind,subj,code].filter(Boolean).join('~'):[kind,subj,code].filter(Boolean).join('/');}
const _rtParseS=rtParse;
rtParse=function(){const d=rtDeepParse();if(d)return rtDeepKey(d.kind,d.subj,d.code);return _rtParseS.apply(this,arguments);};
const _rtShowS=rtShow;
rtShow=function(r){const m=String(r||'').split(/[\/~]/);if(RT_DEEP[m[0]]&&m.length>1){RT.silent=true;try{
    if(m[0]==='subject')openSubject(m[1]);else if(m[0]==='skill')beginPractice(m[1],m[2]);else openLesson(m[1],m[2]);RT.cur=r;}finally{RT.silent=false;}return;}
  return _rtShowS.apply(this,arguments);};
function rtDeepWrap(name,kind){const orig=window[name];window[name]=function(subj,code){const r=orig.apply(this,arguments);
  if(!RT.silent&&ST.id&&SUBJ[subj]&&(kind==='subject'||findSkill(subj,code))){const key=rtDeepKey(kind,subj,kind==='subject'?null:code);
    if(RT.cur!==key){if(RT_TABS.includes(RT.cur))RT.last=RT.cur;const sameSkill=String(RT.cur||'').split(/[\/~]/).slice(1).join('|')===[subj,code].join('|');rtSet(key,sameSkill);}}
  return r;};}
rtDeepWrap('openSubject','subject');rtDeepWrap('beginPractice','skill');rtDeepWrap('openLesson','learn');
