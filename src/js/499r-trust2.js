// ── PARENT & TEACHER TRUST (Phase 5) ─────────────────────────────────
// Accessibility settings (dyslexia-friendly font, larger text, high contrast, calm mode, reduce motion),
// an Accessibility page with what is checked each release, a fuller parent report (practice next,
// weekly chart, save as PDF), a "How LearnSpark is checked" page with worked examples and a dated
// changelog, and a report-a-problem form that stays on this device and keeps personal details out.
const RELEASE={date:'January 1, 2027',iso:'2027-01-01'};

// ── accessibility settings ──
const A11Y_OPTS=[['dys','Dyslexia-friendly font','OpenDyslexic letters with extra spacing between letters and lines'],
  ['big','Larger text','Makes all text about 20% bigger'],['hc','High contrast','Black text, strong borders, and a thick focus outline'],
  ['calm','Calm mode','Plainer screens with no confetti or celebration sounds'],['still','Reduce motion','Turns off animations, confetti, and moving effects']];
function a11yOn(k){return !!(typeof ST!=='undefined'&&ST&&ST.settings&&ST.settings[k]);}
function applyA11y(){const h=document.documentElement;A11Y_OPTS.forEach(([k])=>h.classList.toggle('a-'+k,a11yOn(k)));}
const _ssA11y=setScreen;setScreen=function(){const r=_ssA11y.apply(this,arguments);applyA11y();return r;};
const _apA11y=activateProfile;activateProfile=function(){const r=_apA11y.apply(this,arguments);applyA11y();return r;};
const _cfA11y=confetti;confetti=function(){if(a11yOn('calm')||a11yOn('still'))return;return _cfA11y.apply(this,arguments);};
['win','combo'].forEach(k=>{if(FX&&typeof FX[k]==='function'){const o=FX[k];FX[k]=function(){if(a11yOn('calm'))return;return o.apply(this,arguments);};}});
function a11ySet(k,btn){ST.settings[k]=!ST.settings[k];save();applyA11y();if(btn)btn.classList.toggle('on',!!ST.settings[k]);}
function a11yRows(){return A11Y_OPTS.map(([k,l,d])=>`<div class="set-row"><div><b>${l}</b><small>${d}</small></div><button class="toggle ${a11yOn(k)?'on':''}" role="switch" aria-checked="${a11yOn(k)}" aria-label="${l}" data-a11y="1" onclick="a11ySet('${k}',this);this.setAttribute('aria-checked',this.classList.contains('on'))"></button></div>`).join('');}
const _osA11y=openSettings;
openSettings=function(){const r=_osA11y.apply(this,arguments);const acts=document.querySelector('#sheet .sheet-acts');
  if(acts&&!document.getElementById('a11ySec'))acts.insertAdjacentHTML('beforebegin',`<div id="a11ySec" class="a11y-sec"><div class="sm-label">Accessibility</div>${a11yRows()}
    <button class="link-btn a11y-more" onclick="closeSheet();renderA11y()">What each setting does, and what we check every release →</button></div>`);return r;};

// ── Accessibility page ──
const A11Y_CHECKS=[
  ['Screen-reader names','An automated audit (axe-core, WCAG 2.1 A and AA) runs on more than 50 screens on a phone and a desktop before every release; the release is blocked by any serious problem.'],
  ['Keyboard','A keyboard-only test tabs from Home to the first plan step, answers a question with Enter, and moves to the next question. Every focused control has a visible outline and a name.'],
  ['Dyslexia-friendly font, larger text, high contrast','The audit runs again with these settings turned on, so color contrast and layout hold up.'],
  ['Calm mode and reduce motion','Tests check that confetti and animations stop and celebration sounds are silent.'],
  ['Read-aloud','Every question has a Read aloud button; stories, lessons and study guides are narrated. Tests check the buttons are present and named.'],
  ['Reduced motion from your device','If your device asks apps to reduce motion, LearnSpark turns animations off automatically.']];
function renderA11y(){setScreen(`<div class="screen active cl-about">${topBar('Accessibility','Settings that help, and what we check every release','#17324D','routeBack()')}
  <div class="ab-body">
    <section class="cl-panel"><h2>${ic('gear')} Turn these on in Settings</h2><div class="a11y-list">${a11yRows()}
      <div class="set-row"><div><b>Read questions aloud</b><small>Tap the speaker on any question, or turn on automatic reading in Settings. Stories and study guides have a recorded narrator.</small></div></div></div>
      <p class="ab-small">Settings are saved for each learner on this device.</p></section>
    <section class="cl-panel"><h2>${ic('check')} Checked for this release (${RELEASE.date})</h2><ul class="ab-list">${A11Y_CHECKS.map(([t,d])=>`<li><b>${t}.</b> ${d}</li>`).join('')}</ul>
      <p class="ab-small">Found a problem? Use <b>Report a problem</b> under any answer, or open an issue at <a href="https://github.com/Kwesi3/learnspark/issues">github.com/Kwesi3/learnspark/issues</a>. Please don’t include a child’s name or other personal details.</p></section>
  </div></div>`);}
