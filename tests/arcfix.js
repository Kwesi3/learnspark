// v52 Arcade fixes from parent testing
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s);const sleep=ms=>new Promise(r=>setTimeout(r,ms));
E("window.confetti=()=>{};window.AGS={play(){},stop(){},music(){},ac(){},load(){},rate(){},jingle(){}};FX.correct=FX.wrong=FX.coin=FX.click=FX.win=FX.powerup=()=>{};");
E(`(()=>{const p=blankLearner('Tess',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);renderDash();})()`);
(async()=>{
// 1 pickups are points
E(`coinStore().bal=40;agEnter('roadrush');document.getElementById('playBtn').click();AG.cd=0;const b=coinStore().bal;agGrab(3,10,10);agGrab(2,10,10);window.__b=b`);
E('coinStore().bal')===E('window.__b')&&E('AG.got')===5?ok('bonus pickups never change the wallet (5 pickups, balance unchanged)'):bad('pickups changed wallet');
const src=fs.readFileSync(path.join(__dirname,'../src/js/499b-action-games.js'),'utf8');/Bonus \+\$\{AG\.got\}/.test(src)&&!/i_coinGold',AG\.W-92/.test(src)?ok('the game HUD says “Bonus +N” (no coin icon)'):bad('HUD still shows coin');
E('AG.run=true;agEnd()');await sleep(1400);/Bonus pickups: 5 \(points only/.test($('.game-over').textContent)?ok('finish screen: “Bonus pickups: 5 (points only …)”'):bad('finish wording '+$('.game-over').textContent.slice(0,160));
E('agHomeFx()');
// 2 coin history adds up, including garage purchases
E(`(()=>{const c=coinStore();for(let i=0;i<14;i++)coinAdd(1,'Right answer '+i);c.bal+=0;})()`);E(`openGarage();garageTap('car_blue');document.getElementById('cfYes')&&document.getElementById('cfYes').click()`);
E(`ST.tab='arcade';renderDash()`);const h=$('.coin-hist');const items=[...h.querySelectorAll('li')];const vals=items.map(li=>+li.querySelector('b').textContent.replace('+',''));const total=vals.reduce((a,b)=>a+b,0);
/Showing the latest 10 of \d+ changes/.test(h.textContent)&&total===E('coinStore().bal')&&/Bought Blue bolt in the Garage/.test(h.textContent)?ok(`coin history: “latest 10 of N”, garage purchase logged, lines add up to the balance (${total})`):bad(`history total ${total} vs ${E('coinStore().bal')} :: ${h.textContent.slice(0,200)}`);
new RegExp('= '+E('coinStore().bal')+' coins').test(h.textContent)?ok('coin history shows the sum line “… = balance coins”'):bad('sum line');
// 3 one level number
E(`agEnter('balloon');document.getElementById('playBtn').click();AG.cd=0;BP.lv=3;`);E('agLevel()')===3?ok('Balloon Pop: canvas level = game level (3)'):bad('balloon level '+E('agLevel()'));
E(`agQuit();agHomeFx();agEnter('wordrace');document.getElementById('playBtn').click();AG.cd=0;WR.lv=2;`);E('agLevel()')===2?ok('Word Racer: canvas level = game level (2)'):bad('word level');
E(`agQuit();agHomeFx();coinStore().bal=40;agEnter('maze');document.getElementById('playBtn').click();AG.cd=0;MZ.mazes=2;`);E('agLevel()')===3?ok('Maze Runner: level = maze number (3rd maze → level 3)'):bad('maze level');
E('agQuit();agHomeFx()');
// 4 stickers + garage for new games
E(`ST.tab='arcade';renderDash()`);const stk=[...D.querySelectorAll('.arc-stk .stk')].map(s=>s.getAttribute('aria-label'));['Tower Builder','Maze Runner','Balloon Pop Math','Word Racer','Road Rush'].every(n=>stk.some(x=>x.startsWith(n)))?ok(`sticker album includes the action and new games (${stk.length} stickers)`):bad('stickers '+stk);
E(`agEnter('tower');document.getElementById('playBtn').click();AG.cd=0;AG.run=true;agEnd()`);await sleep(1400);/New sticker/.test($('.game-over').textContent)?ok('finishing Tower Builder earns its sticker'):bad('tower sticker');E('agHomeFx()');
E('openGarage()');const secs=[...D.querySelectorAll('.sec-title')].map(s=>s.textContent);secs.some(s=>/Tower Builder/.test(s))&&secs.some(s=>/Maze Runner/.test(s))&&secs.some(s=>/Word Racer/.test(s))?ok('Garage has Tower Builder blocks, Maze Runner explorers, and cars for Word Racer'):bad('garage '+secs);
E(`coinStore().bal=40;garageTap('tower_candy');document.getElementById('cfYes')&&document.getElementById('cfYes').click()`);E('coinStore().tower')==='candy'?ok('buying Candy blocks equips them (logged in coin history)'):bad('tower theme');
// 6 challenges
['balloon','wordrace','maze','tower'].forEach(k=>{const ch=E(`(agChallenge('${k}')||{}).t||''`);ch?ok(`${k}: daily challenge “${ch}”`):bad(k+' no challenge');});
E(`agEnter('balloon')`);/Get 8 answers right/.test($('.ag-start').textContent)?ok('Balloon Pop intro shows its challenge'):bad('balloon intro challenge');
const x=fs.readFileSync(path.join(__dirname,'../src/js/499x-action2.js'),'utf8');/floor\$\{this\.floors\(\)===1\?'':'s'\}/.test(x)?ok('“1 floor” (not “1 floors”)'):bad('floors plural');
console.log(fail?`\n${fail} FAILED`:'\nall arcade fixes pass');process.exit(fail?1:0);})();
