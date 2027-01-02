// Action games: coin economy (earn by learning, pay per round, daily caps), grown-up time limit,
// garage purchases, and each game simulated for 90 seconds of random play without errors.
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');
const {VirtualConsole}=require('jsdom');const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://x.github.io/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
w.eval("for(const k of Object.keys(FX))if(typeof FX[k]==='function'&&!['isOn','toggle'].includes(k))FX[k]=()=>{};window.confetti=()=>{};window.toast=()=>{};window.inPageConfirm=(m,b,f)=>f();");
w.eval("(()=>{const p=blankLearner('T',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);})()");
w.eval('coinStore()').bal===25?ok('new learners start with 25 coins'):bad('starting coins');
// earning: a correct practice answer gives 1 coin
w.eval("beginPractice('math',skillsFor('math')[0].code)");const b0=w.eval('coinStore().bal');w.eval('record(true)');
w.eval('coinStore().bal')===b0+1?ok('a correct practice answer earns 1 coin'):bad('practice coin');
// a finished study guide gives 10 once
const b1=w.eval('coinStore().bal');w.eval("openLesson('math',skillsFor('math')[0].code,true);SGS.i=sgPages(STUDY[SGS.gen])-1;sgRender();sgRender();");
w.eval('coinStore().bal')===b1+10?ok('finishing a study guide earns 10 coins, once'):bad('guide coins '+(w.eval('coinStore().bal')-b1));
// paying for a round, and the games
for(const k of ['roadrush','flyer','runner','derby']){
  w.eval(`coinStore().bal=100;coinStore().gameDay={};coinStore().play={};agStart('${k}')`);
  const paid=100-w.eval('coinStore().bal');
  let err=null;try{w.eval(`(()=>{const m=AG.mod;for(let i=0;i<90*60&&!AG.over;i++){if(m!==FL&&i%37===0){const r=Math.random();m.tap&&m.tap({x:r*AG.W,y:AG.H/2});}if(m!==FL&&i%53===0){m.swipe&&m.swipe(['left','right','up','down'][i%4]);}
    if(m===FL){if(!FL.started)m.tap();const n=FL.cols.find(c=>c.x>AG.W*0.28-40);const target=n?n.top+n.gap/2:AG.H/2;if(FL.y>target+10&&FL.v>-50)m.tap();}
    if(m===BD){AG.ptr=i%200<100?{x:BD.cx,y:BD.cy}:null;}m.update(1/60);}})()`);}catch(e){err=e.message;}
  const s=w.eval('[Math.floor(AG.score),AG.over,AG.got]');
  err?bad(`${k} crashed: ${err}`):paid===5&&(s[0]>0||s[1])?ok(`${k}: costs 5 coins, ran 90 s of random play (score ${s[0]}, ${s[2]} coins grabbed, ended: ${s[1]})`):bad(`${k}: paid ${paid}, score ${s[0]}`);
  w.eval('AG.run=false;AG.over=false');}
// daily game-coin cap
{const b=w.eval('coinStore().bal');w.eval("AG.got=0;AG.over=false;agGrab(5);agEnd()");w.eval('coinStore().bal')===b?ok('coin pickups in games are points only; coins to spend come from learning'):bad('game cap');}
// not enough coins / time limit
w.eval("coinStore().bal=2;agEnter('roadrush')");w.document.body.textContent.includes('costs 5 coins')?ok('with too few coins, the game says how to earn more'):bad('no-coins message');
w.eval("coinStore().bal=50;coinStore().limit=15;coinStore().play[todayKey()]=15*60;agEnter('roadrush')");w.document.body.textContent.includes('Game time is done')?ok('the daily time limit blocks new rounds'):bad('time limit');
// garage
w.eval("coinStore().bal=35;garageTap('car_blue')");const g=w.eval("[coinStore().bal,coinStore().car,coinStore().owned.includes('car_blue')]");
g[0]===5&&g[1]==='blue'&&g[2]?ok('garage: buying the blue car costs 30 coins and equips it'):bad('garage '+g);
// arcade shows the section; report shows the time card
w.eval("history.replaceState(null,'','#/learn');renderDash();switchTab('arcade')");const nc=w.document.querySelectorAll('.ag-card').length;nc===8?ok('arcade lists the 8 action games'):bad('arcade cards: '+nc+' '+w.document.body.textContent.slice(0,200));
w.eval('renderReport()');w.document.querySelector('.ag-limit')?ok('parent report shows the game-time card'):bad('no game-time card');
// back button returns to the Arcade and stops the game and music
w.eval("coinStore().bal=20;coinStore().limit=0;agStart('roadrush');AG.cd=0;agStep(120,1/60);AG.t=2;agQuit()");
/Round ended early/.test(w.document.body.textContent)&&!w.eval('AG.run')?ok('leaving mid-round stops the game and shows “Round ended early” with the score saved'):bad('early exit screen');
w.eval("agHomeFx()");w.document.querySelector('.ag-sec')&&!w.eval('AG.run')?ok('“Back to Arcade” returns to the Arcade'):bad('back button');
// children who bought emoji runners in the first version keep a runner
w.eval("ST.extras.coin.v=1;ST.extras.coin.owned=['car_red','run_fox','run_panda'];ST.extras.coin.runner='panda'");
const mg=w.eval("[coinStore().runner,coinStore().owned.includes('run_female'),coinStore().owned.includes('plane_red')]");
mg[0]==='female'&&mg[1]&&mg[2]?ok('earlier runner purchases carry over to the new characters'):bad('migration '+mg);
// every sprite the games use is in the sheet
const miss=w.eval("['car_red_1','car_blue_3','plane_red_1','ch_player_walk1','ch_soldier_slide','e_bee_move','i_coinGold','sky_bg','run_bg','t_grass','f_rockDown'].filter(k=>!AG_FRAMES[k])");
miss.length?bad('missing sprites '+miss):ok('all game sprites are in the sprite sheet');
process.exit(fail?1:0);
