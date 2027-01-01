// Phase 4: kid experience + the small fixes from review (reset cancel, Fact Sprint by grade,
// mistakes per grade, restore confirm).
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s);
E("window.confetti=()=>{};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};window.AGS={play(){},stop(){},music(){}};");
E(`window.mk=(g,n)=>{const p=blankLearner(n||'Kid',g,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);return p.id;};
   window.answer=(good)=>{const q=SESSION.q;if(q.type==='mc')pickOpt(q.opts.findIndex(o=>good?String(o)===String(q.answer):String(o)!==String(q.answer)));else record(good,good?null:'x','');};`);
// 1 reset cancel goes back to Settings
E(`mk(4);GATE_OK_UNTIL=Date.now()+60000;openSettings();resetLearner();`);
const dz=!!$('#dzYes');E(`document.getElementById('dzNo').click()`);
dz&&$('#sheet')&&/Move progress|Reset/.test($('#sheet').textContent)&&!$('#dzYes')?ok('Cancel on “Reset progress?” goes back to Settings instead of closing everything'):bad('reset cancel: '+($('#sheet')||{textContent:'no sheet'}).textContent.slice(0,80));
E(`GATE_OK_UNTIL=0;openSettings();resetLearner();`);const gate=!!$('#gateBtn');E(`document.querySelector('#gateH .icon-btn').click()`);
gate&&$('#sheet')&&!$('#gateBtn')&&/Reset/.test($('#sheet').textContent)?ok('closing the grown-up check also goes back to Settings'):bad('gate close '+gate+' '+($('#sheet')||{textContent:'none'}).textContent.replace(/\s+/g,' ').slice(0,300));
E('closeSheet()');
// 2 Fact Sprint only for Grades 2–5 (arcade card and daily quests)
for(const g of [1,8,4]){E(`mk(${g});ST.tab='arcade';renderDash();`);const has=!!$('.fs-promo');
  const quests=new Set();for(let i=0;i<40;i++){E(`ST.extras.dq=null;window.__d=${i};`);E(`(()=>{const real=todayKey;todayKey=d=>d?real(d):'2027-02-'+String(1+window.__d%28).padStart(2,'0')+'x'+window.__d;dqStore().list.forEach(x=>window.__q=(window.__q||'')+x.id+',');todayKey=real;})()`);}
  E('window.__q').split(',').forEach(x=>x&&quests.add(x));E('window.__q=""');
  const want=g>=2&&g<=5;(has===want&&quests.has('sprint')===want)?ok(`Grade ${g}: Fact Sprint ${want?'offered':'not offered'} in the Arcade and daily quests`):bad(`grade ${g} sprint card ${has} quest ${quests.has('sprint')}`);}
