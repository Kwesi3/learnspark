// ── LEARNING ENGINE (Phase 3) ────────────────────────────────────────
// 1. Mastery rule: SmartScore 90+ on two different days (helpers in 160-platform.js), shown in practice.
// 2. Mistake queue with spaced repetition: a missed question comes back after 1 day, then 3 days,
//    then 1 week. Three right answers in a row retire it; a miss starts it over at 1 day.
// 3. A grade-true daily plan (phonics and counting for Grade 1, algebra and science for Grade 8).
// 4. Adaptive "up next": due mistakes, skills one day from mastery, weak skills, then new skills.
const SR_DAYS=[1,3,7];
function dayAdd(n,from){const d=from?new Date(from):new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return todayKey(d);}
function srNorm(){const t=todayKey();(ST.missed||[]).forEach(m=>{if(!m.due){m.due=t;m.step=0;}});}   // saves from before Phase 3: due now
function missDue(){srNorm();const t=todayKey();return ST.missed.filter(m=>m.due<=t);}
function missLater(){srNorm();const t=todayKey();return ST.missed.filter(m=>m.due>t).sort((a,b)=>a.due<b.due?-1:1);}
function dueLabel(k){const t=todayKey();if(k<=t)return 'today';if(k===dayAdd(1))return 'tomorrow';
  const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});}
rememberMiss=function(q,subj,code){
  const sig=(q.passage||'')+q.question;
  ST.missed=ST.missed.filter(m=>(m.q.passage||'')+m.q.question!==sig);
  const qc=Object.assign({},q);delete qc._display;
  ST.missed.push({id:'m'+Date.now().toString(36)+Math.floor(Math.random()*1e4),subj,code,grade:ST.grade,q:qc,at:Date.now(),step:0,due:dayAdd(SR_DAYS[0])});
  if(ST.missed.length>60)ST.missed=ST.missed.slice(-60);};
startReview=function(){const due=missDue();
  if(!due.length){const later=missLater();return toast(ic('check'),'Nothing to review today',later.length?`${later.length} question${later.length===1?'':'s'} come${later.length===1?'s':''} back ${dueLabel(later[0].due)}`:'No mistakes saved. Nice work!');}
  Object.assign(SESSION,{mode:'review',subj:due[0].subj,code:null,name:'Review mistakes',n:0,c:0,sec:0,start:Date.now(),
    fixed:0,retired:0,queue:due.map(m=>m.id),run:0,wrongRun:0,recent:[],q:null,answered:false,needReview:false,justMastered:false});
  renderPracticeShell();nextQuestion();};
clReview=function(){startReview();};
const _recSR=record;
record=function(correct){
  if(SESSION.mode!=='review'||SESSION.answered)return _recSR.apply(this,arguments);
  const id=SESSION.queue[0];const item=ST.missed.find(m=>m.id===id);const keep=item&&Object.assign({},item);
  const r=_recSR.apply(this,arguments);if(!keep)return r;
  let note;
  if(correct){const step=(keep.step||0)+1;
    if(step>=SR_DAYS.length){SESSION.retired=(SESSION.retired||0)+1;note='Learned! Right three times, days apart. This question is retired.';}
    else{ST.missed.push(Object.assign(keep,{step,due:dayAdd(SR_DAYS[step])}));note=`Right! It comes back in ${SR_DAYS[step]===7?'1 week':SR_DAYS[step]+' days'} to make sure it sticks.`;}}
  else{const m=ST.missed.find(x=>x.id===id);if(m){m.step=0;m.due=dayAdd(SR_DAYS[0]);}
    SESSION.queue=SESSION.queue.filter(x=>x!==id);note='It comes back tomorrow. Read the explanation, then try again then.';}
  const fb=document.getElementById('fbCard');if(fb)fb.insertAdjacentHTML('beforeend',`<div class="sr-note">${ic('refresh')} ${note}</div>`);
  save();updateSide();return r;};