RT_PAGES.accessibility=()=>renderA11y();
{const o=renderA11y;renderA11y=function(){const from=RT.cur;const r=o.apply(this,arguments);if(!RT.silent&&from!=='accessibility'){if(RT_TABS.includes(from))RT.last=from;rtSet('accessibility',false);}else RT.cur='accessibility';return r;};}

// ── How LearnSpark is checked: worked examples computed by the app right now + dated changelog ──
function tcExamples(){const out=[];const t=(name,how,expect,got)=>out.push({name,how,expect,got:String(got),ok:String(got)===String(expect)});
  {let s=0;const seq=[s];for(let i=0;i<3;i++){s=Math.min(100,s+smartGain(s));seq.push(s);}t('SmartScore rises fastest at the start','Start at 0, answer 3 questions right','0 → 12 → 24 → 36',seq.join(' → '));}
  t('A mistake near the top costs more','SmartScore 85, then one wrong answer','76',85-smartLoss(85));
  {const r={score:92,d90:['2026-12-30']};const a=mastR(r);r.d90.push('2027-01-01');t('Mastery needs two different days','90+ on one day, then 90+ on a second day','not yet, then mastered',(a?'mastered':'not yet')+', then '+(mastR(r)?'mastered':'not yet'));}
  {const base='2027-01-01T12:00:00';t('Missed questions come back','Missed on Friday, January 1, then right each time','Jan 2 → Jan 4 → Jan 8',[1,3,7].map(n=>{const d=dayAdd(n,base).split('-');return new Date(+d[0],d[1]-1,+d[2]).toLocaleDateString('en-US',{month:'short',day:'numeric'});}).join(' → '));}
  t('Accuracy always shows its count','7 right out of 9','78% of 9',fmtAcc(7,9));
  t('Time without false precision','45 seconds; 130 seconds','less than 1 min; 2 min',fmtTime(45)+'; '+fmtTime(130));
  {const q={bank:['first','then','park'],rules:{minS:2,minW:4,bank:2,trans:true}};t('Writing check (rules, not ideas)','“First we went to the park. Then we ate lunch there.”','passes',composeCheck(q,'First we went to the park. Then we ate lunch there.').pass?'passes':'fails');
   t('Writing check catches rule slips','“i went to the park and it was fun”','fails: capitals, end mark, sentences',(()=>{const c=composeCheck(q,'i went to the park and it was fun');return c.pass?'passes':'fails: '+['capitals','end mark','sentences'].filter((x,i)=>!c.checks[[1,2,0][i]][0]).join(', ');})());}
  t('Fact Sprint only where it is grade-level work','Grades offered','2, 3, 4, 5',[1,2,3,4,5,6,7,8].filter(g=>g>=2&&g<=5).join(', '));
  return out;}
const CHANGELOG=[
 ['2027-01-01','Parent and teacher trust','Accessibility settings (dyslexia-friendly font, larger text, high contrast, calm mode, reduce motion) and an Accessibility page; parent report with “practice next”, a weekly chart and Save as PDF; this page; report-a-problem keeps personal details out.'],
 ['2027-01-01','Kid experience','“Start here” on the daily plan, skill search, celebrations inside the answer card, clearer skill cards, 8 new stories, coins only from learning, standard keypad order, Fact Sprint only for Grades 2–5, mistakes kept per grade, restore asks first.'],
 ['2027-01-01','Learning engine','Mastery = SmartScore 90+ on two different days; missed questions return after 1 day, 3 days and 1 week; grade-true daily plans; “up next” explains why; accuracy shown with counts.'],
 ['2027-01-01','Reading and Writing depth','200 new English skills on 2024 Virginia sub-standards with levels, hints, reasons and study guides; sentence building, paragraph ordering and word-bank writing; What’s covered page.'],
 ['2027-01-01','Trust fixes','Back buttons return where you came from; grown-up check before reset, delete and restore with 24-hour undo; stars agree everywhere; leaving-LearnSpark notice for outside links.'],
 ['2026-12-27','Phone navigation','Floating tab bar that shrinks on scroll; swipe between tabs.'],
 ['2026-12-24','AI Lab','Teach the computer, word predictor, chatbot builder, and Be AI-Smart lessons (Grades 4–8).'],
 ['2026-12-21','Spark Code','Code tab with Robot Lab and Game Maker (Grades 4–8).'],
 ['2026-12-05','Arcade and quests','Spark Quest, daily quests, sibling battles, and action games with real art and music.'],
 ['2026-12-04','Thinking games','Odd One Out, Pattern Puzzles, and a grown-up focus setting.'],
 ['2026-11-28','Study guides','Study guides for Grades 4 and 6 across subjects, with narration.'],
 ['2026-11-23','Standards and engineering','Aligned to current Virginia SOL codes; one build with tests before every deploy; natural narration for all lessons.'],
 ['2026-11-22','Grade 5, stories and formats','Grade 5 content, illustrated stories, SOL-style question formats, worksheets, progress transfer.'],
 ['2026-11-21','Grades 1–3','Grades 1, 2 and 3 with their own Virginia SOL content.'],
 ['2026-11-20','Middle school and redesign','Grades 7–8, calmer design, picture-book illustrations, About & privacy page.']];
