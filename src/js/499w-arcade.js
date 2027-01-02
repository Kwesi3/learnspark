// ═══════════════════════════════════════════════════════════════
// ARCADE UPGRADE (Jan 2027) — every game teaches, every game is fair
//  Fix first
//   1. Action games (Road Rush, Sky Flyer, Jungle Run, Bumper Derby): header stays on top,
//      canvas fits the screen, leaving early saves the score and the game time honestly
//      (seconds, not rounded minutes), a round stops when today’s game time runs out.
//   2. Pizza Shop: the score updates the moment a pizza is served, with the why.
//   3. Fact Sprint: choose Mixed tables or one table; Mixed starts at the right level for the
//      grade and climbs a ladder; the header names the mode.
//   4. Every Arcade card says Free or its coin cost and the daily time limit; coins are drawn
//      gold everywhere (an image, not the 🪙 emoji that some browsers show gray).
//  Every game
//   • one-tap start with a picture how-to-play, the SOL skill it practices, and Free/cost
//   • fact games: first question is an easy win, harder after 3 in a row, easier after a miss,
//     grade-true Virginia SOL facts; a missed fact is taught (answer + why) and comes back later
//   • Sparky reacts; level, streak and stars shown; exit always visible; early exit saves
//   • finish screen: Play again / Back to Arcade / Practice this skill, stars by source,
//     the next sticker to unlock
//   • reading and history games can read the question aloud
//   • parent report: game skills practiced, with SOL codes
//  Nothing here adds accounts, ads, chat, purchases or tracking; everything stays on the device.
// ═══════════════════════════════════════════════════════════════

// ── helpers ──
function fmtPlay(sec){sec=Math.max(0,Math.round(sec||0));const m=Math.floor(sec/60),s=sec%60;return m?`${m} min${s?` ${s} s`:''}`:`${s} s`;}
function arcStill(){const h=document.documentElement.classList;return h.contains('a-still')||h.contains('a-calm');}
function arcWeek(d){d=d?new Date(d):new Date();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);
  const y0=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+Math.ceil(((t-y0)/864e5+1)/7);}
function arcStore(){const x=ST.extras||(ST.extras={});const a=x.arc||(x.arc={log:[],stk:{},boss:{},best:{}});a.log=a.log||[];a.stk=a.stk||{};a.boss=a.boss||{};a.best=a.best||{};return a;}

// ── 4. gold coins everywhere ──
function coinSvg(){return '<svg class="coin-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="#E8A700"/><circle cx="12" cy="12" r="9" fill="#FFC928"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#E8A700" stroke-width="1.4"/><path d="M12 7.6l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#FFF3C4"/></svg>';}
const COIN_RE=/🪙\uFE0F?/;
function goldCoins(root){if(!root||typeof document==='undefined'||!document.createTreeWalker)return;
  if(root.nodeType===3){if(COIN_RE.test(root.nodeValue))root=root.parentNode;else return;}
  if(!root||root.nodeType!==1)return;if(root.closest&&root.closest('script,style,textarea,option,title'))return;
  const tw=document.createTreeWalker(root,4,{acceptNode(n){const p=n.parentElement;return COIN_RE.test(n.nodeValue)&&p&&!p.closest('script,style,textarea,option,title,select')?1:2;}});
  const list=[];while(tw.nextNode())list.push(tw.currentNode);
  for(const n of list){const parts=n.nodeValue.split(/🪙\uFE0F?/);const f=document.createDocumentFragment();
    parts.forEach((p,i)=>{if(i){const s=document.createElement('span');s.className='coin-ic';s.setAttribute('aria-hidden','true');s.innerHTML=coinSvg();f.appendChild(s);}if(p)f.appendChild(document.createTextNode(p));});
    n.parentNode.replaceChild(f,n);}}
if(typeof MutationObserver!=='undefined'&&typeof document!=='undefined'&&document.body){
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){if(COIN_RE.test(m.target.nodeValue||''))goldCoins(m.target);continue;}
    for(const n of m.addedNodes)if(n.nodeType===1||n.nodeType===3)goldCoins(n);}}).observe(document.body,{childList:true,subtree:true,characterData:true});
  goldCoins(document.body);}

// ── SOL skill for each game (real codes from this grade’s strands) ──
const GEN2SK={};
(function(){for(const g in STRANDS)for(const s in STRANDS[g])for(const st of STRANDS[g][s])if(st.gen)GEN2SK[st.gen]={subj:s,code:st.code,name:st.name,g:+g};})();
function arcFind(subj,re){const g=+gradeContent()||4;const L=(STRANDS[g]&&STRANDS[g][subj])||[];const st=L.find(x=>re.test(x.name))||null;return st?{subj,code:st.code,name:st.name}:null;}
const GAME_SUBJ={speedmath:'math',asteroids:'math',ninja:'math',fracmatch:'math',pizza:'math',elevator:'math',patterns:'math',wordwiz:'read',detective:'read',
  mapquest:'hist',timeline:'hist',whoami:'hist',solquiz:'mixed',oddone:'think',codebot:'code'};
function gameSol(key){const f=FACT_SOL();
  switch(key){case 'speedmath':case 'asteroids':case 'ninja':return f;
    case 'fracmatch':case 'pizza':return arcFind('math',/Fraction/);
    case 'elevator':return arcFind('math',/Integer/);
    case 'patterns':return arcFind('math',/Pattern/);
    case 'wordwiz':return arcFind('read',/Synonym|Analog|Word Meaning|Vocabulary/);
    case 'detective':return arcFind('read',/Inference|Characters|Main Idea|Nonfiction|Stories/);
    case 'mapquest':return arcFind('hist',/Region|Geograph|Map/)||arcFind('hist',/./);
    case 'timeline':return arcFind('hist',/Colon|Revolution|Civil|History|Timeline|Early/)||arcFind('hist',/./);
    case 'whoami':return arcFind('hist',/People|Leader|Citizen|Famous|Revolution/)||arcFind('hist',/./);
    default:return null;}}
function gameSkillLabel(key){const s=gameSol(key);if(s)return `SOL ${s.code} · ${s.name}`;
  return {solquiz:'Every subject, from your SOL skills',oddone:'Thinking skills: explain your reasoning',codebot:'Coding: sequences and loops'}[key]||'';}