// review summary: explain the schedule
const _endSR=endSession;
endSession=function(){const wasReview=SESSION.mode==='review'&&SESSION.n;const fixed=SESSION.fixed,ret=SESSION.retired||0;const r=_endSR.apply(this,arguments);
  if(wasReview){const md=document.querySelector('.summary .m-d');const later=missLater();
    if(md)md.innerHTML=`${fixed?`${fixed} right${ret?`, ${ret} fully learned and retired`:''}. `:''}Missed questions come back after 1 day, 3 days, and 1 week. ${later.length?`Next review: <b>${dueLabel(later[0].due)}</b> (${later.length} question${later.length===1?'':'s'}).`:'Nothing left to review.'}`;
    const again=[...document.querySelectorAll('.summary .btn')].find(b=>/Review again/.test(b.textContent));if(again&&!missDue().length)again.remove();}
  return r;};

// ── mastery rule in the practice screen ──
function ruleHTML(r){const d=(r&&r.d90)||[];const today=todayKey();
  if(mastR(r))return `<b>Mastered</b> ${ic('medal')}`;
  const has=d.length;const todayDone=d.includes(today);
  return `<span class="sr-only">Mastery rule: </span>Master it: 90+ on 2 days<span class="rule-dots" role="img" aria-label="${has} of 2 days done">${[0,1].map(i=>`<i class="${i<has?'on':''}"></i>`).join('')}</span>${has===1&&todayDone?'<small>Come back another day</small>':''}`;}
const _usRule=updateSide;
updateSide=function(){_usRule.apply(this,arguments);if(SESSION.mode!=='skill')return;const el=document.getElementById('sRule');if(el)el.innerHTML=ruleHTML(getSkill(SESSION.subj,SESSION.code));};

// ── adaptive "up next" ──
const REC_WHY={};
function recKey(x){return x.subj+'|'+x.st.code;}
function recReason(x){return REC_WHY[recKey(x)]||'';}
recommended=function(n){
  const all=allSkills();const today=todayKey();const due=missDue();const subjN=ST.subjectN||{};
  const subjOrder=Object.keys(SUBJ).sort((a,b)=>(subjN[a]||0)-(subjN[b]||0));
  const scored=all.map(x=>{const r=getSkill(x.subj,x.st.code);const dn=due.filter(m=>m.subj===x.subj&&m.code===x.st.code).length;
    let p=0,why='';
    if(dn){p=100+dn;why=`${dn} mistake${dn===1?'':'s'} to fix from earlier`;}
    else if(mastR(r))p=-1;
    else if(r&&r.score>=90&&r.d90&&r.d90.length&&!r.d90.includes(today)){p=90;why='One more day at 90+ to master it';}
    else if(r&&r.n>=6&&r.c/r.n<0.7){p=80-r.score/10;why=`Needs practice: ${Math.round(r.c/r.n*100)}% right of ${r.n}`;}
    else if(ST.lastSkill&&ST.lastSkill.subj===x.subj&&ST.lastSkill.code===x.st.code&&r&&r.n){p=70;why='Pick up where you left off';}
    else if(r&&r.n){p=60-r.score/100;why='In progress';}
    else{const list=skillsFor(x.subj);const firstNew=list.find(st=>{const q=getSkill(x.subj,st.code);return !q||!q.n;});
      if(firstNew&&firstNew.code===x.st.code){p=40-subjOrder.indexOf(x.subj);why=`Next new ${SUBJ[x.subj].short} skill`;}else{p=10;why='New skill';}}
    return {x,p,why};}).filter(o=>o.p>=0).sort((a,b)=>b.p-a.p);
  const out=[];const per={};
  for(const o of scored){if(out.length>=n)break;const s=o.x.subj;if((per[s]||0)>=2&&scored.some(z=>!out.includes(z.x)&&z.x.subj!==s&&z.p>=o.p-30))continue;
    out.push(o.x);per[s]=(per[s]||0)+1;REC_WHY[recKey(o.x)]=o.why;}
  for(const o of scored){if(out.length>=n)break;if(!out.includes(o.x)){out.push(o.x);REC_WHY[recKey(o.x)]=o.why;}}
  return out;};

