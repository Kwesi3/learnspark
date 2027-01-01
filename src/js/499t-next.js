// ── AFTER THE PARENT TEST STARTS: small additions ────────────────────
// 1. Printable practice pack built from the child's weak skills (all subjects), SOL practice-test style,
//    with an answer key only after the grown-up check.
// 2. Notices stay visible when the page is scrolled: a small bar that sticks under the header,
//    with taps passing through it to anything underneath (only its ✕ is clickable).
// 3. Coin history starts with an opening balance.
// 4. "Send feedback" for grown-ups: an email or WhatsApp draft with grade, screen, version and device
//    type — no child name, scores, or answers.

// 1 ── practice pack
const PK={qs:null,key:false,skills:[],per:4};
function pkSkills(){const pick=[];const seen=new Set();const add=x=>{const k=x.subj+'|'+x.st.code;if(!seen.has(k)&&pick.length<5){seen.add(k);pick.push(x);}};
  // weakest started skills first (low accuracy or low SmartScore), then the adaptive "practice next" list
  allSkills().map(x=>({x,r:getSkill(x.subj,x.st.code)})).filter(o=>o.r&&o.r.n>=3&&!mastR(o.r)).sort((a,b)=>(a.r.c/a.r.n+a.r.score/200)-(b.r.c/b.r.n+b.r.score/200)).forEach(o=>add(o.x));
  recommended(6).forEach(add);return pick;}
function pkWhy(x){const r=getSkill(x.subj,x.st.code);return r&&r.n?`${fmtAcc(r.c,r.n)} right so far`:'next new skill';}
function pkMake(){PK.skills=pkSkills();const qs=[];const seen=new Set();const prev=SESSION.subj;
  PK.skills.forEach(x=>{SESSION.subj=x.subj;let got=0;for(let t=0;t<40&&got<PK.per;t++){let q=makeQ(x.st.gen);if(typeof solFormats==='function'&&Math.random()<.35)q=solFormats(x.st.gen,q,true);
    if(['race','compose'].includes(q.type))continue;const sig=(q.passage||'')+(q.question||q.correct||'');if(seen.has(sig))continue;seen.add(sig);q._st=x.st;q._subj=x.subj;qs.push(q);got++;}});
  SESSION.subj=prev;PK.qs=qs;PK.key=false;pkScreen();}
function pkHTML(){let i=0;const date=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
  const sections=PK.skills.map(x=>{const qs=PK.qs.filter(q=>q._st===x.st);if(!qs.length)return '';
    return `<section class="pk-sec"><h3 class="pk-sh">${esc(SUBJ[x.subj].label)} · SOL ${esc(x.st.code)} · ${esc(x.st.name)}</h3><ol class="ws-list" start="${i+1}">${qs.map(q=>`<li class="ws-q">${wsQ(q,i++)}</li>`).join('')}</ol></section>`;}).join('');
  return `<div class="ws-page pk-page"><div class="ws-head pk-head"><div class="pk-title"><b>Grade ${ST.grade} Practice Pack</b><span>Virginia SOL practice · ${date}</span></div>
      <div class="ws-name">Name <span class="ws-line"></span> Date <span class="ws-line short2"></span></div>
      <div class="pk-dir"><b>Directions:</b> Read each question carefully. For multiple-choice questions, fill in the circle next to the best answer. Show your work in the space on the page.</div></div>
    ${sections}
    <div class="ws-foot">Practice only — not an official SOL test and not a score prediction. Not affiliated with or endorsed by the Virginia Department of Education.</div></div>
    ${PK.key?`<div class="ws-page ws-keypage"><div class="ws-head"><b>Answer key — for grown-ups</b> · Grade ${ST.grade} Practice Pack · ${date}</div><ol class="ws-keys">${PK.qs.map(q=>`<li>${wsKey(q)} <small>(SOL ${esc(q._st.code)})</small></li>`).join('')}</ol></div>`:''}`;}
function pkScreen(){setScreen(`<div class="screen active ws-screen"><div class="topbar calm" style="--acc:#1B2A4A"><button class="tb-back" onclick="routeBack()" aria-label="Back">←</button>
  <div class="tb-user"><div class="tb-name" style="color:#fff">Printable practice pack</div><div class="tb-sub" style="color:rgba(255,255,255,.9)">Grade ${ST.grade} · built from the skills that need practice</div></div></div>
  <div class="act-body"><div class="qc ws-form">
    <p>This pack picks up to 5 skills that need practice and gives ${PK.per} questions for each, laid out like a Virginia SOL practice test. Questions change every time.</p>
    ${PK.qs?`<ul class="pk-list">${PK.skills.map(x=>`<li><b>${SUBJ[x.subj].short} · SOL ${esc(x.st.code)}</b> ${esc(x.st.name)} <small>${pkWhy(x)}</small></li>`).join('')}</ul>`:''}
    <div class="set-row"><div><b>Answer key</b><small>For grown-ups only. Printed on its own page at the end.</small></div><button class="toggle ${PK.key?'on':''}" aria-label="Answer key (grown-ups)" onclick="pkKey()"></button></div>
    <div class="btns"><button class="btn ${PK.qs?'btn-sec':'btn-pri'}" ${PK.qs?'':'style="background:#2F6FE0"'} onclick="pkMake()">${PK.qs?'Make a new pack':'Make a pack'}</button>${PK.qs?`<button class="btn btn-pri" style="background:#23845A" onclick="wsPrint()">🖨 Print or save as PDF</button>`:''}</div>
    <p class="ab-small">To save a PDF, choose “Save as PDF” as the printer. Nothing is uploaded.</p>
  </div>${PK.qs?`<div id="ws">${pkHTML()}</div>`:''}</div></div>`);}
