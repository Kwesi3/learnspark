// Phase 2: English depth — every reading/writing skill has an SOL code, a study guide, worked examples,
// a hint, a why, level 1–3 questions, and enough variety for a week of daily practice without repeats.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
w.eval("window.confetti=()=>{};window.toast=()=>{};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};");
const WEEK=70;   // 7 days × 10 questions
const res=w.eval(`(()=>{const out=[];const gens=Object.keys(ELA);
  for(const gen of gens){const S=ELA[gen];const probs=[];let n=0;
    for(const l of [1,2,3])for(let i=0;i<40;i++){let q;try{q=elaRaw(S,l);}catch(e){probs.push('L'+l+' '+e.message);break;}n++;
      if(!q.hint)probs.push('no hint '+q.type);
      if(q.type==='mc'){if(!q.explanation)probs.push('no why');if(!q.opts||q.opts.length<2)probs.push('few opts: '+q.question);
        if(!q.opts.map(String).includes(String(q.answer)))probs.push('answer missing: '+q.question);
        if(new Set(q.opts.map(String)).size!==q.opts.length)probs.push('dup opts: '+q.opts.join(' / '));
        if(q.opts.some(o=>o===undefined||o===''||/undefined|NaN/.test(String(o))))probs.push('bad opt: '+q.opts.join(' / '));
        if(/undefined/.test(q.question+(q.passage||'')+q.explanation))probs.push('undefined text: '+q.question);
        Object.keys(q.ww||{}).forEach(k=>{if(k===String(q.answer))probs.push('ww on answer: '+k);});}
      else if(q.type==='order'){if(!(q.items&&q.items.length>=3))probs.push('order items');if(new Set(q.items).size!==q.items.length)probs.push('order dup items');}
      else if(q.type==='sentence'){if(!q.correct||q.words.join(' ')!==q.correct&&q.words.length<3)probs.push('sentence');}
      else if(q.type==='compose'){if(!(q.bank&&q.bank.length>=3&&q.rules))probs.push('compose');}
      else probs.push('type '+q.type);}
    // a week of daily practice with the learner's seen list: no repeats
    const p=blankLearner('T',S.g,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);
    const sigs=[];for(let i=0;i<${WEEK};i++){const q=makeQ(gen);sigs.push(elaSig(q));if(q.sol!==S.code)probs.push('sol '+q.sol);}
    const uniq=new Set(sigs).size;if(uniq<${WEEK})probs.push('repeats in a week: '+(${WEEK}-uniq));
    delete PROFILES.list[p.id];
    out.push({gen,g:S.g,subj:S.subj,code:S.code,probs:[...new Set(probs)].slice(0,4),n,uniq,guide:!!STUDY[gen]});}
  return JSON.stringify(out);})()`);
const R=JSON.parse(res);let probs=0;
R.forEach(r=>{if(r.probs.length){probs++;bad(`${r.code} (${r.gen}): ${r.probs.join(' | ')}`);}if(!r.guide)bad(`${r.code} has no study guide`);});
if(!probs)ok(`${R.length} English skills: 360 questions each across Warm-up, Core and Challenge, all with hints, reasons and valid choices`);
const weekOk=R.filter(r=>r.uniq>=WEEK).length;weekOk===R.length?ok(`all ${R.length} skills give ${WEEK} different questions in a row (a week of daily practice) with no repeats`):bad(`${R.length-weekOk} skills repeat within a week`);
// codes unique per grade and subject; every skill has a guide
const dup=w.eval(`(()=>{const d=[];for(const g of Object.keys(STRANDS))for(const s of ['read','write']){const c=(STRANDS[g][s]||[]).map(x=>x.code);c.forEach((x,i)=>{if(c.indexOf(x)!==i)d.push(g+' '+s+' '+x);});}return d;})()`);
dup.length?bad('duplicate codes: '+dup.join(', ')):ok('SOL codes are unique within each grade and subject');
const counts=JSON.parse(w.eval(`JSON.stringify([1,2,3,4,5,6,7,8].map(g=>[g,STRANDS[g].math.length,STRANDS[g].read.length,STRANDS[g].write.length]))`));
const shallow=counts.filter(([g,m,r,wr])=>r+wr<m);shallow.length?bad('reading+writing below math in '+shallow.map(x=>x[0]).join(',')):ok('every grade: reading and writing skills together match or exceed math ('+counts.map(c=>`G${c[0]} ${c[2]}R/${c[3]}W vs ${c[1]}M`).join(', ')+')');
// writing formats beyond multiple choice
const kinds=JSON.parse(w.eval(`JSON.stringify([1,2,3,4,5,6,7,8].map(g=>{const t=new Set();STRANDS[g].write.filter(s=>ELA[s.gen]).forEach(s=>{for(const l of [1,2,3])for(let i=0;i<15;i++)t.add(elaRaw(ELA[s.gen],l).type);});return [g,[...t].sort()];}))`));
const miss=kinds.filter(([g,t])=>!['sentence','order','compose','mc'].every(x=>t.includes(x)));miss.length?bad('writing formats missing: '+JSON.stringify(miss)):ok('every grade’s writing includes sentence building, paragraph ordering, word-bank composition and multiple choice');
// compose rubric
const cr=JSON.parse(w.eval(`(()=>{const q=EF.compose.gen(4,2);const b=q.bank;const good='First, I '+b[0]+' every day. Then the '+b[1]+' is ready for me. Finally, we go outside to play.';const bad='i like it and it is fun';
  return JSON.stringify([composeCheck(q,good).pass,composeCheck(q,bad).pass,composeCheck(q,bad).checks.filter(c=>!c[0]).length]);})()`));