// ── grade-true daily plan ──
// Warm-up rotates by day. Fact Sprint only where those facts are grade-level work (Grades 2–5).
const WARM={1:[['read','1.FFR.3.A','Phonics warm-up'],['math','1.NS.1','Counting warm-up'],['read','1.FFR.2','Rhyming warm-up']],
  2:[['read','2.FFR.3.B','Phonics warm-up'],['sprint'],['math','2.NS.1','Skip-counting warm-up']],
  3:[['sprint'],['read','3.FFR.3.A','Phonics warm-up'],['math','3.CE.2','Multiply & divide warm-up']],
  4:[['sprint'],['read','4.RV.1.H','Vocabulary warm-up'],['math','4.CE.2','Multiplication warm-up']],
  5:[['sprint'],['read','5.RV.1.F','Word roots warm-up'],['math','5.CE.1','Fractions warm-up']],
  6:[['math','6.CE.2','Integers warm-up'],['sci','*','Science warm-up'],['math','6.PFA.3','Equations warm-up']],
  7:[['math','7.PFA.3','Two-step equations warm-up'],['sci','*','Life science warm-up'],['math','7.PFA.2','Expressions warm-up']],
  8:[['math','8.PFA.4','Multistep equations warm-up'],['sci','*','Physical science warm-up'],['math','8.PFA.1','Algebraic expressions warm-up']]};
const WARM_N=5;
function dayIndex(){const d=new Date();return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5);}
function warmFor(g){const list=WARM[g]||WARM[4];for(let i=0;i<list.length;i++){const w=list[(dayIndex()+i)%list.length];
    if(w[0]==='sprint')return {kind:'sprint'};
    let st=w[1]==='*'?skillsFor(w[0]).filter(s=>!isMastered(w[0],s.code)).sort((a,b)=>scoreOf(w[0],a.code)-scoreOf(w[0],b.code))[0]:findSkill(w[0],w[1]);
    if(!st&&w[0]==='math')st=skillsFor('math')[0];
    if(st)return {kind:'skill',subj:w[0],code:st.code,name:w[2],skill:st.name,base:(getSkill(w[0],st.code)||{n:0}).n};}
  return {kind:'sprint'};}
const _dpStateE=dpState;
dpState=function(){const d=_dpStateE.apply(this,arguments);
  if(!d.warm){d.warm=warmFor(ST.grade);
    // rebuild the practice steps with the adaptive picks (the original used the older order)
    const rec=recommended(3);const a=rec[0],b=rec.find(r=>a&&r.subj!==a.subj&&!(d.warm.kind==='skill'&&r.subj===d.warm.subj&&r.st.code===d.warm.code))||rec[1];
    if(a)d.skill={subj:a.subj,code:a.st.code,name:a.st.name,why:recReason(a),base:(getSkill(a.subj,a.st.code)||{n:0}).n};
    const nd=missDue().length;d.fix=nd?{type:'fix',base:(ST.extras.fixedTotal||0),need:Math.min(3,nd)}:(b?{type:'skill',subj:b.subj,code:b.st.code,name:b.st.name,why:recReason(b),base:(getSkill(b.subj,b.st.code)||{n:0}).n}:null);
    save();}
  return d;};
const _dpDoneE=dpDone;
dpDone=function(d){const r=_dpDoneE.apply(this,arguments);const w=d.warm;
  if(w&&w.kind==='skill')r.warm=((getSkill(w.subj,w.code)||{n:0}).n-w.base)>=WARM_N;
  if(d.fix&&d.fix.type==='fix')r.fix=((ST.extras.fixedTotal||0)-d.fix.base>=d.fix.need)||!missDue().length;
  return r;};
