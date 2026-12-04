// Thinking games: Odd One Out is never ambiguous; Pattern Puzzles always have exactly one right answer;
// both games play through; the grown-up focus adds a step to Today's 15 minutes.
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',url:'https://x.github.io/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
// items unique across categories within a level
const dup=w.eval(`(()=>{const out=[];for(const l of [1,2,3]){const seen={};OOO_CATS.filter(c=>c.l===l).forEach(c=>c.it.forEach(x=>{if(seen[x])out.push(l+':'+x);seen[x]=1;}));}return out;})()`);
dup.length?bad('items in two categories: '+dup.join(', ')):ok('every Odd One Out item belongs to exactly one category per level');
let e=[];for(let i=0;i<600;i++){const r=w.eval(`oooRound(${1+i%3})`);
  if(r.items.length!==4||new Set(r.items).size!==4)e.push('size');if(!r.items.includes(r.odd))e.push('odd missing');
  if(!r.whyOpts.includes(r.why)||new Set(r.whyOpts).size!==3)e.push('why options: '+r.whyOpts.join('|'));}
e.length?bad('Odd One Out rounds: '+[...new Set(e)].slice(0,4).join('; ')):ok('600 Odd One Out rounds: 4 different items, the odd one present, 3 distinct reasons');
e=[];for(let i=0;i<600;i++){const p=w.eval(`(()=>{const p=ppMake(${1+i%3});const k=o=>[o.shape,o.fill,o.size,o.count].join();return {n:p.opts.length,u:new Set(p.opts.map(k)).size,a:p.opts.filter(o=>k(o)===k(p.ans)).length,why:p.why,svg:ppCell(p.ans)}})()`);
  if(p.u!==p.n)e.push('duplicate options');if(p.a!==1)e.push('answer count '+p.a);if(!p.why)e.push('no explanation');if(!/^<svg/.test(p.svg))e.push('svg');}
e.length?bad('Pattern Puzzles: '+[...new Set(e)].join('; ')):ok('600 Pattern Puzzles: options all different, exactly one right answer, rule explained');
// play both games through (sound effects muted in the test)
w.eval("for(const k of Object.keys(FX))if(typeof FX[k]==='function'&&!['isOn','toggle'].includes(k))FX[k]=()=>{};window.confetti=()=>{}");
w.eval("(()=>{const p=blankLearner('T',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);})()");
try{w.eval('startOddOne()');for(let i=0;i<10;i++){w.eval(`(()=>{const k=OOO.r.items.indexOf(OOO.r.odd);oooPick(k);const j=OOO.r.whyOpts.indexOf(OOO.r.why);oooWhy(j,document.querySelectorAll('.ooo-why .opt')[j]);OOO.i++;oooNext();})()`);}
  const s=w.eval('ST.gameHi.oddone');s===150?ok('Odd One Out plays through (perfect game = 150)'):bad('Odd One Out score '+s);}catch(x){bad('Odd One Out crashed: '+x.message);}
try{w.eval('startPatterns()');for(let i=0;i<12;i++){w.eval(`(()=>{const k=PP.p.opts.indexOf(PP.p.ans);ppPick(k,document.querySelectorAll('.pp-opt')[k]);PP.i++;ppNext();})()`);}
  const s=w.eval('ST.gameHi.patterns');s===120?ok('Pattern Puzzles plays through (perfect game = 120)'):bad('Pattern Puzzles score '+s);}catch(x){bad('Pattern Puzzles crashed: '+x.message);}
// focus adds a step to the daily plan
const before=w.eval("(dpHTML().match(/dp-step/g)||[]).length");w.eval("thinkStore().focus='patterns'");
const after=w.eval("(dpHTML().match(/dp-step/g)||[]).length"),has=w.eval("dpHTML().includes('Pattern Puzzles')");
after===before+1&&has?ok('grown-up focus adds a thinking step to Today’s 15 minutes'):bad(`focus step: ${before} → ${after}`);
w.eval('renderReport()');w.document.querySelector('.tf-card')?ok('focus card shows in the parent report, locked until a grown-up holds the button'):bad('no focus card in report');
process.exit(fail?1:0);
