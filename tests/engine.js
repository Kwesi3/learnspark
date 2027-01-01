// Phase 3: learning engine — mastery rule, spaced mistake queue, grade-true plan, adaptive next skill,
// accuracy with counts, time without false precision. Old saves keep loading.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s);
E("window.confetti=()=>{};window.toast=(a,b,c)=>{window.__toast=[b,c].join(' | ');};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};");
E(`window.mk=(g)=>{const p=blankLearner('Eng',g,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);return p;};
   window.answer=(ok)=>{const q=SESSION.q;if(q.type==='mc'){const i=q.opts.findIndex(o=>ok?String(o)===String(q.answer):String(o)!==String(q.answer));pickOpt(i);}else record(ok,ok?null:'x','');};`);
// 1 mastery rule
E(`mk(4)`);
let r=E(`(()=>{const code=STRANDS[4].math[0].code;beginPractice('math',code);const s=ensureSkill('math',code);s.score=88;SESSION.startScore=88;
  answer(true);const a=[s.score,mastR(s),SESSION.justMastered];afterAnswer();answer(true);return JSON.stringify(a.concat([s.score,mastR(s)]));})()`);
r=JSON.parse(r);r[0]>=90&&!r[1]&&!r[2]&&r[3]>=90&&!r[4]?ok(`SmartScore ${r[3]} on one day is not mastery yet`):bad('one day mastered? '+r);
r=JSON.parse(E(`(()=>{const code=STRANDS[4].math[0].code;const s=getSkill('math',code);s.d90=['2026-12-30'];s.score=95;afterAnswer();answer(true);return JSON.stringify([mastR(s),SESSION.justMastered,s.d90.length]);})()`));
r[0]&&r[1]?ok('90+ again on a second day masters the skill and shows the medal'):bad('second day '+r);
const side=E(`document.getElementById('sRule')?document.getElementById('sRule').textContent:''`);
E(`beginPractice('math',STRANDS[4].math[1].code)`);const side2=E(`document.getElementById('sRule').textContent`);
/90\+ on 2 days/.test(side2)?ok(`the practice screen shows the rule: “${side2.trim()}”`):bad('rule not shown: '+side2);
const legacy=E(`(()=>{const p=blankLearner('Old',4,'🦊');p.skills={'4:math:4.NS.1':{score:100,n:30,c:28,sec:600,best:100,last:1,mastered:1700000000000}};PROFILES.list[p.id]=p;activateProfile(p.id);return [isMastered('math','4.NS.1'),totalMastered()].join();})()`);
legacy==='true,1'?ok('a skill mastered under the old rule (SmartScore 100) keeps its medal'):bad('legacy '+legacy);
// 2 spaced repetition
E(`mk(4)`);
r=JSON.parse(E(`(()=>{const code=STRANDS[4].math[2].code;beginPractice('math',code);answer(false);const m=ST.missed[ST.missed.length-1];
  return JSON.stringify([m.step,m.due,dayAdd(1),missDue().length]);})()`));