function pkKey(){if(PK.key){PK.key=false;return pkScreen();}grownUpGate('The answer key is for grown-ups.',()=>{PK.key=true;pkScreen();},()=>pkScreen());}
function openPack(){if(!PK.qs)pkMake();else pkScreen();}
RT_PAGES.pack=()=>openPack();
{const o=openPack;openPack=function(){const from=RT.cur;const r=o.apply(this,arguments);if(!RT.silent&&from!=='pack'){if(RT_TABS.includes(from))RT.last=from;rtSet('pack',false);}else RT.cur='pack';return r;};}
// entry points: Learn tab (More ways to practice), parent report, Settings
const _rtNx=renderTab;
renderTab=function(){const r=_rtNx.apply(this,arguments);if(ST.tab!=='learn')return r;const c=document.getElementById('tabContent');
  const mw=c&&[...c.querySelectorAll('.cl-panel')].find(p=>/More ways to practice/.test(p.textContent));
  if(mw&&!mw.querySelector('.pk-row'))mw.insertAdjacentHTML('beforeend',`<button class="cl-row cl-link pk-row" onclick="openPack()"><span class="cl-ri cl-pic">${art('gen_test',1)}</span><span class="cl-rt"><b>Printable practice pack</b><small>Paper practice from the skills that need it</small></span>${ic('arrow')}</button>`);return r;};
const _rrNx=renderReport;
renderReport=function(){const r=_rrNx.apply(this,arguments);const nx=document.querySelector('.report .rep-box.next');
  if(nx&&!nx.querySelector('.pk-btn'))nx.insertAdjacentHTML('beforeend',`<button class="cl-btn cl-btn-ghost no-print pk-btn" onclick="openPack()">🖨 Make a printable pack from these skills</button>`);return r;};

// 2 ── notices stay in view when scrolled (tap-through except ✕)
function noteStickTop(){const h=document.querySelector('.screen.active .cl-top, .screen.active .topbar, .screen.active .act-top');if(!h)return 8;
  const cs=getComputedStyle(h);return (cs.position==='sticky'||cs.position==='fixed')?Math.round(h.getBoundingClientRect().height)+6:8;}
const _toastNx=toast;
toast=function(){const r=_toastNx.apply(this,arguments);const box=document.getElementById('noteBox');if(box){box.classList.add('note-stick');box.style.top=noteStickTop()+'px';}return r;};

// 3 ── opening balance in coin history
const _csNx=coinStore;
coinStore=function(){const c=_csNx.apply(this,arguments);
  if(!c.log){const fresh=c.bal===COIN.start&&!Object.keys(c.gameDay||{}).length;c.log=[{t:Date.now(),n:c.bal,why:fresh?'Starting coins for every new learner':'Coins you already had when the coin history began',open:1}];}
  else if(!c.log.some(x=>x.open)){const sum=c.log.reduce((a,x)=>a+x.n,0);c.log.unshift({t:(c.log[0]||{t:Date.now()}).t-1,n:Math.max(0,c.bal-sum),why:'Coins you already had when the coin history began',open:1});}
  return c;};
const _chNx=coinHistHTML;
coinHistHTML=function(){const L=coinStore().log||[];const h=_chNx.apply(this,arguments);if(L.length<=10||!L[0].open)return h;
  const o=L[0];return h.replace('</ul>',`<li class="coin-open"><b>${o.n}</b> Opening balance — ${esc(o.why)}</li></ul>`);};

// 4 ── send feedback (grown-ups)
// No personal address or phone number in public code. Feedback goes to GitHub issues; the email/WhatsApp drafts
// WhatsApp draft has no recipient; the email draft goes to the project-only inbox below.
const FEEDBACK_ISSUES='https://github.com/Kwesi3/learnspark/issues/new';
// project-only inbox (not personal); kept in pieces so simple address scrapers don't pick it up
const FEEDBACK_EMAIL=['learnspark','feedback'].join('.')+String.fromCharCode(64)+['gmail','com'].join('.');
function fbScreenName(){const r=String(RT.cur||ST.tab||'learn');const m=r.split(/[\/~]/);
  const names={learn:'Home (Learn)',stories:'Stories',arcade:'Arcade',code:'Code',awards:'Awards',tests:'Practice tests',report:'Parent report',about:'About',coverage:'What’s covered',accessibility:'Accessibility',checks:'How LearnSpark is checked',pack:'Practice pack'};
  if(m[0]==='subject')return `${SUBJ[m[1]]?SUBJ[m[1]].label:'Subject'} skills`;if(m[0]==='skill')return `Practice · SOL ${m[2]}`;if(m[0]==='learn'&&m[1])return `Lesson · SOL ${m[2]}`;return names[m[0]]||m[0];}
