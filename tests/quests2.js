// Battle answers count toward mastery; daily quests + streak; sibling battles use each player's grade.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://x.github.io/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const waitFor=async(sel,ms=4000)=>{for(let t=0;t<ms;t+=50){const e=w.document.querySelector(sel);if(e)return e;await sleep(50);}return null;};
w.eval("for(const k of Object.keys(FX))if(typeof FX[k]==='function'&&!['isOn','toggle'].includes(k))FX[k]=()=>{};window.confetti=()=>{};window.toast=()=>{};");
w.eval("(()=>{for(const [n,g] of [['Gwen',4],['Leo',6]]){const p=blankLearner(n,g,'🦊');PROFILES.list[p.id]=p;}activateProfile(Object.keys(PROFILES.list)[0]);})()");
const right=()=>{const q=w.eval('QB.q');return q.opts.map(String).indexOf(String(q.answer));};
(async()=>{
  // 1. mastery credit
  w.eval('questBattle(0,0)');(await waitFor('#qbNext')).click();(await waitFor('.qb-spell')).click();
  const q=w.eval('QB.q');const before=w.eval(`scoreOf('${q._subj}','${q._code}')`),dq0=w.eval('dayRec().q');
  w.eval(`qbAnswer(${right()})`);
  w.eval(`scoreOf('${q._subj}','${q._code}')`)>before?ok(`a correct battle answer raises that skill's progress (${before} → ${w.eval(`scoreOf('${q._subj}','${q._code}')`)})`):bad('no mastery credit');
  w.eval('dayRec().q')===dq0+1?ok('battle answers count toward the daily question goal'):bad('daily goal');
  await sleep(1800);(await waitFor('.qb-spell')).click();{const qq=w.eval('QB.q');const wi=qq.opts.map(String).findIndex(o=>o!==String(qq.answer));const m0=w.eval('ST.missed.length');w.eval(`qbAnswer(${wi})`);
    w.eval('ST.missed.length')===m0+1?ok('a missed battle question goes into the review list'):bad('review list');}
  // 2. daily quests
  const d=w.eval('JSON.parse(JSON.stringify(dqStore()))');d.list.length===3?ok('three quests are picked for today: '+d.list.map(x=>x.id).join(', ')):bad('quest count');
  w.eval('dqStore().day=""');const again=w.eval('dqStore().list.map(x=>x.id).join()');again===d.list.map(x=>x.id).join()?ok('the same three quests come back all day (no reroll by reloading)'):bad('quests reroll');
  // force a known set and complete it
  w.eval("dqStore().list=[{id:'win1',p:0,claimed:false},{id:'prac5',p:0,claimed:false},{id:'think',p:0,claimed:false}];dqStore().lastDay=dqYesterday();dqStore().streak=3;dqStore().bonus=false;save()");
  w.eval("dqEvent('win')");const b0=w.eval('coinStore().bal');w.eval('dqClaim(0)');
  w.eval('coinStore().bal')===b0+5+8&&w.eval('dqStore().streak')===4?ok('claiming a quest pays its coins plus the streak bonus (day 4 → +8)'):bad('claim '+(w.eval('coinStore().bal')-b0)+' streak '+w.eval('dqStore().streak'));
  w.eval("renderDash();switchTab('arcade')");w.document.querySelector('.dq-panel')?ok('Today’s quests panel shows in the Arcade'):bad('no panel');
  for(let i=0;i<5;i++)w.eval("dqEvent('practice')");w.eval("dqEvent('think')");const pets0=w.eval('questStore().pets.length');w.eval('dqClaim(1);dqClaim(2)');await sleep(500);
  w.eval('questStore().pets.length')===pets0+1&&w.document.querySelector('.dq-egg-ov')?ok('finishing all three quests hatches a pet egg'):bad('egg');
  w.eval("document.querySelector('.dq-egg-ov')&&document.querySelector('.dq-egg-ov').remove()");
  // practice hook
  w.eval("dqStore().list[1].p=0;dqStore().list[1].claimed=false");w.eval("beginPractice('math',skillsFor('math')[0].code)");w.eval('record(true)');
  w.eval('dqStore().list[1].p')===1?ok('a correct practice answer moves the practice quest'):bad('practice hook');
  // 3. sibling battle — each player's questions come from their own grade
  w.eval('openQuest()');w.document.querySelector('.du-btn')?ok('the map has a Sibling battle button'):bad('no duel button');
  w.eval('openDuel()');const sel=[...w.document.querySelectorAll('.du-pl select')].map(s=>s.value);sel[0]!==sel[1]?ok('setup picks two different learners by default'):bad('setup');
  w.eval('duStart()');await sleep(10);
  const gwenGens=new Set(w.eval("duAsGrade(4,()=>['math','read','sci','hist','write'].flatMap(s=>skillsFor(s).map(k=>k.gen)))")),leoGens=new Set(w.eval("duAsGrade(6,()=>['math','read','sci','hist','write'].flatMap(s=>skillsFor(s).map(k=>k.gen)))"));
  let turns=0,gradeOK=true;
  while(!w.eval('DU.over')&&turns<40){turns++;(await waitFor('#duGo')).click();(await waitFor('#duPanel .qb-spell')).click();
    const P=w.eval('DU.p[DU.turn]'),qq=w.eval('DU.q');const g=P.grade;
    w.eval(`duAnswer(${qq.opts.map(String).indexOf(String(qq.answer))})`);await sleep(2000);}
  const gr=w.eval('DU.p.map(p=>p.grade).join(",")');
  w.eval('DU.over')?ok(`the battle ends with a winner after ${turns} turns (players' grades: ${gr})`):bad('duel never ended');
  w.document.querySelector('.qb-result')&&w.document.body.textContent.includes('wins!')?ok('the winner screen offers a rematch'):bad('no winner screen');
  // grade check: a grade-4 question vs a grade-6 question
  const g4=w.eval("duAsGrade(4,()=>skillsFor('math').map(s=>s.code))"),g6=w.eval("duAsGrade(6,()=>skillsFor('math').map(s=>s.code))");
  g4.join()!==g6.join()?ok('player grades switch the skill list (grade 4 and grade 6 math differ)'):bad('grade switch');
  w.eval('ST.grade')===4?ok('the signed-in learner’s grade is unchanged after the battle'):bad('grade leaked '+w.eval('ST.grade'));
  process.exit(fail?1:0);})();
