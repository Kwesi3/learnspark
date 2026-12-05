// ═══════════════════════════════════════════════════════════════
// ACTION GAMES + COINS
// Coins come mainly from learning (correct practice answers, study guides, the daily plan,
// Fact Sprint, thinking games). Each action-game round costs a few coins; coins grabbed in a
// game win some back, up to a daily cap. A grown-up sets a daily play-time limit.
// Games: Road Rush, Sparky Flyer, Jungle Run, Bumper Derby — one canvas engine, touch + keyboard.
// ═══════════════════════════════════════════════════════════════
const COIN={round:5,gameCap:40,start:25};
function coinStore(){const x=ST.extras||(ST.extras={});
  if(!x.coin)x.coin={bal:COIN.start,owned:['car_red','run_fox'],car:'red',runner:'fox',gameDay:{},play:{},guides:{},limit:30};
  return x.coin;}
function coinAdd(n,why){if(!n)return;const c=coinStore();c.bal=Math.max(0,c.bal+n);save();
  if(why)toast('🪙',`+${n} coins`,why);}
function coinGameLeft(){const c=coinStore(),k=todayKey();return Math.max(0,COIN.gameCap-(c.gameDay[k]||0));}
function playSecToday(){return coinStore().play[todayKey()]||0;}
function playLeftSec(){const L=coinStore().limit;return L?Math.max(0,L*60-playSecToday()):Infinity;}

// ---- earning from learning ----
const _recCoin=record;
record=function(correct){const was=typeof SESSION!=='undefined'&&SESSION&&!SESSION.answered&&['skill','review'].includes(SESSION.mode);
  const r=_recCoin.apply(this,arguments);if(correct&&was)coinAdd(1);return r;};
const _sgCoin=sgRender;
sgRender=function(){const r=_sgCoin.apply(this,arguments);const g=STUDY[SGS.gen];
  if(g&&SGS.i===sgPages(g)-1){const c=coinStore();if(!c.guides[SGS.gen]){c.guides[SGS.gen]=1;coinAdd(10,'Study guide finished');}}return r;};
const _dpCoin=dpHTML;
dpHTML=function(){const d=ST.extras&&ST.extras.daily,before=d&&d.bonus;const h=_dpCoin.apply(this,arguments);
  const after=ST.extras&&ST.extras.daily&&ST.extras.daily.bonus;if(!before&&after)setTimeout(()=>coinAdd(20,'Today’s plan complete'),900);return h;};
const _fsEndCoin=fsEnd;
fsEnd=function(){const r=_fsEndCoin.apply(this,arguments);coinAdd(Math.round(FS.c/4),'Fact Sprint');return r;};
const _oooEndCoin=oooEnd;oooEnd=function(){const n=Math.round(OOO.score/15);const r=_oooEndCoin.apply(this,arguments);coinAdd(n,'Odd One Out');return r;};
const _ppEndCoin=ppEnd;ppEnd=function(){const n=Math.round(PP.score/12);const r=_ppEndCoin.apply(this,arguments);coinAdd(n,'Pattern Puzzles');return r;};

// ---- garage ----
const GARAGE=[
  {k:'car_red',kind:'car',v:'red',n:'Red racer',c:0,col:'#E4573D'},{k:'car_blue',kind:'car',v:'blue',n:'Blue bolt',c:30,col:'#2F6FE0'},
  {k:'car_green',kind:'car',v:'green',n:'Green machine',c:30,col:'#1D9A5B'},{k:'car_purple',kind:'car',v:'purple',n:'Purple storm',c:50,col:'#7C3AED'},
  {k:'car_gold',kind:'car',v:'gold',n:'Golden champ',c:120,col:'#E8B020'},{k:'car_rainbow',kind:'car',v:'rainbow',n:'Rainbow rocket car',c:200,col:'rainbow'},
  {k:'run_fox',kind:'runner',v:'fox',n:'Fox',c:0,e:'🦊'},{k:'run_panda',kind:'runner',v:'panda',n:'Panda',c:40,e:'🐼'},{k:'run_tiger',kind:'runner',v:'tiger',n:'Tiger',c:40,e:'🐯'},
  {k:'run_robot',kind:'runner',v:'robot',n:'Robot',c:80,e:'🤖'},{k:'run_unicorn',kind:'runner',v:'unicorn',n:'Unicorn',c:120,e:'🦄'}];