const _dpHTMLE=dpHTML;
dpHTML=function(){const d=dpState();let h=_dpHTMLE.apply(this,arguments);const w=d.warm;
  const wrap=document.createElement('div');wrap.innerHTML=h;
  const li=wrap.querySelectorAll('.dp-step');
  if(w&&w.kind==='skill'&&li[0]){const done=dpDone(d).warm;const k=(getSkill(w.subj,w.code)||{n:0}).n-w.base;
    li[0].querySelector('.dp-go').setAttribute('onclick',`DP_STEP='warm';startSkill('${w.subj}','${w.code}')`);
    li[0].querySelector('.dp-ic').textContent=done?'✓':(w.subj==='read'?'🔤':w.subj==='sci'?'🔬':'🔢');
    li[0].querySelector('.dp-b').innerHTML=`<b>Warm up: ${esc(w.name.replace(/ warm-up$/,""))}</b><small>${esc(w.skill)} · ${WARM_N} quick questions${!done?` · ${Math.max(0,Math.min(WARM_N,k))}/${WARM_N} done`:''} · about 2 min</small>`;}
  else if(li[0]){const s=li[0].querySelector('small');if(s)s.textContent=s.textContent.replace('· 2 min','· about 2 min');}
  // reasons for the adaptive picks, and honest times
  wrap.querySelectorAll('.dp-step small').forEach(s=>{s.innerHTML=s.innerHTML.replace(/· (\d) min/g,'· about $1 min');});
  const addWhy=(i,x)=>{if(x&&x.why&&li[i]){const s=li[i].querySelector('small');if(s)s.insertAdjacentHTML('beforeend',`<span class="dp-why">Why: ${esc(x.why)}</span>`);}};
  addWhy(1,d.skill);if(d.fix&&d.fix.type==='skill')addWhy(2,d.fix);
  if(d.fix&&d.fix.type==='fix'&&li[2]){const s=li[2].querySelector('small');if(s)s.innerHTML=`Get ${d.fix.need} of today’s ${missDue().length} due question${missDue().length===1?'':'s'} right · about 3 min`;}
  return wrap.innerHTML;};
// warm-up progress toast
const _recWarm=record;
record=function(correct){const pre=SESSION.answered;const r=_recWarm.apply(this,arguments);
  if(!pre&&DP_STEP==='warm'&&SESSION.mode==='skill'){const d=ST.extras&&ST.extras.daily;const w=d&&d.warm;
    if(w&&w.kind==='skill'&&w.code===SESSION.code&&(getSkill(w.subj,w.code)||{n:0}).n-w.base===WARM_N){DP_STEP=null;setTimeout(()=>toast('✅','Warm-up done',`${WARM_N} questions answered`),400);}}
  return r;};

// ── home: reasons and due counts ──
const _rtEng=renderTab;
renderTab=function(){_rtEng.apply(this,arguments);if(ST.tab!=='learn')return;const c=document.getElementById('tabContent');if(!c)return;
  const rec=recommended(3);const up=c.querySelector('.cl-up .cl-kick');if(up&&rec[0]&&recReason(rec[0]))up.insertAdjacentHTML('beforeend',`<span class="cl-why"> · ${esc(recReason(rec[0]))}</span>`);
  c.querySelectorAll('.cl-next > .cl-row').forEach((row,i)=>{const x=rec[i+1];const sm=row.querySelector('.cl-rt small');if(x&&sm&&sm.closest('.cl-row').querySelector('[onclick^="startSkill"]')&&recReason(x))sm.insertAdjacentHTML('beforeend',` · ${esc(recReason(x))}`);});
  const due=missDue().length,later=missLater();
  c.querySelectorAll('.cl-link').forEach(b=>{if(/Review mistakes/.test(b.textContent)){const sm=b.querySelector('small');if(sm)sm.textContent=due?`${due} question${due===1?'':'s'} due today${later.length?` · ${later.length} coming back later`:''}`:later.length?`Nothing due today · next ${dueLabel(later[0].due)}`:'Nothing to fix right now';}});
  document.querySelectorAll('.cl-side .cl-ni em').forEach(e=>{if(due)e.textContent=due;else e.remove();});};
const _rdEng=renderDash;
renderDash=function(){const r=_rdEng.apply(this,arguments);const due=missDue().length;
  document.querySelectorAll('.cl-side .cl-ni').forEach(b=>{if(/Review Mistakes/.test(b.textContent)){const e=b.querySelector('em');if(e){if(due)e.textContent=due;else e.remove();}}});return r;};