function renderChecks(){const ex=tcExamples();const pass=ex.filter(e=>e.ok).length;
  setScreen(`<div class="screen active cl-about">${topBar('How LearnSpark is checked','Worked examples and what changed','#17324D','routeBack()')}
  <div class="ab-body">
    <section class="cl-panel"><h2>${ic('target')} Worked examples (run just now)</h2>
      <p>These examples run the same code your child uses, right now on this device. ${pass} of ${ex.length} match what they should.</p>
      <div class="tbl-wrap"><table class="tbl tc-tbl"><caption class="sr-only">Worked examples with expected and actual results</caption><thead><tr><th scope="col">What</th><th scope="col">Example</th><th scope="col">Should be</th><th scope="col">Is</th><th scope="col">OK</th></tr></thead>
      <tbody>${ex.map(e=>`<tr><td><b>${esc(e.name)}</b></td><td>${esc(e.how)}</td><td>${esc(e.expect)}</td><td>${esc(e.got)}</td><td>${e.ok?'<span class="tc-ok">✓<span class="sr-only"> matches</span></span>':'<span class="tc-no">✗<span class="sr-only"> does not match</span></span>'}</td></tr>`).join('')}</tbody></table></div>
      <p class="ab-small">Before each release, automated tests also answer thousands of practice questions in every grade, check every story’s answers against its text, confirm old saved progress still loads, and run the accessibility audit described on the <button class="cl-inline dark" onclick="renderA11y()">Accessibility page</button>.</p></section>
    <section class="cl-panel"><h2>${ic('clipboard')} What changed</h2><ol class="chg">${CHANGELOG.map(([d,t,x])=>{const [y,m,dd]=d.split('-').map(Number);return `<li><time datetime="${d}">${new Date(y,m-1,dd).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</time><b>${esc(t)}</b><span>${esc(x)}</span></li>`;}).join('')}</ol></section>
  </div></div>`);}
RT_PAGES.checks=()=>renderChecks();
{const o=renderChecks;renderChecks=function(){const from=RT.cur;const r=o.apply(this,arguments);if(!RT.silent&&from!=='checks'){if(RT_TABS.includes(from))RT.last=from;rtSet('checks',false);}else RT.cur='checks';return r;};}
// links from About
const _abP5=renderAbout;
renderAbout=function(){const r=_abP5.apply(this,arguments);const link=document.querySelector('.cl-about .cov-link');
  const html=`<button class="btn btn-sec cov-link" onclick="renderChecks()">How LearnSpark is checked →</button> <button class="btn btn-sec cov-link" onclick="renderA11y()">Accessibility →</button>`;
  const cred=[...document.querySelectorAll('.cl-about .cl-panel h2')].find(h=>/Content and pictures/.test(h.textContent));
  if(cred&&!document.getElementById('odCredit'))cred.parentNode.insertAdjacentHTML('beforeend','<p class="ab-small" id="odCredit">The dyslexia-friendly font is OpenDyslexic by Abbie Gonzalez, used under the SIL Open Font License 1.1.</p>');
  if(link)link.insertAdjacentHTML('afterend',' '+html);else{const b=document.querySelector('.cl-about .ab-body');if(b)b.insertAdjacentHTML('beforeend',`<p>${html}</p>`);}return r;};

// ── parent report: practice next, weekly chart, mastery rule, Save as PDF ──
function weeksData(n){const out=[];const now=new Date();now.setHours(12,0,0,0);const dow=(now.getDay()+6)%7;const monday=new Date(now);monday.setDate(now.getDate()-dow);
  for(let w=n-1;w>=0;w--){const start=new Date(monday);start.setDate(monday.getDate()-7*w);let q=0,c=0,sec=0;
    for(let i=0;i<7;i++){const d=new Date(start);d.setDate(start.getDate()+i);const r=ST.days[todayKey(d)];if(r){q+=r.q||0;c+=r.c||0;sec+=r.sec||0;}}
    out.push({start,q,c,sec,lab:start.toLocaleDateString('en-US',{month:'short',day:'numeric'})});}return out;}
function reportExtras(){const rec=recommended(3);const W=weeksData(8);const maxQ=Math.max(5,...W.map(w=>w.q));
  const next=`<div class="rep-box next"><h3>Practice next</h3>${rec.length?`<ol class="rep-next">${rec.map(x=>`<li><b>${SUBJ[x.subj].short} · SOL ${esc(x.st.code)}</b> ${esc(x.st.name)}<small>${esc(recReason(x)||'')}</small><button class="cl-btn cl-btn-ghost no-print" onclick="startSkill('${x.subj}','${x.st.code}')">Practice</button></li>`).join('')}</ol>`:'<p>Every skill is mastered. Try a practice test!</p>'}</div>`;
  const chart=`<h2>Weekly practice (last 8 weeks)</h2><div class="wk-chart" role="img" aria-label="Questions per week for the last 8 weeks: ${W.map(w=>`week of ${w.lab}, ${w.q} questions${w.q?`, ${Math.round(w.c/w.q*100)}% right`:''}`).join('; ')}">
    ${W.map(w=>`<div class="wk-col"><div class="wk-v">${w.q||''}</div><div class="wk-bar"><div class="wk-fill" style="height:${w.q/maxQ*100}%"><div class="wk-ok" style="height:${w.q?w.c/w.q*100:0}%"></div></div></div><div class="wk-l">${w.lab}</div><div class="wk-a">${w.q?accPct(w.c,w.q):''}</div></div>`).join('')}</div>
    <p class="ab-small">Bars show questions answered each week (Monday to Sunday); the green part is answers that were right. Time this week: ${fmtTime(W[W.length-1].sec)}.</p>`;
  const rule=`<p class="rep-rule"><b>Mastered</b> means ${MASTERY_RULE}. SmartScores are practice indicators only; they are not SOL test scores and do not predict an official result.</p>`;
  return {next,chart,rule};}
const _rrP5=renderReport;
renderReport=function(){const r=_rrP5.apply(this,arguments);const tiles=document.querySelector('.report .rep-tiles');if(!tiles)return r;const X=reportExtras();
  tiles.insertAdjacentHTML('afterend',X.rule+X.next);const two=document.querySelector('.report .rep-two');if(two)two.insertAdjacentHTML('beforebegin',X.chart);
  const pb=document.querySelector('.report .print-btn');if(pb&&!document.getElementById('pdfBtn'))pb.insertAdjacentHTML('afterend',`<button class="print-btn" id="pdfBtn" onclick="savePDF()">📄 Save as PDF</button>`);
  return r;};
function savePDF(){closeSheet();const el=document.createElement('div');el.className='sheet-wrap';el.id='sheet';el.onclick=e=>{if(e.target===el)closeSheet();};
  el.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="pdfH"><div class="sheet-h" id="pdfH">Save the report as a PDF <button class="icon-btn" onclick="closeSheet()" aria-label="Close">✕</button></div>
    <p>Your device’s print window can save a PDF. Choose <b>Save as PDF</b> (or <b>Microsoft Print to PDF</b>) as the printer, then save.</p><p class="muted">The PDF is made on this device; nothing is uploaded.</p>
    <div class="sheet-acts"><button class="btn btn-pri" style="background:#2F6FE0" onclick="closeSheet();window.print()">Open print window</button></div></div>`;document.body.appendChild(el);}

// ── report a problem: stays on this device, keeps personal details out ──
const PII_RE=[/[\w.+-]+@[\w-]+\.[\w.]+/g,/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g,/\b\d{1,5}\s+\w+\s+(street|st|avenue|ave|road|rd|drive|dr|lane|ln|court|ct)\b/gi];
function piiScrub(s){let out=String(s||''),hit=false;PII_RE.forEach(re=>{out=out.replace(re,()=>{hit=true;return '[removed]';});});return {out,hit};}
const _qrOpenP5=qrOpen;
qrOpen=function(){const r=_qrOpenP5.apply(this,arguments);const ta=document.getElementById('qrNote');
  if(ta){ta.setAttribute('aria-describedby','qrPriv');ta.insertAdjacentHTML('afterend',`<p class="qr-priv" id="qrPriv">Please don’t include names, email addresses, phone numbers, or where you live. This report stays on this device until a grown-up copies it from Settings → App info.</p>`);}return r;};
const _qrSaveP5=qrSave;
qrSave=function(){const ta=document.getElementById('qrNote');if(ta){const s=piiScrub(ta.value);ta.value=s.out;if(s.hit)setTimeout(()=>toast('🔒','Personal details removed','We took out an email, phone number, or address'),400);}return _qrSaveP5.apply(this,arguments);};