function carColor(){const it=GARAGE.find(g=>g.kind==='car'&&g.v===coinStore().car);return it?it.col:'#E4573D';}
function runnerEmoji(){const it=GARAGE.find(g=>g.kind==='runner'&&g.v===coinStore().runner);return it?it.e:'🦊';}
function openGarage(){const c=coinStore();
  setScreen(`<div class="screen active"><div class="topbar calm" style="--acc:#0B6E64"><button class="tb-back" onclick="switchTab('arcade')" aria-label="Back">←</button>
    <div class="tb-user"><div class="tb-name" style="color:#fff">Garage</div><div class="tb-sub" style="color:rgba(255,255,255,.9)">Spend coins on cars and runners</div></div>
    <div class="coin-chip">🪙 ${c.bal}</div></div>
    <div class="act-body">${['car','runner'].map(kind=>`<h2 class="sec-title">${kind==='car'?'Cars (Road Rush and Bumper Derby)':'Runners (Jungle Run)'}</h2>
      <div class="gar-grid">${GARAGE.filter(g=>g.kind===kind).map(g=>{const own=c.owned.includes(g.k),on=c[kind]===g.v;
        return `<button class="gar-item${on?' on':''}" onclick="garageTap('${g.k}')" aria-label="${g.n}${own?(on?', in use':', owned'):', costs '+g.c+' coins'}">
          <span class="gar-pic">${kind==='car'?carSVG(g.col):`<span class="gar-emo">${g.e}</span>`}</span><b>${g.n}</b>
          <small>${on?'✓ In use':own?'Tap to use':`🪙 ${g.c}`}</small></button>`;}).join('')}</div>`).join('')}
      <p class="muted" style="text-align:center">Earn coins by practicing, finishing study guides, and doing Today’s 15 minutes.</p></div></div>`);}
function garageTap(k){const c=coinStore(),g=GARAGE.find(x=>x.k===k);if(!g)return;
  if(c.owned.includes(k)){c[g.kind]=g.v;save();FX.click();return openGarage();}
  if(c.bal<g.c){toast('🪙','Not enough coins yet',`${g.n} costs ${g.c} coins — keep practicing!`);return;}
  inPageConfirm(`Buy ${g.n} for ${g.c} coins?`,'Buy it',()=>{c.bal-=g.c;c.owned.push(k);c[g.kind]=g.v;save();FX.win();openGarage();});}
function carSVG(col){const fill=col==='rainbow'?'url(#rb)':col;
  return `<svg viewBox="0 0 60 90" width="44" height="66" aria-hidden="true"><defs><linearGradient id="rb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E4573D"/><stop offset=".33" stop-color="#E8B020"/><stop offset=".66" stop-color="#1D9A5B"/><stop offset="1" stop-color="#2F6FE0"/></linearGradient></defs>
    <rect x="4" y="14" width="10" height="18" rx="3" fill="#1B2A4A"/><rect x="46" y="14" width="10" height="18" rx="3" fill="#1B2A4A"/><rect x="4" y="58" width="10" height="18" rx="3" fill="#1B2A4A"/><rect x="46" y="58" width="10" height="18" rx="3" fill="#1B2A4A"/>
    <rect x="9" y="4" width="42" height="82" rx="14" fill="${fill}" stroke="#1B2A4A" stroke-width="3"/><rect x="15" y="22" width="30" height="16" rx="5" fill="#BFE3FF" stroke="#1B2A4A" stroke-width="2"/><rect x="15" y="56" width="30" height="12" rx="4" fill="#BFE3FF" stroke="#1B2A4A" stroke-width="2"/></svg>`;}

// ---- engine ----
const AG={key:null,mod:null,raf:0,last:0,run:false,paused:false,keys:{},ptr:null,swipe:null,cv:null,cx:null,W:0,H:0,score:0,got:0,t:0,over:false,img:{}};
const AGAMES={
  roadrush:{icon:'🏎️',title:'Road Rush',desc:'Dodge traffic, grab coins',grad:'linear-gradient(135deg,#E4573D,#B42318)',help:'Swipe or tap left and right (or use the arrow keys) to change lanes. Dodge the traffic and grab coins. Three bumps and the race is over!'},
  flyer:{icon:'🚀',title:'Sparky Flyer',desc:'Fly through the asteroids',grad:'linear-gradient(135deg,#4338CA,#1E1B4B)',help:'Tap the screen (or press Space) to fire Sparky’s booster. Fly through the gaps between asteroids and collect coins.'},
  runner:{icon:'🏃',title:'Jungle Run',desc:'Jump and slide past obstacles',grad:'linear-gradient(135deg,#1D9A5B,#0B6E3A)',help:'Tap or swipe up (or press Up/Space) to jump over logs. Swipe down (or press Down) to slide under birds. Grab the coins!'},
  derby:{icon:'🚗',title:'Bumper Derby',desc:'Bump cars out of the ring',grad:'linear-gradient(135deg,#E8B020,#B7791F)',help:'Drag your finger (or use the arrow keys) to steer your bumper car. Bump the other cars out of the ring, and don’t fall out yourself! Rounds last 60 seconds.'}};