r[0]===0&&r[1]===r[2]&&r[3]===0?ok(`a missed question is scheduled for tomorrow (${r[1]}), not today`):bad('miss schedule '+r);
const steps=[];
for(const k of [0,1,2]){steps.push(E(`(()=>{ST.missed.forEach(m=>m.due=todayKey());startReview();answer(true);const m=ST.missed[0];return m?m.step+'@'+m.due:'retired';})()`));}
steps[0]===`1@${E('dayAdd(3)')}`&&steps[1]===`2@${E('dayAdd(7)')}`&&steps[2]==='retired'?ok(`right answers push it to 3 days, then 1 week, then retire it (${steps.join(' → ')})`):bad('steps '+steps);
r=E(`(()=>{const code=STRANDS[4].math[2].code;beginPractice('math',code);answer(false);ST.missed.forEach(m=>{m.due=todayKey();m.step=2;});startReview();answer(false);const m=ST.missed[0];return m.step+'@'+m.due+'|'+/tomorrow/.test(document.getElementById('fbCard').textContent);})()`);
r===`0@${E('dayAdd(1)')}|true`?ok('a miss during review starts it over at 1 day and says so'):bad('review miss '+r);
r=E(`(()=>{ST.missed.forEach(m=>m.due=dayAdd(1));window.__toast='';startReview();return window.__toast;})()`);
/Nothing to review today/.test(r)&&/tomorrow/.test(r)?ok('with nothing due, Review says when the next questions come back'):bad('nothing due '+r);
const oldMiss=E(`(()=>{const p=blankLearner('OldM',4,'🦊');p.missed=[{id:'m1',subj:'math',code:'4.NS.1',q:{type:'mc',question:'2+2?',opts:['3','4'],answer:'4'},at:1}];PROFILES.list[p.id]=p;activateProfile(p.id);return missDue().length;})()`);
oldMiss===1?ok('mistakes saved before this update are due right away'):bad('old missed '+oldMiss);
// 3 grade-true daily plan
const warm=g=>JSON.parse(E(`(()=>{mk(${g});const out=[];const real=dayIndex;for(let i=0;i<6;i++){dayIndex=()=>real()+i;const w=warmFor(${g});out.push(w.kind==='sprint'?'sprint':w.subj+':'+w.code);}dayIndex=real;return JSON.stringify(out);})()`));
const g1=warm(1),g8=warm(8),g4=warm(4);
!g1.includes('sprint')&&g1.every(x=>/^(read:1\.FFR|math:1\.NS\.1)/.test(x))?ok('Grade 1 warm-ups are phonics, rhyming and counting: '+[...new Set(g1)].join(', ')):bad('g1 '+g1);
!g8.includes('sprint')&&g8.every(x=>/^(math:8\.PFA|sci:PS)/.test(x))?ok('Grade 8 warm-ups are algebra and physical science, never a times-table sprint: '+[...new Set(g8)].join(', ')):bad('g8 '+g8);
g4.includes('sprint')?ok('Grade 4 still gets Fact Sprint on some days (multiplication facts are grade-level work)'):bad('g4 '+g4);
const plan1=E(`(()=>{mk(1);ST.tab='learn';renderDash();return document.querySelector('.dp-list').textContent;})()`);
!/times-table|Fact Sprint/.test(plan1)&&/Warm up/.test(plan1)?ok('the Grade 1 plan shows no times-table sprint'):bad('plan1 '+plan1.slice(0,200));
// 4 adaptive next skill
r=JSON.parse(E(`(()=>{mk(4);const m=STRANDS[4].math;const sA=ensureSkill('math',m[3].code);sA.n=10;sA.c=9;sA.score=92;sA.d90=['2026-12-20'];
  const sB=ensureSkill('read',STRANDS[4].read[2].code);sB.n=10;sB.c=4;sB.score=30;
  ST.missed.push({id:'z1',subj:'sci',code:STRANDS[4].sci[1].code,q:{type:'mc',question:'Q?',opts:['a','b'],answer:'a'},step:0,due:todayKey()});
  const rec=recommended(3);return JSON.stringify(rec.map(x=>[x.subj+' '+x.st.code,recReason(x)]));})()`));
r[0][0].startsWith('sci')&&/mistake/.test(r[0][1])&&/One more day at 90\+ to master/.test(r[1][1])&&/Needs practice: 40%/.test(r[2][1])?ok('up next: due mistakes first, then a skill one day from mastery, then a weak skill — each with its reason'):bad('adaptive '+JSON.stringify(r));
E(`ST.tab='learn';renderDash()`);const why=E(`(document.querySelector('.cl-why')||{}).textContent||''`);
/mistake/.test(why)?ok('the home screen says why the next skill was picked'):bad('why on home: '+why);
// 5 accuracy and time
r=[E(`fmtTime(8)`),E(`fmtTime(0)`),E(`fmtTime(125)`),E(`fmtTime(4000)`),E(`fmtAcc(5,8)`)];
r.join('|')==='less than 1 min|0 min|2 min|1 h 7 min|63% of 8'?ok('times read “less than 1 min”, “2 min”, “1 h 7 min”; accuracy reads “63% of 8”'):bad('formats '+r);
const rep=E(`(()=>{mk(4);beginPractice('math',STRANDS[4].math[0].code);answer(true);answer&&afterAnswer();answer(false);renderReport();return document.querySelector('.report').textContent;})()`);
/less than 1 min/.test(rep)&&/50% of 2/.test(rep)&&/90 or higher on two different days/.test(rep)?ok('the parent report shows accuracy with counts, honest time, and the mastery rule'):bad('report '+rep.slice(0,300));
console.log(fail?`\n${fail} FAILED`:'\nall learning-engine checks passed');process.exit(fail?1:0);
