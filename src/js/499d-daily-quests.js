// ═══════════════════════════════════════════════════════════════
// DAILY QUESTS + STREAK — three small goals a day (one Spark Quest, one learning, one extra).
// Each pays coins when claimed; finishing all three hatches a pet egg (or pays bonus coins).
// The streak counts days in a row with at least one quest claimed, and adds a small bonus.
// ═══════════════════════════════════════════════════════════════
const DQ_POOL=[
  {id:'win1',kind:'quest',t:'Win a Spark Quest battle',ic:'⚔️',ev:'win',n:1,coins:5},
  {id:'win3',kind:'quest',t:'Win 3 Spark Quest battles',ic:'⚔️',ev:'win',n:3,coins:12},
  {id:'combo',kind:'quest',t:'Get 4 right in a row in one battle',ic:'🔥',ev:'combo4',n:1,coins:8},
  {id:'sp_math',kind:'quest',t:'Cast 3 Fire Bolts (math) correctly',ic:'🔥',ev:'spell:math',n:3,coins:8},
  {id:'sp_read',kind:'quest',t:'Cast 3 Water Splashes (reading) correctly',ic:'💧',ev:'spell:read',n:3,coins:8},
  {id:'sp_sci',kind:'quest',t:'Cast 3 Leaf Storms (science) correctly',ic:'🌿',ev:'spell:sci',n:3,coins:8},
  {id:'sp_hist',kind:'quest',t:'Cast 3 Thunder spells (social studies) correctly',ic:'⚡',ev:'spell:hist',n:3,coins:8},
  {id:'sp_write',kind:'quest',t:'Cast 3 Star Bursts (writing) correctly',ic:'✨',ev:'spell:write',n:3,coins:8},
  {id:'prac10',kind:'learn',t:'Answer 10 practice questions correctly',ic:'📚',ev:'practice',n:10,coins:10},
  {id:'prac5',kind:'learn',t:'Answer 5 practice questions correctly',ic:'📚',ev:'practice',n:5,coins:6},
  {id:'guide',kind:'learn',t:'Finish a study guide',ic:'📖',ev:'guide',n:1,coins:10},
  {id:'plan',kind:'learn',t:'Finish Today’s 15 minutes',ic:'🎯',ev:'plan',n:1,coins:12},
  {id:'sprint',kind:'extra',t:'Play a round of Fact Sprint',ic:'⚡',ev:'sprint',n:1,coins:5},
  {id:'think',kind:'extra',t:'Play Odd One Out or Pattern Puzzles',ic:'🧩',ev:'think',n:1,coins:5},
  {id:'duel',kind:'extra',t:'Have a sibling battle',ic:'🤝',ev:'duel',n:1,coins:6},
  {id:'win2',kind:'extra',t:'Win 2 Spark Quest battles',ic:'⚔️',ev:'win',n:2,coins:8}];
function dqSeed(str){let h=2166136261;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return ()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;return ((h^=h>>>16)>>>0)/4294967296;};}
function dqStore(){const x=ST.extras||(ST.extras={});const d=x.dq||(x.dq={day:'',list:[],streak:0,lastDay:'',bonus:false,total:0});const k=todayKey();
  if(d.day!==k){const r=dqSeed(k+(ST.name||'')),here=new Set(qSpellsHere().map(s=>'spell:'+s.s)),ok=q=>(!q.ev.startsWith('spell:')||here.has(q.ev))&&(q.ev!=='sprint'||fsGradeOk());
    const pickOne=(kind,not)=>{const c=DQ_POOL.filter(q=>q.kind===kind&&ok(q)&&!not.some(n=>n.ev===q.ev));return c[Math.floor(r()*c.length)];};
    const a=pickOne('quest',[]),b=pickOne('learn',[a]),c=pickOne('extra',[a,b]);
    d.day=k;d.list=[a,b,c].filter(Boolean).map(q=>({id:q.id,p:0,claimed:false}));d.bonus=false;}
  return d;}
function dqDef(id){return DQ_POOL.find(q=>q.id===id);}
function dqEvent(ev,n){const d=dqStore();let changed=false;
  for(const it of d.list){const q=dqDef(it.id);if(!q||q.ev!==ev||it.p>=q.n)continue;it.p=Math.min(q.n,it.p+(n||1));changed=true;
    if(it.p>=q.n)toast(q.ic,'Quest complete!',`${q.t} — claim ${q.coins} coins in the Arcade`);}
  if(changed)save();}
function dqYesterday(){const t=new Date();t.setDate(t.getDate()-1);return todayKey(t);}
function dqClaim(i){const d=dqStore(),it=d.list[i],q=it&&dqDef(it.id);if(!q||it.claimed||it.p<q.n)return;it.claimed=true;let coins=q.coins,msg=q.t;
  if(d.lastDay!==d.day){d.streak=d.lastDay===dqYesterday()?d.streak+1:1;d.lastDay=d.day;const sb=Math.min(d.streak,7)*2;coins+=sb;msg+=` · day ${d.streak} streak +${sb}`;}
  coinStore().bal+=coins;d.total++;FX.win&&FX.win();toast('🪙',`+${coins} coins`,msg);
  if(d.list.every(x=>x.claimed)&&!d.bonus){d.bonus=true;const st=questStore(),left=QPETS.filter(p=>!st.pets.includes(p)&&!QZ.some(z=>z.pet===p));
    if(left.length){const p=pick(left);st.pets.push(p);if(!st.pet)st.pet=p;setTimeout(()=>dqEgg(p),400);}else{coinStore().bal+=20;toast('🎁','All quests done!','+20 bonus coins');}}
  save();dqRefresh();}