function agEnter(key){const g=AGAMES[key],c=coinStore();
  if(playLeftSec()<=0)return agMsg('⏰','Game time is done for today','You’ve used today’s game time. Come back tomorrow — or keep learning to earn more coins!');
  if(c.bal<COIN.round)return agMsg('🪙',`A round costs ${COIN.round} coins`,`You have ${c.bal}. Earn coins by practicing questions, finishing a study guide, or doing Today’s 15 minutes.`,true);
  AG.key=key;gameShellAG(`<div class="game-start"><div class="game-start-ic">${g.icon}</div><div class="game-start-t">${g.title}</div>
    <div class="game-start-d">${g.help}</div><div class="ag-cost">🪙 ${COIN.round} coins to play · you have ${c.bal}${isFinite(playLeftSec())?` · ${Math.ceil(playLeftSec()/60)} min of game time left today`:''}</div>
    <button class="game-play-btn" id="playBtn">▶ Play</button></div>`);
  document.getElementById('playBtn').onclick=()=>{FX.powerup();agStart(key);};}
function agMsg(ic,t,d,learn){gameShellAG(`<div class="game-start"><div class="game-start-ic">${ic}</div><div class="game-start-t">${t}</div><div class="game-start-d">${d}</div>
  ${learn?`<button class="game-play-btn" onclick="switchTab('learn')">📚 Go learn</button>`:''}<div style="margin-top:12px"><button class="btn btn-sec" style="max-width:200px;margin:0 auto" onclick="switchTab('arcade')">Back to Arcade</button></div></div>`);}
function gameShellAG(inner){const g=AGAMES[AG.key]||{icon:'🎮',title:'Games'};
  app.innerHTML=`<div id="game" class="screen active ag-screen"><div class="game-top">
    <button class="tb-back" style="background:rgba(255,255,255,.15);color:#fff" onclick="agQuit()" aria-label="Back">←</button>
    <div class="game-t">${g.icon} ${g.title}</div><button class="snd-btn" onclick="toggleSound(this)" aria-label="Sound">${FX.isOn()?'🔊':'🔇'}</button>
    <div class="coin-chip">🪙 <span id="agCoins">${coinStore().bal}</span></div></div><div class="game-body ag-body" id="gameBody">${inner}</div></div>`;}
function agStart(key){const c=coinStore();if(c.bal<COIN.round)return agEnter(key);c.bal-=COIN.round;save();
  AG.key=key;AG.mod=AG_MODS[key];AG.score=0;AG.got=0;AG.t=0;AG.over=false;AG.keys={};AG.ptr=null;AG.swipe=null;AG.paused=false;
  gameShellAG(`<canvas id="agCv" class="ag-cv" tabindex="0" aria-label="${AGAMES[key].title} game. ${AGAMES[key].help}"></canvas>`);
  const cv=AG.cv=document.getElementById('agCv'),body=document.getElementById('gameBody');
  const W=Math.min(body.clientWidth||360,520),H=Math.max(420,Math.min((window.innerHeight||700)-120,760)),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';AG.W=W;AG.H=H;AG.cx=cv.getContext('2d');if(AG.cx)AG.cx.setTransform(dpr,0,0,dpr,0,0);
  agBindInput(cv);AG.mod.init();AG.run=true;AG.last=0;cv.focus&&cv.focus();
  if(AG.cx)AG.raf=requestAnimationFrame(agLoop);}
function agLoop(ts){if(!AG.run)return;const dt=AG.last?Math.min(0.033,(ts-AG.last)/1000):0;AG.last=ts;
  if(!AG.paused&&!AG.over){AG.t+=dt;const c=coinStore(),k=todayKey();c.play[k]=(c.play[k]||0)+dt;AG.mod.update(dt);}
  AG.mod.draw(AG.cx);agHUD(AG.cx);if(AG.paused)agPauseOverlay(AG.cx);AG.raf=requestAnimationFrame(agLoop);}
function agStep(n,dt){for(let i=0;i<n;i++)AG.mod.update(dt||1/60);}   // used by tests
function agHUD(c){c.save();c.fillStyle='rgba(0,0,0,.35)';agRound(c,8,8,120,30,10);c.fill();agRound(c,AG.W-108,8,100,30,10);c.fill();
  c.fillStyle='#fff';c.font='800 16px system-ui,sans-serif';c.textAlign='left';c.fillText(`⭐ ${Math.floor(AG.score)}`,18,29);c.textAlign='right';c.fillText(`🪙 +${AG.got}`,AG.W-18,29);
  if(AG.mod.hearts!=null){c.textAlign='center';c.fillText('❤️'.repeat(Math.max(0,AG.mod.hearts)),AG.W/2,29);}c.restore();}
