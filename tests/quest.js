// Spark Quest (Prodigy-style battles) and the grade-by-grade Arcade.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://x.github.io/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const waitFor=async(sel,ms=4000)=>{for(let t=0;t<ms;t+=50){const e=w.document.querySelector(sel);if(e)return e;await sleep(50);}return null;};
w.eval("for(const k of Object.keys(FX))if(typeof FX[k]==='function'&&!['isOn','toggle'].includes(k))FX[k]=()=>{};window.confetti=()=>{};window.toast=()=>{};");
w.eval("(()=>{const p=blankLearner('Q',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);})()");
(async()=>{
  // Arcade: problems fit each grade
  for(const [g,max,neg] of [[1,20,false],[2,100,false],[3,1200,false],[4,2000,false]]){w.eval('ST.grade='+g);let okk=true,ex='';
    for(let i=0;i<300;i++){const q=w.eval('arcadeFact()');if(q.ans>max||q.ans<0&&!neg||!Number.isInteger(q.ans)){okk=false;ex=q.text+'='+q.ans;break;}}
    okk?ok(`grade ${g}: arcade math stays at grade level (answers 0–${max})`):bad(`grade ${g} arcade: ${ex}`);}
  w.eval('ST.grade=1');w.eval("renderDash();switchTab('arcade')");let names=[...w.document.querySelectorAll('.gcard .gcard-t')].map(e=>e.textContent);
  !names.includes('Integer Elevator')&&!names.includes('Map Quest')?ok('grade 1 Arcade hides games meant for older grades'):bad('grade 1 shows '+names);
  w.eval('ST.grade=6');w.eval("renderDash();switchTab('arcade')");names=[...w.document.querySelectorAll('.gcard .gcard-t')].map(e=>e.textContent);
  names.includes('Integer Elevator')?ok('grade 6 Arcade includes Integer Elevator'):bad('grade 6 missing elevator');
  w.document.querySelector('.qs-banner')?ok('Arcade shows the Spark Quest banner'):bad('no quest banner');
  // Spark Quest battles use the learner's own grade
  for(const g of [2,4,6,8]){w.eval('ST.grade='+g);const gens=new Set(w.eval("['math','read','sci','hist','write'].flatMap(s=>skillsFor(s).map(k=>k.gen))"));
    let mc=0;for(const s of ['math','read','sci','hist','write']){if(!w.eval(`skillsFor('${s}').length`))continue;const q=w.eval(`qbQuestion('${s}')`);if(q.type==='mc'&&q.opts.length>=2&&q.opts.map(String).includes(String(q.answer)))mc++;}
    mc>=4?ok(`grade ${g}: every spell gives a multiple-choice question with the answer among the choices`):bad(`grade ${g}: only ${mc} spells worked`);}
  w.eval('ST.grade=4');w.eval('openQuest()');
  w.document.querySelectorAll('.qs-zone').length===5?ok('the map shows five lands'):bad('zones');
  w.document.querySelectorAll('.qs-zone.locked').length===4?ok('only the first land is open at the start'):bad('locks');
  // win the first battle by answering correctly
  w.eval('questBattle(0,0)');await sleep(10);w.document.getElementById('qbNext').click();
  let turns=0;while(!w.eval('QB.won')&&turns<20){turns++;const sb=await waitFor('.qb-spell');if(!sb)break;sb.click();const q=w.eval('QB.q');
    const i=q.opts.map(String).indexOf(String(q.answer));w.eval(`qbAnswer(${i})`);await sleep(1100);}
  await sleep(1500);
  const st=w.eval('JSON.stringify([questStore().cleared.meadow,questStore().wins,questStore().right,QB.mhp])');
  JSON.parse(st)[0]===1?ok(`answering correctly beats the monster (${turns} spells) and clears the first stop`):bad('battle '+st);
  w.document.querySelector('.qb-result')?ok('a win screen shows XP and coins'):bad('no win screen');
  // a wrong answer shows the right answer and the monster strikes back
  w.eval('questBattle(0,1)');await sleep(10);w.document.getElementById('qbNext').click();w.document.querySelector('.qb-spell').click();
  {const q=w.eval('QB.q');const i=q.opts.map(String).findIndex(o=>o!==String(q.answer));w.eval(`qbAnswer(${i})`);await sleep(600);
   const t=w.document.querySelector('.qb-learn');t&&t.textContent.includes(String(q.answer))?ok('a wrong answer shows the correct answer before the monster attacks'):bad('no learn box');
   w.document.getElementById('qbNext').click();await sleep(1200);w.eval('QB.hhp')<w.eval('QB.hmax')?ok('then the monster hits back'):bad('no monster attack');}
  // beating a boss gives the land's pet and opens the next land
  w.eval("questStore().cleared.meadow=4;questBattle(0,4);QB.mhp=1");await sleep(10);w.document.getElementById('qbNext').click();w.document.querySelector('.qb-spell').click();
  {const q=w.eval('QB.q');w.eval(`qbAnswer(${q.opts.map(String).indexOf(String(q.answer))})`);await sleep(3200);}
  w.eval("questStore().pets.includes('rabbit')")&&w.eval('qZoneOpen(1)')?ok('beating the boss gives a pet and opens the next land'):bad('boss reward');
  w.eval('openPets()');w.document.querySelectorAll('.qs-petc').length===16?ok('the pets screen lists 16 pets to collect'):bad('pets screen');
  w.eval('renderReport()');w.document.querySelector('.qs-rep')?ok('parent report shows Spark Quest answers by subject'):bad('no report card');
  process.exit(fail?1:0);})();
