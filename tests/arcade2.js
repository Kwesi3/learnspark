// Arcade upgrade acceptance: 8 action/new games, classic-game standard, fairness (coins, game time), teaching.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const HTML=fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8');
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function boot(grade){const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message);});
  const w=new JSDOM(HTML,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
    w.AudioContext=function(){const n=()=>({connect(){},disconnect(){},start(){},stop(){},frequency:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},type:''});return{createOscillator:n,createGain:n,createBiquadFilter:n,createBufferSource:n,createBuffer:()=>({getChannelData:()=>new Float32Array(8)}),destination:{},currentTime:0,state:'running',resume(){}};};w.scrollTo=()=>{};w.print=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});
    w.addEventListener('error',e=>errs.push(e.message));}}).window;
  w.eval("window.confetti=()=>{};window.AGS={play(){},stop(){},music(){},ac(){},load(){},rate(){},jingle(){}};");
  w.eval(`(()=>{const p=blankLearner('Tess',${grade},'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);renderDash();})()`);return {w,E:s=>w.eval(s),D:w.document,errs};}
(async()=>{
for(const grade of [1,4,8]){const {w,E,D,errs}=boot(grade);const $=s=>D.querySelector(s);console.log(`— Grade ${grade}`);
  E(`coinStore().bal=100;coinStore().limit=15;save()`);
  // every action/new game: intro, start, play a few seconds with input, finish screen
  const keys=E('Object.keys(AGAMES)');keys.length===8?ok('8 action and new games are registered'):bad('games '+keys);
  for(const k of keys){const free=E(`agFree('${k}')`);const b0=E('coinStore().bal'),p0=E('playSecToday()'),l0=E('(coinStore().log||[]).length');
    E(`ST.tab='arcade';renderDash();agEnter('${k}')`);const intro=$('.ag-start');const pics=D.querySelectorAll('.ag-start .howto li').length;
    intro&&pics===3&&$('#playBtn')?ok(`${k}: one-tap start with a 3-picture how-to-play${free?' (free)':''}`):bad(`${k} intro ${pics}`);
    E(`document.getElementById('playBtn').click()`);E(`AG.cd=0`);
    for(let i=0;i<180;i++){E(`AG.t+=1/60;if(AG.mod&&!AG.over){AG.mod.update(1/60);}`);if(i%20===0)E(`if(!AG.over&&AG.mod){const m=AG.mod;if(m.key)m.key(['ArrowLeft','ArrowRight',' ','ArrowUp','1'][${i}%5]);if(m.tap)m.tap({x:AG.W*0.3,y:AG.H*0.5});}`);}
    if(k==='balloon')E(`for(let i=0;i<4;i++){const j=BP.balloons.findIndex(b=>b.o===BP.q.ans);BP.lock=0;BP.pick(j);BP.next();}`);
    if(k==='wordrace')E(`for(const ch of WR.w.w)WR.letter(ch,null);`);
    if(k==='maze')E(`MZ.go('e');MZ.go('s');`);
    const b1=E('coinStore().bal'),p1=E('playSecToday()');
    free?(b1===b0&&Math.abs(p1-p0)<0.01&&E('(coinStore().log||[]).length')===l0?ok(`${k}: free — no coins spent, no coin-history entry, no game time used`):bad(`${k} free charged ${b0}->${b1} ${p0}->${p1}`))
        :(b1===b0-5&&E(`coinStore().log[coinStore().log.length-1].n`)===-5?ok(`${k}: costs 5 coins, logged in coin history`):bad(`${k} cost ${b0}->${b1}`));
    E(`AG.run=true;agEnd()`);await sleep(1350);const go=$('.ag-screen .game-over');const btns=go?[...go.querySelectorAll('button')].map(b=>b.textContent):[];
    go&&btns.some(t=>/Play again/.test(t))&&btns.some(t=>/Back to Arcade/.test(t))&&btns.some(t=>/Earn coins/.test(t))&&$('.ag-lvl')?ok(`${k}: finish screen with Play again / Back to Arcade / Earn more coins and level reached`):bad(`${k} finish ${btns}`);
    E('agHomeFx()');}
  // coins agree everywhere
  E(`ST.tab='arcade';renderDash()`);const bal=E('coinStore().bal');const chip=(($('.ag-sec .coin-chip')||$('.coin-chip')||{}).textContent||'').replace(/\D/g,'');
  E(`agEnter('roadrush')`);const gchip=($('.ag-top .coin-chip')||{}).textContent.replace(/\D/g,'');E(`openGarage()`);const gar=($('.coin-chip')||{}).textContent.replace(/\D/g,'');
  String(bal)===chip&&chip===gchip&&gchip===gar?ok(`coin balance agrees on Arcade, game and Garage (${bal})`):bad(`coins ${bal} ${chip} ${gchip} ${gar}`);
  // early exit: score + game time saved, plain message; before start = refund
  E(`agEnter('roadrush');document.getElementById('playBtn').click();AG.cd=0;for(let i=0;i<120;i++){AG.t+=1/60;coinStore().play[todayKey()]=(coinStore().play[todayKey()]||0)+1/60;AG.mod.update(1/60);}AG.score=77;`);
  const before=E('(ST.gameHi.roadrush||0)');E('agQuit()');const msg=$('.ag-early')?$('.ag-early').textContent:'';
  /Round ended early/.test(msg)&&/Score saved/.test(msg)&&/2 s of game time/.test(msg)&&E('ST.gameHi.roadrush')>=Math.max(77,before)&&JSON.parse(E(`localStorage.getItem('lsva_profiles')`)).list[E('ST.id')].extras.coin.play[E('todayKey()')]>0?ok('leaving early: “Round ended early”, score saved, exact game time (2 s) saved to the device'):bad('early exit: '+msg.slice(0,200));
  const b2=E('coinStore().bal');E(`agEnter('flyer');document.getElementById('playBtn').click();agQuit()`);E('coinStore().bal')===b2&&/coins are back/.test($('.ag-early').textContent)?ok('leaving before the countdown ends refunds the 5 coins (logged)'):bad('refund');
  // cap reached: at entry, and in the middle of a round
  E(`agHomeFx();coinStore().play[todayKey()]=15*60;save();agEnter('runner')`);/Game time is done/.test(D.body.textContent)?ok('cap reached: action games say “Game time is done for today”'):bad('cap entry');
  E(`agEnter('balloon')`);$('#playBtn')&&/Free learning game/.test($('.ag-start').textContent)?ok('cap reached: free learning games still open (no game time used)'):bad('free after cap');
  E(`coinStore().play[todayKey()]=15*60-1;save();agEnter('derby');document.getElementById('playBtn').click();AG.cd=0;window.__P=new Proxy({},{get:(o,k)=>k in o?o[k]:function(){return window.__P;},set:(o,k,v)=>{o[k]=v;return true;}});AG.cx=window.__P;`);for(let i=0;i<5;i++)E(`AG.t+=0.5;coinStore().play[todayKey()]+=0.5;agLoop(performance.now()+${i}*500)`);
  await sleep(1350);/Game time is done for today/.test(($('.game-over')||{}).textContent||'')&&![...D.querySelectorAll('.game-over button')].some(b=>/Play again/.test(b.textContent))?ok('cap reached mid-round: the round ends, says so, and offers no Play again'):bad('cap mid-round '+(($('.game-over')||{}).textContent||'').slice(0,120));
  E(`agHomeFx();coinStore().play={};save()`);
  // cards: labels + gold coin image
  E(`ST.tab='arcade';renderDash()`);await sleep(5);const cards=[...D.querySelectorAll('#tabContent .ag-card, #tabContent [onclick*="launchGame"]')];const unl=cards.filter(c=>!c.querySelector('.arc-badge'));
  cards.length>=10&&!unl.length?ok(`every game card says Free or its coin cost (${cards.length} cards)`):bad(`cards without label: ${unl.map(c=>c.textContent.slice(0,20))}`);
  const tn=[];const tw=D.createTreeWalker(D.getElementById('tabContent'),4);while(tw.nextNode())if(/🪙/.test(tw.currentNode.nodeValue))tn.push(tw.currentNode.nodeValue);
  !tn.length&&D.querySelector('#tabContent .coin-ic svg')?ok('coins are drawn as a gold image (no 🪙 emoji left on the Arcade)'):bad('emoji coins left: '+tn.slice(0,3));
  // balloon pop: grade-true first question, due mistakes first, wrong teaches + returns
  E(`agEnter('balloon');document.getElementById('playBtn').click();AG.cd=0;`);const q1=JSON.parse(E('JSON.stringify(BP.q)'));
  const a1=+q1.ans;(grade===1?a1<=10:grade===4?/×|÷/.test(q1.text):/²|√|x/.test(q1.text))?ok(`balloon: first question is an easy grade ${grade} win (${q1.text} ${q1.ans})`):bad('balloon q1 '+JSON.stringify(q1));
  E(`(()=>{const st=STRANDS[${grade}].math[0];let q=null;for(let i=0;i<40&&!q;i++){const c=makeQ(st.gen);if(c&&bpFromQ(c,st.code))q=c;}
    if(q)ST.missed.push({id:'mtest',subj:'math',code:st.code,grade:ST.grade,q,at:Date.now(),step:0,due:todayKey()});window.__mq=q?bpFromQ(q,st.code).text:'';})()`);
  E(`(()=>{const j=BP.balloons.findIndex(b=>b.o===BP.q.ans);BP.lock=0;BP.pick(j);BP.next();})()`);const q2=JSON.parse(E('JSON.stringify(BP.q)'));
  !E('window.__mq')||(q2.src==='mistake'&&q2.text===E('window.__mq'))?ok(`balloon: a due practice mistake comes first (${q2.src||'none available'})`):bad('mistake first '+JSON.stringify(q2).slice(0,160));
  E(`(()=>{const j=BP.balloons.findIndex(b=>b.o!==BP.q.ans);BP.lock=0;BP.pick(j);})()`);const teach=($('#agPanel .g-teach')||{}).textContent||'';
  teach.includes(E('BP.q.ans'))&&/again/.test(teach)?ok('balloon: a wrong pop teaches the answer and why, and says it will come back'):bad('teach '+teach);
  const srcs=[];E(`BP.next()`);srcs.push(E('BP.q.src'));E(`BP.next()`);srcs.push(E('BP.q.src'));const back=srcs.includes('again')?'again':srcs.join(',');back==='again'?ok('balloon: the missed question returns two questions later'):bad('retry '+back);
  E('agQuit();agHomeFx()');
  // word racer: grade words, right letters move the car, wrong letter teaches
  E(`agEnter('wordrace');document.getElementById('playBtn').click();AG.cd=0;`);const word=E('WR.w.w');const inBank=E(`(WORD_BANK[${grade}]||WORD_BANK[gcNum()]).some(x=>x.w===${JSON.stringify(word)})`);
  inBank?ok(`word racer: grade ${grade} vocabulary word (“${word}”)`):bad('word not from bank');
  const p0=E('WR.pos');E(`WR.letter(WR.w.w[0],null)`);const wrong='zqxj'.split('').find(c=>c!==word[1]);E(`WR.letter('${wrong}',null)`);
  E('WR.pos')>p0&&/next letter is/.test(($('#agPanel .g-teach')||{}).textContent||'')?ok('word racer: right letters move the car; a wrong letter shows the next letter and the meaning'):bad('word racer');
  E('agQuit();agHomeFx()');
  // report
  E('renderReport()');const rep=$('.report .rep-games');rep&&/SOL/.test(rep.textContent)&&/daily limit/.test(rep.textContent)&&/\d\.[A-Z]{1,4}/.test(rep.textContent)?ok('parent report: game skills with SOL codes, game time and the daily limit'):bad('report '+(rep?rep.textContent.slice(-300):'none'));
  errs.length?bad('runtime errors: '+errs.slice(0,3).join(' | ')):ok('no runtime errors');
}
// classic games, fact ladder, pizza, fact sprint
{const {w,E,D,errs}=boot(4);const $=s=>D.querySelector(s);console.log('— Classic games (Grade 4)');
  const keys=E(`Object.keys(GAME_HOWTO).filter(k=>gameForGrade(k))`);let okN=0;const badK=[];
  for(const k of keys){E(`ST.tab='arcade';renderDash();launchGame('${k}')`);const std=$('.g-std')&&D.querySelectorAll('.g-std .howto li').length===3&&/Free/.test($('.g-std').textContent);
    E(`document.getElementById('playBtn').click()`);const started=E('GS.active')&&!$('.g-std');E(`FX.correct();FX.correct();FX.correct()`);const strip=($('#gStrip')||{}).textContent||'';
    E('gExit()');const early=$('.g-early');const saved=early&&/Score saved|Round ended early/.test(early.textContent);
    if(std&&started&&/Level/.test(strip)&&(saved||E('!GS.active'))){okN++;}else badK.push(`${k}:${std}/${started}/${strip.slice(0,20)}/${!!early}`);E('agHome()');}
  okN===keys.length?ok(`all ${keys.length} classic games: picture how-to, one-tap start, level/streak strip, exit saves`):bad('classic: '+badK.join(' ; '));
  for(const g of [1,4,8]){E(`ST.grade=${g}`);const s=JSON.parse(E(`JSON.stringify([1,3,5].map(l=>factGen(${g},l)))`));console.log('    sample G'+g+': '+s.map(q=>`L${q.lv} ${q.text}=${q.ans}`).join(' | '));
    s.every(q=>q.why&&Number.isFinite(q.ans))?ok(`grade ${g}: fact ladder has answers and a why at every level`):bad('ladder '+g);}
  E('ST.grade=4');E(`launchGame('speedmath');document.getElementById('playBtn').click()`);const q1=E('GS.lastQ');q1.lv===1?ok('Speed Math: the first question is level 1 (easy win)'):bad('first lv '+q1.lv);
  E(`FX.correct();FX.correct();FX.correct()`);E('GS.lv')===2?ok('three right in a row → level 2'):bad('level up');
  E(`GS.lastQ=factGen(4,2);FX.wrong()`);const miss=E('GS.lastQ.key');E('GS.lv')===1&&/= /.test(($('#gStrip .g-teach')||{}).textContent||'')?ok('a miss → easier, and the strip teaches the answer and why'):bad('miss');
  const seq=[];for(let i=0;i<4;i++)seq.push(E('arcadeFact().text'));seq.includes(miss)?ok('the missed fact comes back later in the round'):bad('no return '+seq+' / '+miss);
  E('gExit();agHome()');
  E(`launchGame('pizza');document.getElementById('playBtn').click();PZ.sel=new Set([...Array(PZ.o.num*PZ.o.cut/PZ.o.den).keys()]);pzServe()`);
  $('#game .case-sc').textContent.trim()===String(E('PZ.score'))&&E('PZ.score')>0&&/Each slice is/.test($('#fbCard').textContent)?ok('Pizza Shop: score updates right after a correct serve, with the why'):bad('pizza '+$('#game .case-sc').textContent);
  E(`gameOverCard('🍕','Shop closed!',PZ.score,'x',startPizza)`);const fb=[...D.querySelectorAll('.game-over button')].map(b=>b.textContent);
  fb.some(t=>/Play again/i.test(t))&&fb.some(t=>/Back to Arcade/.test(t))&&fb.some(t=>/Practice this skill/.test(t))?ok('finish screen: Play again / Back to Arcade / Practice this skill'):bad('finish '+fb);
  /stars?\b/.test($('.go-earn').textContent)?ok('finish screen labels stars by source'):bad('earn');
  for(const [g,want] of [[3,'2, 5, 10'],[4,'2, 5, 10, 3, 4, 6']]){E(`ST.grade=${g};fsStore().lvl={};fsStore().mode={};startFactSprint()`);const sub=$('.topbar .tb-sub').textContent;
    sub.includes('Mixed tables: '+want)?ok(`Fact Sprint grade ${g}: Mixed tables starts with ${want}; header says so`):bad('fs '+sub);}
  E(`ST.grade=4;fsSetMode('t7')`);const sub7=$('.topbar .tb-sub').textContent;const facts=E('fsAll().map(f=>f.k)');
  /7s table/.test(sub7)&&facts.every(k=>/(^|[x/])7($|[x/])/.test(k)||k.split('/')[0]%7===0)?ok('Fact Sprint: choosing the 7s table → header “7s table”, only 7s facts'):bad('t7 '+sub7+' '+facts.slice(0,5));
  E(`fsSetMode('mixed');fsGo();FS.c=18;FS.qs=FS.qs.slice(0,20);fsEnd()`);/Level up/.test(D.body.textContent)&&E('fsLevel()')===3?ok('Fact Sprint: 18 of 20 in Mixed unlocks the next rung (7s, 8s, 9s)'):bad('fs ladder');
  const real=errs.filter(e=>!/of null \((reading|setting) '(fillStyle|clearRect|save|fillRect|beginPath|strokeStyle|font|globalAlpha|textAlign|drawImage|translate|lineWidth)'\)/.test(e));
  real.length?bad('runtime errors: '+real.slice(0,3).join(' | ')):ok('no runtime errors (canvas drawing is skipped in this test browser)');}
// no outside requests in the new code
const src=['499w-arcade.js','499x-action2.js'].map(f=>fs.readFileSync(path.join(__dirname,'../src/js',f),'utf8')).join('\n');
!/https?:\/\/|fetch\(|XMLHttpRequest|navigator\.sendBeacon|new Image\(/.test(src)?ok('the new game code makes no outside requests and loads no outside images'):bad('outside request in new code');
console.log(fail?`\n${fail} FAILED`:'\nall arcade checks passed');process.exit(fail?1:0);})();