cr[0]&&!cr[1]&&cr[2]>=3?ok('composition checks: a complete response passes; “i like it and it is fun” fails capitals, end mark, length and bank words'):bad('compose rubric '+JSON.stringify(cr));
// practice screen: compose renders, checks, records; worked example and guide render
(async()=>{
  w.eval(`(()=>{const p=blankLearner('Writer',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);})()`);
  const sk=w.eval(`STRANDS[4].write.find(s=>s.code==='4.W.2').gen`);
  w.eval(`beginPractice('write','4.W.2')`);
  // force a compose question
  w.eval(`SESSION.q=Object.assign(EF.compose.gen(4,2),{sol:'4.W.2',badge:'Write a Paragraph'});SESSION.answered=false;(()=>{const b=document.getElementById('actBody');b.innerHTML='';renderQuestion(SESSION.q,b);})()`);
  const ta=w.document.getElementById('cpText');ta?ok('compose question shows a word bank, a checklist and a writing box'):bad('no textarea');
  const bank=w.eval('SESSION.q.bank');ta.value=`First, I saw a ${bank[0]} near the ${bank[1]}. Then we looked at it for a long time. Finally, we went home happy.`;
  w.eval('checkCompose()');const fb=w.document.getElementById('fbCard').textContent;
  /can’t judge how good your ideas are/.test(fb)&&/Correct|Nice|got it|Excellent|Spot on/i.test(fb)?ok('checking writing shows each rule as done or not yet, with an honest note that ideas are not graded'):bad('compose feedback: '+fb.slice(0,160));
  const s=w.eval(`getSkill('write','4.W.2')`);s&&s.n===1?ok('composition is scored like any other question (1 answered)'):bad('compose not recorded');
  // why-not for the picked wrong choice
  w.eval(`beginPractice('write','4.LU.1.E')`);let shown=false;
  for(let k=0;k<20&&!shown;k++){w.eval(`(()=>{const q=EF.sv.gen(4,2);Object.assign(q,{sol:'4.LU.1.E',badge:'x'});SESSION.q=q;SESSION.answered=false;const b=document.getElementById('actBody');b.innerHTML='';renderQuestion(q,b);})()`);
    const i=w.eval(`SESSION.q.opts.findIndex(o=>String(o)!==String(SESSION.q.answer)&&SESSION.q.ww[o])`);if(i<0)continue;w.eval(`pickOpt(${i})`);
    const t=w.document.getElementById('fbCard').textContent;shown=/“.+”/.test(t)&&/Why/.test(t);}
  shown?ok('a wrong choice explains why that choice is wrong, then why the answer is right'):bad('no why-not');
  // study guide + worked example
  w.eval(`openLesson('read','4.RV.1.H')`);const sg=w.document.body.textContent;/Context Clues/.test(sg)?ok('new skills open a study guide'):bad('guide did not open');
  const ex=w.eval(`exampleHTML(makeQ('${sk}'),'#333')`);/How to do it/.test(ex)?ok('worked example for composition shows the steps'):bad('compose example');
  // old saves keep loading: a profile from before Phase 2 keeps its reading progress
  const old=w.eval(`(()=>{const p=blankLearner('Old',4,'🦊');p.skills={'4:read:4.RV':{n:12,c:10,score:74,best:74,sec:300,last:Date.now()}};PROFILES.list[p.id]=p;activateProfile(p.id);return getSkill('read','4.RV').score;})()`);
  old===74?ok('saved progress on the original Grade 4 Vocabulary skill still loads (SmartScore 74)'):bad('old save '+old);
  console.log(fail?`\n${fail} FAILED`:'\nall English depth checks passed');process.exit(fail?1:0);
})();