E(`mk(1);ST.extras=ST.extras||{};ST.extras.dq={day:todayKey(),list:[{id:'sprint',p:0,claimed:false}],streak:0,lastDay:'',bonus:false,total:0};`);
E(`dqStore().list[0].id`)==='think'?ok('a Fact Sprint quest already picked today for Grade 1 turns into a thinking-game quest'):bad('quest migrate');
// 3 mistakes stay with their grade
E(`mk(4);beginPractice('math',STRANDS[4].math[2].code);answer(false);ST.missed.forEach(m=>m.due=todayKey());`);
const g4=E('missDue().length');E(`ST.grade=1;`);const g1=E('missDue().length');E(`ST.grade=8;`);const g8=E('missDue().length');E(`ST.grade=4;`);
g4===1&&g1===0&&g8===0?ok('a Grade 4 mistake is due in Grade 4 only, not in Grade 1 or Grade 8 plans'):bad(`per grade ${g4}/${g1}/${g8}`);
const old=E(`(()=>{ST.missed=[{id:'o1',subj:'math',code:'8.PFA.1',q:{type:'mc',question:'x?',opts:['a','b'],answer:'a'},at:1}];return missDue().length+'|'+ST.missed[0].grade;})()`);
old==='0|8'?ok('older saved mistakes are matched to their grade from the SOL code'):bad('old grade '+old);
// 4 restore asks before replacing, Cancel keeps the preview, Undo brings the old progress back
E(`(()=>{PROFILES.list={};const id=mk(4,'Gwen');ST.totalQ=50;save();window.__id=id;})()`);
E(`(()=>{const f=JSON.parse(JSON.stringify(PROFILES.list[window.__id]));f.totalQ=7;window.__file=JSON.stringify({app:'LearnSpark',v:1,at:Date.now(),list:{[f.id]:f}});GATE_OK_UNTIL=Date.now()+60000;openSync();syncPreview(window.__file);syncImport();})()`);
const ask=$('#dzH')&&$('#dzH').textContent;const body=$('#sheet').textContent;
/Replace progress/.test(ask||'')&&/50 questions on this device will be replaced by 7/.test(body)?ok('loading a file over an existing learner asks first and says what will be replaced (50 → 7 questions)'):bad('restore confirm: '+body.slice(0,200));
E(`document.getElementById('dzNo').click()`);
$('.sync-prev')&&E('PROFILES.list[window.__id].totalQ')===50?ok('Cancel returns to Move progress with the file still listed, and nothing changed'):bad('restore cancel');
E(`syncImport();document.getElementById('dzYes').click();`);const after=E('PROFILES.list[window.__id].totalQ');
E(`undoRestore()`);const undone=E('PROFILES.list[window.__id].totalQ');
after===7&&undone===50?ok('Replace progress loads the file; Undo restores the 50 questions'):bad(`restore ${after} undo ${undone}`);
// 5 search
E(`mk(4);ST.tab='learn';renderDash();const i=document.getElementById('ssHome');i.value='fractions';searchRun('ssHome',null);`);
const found=D.querySelectorAll('#ssHomeR li').length,first=($('#ssHomeR li')||{textContent:''}).textContent;
found>0&&/Fraction/i.test(first)?ok(`searching “fractions” finds ${found} skills (first: ${first.replace(/\s+/g,' ').trim().slice(0,40)})`):bad('search '+found);
E(`document.getElementById('ssHome').value='4.RV.1.H';searchRun('ssHome',null)`);/Context Clues/.test($('#ssHomeR').textContent)?ok('searching a code like 4.RV.1.H finds Context Clues'):bad('code search');
E(`document.getElementById('ssHome').value='zzqx';searchRun('ssHome',null)`);/No skills match/.test($('#ssHomeN').textContent)?ok('no match shows a helpful message'):bad('empty search');
E(`openSubject('write')`);$('#ssSubj')?ok('each subject page has its own search'):bad('subject search');
// 6 one clear next step
E(`ST.tab='learn';renderDash()`);const nextSteps=D.querySelectorAll('.dp-step.dp-next').length;const ghost=$('.cl-up .cl-btn-lg.cl-btn-ghost');
nextSteps===1&&ghost&&/Start here/.test($('.dp-next').textContent)?ok('home has one highlighted “Start here” step; Continue learning becomes secondary'):bad(`next ${nextSteps} ghost ${!!ghost}`);
E(`beginPractice('math',STRANDS[4].math[0].code);answer(true);endSession();`);const pri=D.querySelectorAll('.summary .btn-pri');
pri.length===1&&/Next:/.test(pri[0].textContent)?ok(`the session summary has one main button: “${pri[0].textContent.trim()}”`):bad('summary primaries '+pri.length);
// 7 celebrations inside the feedback card
E("document.querySelectorAll('.ach').forEach(e=>e.remove())");E(`mk(4);beginPractice('math',STRANDS[4].math[0].code);answer(true);`);const inCard=$('#fbCard .celebrate'),overlay=$('.ach');
inCard&&!overlay?ok(`the “First Question” award shows inside the answer card, not over the top bar (“${inCard.textContent.trim().slice(0,40)}”)`):bad(`celebrate card ${!!inCard} overlay ${!!overlay}`);
// 8 skill cards
E(`openSubject('read')`);const rows=[...D.querySelectorAll('#strands .skill')];
const badges=D.querySelectorAll('#strands .sg-badge').length,rings=D.querySelectorAll('#strands .skill .ring').length,labels=rows.filter(r=>r.querySelector('.skill-learn span')&&r.querySelector('.skill-learn span').textContent.trim()).length;
const thumbs=new Set(rows.map(r=>(r.querySelector('.sk-thumb img,.sk-thumb svg')||{outerHTML:''}).outerHTML.slice(0,160)));
badges===0&&rings===0&&labels===rows.length&&thumbs.size>=3?ok(`Reading skill cards: no duplicate study-guide pill, no bare score ring, every side button labeled, ${thumbs.size} different pictures`):bad(`cards badges ${badges} rings ${rings} labels ${labels}/${rows.length} thumbs ${thumbs.size}`);
/Not started/.test(rows[0].textContent)?ok('an untouched skill says “Not started” instead of showing 0'):bad('status text');
// 9 keypad order
E(`(()=>{const d=document.createElement('div');d.innerHTML=solKeypad('x');document.body.appendChild(d);window.__kp=[...d.querySelectorAll('.kp-k')].map(b=>b.textContent).join(' ');d.remove();d.innerHTML=solKeypad('y',['1','2','3','4','5','6','7','8','9','','0','⌫']);window.__kp2=d.querySelector('.kp').className+'|'+[...d.querySelectorAll('.kp-k')].map(b=>b.textContent).join(' ');})()`);
const kp=E('window.__kp'),kp2=E('window.__kp2');
kp.startsWith('1 2 3 ⌫ 4 5 6 / 7 8 9')&&/kp3\|1 2 3 4 5 6 7 8 9 0 ⌫/.test(kp2)?ok('keypads use standard order: 1-2-3 on top, 7-8-9, then 0'):bad(`keypad ${kp} | ${kp2}`);
// 10 stories
const lv=JSON.parse(E(`JSON.stringify([1,2,3,4].map(l=>STORIES.filter(s=>s.level===l).length))`));
lv.every(n=>n>=5)&&E(`STORIES.every(s=>s.qs&&s.qs.length>=3)`)?ok(`stories per reading level: ${lv.join(', ')} — every story has 3+ comprehension questions`):bad('stories '+lv);
E(`mk(1);openBook('hat')`);/Windy Hat/.test(D.body.textContent)?ok('a new Level 1 story opens'):bad('open story');
E(`mk(8);openBook('robots')`);/Rover/.test(D.body.textContent)?ok('a new Level 4 story opens'):bad('open story 4');
// 11 coins come from learning; 15-minute default
E(`mk(4)`);const lim=E('coinStore().limit');E(`(()=>{const c=coinStore();c.limit=30;delete c.limitSet;c.v=1;})()`);const mig=E('coinStore().limit');
lim===15&&mig===15?ok('daily game time defaults to 15 minutes (older default of 30 becomes 15 unless a grown-up chose it)'):bad(`limit ${lim} ${mig}`);
const bal=E(`(()=>{const c=coinStore();c.bal=50;agStart('roadrush');AG.got=9;agEnd();return coinStore().bal;})()`);
bal===45?ok('a game round costs 5 coins and coin pickups in the game do not add coins to spend'):bad('game coins '+bal);
console.log(fail?`\n${fail} FAILED`:'\nall kid-experience checks passed');process.exit(fail?1:0);