function agPauseOverlay(c){c.save();c.fillStyle='rgba(0,0,0,.5)';c.fillRect(0,0,AG.W,AG.H);c.fillStyle='#fff';c.font='800 26px system-ui,sans-serif';c.textAlign='center';c.fillText('Paused — tap to keep playing',AG.W/2,AG.H/2);c.restore();}
function agRound(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function agBindInput(cv){
  cv.onkeydown=e=>{AG.keys[e.key]=true;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key)){e.preventDefault();AG.mod.key&&AG.mod.key(e.key);}};
  cv.onkeyup=e=>{AG.keys[e.key]=false;};
  const pos=e=>{const r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
  cv.onpointerdown=e=>{if(AG.paused){AG.paused=false;return;}const p=pos(e);AG.ptr={...p,sx:p.x,sy:p.y,t:Date.now()};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);AG.mod.down&&AG.mod.down(p);};
  cv.onpointermove=e=>{if(!AG.ptr)return;const p=pos(e);AG.ptr.x=p.x;AG.ptr.y=p.y;};
  cv.onpointerup=e=>{const s=AG.ptr;AG.ptr=null;if(!s)return;const dx=s.x-s.sx,dy=s.y-s.sy;
    if(Math.abs(dx)>30||Math.abs(dy)>30){AG.mod.swipe&&AG.mod.swipe(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));}
    else AG.mod.tap&&AG.mod.tap({x:s.sx,y:s.sy});};}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&AG.run&&!AG.over)AG.paused=true;});
function agGrab(n){const left=coinGameLeft()-AG.got;if(left<=0)return;AG.got+=Math.min(n||1,left);FX.click&&FX.click();}
function agCrash(){FX.wrong&&FX.wrong();if(navigator.vibrate)try{navigator.vibrate(120);}catch(e){}}
function agEnd(){if(AG.over)return;AG.over=true;const c=coinStore(),k=todayKey(),won=AG.got;c.gameDay[k]=(c.gameDay[k]||0)+won;c.bal+=won;
  const sc=Math.floor(AG.score);ST.gameHi=ST.gameHi||{};const best=ST.gameHi[AG.key]||0,isNew=sc>best&&sc>0;if(isNew)ST.gameHi[AG.key]=sc;save();
  setTimeout(()=>{AG.run=false;cancelAnimationFrame(AG.raf);
    gameShellAG(`<div class="game-over"><div class="go-emoji">${isNew?'🏆':AGAMES[AG.key].icon}</div><div class="go-t">${isNew?'New high score!':'Nice run!'}</div>
      <div class="go-score">${sc}</div><div class="go-hi">Best ${Math.max(best,sc)} · 🪙 +${won} coins${coinGameLeft()<=0?' (that’s today’s game-coin limit — learning still earns coins!)':''}</div>
      <button class="game-play-btn" onclick="agEnter('${AG.key}')">🔄 Play again (🪙 ${COIN.round})</button>
      <div style="margin-top:14px"><button class="btn btn-sec" style="max-width:220px;margin:0 auto" onclick="agQuit()">Back to Arcade</button></div></div>`);
    if(isNew){FX.win();confetti(innerWidth/2,innerHeight/3,60);}},700);}