function dqEgg(p){const o=document.createElement('div');o.className='dq-egg-ov';o.setAttribute('role','dialog');o.setAttribute('aria-label','A pet egg hatched');
  o.innerHTML=`<div class="dq-egg-card">${qPic('p_'+p,110,110,'qb-pop')}<b>All three quests done!</b><span>Your egg hatched — ${QPET_N[p]} the ${p} joins your team!</span><button class="game-play-btn" onclick="this.closest('.dq-egg-ov').remove()">Yay! ▸</button></div>`;
  document.body.appendChild(o);confetti(innerWidth/2,innerHeight/3,70);}
function dqRefresh(){document.querySelectorAll('.dq-panel').forEach(el=>{el.outerHTML=dqHTML(el.classList.contains('dark'));});}
function dqHTML(dark){const d=dqStore(),next=d.lastDay===d.day?d.streak:(d.lastDay===dqYesterday()?d.streak+1:1);
  return `<section class="cl-panel dq-panel${dark?' dark':''}" aria-label="Today’s quests"><div class="dq-head"><h2>📜 Today’s quests</h2>
    <span class="dq-streak" title="Days in a row">🔥 ${d.lastDay===d.day?d.streak:(d.lastDay===dqYesterday()?d.streak:0)}-day streak</span></div>
    <ul class="dq-list">${d.list.map((it,i)=>{const q=dqDef(it.id);if(!q)return '';const done=it.p>=q.n;
      return `<li class="dq-it${it.claimed?' claimed':done?' done':''}"><span class="dq-ic" aria-hidden="true">${q.ic}</span><span class="dq-t"><b>${q.t}</b>
        <span class="dq-bar"><i style="width:${Math.round(it.p/q.n*100)}%"></i></span><small>${it.p}/${q.n} · 🪙 ${q.coins}</small></span>
        ${it.claimed?'<span class="dq-ok">✓</span>':done?`<button class="dq-claim" onclick="dqClaim(${i})">Claim</button>`:''}</li>`;}).join('')}</ul>
    <p class="dq-foot">${d.bonus?'All done today — see you tomorrow! 🎉':`Finish all three to hatch a pet egg 🥚${d.lastDay!==d.day?` · claim one today for a day-${next} streak bonus`:''}`}</p></section>`;}
// ---- hooks ----
const _recDQ=record;
record=function(correct){const was=typeof SESSION!=='undefined'&&SESSION&&!SESSION.answered&&['skill','review'].includes(SESSION.mode);const r=_recDQ.apply(this,arguments);if(correct&&was)dqEvent('practice');return r;};
const _sgDQ=sgRender;
sgRender=function(){const r=_sgDQ.apply(this,arguments);const g=STUDY[SGS.gen];if(g&&SGS.i===sgPages(g)-1&&SGS._dq!==SGS.gen+todayKey()){SGS._dq=SGS.gen+todayKey();dqEvent('guide');}return r;};
const _dpDQ=dpHTML;
dpHTML=function(){const d=ST.extras&&ST.extras.daily,before=d&&d.bonus;const h=_dpDQ.apply(this,arguments);const after=ST.extras&&ST.extras.daily&&ST.extras.daily.bonus;if(!before&&after)dqEvent('plan');return h;};
const _fsDQ=fsEnd;fsEnd=function(){const r=_fsDQ.apply(this,arguments);dqEvent('sprint');return r;};
const _oooDQ=oooEnd;oooEnd=function(){const r=_oooDQ.apply(this,arguments);dqEvent('think');return r;};
const _ppDQ=ppEnd;ppEnd=function(){const r=_ppDQ.apply(this,arguments);dqEvent('think');return r;};
const _qbWinDQ=qbWin;qbWin=function(){if(QB.run&&!QB._dqw){QB._dqw=1;dqEvent('win');}return _qbWinDQ.apply(this,arguments);};
const _qbAnsDQ=qbAnswer;
qbAnswer=function(i){const q=QB.q,before=QB.streak;const r=_qbAnsDQ.apply(this,arguments);
  if(q&&QB.streak>before){dqEvent('spell:'+QB.subj);if(QB.streak>=4&&!QB._dqc){QB._dqc=1;dqEvent('combo4');}}return r;};
const _qbBattleDQ=questBattle;questBattle=function(){const r=_qbBattleDQ.apply(this,arguments);QB._dqw=0;QB._dqc=0;return r;};
// ---- where the panel shows ----
const _rtDQ=renderTab;
renderTab=function(){_rtDQ.apply(this,arguments);if(ST.tab!=='arcade')return;const b=document.querySelector('#tabContent .qs-banner');if(b)b.insertAdjacentHTML('afterend',dqHTML());};
const _oqDQ=openQuest;
openQuest=function(){const r=_oqDQ.apply(this,arguments);const t=document.querySelector('.qs-body .qs-tip');if(t)t.insertAdjacentHTML('afterend',dqHTML(true));return r;};