function fbDraft(){const coarse=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
  return `LearnSpark feedback\n\nGrade: ${ST.id?ST.grade:'—'}\nScreen: ${ST.id?fbScreenName():'Start screen'}\nVersion: ${window.APP_VERSION||'—'}\nDevice: ${coarse?'phone or tablet':'computer'}\n\nWhat happened, or your idea:\n\n`;}
function openFeedback(){const back=document.getElementById('sheet')&&document.querySelector('#sheet .set-row')?()=>openSettings():null;grownUpGate('Sending feedback is for grown-ups.',fbOpen,back);}
function fbLinks(body){const subj='LearnSpark feedback';
  return {gh:`${FEEDBACK_ISSUES}?title=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`,
    mail:`mailto:${encodeURIComponent(FEEDBACK_EMAIL)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`,
    wa:`https://wa.me/?text=${encodeURIComponent(body)}`};}
function fbPii(v){const k=piiKinds(v);const nm=(ST&&ST.name||'').trim();
  if(nm.length>=2&&new RegExp('\\b'+nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(v))k.unshift('your child’s name');return k;}
function fbSync(){const ta=document.getElementById('fbTa');if(!ta)return;const k=fbPii(ta.value);const L=fbLinks(ta.value.trim()+'\n');
  const msg=document.getElementById('fbPii');msg.textContent=k.length?`Please remove ${k.join(' and ')} before sending.`:'';msg.hidden=!k.length;
  document.querySelectorAll('#sheet a.fb-go').forEach(a=>{a.href=L[a.dataset.k];a.classList.toggle('is-off',!!k.length);a.setAttribute('aria-disabled',k.length?'true':'false');a.tabIndex=k.length?-1:0;});}
function fbOpen(){closeSheet();const d=fbDraft();const L=fbLinks(d);
  const el=document.createElement('div');el.className='sheet-wrap';el.id='sheet';el.onclick=e=>{if(e.target===el)closeSheet();};
  el.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="fbH"><div class="sheet-h" id="fbH">Send feedback <button class="icon-btn" onclick="closeSheet()" aria-label="Close">✕</button></div>
    <p>For grown-ups. Edit the message below, then post it on LearnSpark’s GitHub page — or email it to LearnSpark’s feedback inbox. You can also send it by WhatsApp to whoever shared LearnSpark with you.</p>
    <label class="fb-lab" for="fbTa">Your message</label>
    <textarea id="fbTa" class="fb-pre" rows="9" oninput="fbSync()">${esc(d)}</textarea>
    <p class="fb-pii" id="fbPii" role="alert" hidden></p>
    <p class="muted">It starts with only the grade, screen, app version and device type — never your child’s name, scores, or answers. Please don’t add them.</p>
    <div class="sheet-acts"><a class="btn btn-pri fb-go" data-k="gh" style="background:#2F6FE0" href="${L.gh}" target="_blank" rel="noopener" data-leave-ok="1">Post on GitHub (public)</a>
    <a class="btn btn-sec fb-go" data-k="mail" href="${L.mail}" data-leave-ok="1">✉️ Email draft</a><a class="btn btn-sec fb-go" data-k="wa" href="${L.wa}" target="_blank" rel="noopener" data-leave-ok="1">💬 WhatsApp draft</a></div>
    <p class="muted fb-note">GitHub issues are public and need a free GitHub sign-in. Email goes to ${esc(FEEDBACK_EMAIL)} (LearnSpark’s project inbox). The WhatsApp draft has no recipient — you choose who gets it.</p></div>`;
  document.body.appendChild(el);el.querySelectorAll('a.fb-go').forEach(a=>a.addEventListener('click',e=>{if(a.classList.contains('is-off'))e.preventDefault();}));}
const _osNx=openSettings;
openSettings=function(){const r=_osNx.apply(this,arguments);const acts=document.querySelector('#sheet .sheet-acts');
  if(acts&&!acts.querySelector('.fb-open'))acts.insertAdjacentHTML('beforeend',`<button class="btn btn-sec fb-open" onclick="openFeedback()">💬 Send feedback</button>`);return r;};
const _abNx=renderAbout;
renderAbout=function(){const r=_abNx.apply(this,arguments);const b=document.querySelector('.cl-about .ab-body');
  if(b&&!b.querySelector('.fb-about'))b.insertAdjacentHTML('beforeend',`<section class="cl-panel fb-about"><h2>✉️ Feedback</h2><p>Grown-ups: tell us what worked and where your child got stuck.</p><button class="btn btn-pri" style="background:#2F6FE0" onclick="openFeedback()">💬 Send feedback</button></section>`);return r;};