function agQuit(){AG.run=false;cancelAnimationFrame(AG.raf);switchTab('arcade');}
function agSparkyImg(){if(!AG.img.sparky){const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(mascot(120,'cheer').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));AG.img.sparky=i;}return AG.img.sparky;}
function agCoinDraw(c,x,y,r){c.save();c.fillStyle='#FFC83D';c.strokeStyle='#B7791F';c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.fillStyle='#B7791F';c.font=`900 ${r*1.1}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText('$',x,y+1);c.restore();}
function agCar(c,x,y,w,h,col,ang){c.save();c.translate(x,y);if(ang)c.rotate(ang);
  let f=col;if(col==='rainbow'){f=c.createLinearGradient(0,-h/2,0,h/2);['#E4573D','#E8B020','#1D9A5B','#2F6FE0'].forEach((s,i)=>f.addColorStop(i/3,s));}
  c.fillStyle='#1B2A4A';[[-w/2-3,-h/3],[w/2-5,-h/3],[-w/2-3,h/6],[w/2-5,h/6]].forEach(([a,b])=>{agRound(c,a,b,8,h/5,3);c.fill();});
  c.fillStyle=f;c.strokeStyle='#1B2A4A';c.lineWidth=3;agRound(c,-w/2,-h/2,w,h,w*0.3);c.fill();c.stroke();
  c.fillStyle='#BFE3FF';agRound(c,-w*0.35,-h*0.25,w*0.7,h*0.2,4);c.fill();c.stroke();agRound(c,-w*0.35,h*0.15,w*0.7,h*0.14,4);c.fill();c.stroke();c.restore();}
function agBonk(c,x,y,t){c.save();c.font='900 28px system-ui';c.textAlign='center';c.fillStyle='#FFD166';c.strokeStyle='#1B2A4A';c.lineWidth=5;c.strokeText('BONK!',x,y-30-t*30);c.fillText('BONK!',x,y-30-t*30);
  for(let i=0;i<5;i++){const a=t*6+i*1.26;c.fillText('⭐',x+Math.cos(a)*30,y-10+Math.sin(a)*12);}c.restore();}

// ---- Road Rush ----
const RR={init(){this.lane=1;this.x=this.lx(1);this.cars=[];this.coins=[];this.speed=260;this.road=0;this.spawn=0.6;this.cspawn=1;this.hearts=3;this.inv=0;this.bonk=null;},
  lx(l){return AG.W*(0.2+0.3*l);},key(k){if(k==='ArrowLeft')this.move(-1);if(k==='ArrowRight')this.move(1);},
  tap(p){this.move(p.x<AG.W/2?-1:1);},swipe(d){if(d==='left')this.move(-1);if(d==='right')this.move(1);},
  move(d){this.lane=Math.max(0,Math.min(2,this.lane+d));},
  update(dt){const H=AG.H;this.speed=Math.min(620,260+AG.t*9);this.road=(this.road+this.speed*dt)%80;AG.score+=this.speed*dt/40;
    this.x+=(this.lx(this.lane)-this.x)*Math.min(1,dt*14);this.inv=Math.max(0,this.inv-dt);
    if((this.spawn-=dt)<=0){this.spawn=Math.max(0.42,1.1-AG.t*0.012);const free=[0,1,2].filter(l=>!this.cars.some(c=>c.l===l&&c.y<120));
      if(free.length>1){const l=pick(free);this.cars.push({l,y:-60,v:0.35+Math.random()*0.3,col:pick(['#2F6FE0','#1D9A5B','#7C3AED','#0E7490','#B45309','#64748B'])});}}
    if((this.cspawn-=dt)<=0){this.cspawn=0.9;this.coins.push({l:rng(0,2),y:-30});}
    const py=H-110;
    for(const c of this.cars){c.y+=this.speed*c.v*dt;if(!this.inv&&c.l===this.lane&&Math.abs(c.y-py)<70&&Math.abs(this.x-this.lx(c.l))<40){this.hearts--;this.inv=1.6;this.bonk={x:this.x,y:py,t:0};agCrash();if(this.hearts<=0)agEnd();}}
    for(const k of this.coins){k.y+=this.speed*dt;if(!k.got&&Math.abs(k.y-py)<50&&Math.abs(this.x-this.lx(k.l))<40){k.got=1;agGrab(1);}}
    this.cars=this.cars.filter(c=>c.y<H+80);this.coins=this.coins.filter(k=>k.y<H+40&&!k.got);if(this.bonk&&(this.bonk.t+=dt)>1)this.bonk=null;},
  draw(c){const W=AG.W,H=AG.H;c.fillStyle='#4CAF50';c.fillRect(0,0,W,H);c.fillStyle='#3E4756';c.fillRect(W*0.05,0,W*0.9,H);
    c.fillStyle='#fff';for(let y=-80+this.road;y<H;y+=80){c.fillRect(W*0.35-3,y,6,44);c.fillRect(W*0.65-3,y,6,44);}
    c.fillStyle='#E8B020';c.fillRect(W*0.05,0,6,H);c.fillRect(W*0.95-6,0,6,H);
    for(const k of this.coins)agCoinDraw(c,this.lx(k.l),k.y,13);
    for(const car of this.cars)agCar(c,this.lx(car.l),car.y,46,80,car.col,Math.PI);
    if(!(this.inv&&Math.floor(AG.t*10)%2))agCar(c,this.x,H-110,46,80,carColor());
    if(this.bonk)agBonk(c,this.bonk.x,this.bonk.y,this.bonk.t);}};

// ---- Sparky Flyer ----
const FL={init(){this.y=AG.H/2;this.v=0;this.cols=[];this.spawn=0.5;this.coins=[];this.hearts=null;this.dead=false;this.started=false;},
  flap(){if(this.dead)return;this.started=true;this.v=-300;FX.click&&FX.click();},tap(){this.flap();},swipe(){this.flap();},key(k){if(k===' '||k==='ArrowUp')this.flap();},
  update(dt){const H=AG.H,W=AG.W;if(!this.started)return;this.v+=760*dt;this.y+=this.v*dt;const sp=150+Math.min(90,AG.t*2.5),gap=Math.max(150,210-AG.t*1.5);
    if((this.spawn-=dt)<=0){this.spawn=1.7;const top=60+Math.random()*(H-gap-120);this.cols.push({x:W+40,top,gap,passed:false});if(this.cols.length%2)this.coins.push({x:W+40,y:top+gap/2});}
    const px=W*0.28,r=22;
    for(const k of this.cols){k.x-=sp*dt;if(!k.passed&&k.x<px){k.passed=true;AG.score+=1;}
      if(Math.abs(k.x-px)<34+r*0.6&&(this.y-r<k.top||this.y+r>k.top+k.gap))this.die();}
    for(const k of this.coins){k.x-=sp*dt;if(!k.got&&Math.hypot(k.x-px,k.y-this.y)<34){k.got=1;agGrab(1);}}
    if(this.y>H-20||this.y<-40)this.die();this.cols=this.cols.filter(k=>k.x>-60);this.coins=this.coins.filter(k=>k.x>-30&&!k.got);},
  die(){if(this.dead)return;this.dead=true;agCrash();agEnd();},
  draw(c){const W=AG.W,H=AG.H;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1E1B4B');g.addColorStop(1,'#4338CA');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++){const x=((i*97+AG.t*20*(1+i%3))%W+W)%W;c.fillRect(W-x,(i*53)%H,2,2);}
    for(const k of this.cols){this.rock(c,k.x,0,k.top);this.rock(c,k.x,k.top+k.gap,H-(k.top+k.gap));}
    for(const k of this.coins)agCoinDraw(c,k.x,k.y,13);
    const im=agSparkyImg(),px=W*0.28;c.save();c.translate(px,this.y);c.rotate(Math.max(-0.5,Math.min(0.9,this.v/600))+Math.PI/2*0.9);
    if(im.complete&&im.naturalWidth)c.drawImage(im,-24,-28,48,56);else{c.fillStyle='#4C8DF6';c.beginPath();c.arc(0,0,20,0,7);c.fill();}c.restore();
    if(!this.started){c.fillStyle='#fff';c.font='800 22px system-ui';c.textAlign='center';c.fillText('Tap to fly!',W/2,H*0.7);}},
  rock(c,x,y,h){if(h<=0)return;c.save();c.fillStyle='#8B6B4E';c.strokeStyle='#1B2A4A';c.lineWidth=3;agRound(c,x-34,y,68,h,14);c.fill();c.stroke();
    c.fillStyle='#6E5440';for(let yy=y+18;yy<y+h-10;yy+=36){c.beginPath();c.arc(x-10,yy,7,0,7);c.fill();c.beginPath();c.arc(x+12,yy+16,5,0,7);c.fill();}c.restore();}};

// ---- Jungle Run ----
const JR={init(){this.gy=AG.H-90;this.y=0;this.v=0;this.slide=0;this.obs=[];this.coins=[];this.spawn=1.2;this.hearts=3;this.inv=0;this.bonk=null;this.bg=0;},
  jump(){if(this.y===0){this.v=-640;this.slide=0;}},duck(){if(this.y===0)this.slide=0.7;else this.v=Math.max(this.v,500);},
  tap(){this.jump();},swipe(d){if(d==='up')this.jump();if(d==='down')this.duck();},key(k){if(k===' '||k==='ArrowUp')this.jump();if(k==='ArrowDown')this.duck();},
  update(dt){const sp=280+Math.min(260,AG.t*6);this.bg+=sp*dt;AG.score+=sp*dt/50;this.inv=Math.max(0,this.inv-dt);this.slide=Math.max(0,this.slide-dt);
    this.v+=1700*dt;this.y=Math.min(0,this.y+this.v*dt);if(this.y===0)this.v=0;
    if((this.spawn-=dt)<=0){this.spawn=Math.max(0.75,1.5-AG.t*0.01)+Math.random()*0.5;const bird=AG.t>8&&Math.random()<0.35;
      this.obs.push({x:AG.W+40,bird});if(Math.random()<0.6)for(let i=0;i<3;i++)this.coins.push({x:AG.W+140+i*36,y:bird?-30:-110-Math.sin(i/2*Math.PI)*30});}
    const px=AG.W*0.22,ph=this.slide?28:56,top=this.gy+this.y-ph;
    for(const o of this.obs){o.x-=sp*dt;if(!this.inv&&Math.abs(o.x-px)<30){const hit=o.bird?top<this.gy-58:this.gy+this.y>this.gy-36;
      if(hit){this.hearts--;this.inv=1.4;this.bonk={x:px,y:this.gy-60,t:0};agCrash();if(this.hearts<=0)agEnd();}}}
    for(const k of this.coins){k.x-=sp*dt;if(!k.got&&Math.abs(k.x-px)<28&&Math.abs((this.gy+k.y)-(top+ph/2))<45){k.got=1;agGrab(1);}}
    this.obs=this.obs.filter(o=>o.x>-60);this.coins=this.coins.filter(k=>k.x>-30&&!k.got);if(this.bonk&&(this.bonk.t+=dt)>1)this.bonk=null;},
  draw(c){const W=AG.W,H=AG.H,gy=this.gy;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#BDE7FF');g.addColorStop(1,'#E8F8E0');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#7CC67A';for(let i=0;i<6;i++){const x=((i*170-this.bg*0.3)%(W+200)+W+200)%(W+200)-100;c.beginPath();c.arc(x,gy-20,90,Math.PI,0);c.fill();}
    c.fillStyle='#2E7D32';for(let i=0;i<8;i++){const x=((i*120-this.bg*0.6)%(W+120)+W+120)%(W+120)-60;c.fillRect(x,gy-130,14,130);c.beginPath();c.arc(x+7,gy-140,36,0,7);c.fill();}
    c.fillStyle='#8D6E4E';c.fillRect(0,gy,W,H-gy);c.fillStyle='#6D4C33';for(let x=-(this.bg%40);x<W;x+=40)c.fillRect(x,gy+10,20,6);
    for(const o of this.obs){if(o.bird){c.font='38px system-ui';c.textAlign='center';c.fillText('🦅',o.x,gy-70);}else{c.fillStyle='#7B4F2C';c.strokeStyle='#1B2A4A';c.lineWidth=3;agRound(c,o.x-26,gy-34,52,34,10);c.fill();c.stroke();c.fillStyle='#C89B6D';c.beginPath();c.arc(o.x+22,gy-17,11,0,7);c.fill();c.stroke();}}
    for(const k of this.coins)agCoinDraw(c,k.x,gy+k.y,12);
    if(!(this.inv&&Math.floor(AG.t*10)%2)){c.save();c.translate(AG.W*0.22,gy+this.y);if(this.slide)c.scale(1.2,0.55);c.font='48px system-ui';c.textAlign='center';c.textBaseline='bottom';c.fillText(runnerEmoji(),0,4);c.restore();}
    if(this.bonk)agBonk(c,this.bonk.x,this.bonk.y,this.bonk.t);}};

// ---- Bumper Derby ----
const BD={init(){const W=AG.W,H=AG.H;this.cx=W/2;this.cy=H/2+10;this.R=Math.min(W,H)*0.42;this.time=60;this.hearts=3;this.coins=[];this.cs=1.5;this.pops=[];
    this.cars=[{x:this.cx,y:this.cy+this.R*0.4,vx:0,vy:0,a:-Math.PI/2,me:true,col:carColor(),out:0}];
    ['#2F6FE0','#1D9A5B','#7C3AED'].forEach((col,i)=>{const a=-Math.PI/2+(i+1)*Math.PI/2;this.cars.push({x:this.cx+Math.cos(a)*this.R*0.55,y:this.cy+Math.sin(a)*this.R*0.55,vx:0,vy:0,a:a+Math.PI,col,out:0});});},
  update(dt){this.time-=dt;if(this.time<=0){AG.score+=Math.max(0,this.hearts)*5;return agEnd();}const me=this.cars[0],acc=520;
    let ax=0,ay=0;if(AG.keys.ArrowLeft)ax-=1;if(AG.keys.ArrowRight)ax+=1;if(AG.keys.ArrowUp)ay-=1;if(AG.keys.ArrowDown)ay+=1;
    if(AG.ptr){const dx=AG.ptr.x-me.x,dy=AG.ptr.y-me.y,d=Math.hypot(dx,dy);if(d>12){ax=dx/d;ay=dy/d;}}
    if(!me.out){me.vx+=ax*acc*dt;me.vy+=ay*acc*dt;}
    for(const c of this.cars.slice(1)){if(c.out)continue;const tg=this.cars.filter(o=>o!==c&&!o.out).sort((p,q)=>(p.me?-1:0)-(q.me?-1:0)||Math.hypot(p.x-c.x,p.y-c.y)-Math.hypot(q.x-c.x,q.y-c.y))[0];
      if(tg){let dx=tg.x-c.x,dy=tg.y-c.y;const toC=Math.hypot(c.x-this.cx,c.y-this.cy);if(toC>this.R*0.8){dx=this.cx-c.x;dy=this.cy-c.y;}const d=Math.hypot(dx,dy)||1;
        const k=0.62+Math.min(0.3,AG.t*0.006);c.vx+=dx/d*acc*k*dt;c.vy+=dy/d*acc*k*dt;}}
    for(const c of this.cars){if(c.out){if((c.out-=dt)<=0)this.respawn(c);continue;}c.vx*=Math.pow(0.35,dt);c.vy*=Math.pow(0.35,dt);
      const sp=Math.hypot(c.vx,c.vy),mx=300;if(sp>mx){c.vx*=mx/sp;c.vy*=mx/sp;}c.x+=c.vx*dt;c.y+=c.vy*dt;if(sp>20)c.a=Math.atan2(c.vy,c.vx)+Math.PI/2;}
    const r=24;for(let i=0;i<this.cars.length;i++)for(let j=i+1;j<this.cars.length;j++){const a=this.cars[i],b=this.cars[j];if(a.out||b.out)continue;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<r*2&&d>0){const nx=dx/d,ny=dy/d,ov=r*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;
        const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const imp=-1.6*rv/2;a.vx-=imp*nx;a.vy-=imp*ny;b.vx+=imp*nx;b.vy+=imp*ny;a.hit=b;b.hit=a;
          if(Math.abs(rv)>120){FX.click&&FX.click();this.pops.push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,t:0});}}}}
    for(const c of this.cars){if(c.out)continue;if(Math.hypot(c.x-this.cx,c.y-this.cy)>this.R+6){c.out=2;
      if(c.me){this.hearts--;agCrash();this.pops.push({x:c.x,y:c.y,t:0,txt:'Oops!'});if(this.hearts<=0)return agEnd();}
      else{AG.score+=c.hit&&c.hit.me?10:4;this.pops.push({x:c.x,y:c.y,t:0,txt:c.hit&&c.hit.me?'+10':'+4'});FX.correct&&FX.correct();}}}
    if((this.cs-=dt)<=0){this.cs=2.5;const a=Math.random()*7,rr=Math.random()*this.R*0.7;this.coins.push({x:this.cx+Math.cos(a)*rr,y:this.cy+Math.sin(a)*rr,t:6});}
    for(const k of this.coins){k.t-=dt;if(!k.got&&!me.out&&Math.hypot(k.x-me.x,k.y-me.y)<32){k.got=1;agGrab(1);}}this.coins=this.coins.filter(k=>k.t>0&&!k.got);
    this.pops=this.pops.filter(p=>(p.t+=dt)<0.9);},
  respawn(c){const a=Math.random()*7;c.x=this.cx+Math.cos(a)*this.R*0.3;c.y=this.cy+Math.sin(a)*this.R*0.3;c.vx=c.vy=0;c.out=0;c.hit=null;},
  draw(c){const W=AG.W,H=AG.H;c.fillStyle='#2B3A55';c.fillRect(0,0,W,H);
    c.fillStyle='#E8B020';c.beginPath();c.arc(this.cx,this.cy,this.R+10,0,7);c.fill();c.fillStyle='#F4E9D0';c.beginPath();c.arc(this.cx,this.cy,this.R,0,7);c.fill();
    c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=2;for(let i=1;i<4;i++){c.beginPath();c.arc(this.cx,this.cy,this.R*i/4,0,7);c.stroke();}
    for(const k of this.coins)agCoinDraw(c,k.x,k.y,12);
    for(const car of this.cars){if(car.out)continue;agCar(c,car.x,car.y,38,52,car.col,car.a);if(car.me){c.fillStyle='#fff';c.font='800 12px system-ui';c.textAlign='center';c.fillText('YOU',car.x,car.y-34);}}
    for(const p of this.pops){c.save();c.globalAlpha=1-p.t;c.font='900 22px system-ui';c.textAlign='center';c.fillStyle='#FFD166';c.strokeStyle='#1B2A4A';c.lineWidth=4;const t=p.txt||'BUMP!';c.strokeText(t,p.x,p.y-p.t*40);c.fillText(t,p.x,p.y-p.t*40);c.restore();}
    c.fillStyle='#fff';c.font='800 18px system-ui';c.textAlign='center';c.fillText(`⏱ ${Math.ceil(Math.max(0,this.time))}s`,W/2,H-14);}};
const AG_MODS={roadrush:RR,flyer:FL,runner:JR,derby:BD};

// ---- Arcade section + grown-up settings ----
const _rtAG=renderTab;
renderTab=function(){_rtAG.apply(this,arguments);if(ST.tab!=='arcade')return;const c=document.getElementById('tabContent');if(!c)return;
  const head=c.querySelector('.fs-promo')||c.querySelector('.cl-pagehead');const cs=coinStore(),left=playLeftSec();
  const html=`<section class="cl-panel ag-sec"><div class="cl-sh"><h2>🎮 Action games</h2><span class="coin-chip big">🪙 ${cs.bal}</span></div>
    <p class="muted ag-sub">Each round costs ${COIN.round} coins. Earn coins by learning${isFinite(left)?` · ${Math.ceil(left/60)} min of game time left today`:''}.</p>
    <div class="ag-grid">${Object.entries(AGAMES).map(([k,g])=>`<button class="ag-card" style="background:${g.grad}" onclick="agEnter('${k}')"><span class="ag-ic" aria-hidden="true">${g.icon}</span><b>${g.title}</b><small>${g.desc}</small><span class="ag-best">Best ${(ST.gameHi||{})[k]||0}</span></button>`).join('')}</div>
    <button class="btn btn-sec ag-garage" onclick="openGarage()">🚘 Garage — cars and runners</button></section>`;
  if(head)head.insertAdjacentHTML('afterend',html);else c.insertAdjacentHTML('afterbegin',html);};
const _rrAG=renderReport;
renderReport=function(){_rrAG.apply(this,arguments);const tf=document.querySelector('.report .tf-card');if(!tf)return;const cs=coinStore();
  const mins=Math.round(playSecToday()/60);
  const body=!THINK_UNLOCK?`<p class="muted">Today: ${mins} min of action games · ${cs.bal} coins. Unlock above to change the daily limit.</p>`
    :`<p class="muted">Today: ${mins} min played · ${cs.bal} coins. Limit for action games each day:</p><div class="tf-opts" role="radiogroup" aria-label="Daily game time">${[[15,'15 minutes'],[30,'30 minutes'],[45,'45 minutes'],[60,'1 hour'],[0,'No limit']].map(([v,t])=>`<button role="radio" aria-checked="${cs.limit===v}" class="tf-opt${cs.limit===v?' on':''}" onclick="coinStore().limit=${v};save();renderReport()">${t}</button>`).join('')}</div>`;
  tf.insertAdjacentHTML('afterend',`<div class="rep-box tf-card ag-limit"><h2>🎮 Game time</h2>${body}</div>`);};