// ── grade-true fact ladder (used by Speed Math, Math Asteroids, Number Ninja) ──
function FACT_SOL(){const g=+gradeContent()||4;
  const code={1:'1.CE.1',2:'2.CE.1',3:'3.CE.2',4:'4.CE.2',5:'5.CE.1',6:'6.CE.2',7:'7.CE.1',8:'8.PFA.1'}[g];
  const all=[].concat(...Object.values(STRANDS[g]||{}));const st=all.find(x=>x.code===code);return st?{subj:'math',code,name:st.name}:{subj:'math',code,name:'Computation'};}
function fR(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function neg(n){return n<0?'−'+Math.abs(n):String(n);}
function factGen(g,lv){g=Math.min(8,Math.max(1,+g||4));lv=Math.min(5,Math.max(1,lv||1));const sol=FACT_SOL().code;let a,b,t,ans,why;
  const add=(x,y)=>({text:`${x} + ${y}`,ans:x+y,why:`Start at ${Math.max(x,y)} and count on ${Math.min(x,y)}: ${x+y}.`});
  const sub=(x,y)=>({text:`${x} − ${y}`,ans:x-y,why:`Think addition: ${y} + ${x-y} = ${x}, so ${x} − ${y} = ${x-y}.`});
  const mul=(x,y)=>({text:`${x} × ${y}`,ans:x*y,why:`${x} × ${y} means ${x} groups of ${y}: ${x*y}.${y===9||x===9?' For 9s, the digits add to 9.':''}`});
  const div=(x,y)=>({text:`${x*y} ÷ ${y}`,ans:x,why:`Think multiplication: ${y} × ${x} = ${x*y}, so ${x*y} ÷ ${y} = ${x}.`});
  let q;
  if(g===1)q=[()=>{a=fR(0,4);return add(a,fR(0,5-a));},()=>{a=fR(1,9);return add(a,fR(0,10-a));},()=>{a=fR(3,10);return sub(a,fR(0,a));},()=>{a=fR(5,10);return add(a,fR(3,10));},()=>{a=fR(11,18);return sub(a,fR(2,9));}][lv-1]();
  else if(g===2)q=[()=>{a=fR(3,10);return add(a,fR(2,10));},()=>{a=fR(10,20);return sub(a,fR(2,9));},()=>add(fR(12,60),fR(2,9)),()=>add(fR(15,59),fR(12,39)),()=>{a=fR(40,99);return sub(a,fR(11,a-5));}][lv-1]();
  else if(g===3)q=[()=>mul(fR(1,10),[2,5,10][fR(0,2)]),()=>mul(fR(1,10),[3,4][fR(0,1)]),()=>mul(fR(2,10),fR(6,9)),()=>div(fR(1,10),[2,5,10,3,4][fR(0,4)]),()=>(Math.random()<.5?mul(fR(2,10),fR(2,10)):div(fR(2,10),fR(2,10)))][lv-1]();
  else if(g===4)q=[()=>mul(fR(2,10),fR(2,5)),()=>mul(fR(3,10),fR(6,9)),()=>mul(fR(2,12),[11,12][fR(0,1)]),()=>div(fR(2,12),fR(2,12)),()=>{a=fR(12,49);b=fR(2,9);return {text:`${a} × ${b}`,ans:a*b,why:`Split ${a} into ${Math.floor(a/10)*10} + ${a%10}: ${Math.floor(a/10)*10} × ${b} = ${Math.floor(a/10)*10*b}, ${a%10} × ${b} = ${a%10*b}; add them: ${a*b}.`};}][lv-1]();
  else if(g===5)q=[()=>mul(fR(2,12),fR(2,12)),()=>div(fR(2,12),fR(2,12)),()=>{a=fR(21,99);b=fR(3,9);return {text:`${a} × ${b}`,ans:a*b,why:`${Math.floor(a/10)*10} × ${b} = ${Math.floor(a/10)*10*b} and ${a%10} × ${b} = ${a%10*b}; together ${a*b}.`};},
    ()=>{a=fR(2,9);b=fR(2,9);const c=fR(2,9);return {text:`${a} + ${b} × ${c}`,ans:a+b*c,why:`Multiply before you add: ${b} × ${c} = ${b*c}, then ${a} + ${b*c} = ${a+b*c}.`};},
    ()=>{a=fR(2,9);b=fR(2,9);const c=fR(2,6);return {text:`(${a} + ${b}) × ${c}`,ans:(a+b)*c,why:`Parentheses first: ${a} + ${b} = ${a+b}, then × ${c} = ${(a+b)*c}.`};}][lv-1]();
  else if(g===6)q=[()=>{a=fR(1,9);b=fR(1,9);return {text:`${neg(-a)} + ${b}`,ans:b-a,why:`Start at ${neg(-a)} and move ${b} to the right on the number line: ${neg(b-a)}.`};},
    ()=>{a=fR(-12,12);b=fR(-12,12);return {text:`${neg(a)} + ${b<0?'('+neg(b)+')':b}`,ans:a+b,why:`${b<0?'Adding a negative moves left':'Adding a positive moves right'}: ${neg(a)} → ${neg(a+b)}.`};},
    ()=>{a=fR(-10,10);b=fR(-10,10);return {text:`${neg(a)} − ${b<0?'('+neg(b)+')':b}`,ans:a-b,why:`Subtracting means adding the opposite: ${neg(a)} + ${b<0?Math.abs(b):'('+neg(-b)+')'} = ${neg(a-b)}.`};},
    ()=>{a=fR(-9,9)||2;b=fR(-9,9)||-3;return {text:`${neg(a)} × ${b<0?'('+neg(b)+')':b}`,ans:a*b,why:`${(a<0)===(b<0)?'Same signs give a positive':'Different signs give a negative'}: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a*b)}, so ${neg(a*b)}.`};},
    ()=>{b=fR(2,9)*(Math.random()<.5?-1:1);a=fR(2,9)*(Math.random()<.5?-1:1);return {text:`${neg(a*b)} ÷ ${b<0?'('+neg(b)+')':b}`,ans:a,why:`${(a*b<0)===(b<0)?'Same signs give a positive':'Different signs give a negative'}: ${Math.abs(a*b)} ÷ ${Math.abs(b)} = ${Math.abs(a)}, so ${neg(a)}.`};}][lv-1]();
  else if(g===7)q=[()=>{a=fR(-12,12);b=fR(-12,12);return {text:`${neg(a)} + ${b<0?'('+neg(b)+')':b}`,ans:a+b,why:`Move ${Math.abs(b)} ${b<0?'left':'right'} from ${neg(a)}: ${neg(a+b)}.`};},
    ()=>{const p=[10,25,50][fR(0,2)];b=fR(2,20)*(p===25?4:p===50?2:10);return {text:`${p}% of ${b}`,ans:b*p/100,why:`${p}% = ${p===10?'1/10':p===25?'1/4':'1/2'}, so ${b} ÷ ${p===10?10:p===25?4:2} = ${b*p/100}.`};},
    ()=>{const x=fR(2,9);a=fR(2,5);b=fR(1,9);return {text:`${a}x + ${b} when x = ${x}`,ans:a*x+b,why:`Replace x with ${x}: ${a} × ${x} = ${a*x}, plus ${b} = ${a*x+b}.`};},
    ()=>{a=fR(2,15);return {text:`√${a*a}`,ans:a,why:`${a} × ${a} = ${a*a}, so the square root of ${a*a} is ${a}.`};},
    ()=>{const x=fR(2,9);a=fR(2,6);b=fR(1,12);return {text:`${a}x + ${b} = ${a*x+b}. x = ?`,ans:x,why:`Subtract ${b}: ${a}x = ${a*x}. Divide by ${a}: x = ${x}.`};}][lv-1]();
  else q=[()=>{a=fR(2,15);return {text:`${a}²`,ans:a*a,why:`${a}² means ${a} × ${a} = ${a*a}.`};},()=>{a=fR(2,15);return {text:`√${a*a}`,ans:a,why:`${a} × ${a} = ${a*a}.`};},
    ()=>{const x=fR(-6,9);a=fR(2,6);b=fR(-9,9);return {text:`${a}x ${b<0?'−':'+'} ${Math.abs(b)} when x = ${neg(x)}`,ans:a*x+b,why:`${a} × ${neg(x)} = ${neg(a*x)}, ${b<0?'minus':'plus'} ${Math.abs(b)} = ${neg(a*x+b)}.`};},
    ()=>{const x=fR(-9,12);a=fR(2,7);b=fR(-12,12);return {text:`${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${neg(a*x+b)}. x = ?`,ans:x,why:`Undo the ${b<0?'subtraction':'addition'}: ${a}x = ${neg(a*x)}. Divide by ${a}: x = ${neg(x)}.`};},
    ()=>{const p=[10,20,25,50,75][fR(0,4)];b=fR(2,12)*20;return {text:`${p}% of ${b}`,ans:b*p/100,why:`${p}% of ${b} = ${p}/100 × ${b} = ${b*p/100}.`};}][lv-1]();
  return Object.assign(q,{lv,sol,key:q.text});}

// ── the game session: one per round of a classic Arcade game ──
const GS={active:false};
const GAME_RIGHT={pizza:'coin',fracmatch:'coin'};
const FACT_GAMES=['speedmath','asteroids','ninja'];
function gsBegin(key){const s=gameSol(key);Object.assign(GS,{active:true,key,t0:Date.now(),n:0,c:0,streak:0,best:0,lv:1,qn:0,retry:[],lastQ:null,lastSol:s?s.code:null,sol:s,
  stars0:typeof starsEarned==='function'?starsEarned():(ST.stars||0),teach:'',say:'',skills:{}});}
function gsSkill(){return GS.lastSol||(GS.sol&&GS.sol.code)||null;}
function gsTick(kind){if(!GS.active)return;const right=GAME_RIGHT[GS.key]||'correct';
  if(kind!==right&&kind!=='wrong')return;if(GS.key==='codebot')return;
  const code=gsSkill();const sk=code?(GS.skills[code]||(GS.skills[code]={n:0,c:0})):null;GS.n++;if(sk)sk.n++;
  if(kind===right){GS.c++;if(sk)sk.c++;GS.streak++;GS.best=Math.max(GS.best,GS.streak);GS.teach='';
    if(GS.streak%3===0&&GS.lv<5){GS.lv++;GS.say=`Level ${GS.lv}! ${['Nice streak!','You’re on fire!','Brain power!'][GS.lv%3]}`;}
    else if(GS.streak===5)GS.say='Five in a row! 🔥';else if(GS.streak===10)GS.say='Ten in a row — amazing!';else GS.say='';}
  else{GS.streak=0;const was=GS.lv;GS.lv=Math.max(1,GS.lv-1);const q=GS.lastQ;
    if(q&&FACT_GAMES.includes(GS.key)){GS.teach=`<b>${q.text} = ${neg(q.ans)}</b> — ${q.why} <span class="gt-again">You’ll see it again soon.</span>`;
      if(!GS.retry.some(r=>r.q.key===q.key))GS.retry.push({q,due:GS.qn+2});}
    GS.say=was>GS.lv?'Let’s make it a little easier.':'Nice try — keep going!';}
  gsStrip();}
['correct','wrong','coin'].forEach(k=>{if(typeof FX!=='undefined'&&FX[k]){const o=FX[k];FX[k]=function(){try{gsTick(k);}catch(e){}return o.apply(this,arguments);};}});
function gsStrip(){const el=document.getElementById('gStrip');if(!el||!GS.active)return;
  el.innerHTML=`<div class="gs-hud"><span class="gs-lv" title="Level">Level ${GS.lv}</span><span class="gs-st" title="Streak">🔥 ${GS.streak}</span><span class="gs-ok">${GS.c}/${GS.n} right</span>${GS.say?`<span class="gs-say" role="status"><span class="gs-sp" aria-hidden="true">${mascot?mascot(26,GS.teach?'think':'cheer'):''}</span>${esc(GS.say)}</span>`:''}</div>
    ${GS.teach?`<div class="g-teach" role="status">${GS.teach}</div>`:''}`;}
function gsRecord(how){if(!GS.active)return;const a=arcStore();const day=todayKey();const dur=Math.round((Date.now()-GS.t0)/1000);
  const skills=Object.entries(GS.skills).map(([code,v])=>({code,n:v.n,c:v.c}));
  if(GS.n||how==='done')a.log.push({d:day,t:Date.now(),k:GS.key,n:GS.n,c:GS.c,lv:GS.lv,best:GS.best,sec:dur,how,skills});if(a.log.length>200)a.log.splice(0,a.log.length-200);
  a.best[GS.key]=Math.max(a.best[GS.key]||0,GS.lv);
  const st=a.stk[GS.key]||(a.stk[GS.key]={});let got=null;if(how==='done'&&!st.first){st.first=Date.now();got='first';}if(GS.lv>=5&&!st.lv5){st.lv5=Date.now();got=got||'lv5';}
  GS.got=got;GS.active=false;save();return got;}

// arcadeFact → grade-true, adaptive, with missed facts coming back
const _arcFactW=arcadeFact;
arcadeFact=function(){if(!GS.active||!FACT_GAMES.includes(GS.key))return _arcFactW.apply(this,arguments);
  GS.qn++;let q;const i=GS.retry.findIndex(r=>r.due<=GS.qn);
  if(i>=0)q=Object.assign({},GS.retry.splice(i,1)[0].q,{again:true});else q=factGen(gradeContent(),GS.qn===1?1:GS.lv);
  GS.lastQ=q;GS.lastSol=q.sol;return {text:q.text,ans:q.ans};};
// questions from makeQ (SOL Quiz Battle, Detective, …) carry their own SOL code
const _mqArc=makeQ;
makeQ=function(gen){const q=_mqArc.apply(this,arguments);if(GS.active&&q){const s=GEN2SK[gen];GS.lastSol=q.sol||(s&&s.code)||GS.lastSol;GS.lastQ=null;}return q;};

// SOL Quiz Battle: weak skills and due mistakes first, then everything else
const _sqBeginW=solQuizBegin;
solQuizBegin=function(){const r=_sqBeginW.apply(this,arguments);try{const gc=gradeContent();
    const score=gen=>{const s=GEN2SK[gen];if(!s)return 0;const r=getSkill(s.subj,s.code);const due=(ST.missed||[]).some(m=>m.code===s.code&&m.grade===ST.grade);
      return (due?100:0)+(r&&r.n?(100-r.score):20)+Math.random()*10;};
    _g.gens.sort((a,b)=>score(b)-score(a));void gc;}catch(e){}return r;};
// Weekly boss: beat SOL Quiz Battle once a week for a bonus
const _sqWinW=sqWin;
sqWin=function(){const a=arcStore(),wk=arcWeek();const first=!a.boss[wk];const r=_sqWinW.apply(this,arguments);
  if(first){a.boss[wk]=Date.now();addXP(0,5);save();setTimeout(()=>{const go=document.querySelector('.game-over .go-hi');if(go)go.insertAdjacentHTML('afterend','<div class="go-boss">👑 Weekly boss defeated! <b>+5 stars</b> (weekly boss bonus)</div>');},30);}
  return r;};

// ── how to play: pictures, one tap ──
const GAME_HOWTO={speedmath:[['🔢','A math fact appears'],['👆','Tap the right answer'],['⏱','Beat the timer — 3 lives']],
  asteroids:[['🔢','Solve the problem'],['☄️','Tap the asteroid with the answer'],['❤️','3 lives']],
  ninja:[['🔢','Solve the problem'],['🗡️','Slice the right number'],['💣','Skip the bombs']],
  codebot:[['🤖','Plan the robot’s moves'],['▶️','Run your program'],['💎','Collect every gem']],
  fracmatch:[['🃏','Flip two cards'],['🍕','Match equal fractions'],['🏆','Fewer flips, more stars']],
  wordwiz:[['📖','Read the word'],['🔤','Pick the word that means the same'],['⏱','10 seconds each']],
  solquiz:[['❓','Answer questions'],['⚔️','Right answers hit the boss'],['🔥','Streaks hit harder']],
  detective:[['🔎','Read the case'],['✅','Pick the answer'],['📌','Then pick the proof']],
  mapquest:[['🗺️','Read the clue'],['👆','Tap the region'],['⭐','Stars for right taps']],
  timeline:[['📜','Read the events'],['↕️','Put them in order'],['⭐','Stars for the right order']],
  whoami:[['🕵️','Read a clue'],['🙋','Guess who it is'],['⭐','Fewer clues, more stars']],
  pizza:[['🧾','Read the order'],['🍕','Tap slices to match the fraction'],['✅','Serve it']],
  elevator:[['🛗','Start on a floor'],['➕➖','Ride up and down'],['🔢','Pick where you land']],
  oddone:[['🔍','Look at the four'],['👆','Tap the one that doesn’t belong'],['💬','Then say why']],
  patterns:[['🔁','Find the rule'],['❓','Pick what comes next'],['⭐','Streaks earn stars']]};
function gameTitle(key){const g=(typeof GAMES!=='undefined'&&GAMES[key])||{};return g.title||({detective:'Detective Cases',mapquest:'Map Quest',timeline:'Timeline Dash',whoami:'Who Am I?',pizza:'Pizza Shop',elevator:'Integer Elevator',oddone:'Odd One Out',patterns:'Pattern Puzzles'}[key])||key;}
function gameIcon(key){const g=(typeof GAMES!=='undefined'&&GAMES[key])||{};return g.icon||({detective:'🔎',mapquest:'🗺️',timeline:'📜',whoami:'🕵️',pizza:'🍕',elevator:'🛗',oddone:'🔍',patterns:'🧩'}[key])||'🎮';}
let ARC_SKIP_INTRO=false;
const _lgArc=launchGame;
launchGame=function(key){if(ARC_SKIP_INTRO||!GAME_HOWTO[key]){ARC_SKIP_INTRO=false;return _lgArc.apply(this,arguments);}
  ST.currentGame=key;GS.active=false;const h=GAME_HOWTO[key],sk=gameSkillLabel(key),st=arcStore().stk[key]||{};
  gameShell(`<div class="game-start g-std"><div class="game-start-ic" aria-hidden="true">${gameIcon(key)}</div><div class="game-start-t">${gameTitle(key)}</div>
    <ol class="howto" aria-label="How to play">${h.map(([i,t],n)=>`<li><span class="ht-pic" aria-hidden="true">${i}</span><span class="ht-n">${n+1}</span><span class="ht-t">${t}</span></li>`).join('')}</ol>
    <div class="g-meta"><span class="arc-badge arc-free">Free · no coins · no time limit</span>${sk?`<span class="g-sk">${esc(sk)}</span>`:''}</div>
    <button class="game-play-btn g-play-std" id="playBtn">▶ Play</button>
    <p class="g-next">${gameNextUnlock(key,st)}</p></div>`,gameIcon(key),gameTitle(key));
  const b=document.getElementById('playBtn');try{b.focus();}catch(e){}
  b.onclick=()=>{try{FX.powerup&&FX.powerup();}catch(e){}gsBegin(key);ARC_SKIP_INTRO=true;_lgArc.call(this,key);ARC_SKIP_INTRO=false;
    // the game’s own start screen (if any) is skipped: one tap starts
    const own=document.getElementById('playBtn');if(own&&!own.classList.contains('g-play-std'))own.click();gsStrip();};};
function gameNextUnlock(key,st){st=st||{};if(!st.first)return `🎖️ Finish a round to earn the ${gameIcon(key)} ${esc(gameTitle(key))} sticker.`;
  if(FACT_GAMES.includes(key)&&!st.lv5)return `⭐ Next: reach Level 5 to earn the gold ${gameIcon(key)} sticker.`;return '✅ You have every sticker for this game. Play for your best score!';}

// ── a strip under the header (level, streak, Sparky, teaching) and an exit that saves ──
const GAME_READ=['wordwiz','detective','whoami','mapquest','timeline','solquiz','oddone'];
const _gsShellW=gameShell;
gameShell=function(inner,icon,title){const r=_gsShellW.apply(this,arguments);const top=document.querySelector('#game .game-top');
  if(top){top.classList.add('g-top');const back=top.querySelector('.tb-back');if(back){back.setAttribute('onclick','gExit()');back.setAttribute('aria-label','Exit game');back.title='Exit (your score is saved)';}
    if(GAME_READ.includes(ST.currentGame)&&ST.settings.readAloud!==false&&!top.querySelector('.g-read'))top.querySelector('.game-t').insertAdjacentHTML('afterend','<button class="snd-btn g-read" onclick="gRead()" aria-label="Read the question aloud">🗣️</button>');
    if(!document.getElementById('gStrip'))top.insertAdjacentHTML('afterend','<div id="gStrip" class="g-strip" aria-live="polite"></div>');}
  gsStrip();return r;};
function gRead(){const el=document.querySelector('#gameBody .gq, #gameBody .case-q, #gameBody .wa-clue, #gameBody .ww-word, #gameBody .case-text, #gameBody .game-card');
  if(!el)return;const t=el.innerText||el.textContent||'';if(typeof speak==='function')speak(t.replace(/\s+/g,' ').slice(0,400));}
function gameScore(){const k=ST.currentGame;const m={pizza:()=>PZ.score,timeline:()=>TD.score,mapquest:()=>MQ.score,whoami:()=>WA.score,elevator:()=>EL.score,detective:()=>CS.score};
  try{const v=(m[k]?m[k]():null);if(v!=null)return v|0;}catch(e){}return (_g&&_g.score)|0;}
function gStopTimers(){for(const o of [_g,typeof PZ!=='undefined'?PZ:null,typeof TD!=='undefined'?TD:null,typeof WA!=='undefined'?WA:null,typeof MQ!=='undefined'?MQ:null,typeof EL!=='undefined'?EL:null,typeof CS!=='undefined'?CS:null]){if(!o)continue;
  for(const k of ['timer','tick','iv','t','int','spawnT','loop'])if(o[k]){try{clearInterval(o[k]);clearTimeout(o[k]);}catch(e){}}
  if(o.raf)try{cancelAnimationFrame(o.raf);}catch(e){}}}
function gExit(){const key=ST.currentGame;if(!GS.active||(!GS.n&&!gameScore())){GS.active=false;gStopTimers();return agHome();}
  const sc=gameScore();gStopTimers();_g={dead:true};const best=ST.gameHi[key]||0;saveHi(key,sc);const n=GS.n,c=GS.c;gsRecord('early');
  _gsShellW(`<div class="game-over g-early"><div class="go-emoji">⏸</div><div class="go-t">Round ended early</div><div class="go-score">${sc}</div>
    <div class="go-hi">Score saved${sc>best?' — new best!':` · best ${Math.max(best,sc)}`}${n?` · ${c} of ${n} right`:''}</div>
    ${gEndButtons(key)}</div>`,gameIcon(key),gameTitle(key));const t=document.querySelector('#game .tb-back');if(t)t.setAttribute('onclick','agHome()');}
function gEndButtons(key){const s=gameSol(key);const canPractice=s&&(STRANDS[+gradeContent()]||{})[s.subj]&&STRANDS[+gradeContent()][s.subj].some(x=>x.code===s.code);
  return `<button class="game-play-btn" onclick="launchGame('${key}')">🔄 Play again</button>
    <div class="go-acts"><button class="btn btn-sec" onclick="agHome()">🎮 Back to Arcade</button>${canPractice?`<button class="btn btn-sec" onclick="beginPractice('${s.subj}','${s.code}')">📚 Practice ${esc(s.name)}</button>`:''}</div>`;}

// finish screen: stats, stars by source, sticker, the three buttons
const _goCardW=gameOverCard;
gameOverCard=function(icon,title,score,sub,onReplay,replayLabel){const key=ST.currentGame;const n=GS.n,c=GS.c,lv=GS.lv,best=GS.best,s0=GS.stars0,was=GS.active;
  const got=was?gsRecord('done'):null;const r=_goCardW.apply(this,arguments);const box=document.querySelector('#game .game-over');if(!box)return r;
  const stars=Math.max(0,(typeof starsEarned==='function'?starsEarned():ST.stars)-(s0||0));const sk=gameSkillLabel(key);
  const home=[...box.querySelectorAll('button')].find(b=>/Home/.test(b.textContent));if(home)home.parentElement.remove();
  box.insertAdjacentHTML('beforeend',`${was?`<div class="go-stats"><span>✅ ${c} of ${n} right</span><span>🔥 best streak ${best}</span><span>📈 level ${lv}</span></div>`:''}
    <div class="go-earn">${stars?`⭐ <b>+${stars} star${stars===1?'':'s'}</b> (game reward)`:'⭐ No stars this round — finish strong next time'} · <span class="muted">coins come from practice, not games</span></div>
    ${sk?`<div class="go-sk">${esc(sk)}</div>`:''}
    ${got?`<div class="go-stk">🎖️ New sticker: ${gameIcon(key)} ${esc(gameTitle(key))}${got==='lv5'?' (gold)':''}!</div>`:`<div class="g-next">${gameNextUnlock(key,arcStore().stk[key])}</div>`}
    <div class="go-acts"><button class="btn btn-sec" onclick="agHome()">🎮 Back to Arcade</button>${(()=>{const s=gameSol(key);const ok=s&&(STRANDS[+gradeContent()]||{})[s.subj]&&STRANDS[+gradeContent()][s.subj].some(x=>x.code===s.code);return ok?`<button class="btn btn-sec" onclick="beginPractice('${s.subj}','${s.code}')">📚 Practice this skill</button>`:'';})()}</div>`);
  const rp=document.getElementById('replayBtn');if(rp)rp.onclick=()=>launchGame(key);
  const t=document.querySelector('#game .tb-back');if(t)t.setAttribute('onclick','agHome()');return r;};
// calm and still: no confetti bursts
if(typeof confetti==='function'){const _cfW=confetti;confetti=function(){if(arcStill())return;return _cfW.apply(this,arguments);};}

// ── 2. Pizza Shop ──
const _pzServeW=pzServe;
pzServe=function(){if(PZ.done)return _pzServeW.apply(this,arguments);const before=PZ.score,served=PZ.served,o=PZ.o,n=PZ.sel.size;const r=_pzServeW.apply(this,arguments);
  const sc=document.querySelector('#game .case-sc');if(sc){sc.innerHTML=`${ic('star','c-star')} ${PZ.score}`;if(PZ.score>before){sc.classList.remove('pop');void sc.offsetWidth;sc.classList.add('pop');}}
  if(PZ.served>served){const fb=document.getElementById('fbCard');if(fb&&!fb.querySelector('.fb2-b'))fb.insertAdjacentHTML('beforeend',`<div class="fb2-b">Each slice is 1/${o.cut} of the pizza, so ${n} slice${n===1?'':'s'} make${n===1?'s':''} ${n}/${o.cut}${o.cut!==o.den?` — the same amount as ${o.num}/${o.den}, because ${o.num}/${o.den} = ${o.num*(o.cut/o.den)}/${o.cut}`:''}${o.sum?` = ${o.txt}`:''}. <b>+${PZ.score-before} points</b></div>`);}
  return r;};

// ── 3. Fact Sprint: modes and a ladder by grade ──
const FS_LADDER={3:[[2,5,10],[3,4],[6,7,8,9]],4:[[2,5,10],[3,4,6],[7,8,9],[11,12]],5:[[2,3,4,5,10],[6,7,8,9],[11,12]]};
const FS_ADD=[['add10','Add within 10'],['sub10','Subtract within 10'],['add20','Add within 20'],['sub20','Subtract within 20']];
function fsLadder(){return FS_LADDER[Math.min(5,Math.max(3,ST.grade))];}
function fsLevel(){const s=fsStore();const k=fsKind();s.lvl=s.lvl||{};if(s.lvl[k]==null)s.lvl[k]=k==='add'?2:({3:1,4:2,5:3}[ST.grade]||1);return s.lvl[k];}
function fsMode(){const s=fsStore();return s.mode&&s.mode[fsKind()]||'mixed';}
function fsSetMode(m){const s=fsStore();s.mode=s.mode||{};s.mode[fsKind()]=m;save();startFactSprint();}
function fsTables(){const m=fsMode();if(m!=='mixed')return [+m.slice(1)];const L=fsLadder(),lv=fsLevel();return [].concat(...L.slice(0,lv));}
function fsModeLabel(){const m=fsMode();if(fsKind()==='add'){if(m==='mixed'){const lv=fsLevel();return 'Mixed: '+FS_ADD.slice(0,lv).map(x=>x[1].toLowerCase()).join(', ');}return (FS_ADD.find(x=>x[0]===m)||[0,'Facts'])[1];}
  if(m==='mixed')return `Mixed tables: ${fsTables().join(', ')}`;return `${m.slice(1)}s table (× and ÷)`;}
const _fsAllW=fsAll;
fsAll=function(){const all=_fsAllW.apply(this,arguments);const m=fsMode();
  if(fsKind()==='add'){const allow=m==='mixed'?FS_ADD.slice(0,fsLevel()).map(x=>x[0]):[m];
    return all.filter(f=>{const add=f.k.includes('+');const tot=add?f.a:+f.k.split('-')[0];const w=tot<=10?'10':'20';return allow.includes((add?'add':'sub')+w)||(w==='10'&&allow.includes((add?'add':'sub')+'20'));});}
  const T=fsTables();return all.filter(f=>{const [x,y]=f.k.split(/[x/]/).map(Number);return f.k.includes('x')?(T.includes(x)||T.includes(y)):(T.includes(f.a)||T.includes(y));});};
const _fsStartW=startFactSprint;
startFactSprint=function(){const r=_fsStartW.apply(this,arguments);const sub=document.querySelector('.topbar .tb-sub');if(sub)sub.textContent=`${fsModeLabel()} · ${FS_N} facts`;
  const intro=document.querySelector('#fsCard .fs-intro');if(intro){const m=fsMode();let chips;
    if(fsKind()==='add')chips=[['mixed','Mixed (your level)']].concat(FS_ADD.slice(0,Math.max(fsLevel(),1)));
    else{const lv=fsLevel(),L=fsLadder();chips=[['mixed','Mixed tables (your level)']].concat([].concat(...L.slice(0,lv)).sort((a,b)=>a-b).map(t=>['t'+t,t+'s']));}
    intro.querySelector('h2').insertAdjacentHTML('afterend',`<div class="fs-modes" role="radiogroup" aria-label="Choose facts">${chips.map(([k,t])=>`<button role="radio" aria-checked="${k===m}" class="fs-mode${k===m?' on':''}" onclick="fsSetMode('${k}')">${t}</button>`).join('')}</div>
      <p class="fs-lad">${fsKind()==='add'?`Level ${fsLevel()} of ${FS_ADD.length}`:`Level ${fsLevel()} of ${fsLadder().length}`} · get 18 of 20 in Mixed to unlock more${fsLevel()>=(fsKind()==='add'?FS_ADD.length:fsLadder().length)?' (all unlocked!)':''}</p>`);}
  return r;};
const _fsEndW=fsEnd;
fsEnd=function(){const lvBefore=fsLevel(),max=fsKind()==='add'?FS_ADD.length:fsLadder().length,mixed=fsMode()==='mixed';const c=FS.c;const r=_fsEndW.apply(this,arguments);
  if(mixed&&c>=18&&lvBefore<max){const s=fsStore();s.lvl[fsKind()]=lvBefore+1;save();const card=document.querySelector('#fsCard .fs-intro h2');
    const nu=fsKind()==='add'?FS_ADD[lvBefore][1]:fsLadder()[lvBefore].map(t=>t+'s').join(', ');if(card)card.insertAdjacentHTML('afterend',`<p class="fs-unlock">🔓 Level up! New facts unlocked: <b>${nu}</b></p>`);}
  return r;};

// ── 1. action games ──
const _agStartW=agStart;
agStart=function(key){try{window.scrollTo(0,0);}catch(e){}document.documentElement.classList.add('ag-playing');const r=_agStartW.apply(this,arguments);AG.saveT=0;AG.timeUp=false;
  // make sure the whole canvas fits under the header
  try{const cv=AG.cv;if(cv&&cv.getBoundingClientRect){const rc=cv.getBoundingClientRect(),over=rc.bottom-(window.innerHeight||rc.bottom)+8;if(over>0&&rc.height>0){const h=Math.max(300,rc.height-over),s=h/rc.height;cv.style.height=h+'px';cv.style.width=(rc.width*s)+'px';}}}catch(e){}
  if(arcStill())AG.still=true;else AG.still=false;return r;};
const _agLoopW=agLoop;
agLoop=function(ts){if(AG.run&&!AG.over&&!AG.paused&&AG.cd<=0){if(AG.t-(AG.saveT||0)>=5){AG.saveT=AG.t;save();}
    if(isFinite(playLeftSec())&&playLeftSec()<=0){AG.timeUp=true;agEnd();}}
  if(AG.still)AG.shake=0;return _agLoopW.call(this,ts);};
const _agBurstW=agBurst;agBurst=function(x,y,n){if(AG.still)n=Math.min(n,3);arguments[2]=n;return _agBurstW.apply(this,arguments);};
const _agTPW=agTogglePause;agTogglePause=function(){const r=_agTPW.apply(this,arguments);if(AG.paused)save();return r;};
function playTimeLine(played){const L=coinStore().limit;return `This round used ${fmtPlay(played)} of game time.${L?` Today: ${fmtPlay(playSecToday())} of ${L} min used · ${fmtPlay(playLeftSec())} left.`:''}`;}
function agHomeFx(){document.documentElement.classList.remove('ag-playing');AG.run=false;AG.id++;cancelAnimationFrame(AG.raf);try{AGS.stop();}catch(e){}agHome();}
const _agQuitW=agQuit;
agQuit=function(){if(AG.run&&!AG.over&&AG.key)return agEarlyExit();document.documentElement.classList.remove('ag-playing');return _agQuitW.apply(this,arguments);};
function agEarlyExit(){const key=AG.key,sc=Math.floor(AG.score),played=AG.t||0;AG.over=true;AG.run=false;AG.id++;cancelAnimationFrame(AG.raf);try{AGS.stop();}catch(e){}
  const c=coinStore();let refund=false;if(played<1){c.bal+=COIN.round;coinLog(COIN.round,`Refund: left ${AGAMES[key].title} before the race started`);refund=true;}
  ST.gameHi=ST.gameHi||{};const best=ST.gameHi[key]||0;if(sc>best)ST.gameHi[key]=sc;
  const a=arcStore();a.log.push({d:todayKey(),t:Date.now(),k:key,n:0,c:0,sec:Math.round(played),how:'early',score:sc});save();
  gameShellAG(`<div class="game-over ag-early"><div class="go-emoji">⏸</div><div class="go-t">${refund?'Left before the start':'Round ended early'}</div>
    <div class="go-score">${sc}</div><div class="go-hi">${refund?`Your ${COIN.round} coins are back. No game time was used.`:`Score saved${sc>best&&sc>0?' — new best!':` · best ${Math.max(best,sc)}.`}`}</div>
    <p class="ag-time">${playTimeLine(refund?0:played)}</p>
    ${playLeftSec()>0?`<button class="game-play-btn" onclick="agEnter('${key}')">🔄 Play again (🪙 ${COIN.round})</button>`:''}
    <div class="go-acts"><button class="btn btn-sec" onclick="agHomeFx()">🎮 Back to Arcade</button><button class="btn btn-sec" onclick="agHomeFx();switchTab('learn')">📚 Earn coins: practice</button></div></div>`);}
const _agEndW=agEnd;
agEnd=function(){if(AG.over)return _agEndW.apply(this,arguments);const key=AG.key,played=AG.t||0,timeUp=AG.timeUp;const r=_agEndW.apply(this,arguments);
  const a=arcStore();a.log.push({d:todayKey(),t:Date.now(),k:key,n:0,c:0,sec:Math.round(played),how:timeUp?'time':'done',score:Math.floor(AG.score)});save();
  setTimeout(()=>{const go=document.querySelector('.ag-screen .game-over');if(!go)return;
    if(timeUp){const t=go.querySelector('.go-t');if(t)t.textContent='Game time is done for today';const pa=[...go.querySelectorAll('button')].find(b=>/Play again/.test(b.textContent));if(pa)pa.remove();}
    if(!go.querySelector('.ag-time'))go.querySelector('.go-hi').insertAdjacentHTML('afterend',`<p class="ag-time">${playTimeLine(played)}</p>`);
    const back=[...go.querySelectorAll('button')].find(b=>/Back to Arcade/.test(b.textContent));if(back){back.setAttribute('onclick','agHomeFx()');back.insertAdjacentHTML('afterend','<button class="btn btn-sec" style="max-width:220px;margin:8px auto 0;display:block" onclick="agHomeFx();switchTab(\'learn\')">📚 Earn coins: practice</button>');}},1200);
  return r;};
const _agEnterW=agEnter;
agEnter=function(key){document.documentElement.classList.remove('ag-playing');const r=_agEnterW.apply(this,arguments);const cost=document.querySelector('.ag-cost');
  if(cost){const c=coinStore(),L=c.limit;cost.innerHTML=`🪙 ${COIN.round} coins a round · you have ${c.bal}${L?` · ${fmtPlay(playLeftSec())} of today’s ${L}-minute game time left`:''}`;}
  const top=document.querySelector('.ag-top');if(top&&!top.querySelector('.ag-exit-l')){const b=top.querySelector('.tb-back');if(b){b.setAttribute('aria-label','Exit to Arcade');b.title='Exit (score and game time are saved)';}}
  return r;};

// ── Arcade tab: labels, stickers, weekly boss, honest minutes ──
function arcCardLabel(oc){const L=coinStore().limit;
  {const mm=/launchGame\('(\w+)'\)/.exec(oc);if(mm){const k=mm[1];const s=gameSol(k);return ['free',`Free · no coins${s?` · SOL ${s.code}`:''}`];}}
  if(/agEnter\('(\w+)'\)/.test(oc))return ['cost',`🪙 ${COIN.round} coins a round${L?` · ${L} min a day`:''}`];
  if(/openQuest\(\)/.test(oc))return ['free','Free · earns coins'];
  if(/startFactSprint\(\)/.test(oc))return ['free','Free · earns stars'];
  if(/duStart|openDuel|startDuel|duelOpen/.test(oc))return ['free','Free · 2 players'];
  return null;}
const _rtArcW=renderTab;
renderTab=function(){const r=_rtArcW.apply(this,arguments);if(ST.tab!=='arcade')return r;const host=document.getElementById('tabContent');if(!host)return r;
  host.querySelectorAll('[onclick]').forEach(el=>{const lab=arcCardLabel(el.getAttribute('onclick')||'');if(!lab)return;if(el.querySelector('.arc-badge'))return;
    if(el.matches('.btn-sm, .ag-go')&&el.closest('.ag-card, .game-tile'))return;
    // put the label with the card's text, not as a new column in a row layout
    const t=el.querySelector('b, strong, h3, .qs-t, .fs-t');let host=t&&t.parentElement&&t.parentElement!==el?t.parentElement:el;
    if(getComputedStyle&&host===el&&/flex/.test(getComputedStyle(el).display)&&getComputedStyle(el).flexDirection.indexOf('row')===0&&t){host=t.parentElement;}
    host.insertAdjacentHTML('beforeend',`<span class="arc-badge arc-${lab[0]}">${lab[1]}</span>`);});
  // honest minutes left
  host.querySelectorAll('p, .muted, small').forEach(p=>{if(/min of game time left today/.test(p.textContent)&&!p.dataset.fx){p.dataset.fx=1;p.innerHTML=p.innerHTML.replace(/(\d+) min of game time left today/,`${fmtPlay(playLeftSec())} of game time left today`);}});
  // weekly boss badge on SOL Quiz Battle
  const sq=host.querySelector('[onclick*="launchGame(\'solquiz\')"]');if(sq&&!sq.querySelector('.arc-boss')){const done=!!arcStore().boss[arcWeek()];sq.insertAdjacentHTML('beforeend',`<span class="arc-boss">${done?'👑 Weekly boss beaten':'👑 Weekly boss: +5 stars'}</span>`);}
  // sticker album
  if(!host.querySelector('.arc-stk')){const a=arcStore();const keys=Object.keys(GAME_HOWTO).filter(k=>typeof gameForGrade!=='function'||gameForGrade(k)).concat(typeof AGAMES!=='undefined'?Object.keys(AGAMES):[]);const got=keys.filter(k=>a.stk[k]&&a.stk[k].first).length;
    const anchor=host.querySelector('.coin-hist')||host.firstElementChild;const html=`<section class="cl-panel arc-stk" aria-label="Sticker collection"><h3>🎖️ Game stickers <small>${got} of ${keys.length}</small></h3>
      <div class="stk-row">${keys.map(k=>{const s=a.stk[k]||{};return `<span class="stk${s.first?' got':''}${s.lv5?' gold':''}" title="${esc(gameTitle(k))}${s.first?'':' — finish a round to earn it'}" aria-label="${esc(gameTitle(k))} sticker ${s.first?(s.lv5?'gold, earned':'earned'):'not earned yet'}">${gameIcon(k)}</span>`;}).join('')}</div>
      <p class="muted">Finish a round of a game to earn its sticker. Reach Level 5 in a math game for a gold one.</p></section>`;
    if(anchor&&anchor.insertAdjacentHTML)anchor.insertAdjacentHTML(anchor.classList&&anchor.classList.contains('coin-hist')?'afterend':'afterend',html);}
  return r;};

// ── parent report: game skills practiced (last 7 days), with SOL codes ──
const _rrArcW=renderReport;
renderReport=function(){const r=_rrArcW.apply(this,arguments);try{const rep=document.querySelector('.report');if(!rep||rep.querySelector('.rep-games'))return r;
    const a=arcStore();const since=Date.now()-7*864e5;const rows={};let rounds=0,secs=0;
    for(const e of a.log){if(e.t<since)continue;rounds++;secs+=e.sec||0;for(const s of e.skills||[]){const x=rows[s.code]||(rows[s.code]={n:0,c:0,games:new Set()});x.n+=s.n;x.c+=s.c;x.games.add(gameTitle(e.k));}}
    const all=[].concat(...Object.values(STRANDS[+gradeContent()]||{}));const name=c=>(all.find(x=>x.code===c)||{}).name||'';
    const list=Object.entries(rows).sort((x,y)=>y[1].n-x[1].n);
    const html=`<div class="rep-box rep-games"><h3>🎮 Skills practiced in games (last 7 days)</h3>${list.length?`<table class="rep-gt"><thead><tr><th>SOL</th><th>Skill</th><th>Right</th><th>Games</th></tr></thead><tbody>${list.map(([c,v])=>`<tr><td><b>${esc(c)}</b></td><td>${esc(name(c))}</td><td>${v.c} of ${v.n}</td><td>${esc([...v.games].join(', '))}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">No game questions yet this week.</p>'}
      <p class="muted">${rounds} game round${rounds===1?'':'s'} · ${fmtPlay(secs)} in games this week. Arcade games are free; action games cost coins earned by practicing. Game answers don’t change SmartScores.</p></div>`;
    const anchor=rep.querySelector('.ag-limit')||rep.querySelector('.tf-card')||rep.querySelector('.rep-box');if(anchor)anchor.insertAdjacentHTML('afterend',html);
    // honest minutes in the game-time card
    rep.querySelectorAll('p').forEach(p=>{if(/Today: \d+ min/.test(p.textContent)&&!p.dataset.fx){p.dataset.fx=1;p.innerHTML=p.innerHTML.replace(/Today: \d+ min/,`Today: ${fmtPlay(playSecToday())}`);}});}catch(e){}
  return r;};
