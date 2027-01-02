// ═══════════════════════════════════════════════════════════════
// ACTION GAMES 2 — original LearnSpark games (no outside games, art, names or code)
//  Upgrades for Road Rush, Sky Flyer, Jungle Run, Bumper Derby:
//   picture how-to-play, levels during a round (shown and announced), daily challenge
//   (+2 stars, once a day per game) with a day streak, garage items can also be unlocked
//   free with stars earned, calm mode never starts music, screen-reader announcements.
//  New games (drawn in code, no images):
//   • Tower Builder (5 coins) — drop blocks in time; height in floors × 3 m
//   • Maze Runner   (5 coins) — reach the exit, collect stars, compass directions
//   • Balloon Pop Math (free, learning) — pop the balloon with the right answer; questions from
//     due mistakes and weak skills first, then grade-level facts; wrong answers teach + return
//   • Word Racer (free, learning) — spell grade vocabulary words to race to the finish
//  Free learning games never use coins or game time. Coins still come only from learning.
// ═══════════════════════════════════════════════════════════════

// ── registry ──
Object.assign(AGAMES,{
  tower:{icon:'🏗️',title:'Tower Builder',desc:'Stack blocks, build high',grad:'linear-gradient(135deg,#F97316,#C2410C)',help:'Tap (or press Space) to drop the sliding block. Only the part that lands on the tower stays. Perfect drops keep the block wide!'},
  maze:{icon:'🧭',title:'Maze Runner',desc:'Find the exit, grab stars',grad:'linear-gradient(135deg,#14B8A6,#0F766E)',help:'Use the arrow keys, swipe, or the North/South/East/West buttons. Collect the stars and reach the flag. Each maze is bigger!'},
  balloon:{icon:'🎈',title:'Balloon Pop Math',desc:'Pop the right answer',grad:'linear-gradient(135deg,#EC4899,#BE185D)',free:true,learn:true,help:'Read the question, then pop the balloon with the right answer — tap it, press its number key, or use the answer buttons.'},
  wordrace:{icon:'🏁',title:'Word Racer',desc:'Spell words to race',grad:'linear-gradient(135deg,#6366F1,#4338CA)',free:true,learn:true,help:'Read the clue and tap (or type) the letters of the word in order. Every right letter moves your car. Beat the pace car to the finish!'}});
const AG_HOWTO={roadrush:[['🏎️','Change lanes: tap a side or ← →'],['🚧','Dodge cars, cones and oil'],['✨','Grab bonus pickups (points)']],
  flyer:[['✈️','Tap or Space to fly up'],['🪨','Fly through the gaps'],['⭐','Collect stars']],
  runner:[['🏃','Tap or ↑ to jump (twice for double)'],['🐝','Swipe down or ↓ to slide'],['✨','Grab bonus pickups (points)']],
  derby:[['👆','Hold where you want to drive'],['💥','Bump cars off the arena'],['⏱','60-second rounds']],
  tower:[['🧱','A block slides across'],['👆','Tap or Space to drop it'],['🏙️','Stack it high — floors × 3 m']],
  maze:[['🧭','Arrows, swipe or N/S/E/W'],['⭐','Collect the stars'],['🏁','Reach the flag']],
  balloon:[['❓','Read the question'],['🎈','Pop the right balloon'],['💡','Miss? Learn why, it comes back']],
  wordrace:[['💬','Read the clue'],['🔤','Tap letters in order'],['🏁','Beat the pace car']]};
const AG_SKILL={tower:()=>'Measurement: each floor is 3 m — multiply to find the height',maze:()=>'Map skills: cardinal directions (north, south, east, west)',
  balloon:()=>{const s=FACT_SOL();return `SOL ${s.code} and your weak math skills`;},wordrace:()=>{const s=arcFind('read',/Vocabulary|Synonym|Word/);return s?`SOL ${s.code} · ${s.name} (spelling)`:'Vocabulary and spelling';}};
if(typeof AG_SONGS!=='undefined'){AG_SONGS.tower=AG_SONGS.tower||AG_SONGS.derby;AG_SONGS.maze=AG_SONGS.maze||AG_SONGS.runner;AG_SONGS.balloon=AG_SONGS.balloon||AG_SONGS.flyer;AG_SONGS.wordrace=AG_SONGS.wordrace||AG_SONGS.roadrush;}
function agFree(k){return !!(AGAMES[k]&&AGAMES[k].free);}

// ── daily challenge + streak (stars only; coins come from learning) ──
const AG_CH=[{k:'lv3',t:'Reach Level 3',ok:()=>agLevel()>=3},{k:'got10',t:'Grab 10 pickups or stars',ok:()=>AG.got>=10},{k:'score',t:'Beat half your best score',ok:()=>{const b=(ST.gameHi||{})[AG.key]||0;return b>0&&Math.floor(AG.score)>=Math.ceil(b/2);}}];
function agDayNo(){const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);}
function agChallenge(key){if(agFree(key))return null;const i=(agDayNo()+Object.keys(AGAMES).indexOf(key))%AG_CH.length;let ch=AG_CH[i];if(ch.k==='score'&&!((ST.gameHi||{})[key]>0))ch=AG_CH[0];return ch;}
function agChDone(key){const a=arcStore();a.ch=a.ch||{};return !!(a.ch[todayKey()]&&a.ch[todayKey()][key]);}
function agChStreak(){const a=arcStore();a.ch=a.ch||{};let n=0;const d=new Date();if(!a.ch[todayKey(d)])d.setDate(d.getDate()-1);while(a.ch[todayKey(d)]){n++;d.setDate(d.getDate()-1);}return n;}
function agChCheck(){const key=AG.key,ch=agChallenge(key);if(!ch||agChDone(key)||!AG.run||AG.over)return;if(!ch.ok())return;
  const a=arcStore();a.ch=a.ch||{};(a.ch[todayKey()]=a.ch[todayKey()]||{})[key]=Date.now();addXP(0,2);save();AG.chJust=true;
  agSay(`Daily challenge done: ${ch.t}! Plus 2 stars.`);try{AGS.play('star',0.6);}catch(e){}if(!AG.still)agFloat(AG.W/2,AG.H*0.3,'Challenge done! +2⭐','#7CF29C');}
function agLevel(){return 1+Math.floor((AG.t||0)/20);}
function agSay(t){const el=document.getElementById('agLive');if(el){el.textContent='';setTimeout(()=>{el.textContent=t;},30);}}

// ── intro with pictures, challenge, skill; free games skip cost and time ──
const _agEnterX=agEnter;
agEnter=function(key){if(!agFree(key)){const r=_agEnterX.apply(this,arguments);agIntroExtras(key);return r;}
  document.documentElement.classList.remove('ag-playing');AGS.stop();AG.run=false;cancelAnimationFrame(AG.raf);AG.key=key;const g=AGAMES[key];
  gameShellAG(`<div class="game-start ag-start"><div class="game-start-ic" aria-hidden="true">${g.icon}</div><div class="game-start-t">${g.title}</div>
    <div class="game-start-d">${g.help}</div><div class="ag-cost free">Free learning game · no coins · no game time used</div>
    <button class="game-play-btn" id="playBtn">▶ Play</button></div>`);
  agIntroExtras(key);document.getElementById('playBtn').onclick=()=>{try{AGS.ac();}catch(e){}agStart(key);};};
function agIntroExtras(key){const st=document.querySelector('.ag-start');if(!st||st.querySelector('.howto'))return;const h=AG_HOWTO[key];
  if(h){const d=st.querySelector('.game-start-d');const ol=`<ol class="howto" aria-label="How to play">${h.map(([i,t],n)=>`<li><span class="ht-pic" aria-hidden="true">${i}</span><span class="ht-n">${n+1}</span><span class="ht-t">${t}</span></li>`).join('')}</ol>`;
    if(d){d.insertAdjacentHTML('beforebegin',ol);d.classList.add('ag-help-more');}}
  const ch=agChallenge(key),sk=AG_SKILL[key]?AG_SKILL[key]():'',best=(ST.gameHi||{})[key]||0;
  const btn=st.querySelector('#playBtn');if(btn)btn.insertAdjacentHTML('beforebegin',`<div class="ag-meta">${sk?`<span class="g-sk">${esc(sk)}</span>`:''}
    ${ch?`<span class="ag-ch${agChDone(key)?' done':''}">🎯 Today’s challenge: ${ch.t}${agChDone(key)?' ✓ done':' · +2 stars'}</span>`:''}
    <span class="ag-best">🏆 Best ${best}${agChStreak()?` · 🔥 ${agChStreak()}-day challenge streak`:''}</span></div>`);
  try{btn&&btn.focus();}catch(e){}}

// ── free games: no charge and no game time ──
const _agStartX=agStart;
agStart=function(key){if(!agFree(key)){AG.lvShown=1;AG.chJust=false;return _agStartX.apply(this,arguments);}
  const c=coinStore();c.bal+=COIN.round;const r=_agStartX.apply(this,arguments);
  if(c.log&&c.log.length&&/^Played a round/.test(c.log[c.log.length-1].why))c.log.pop();AG.lvShown=1;AG.chJust=false;save();return r;};
const _agLoopX=agLoop;
agLoop=function(ts){const free=agFree(AG.key),c=free?coinStore():null,k=todayKey(),before=free?(c.play[k]||0):0;
  const r=_agLoopX.call(this,ts);if(free){c.play[k]=before;if(!c.play[k])delete c.play[k];}
  if(AG.run&&!AG.over&&!AG.paused&&AG.cd<=0){const lv=agLevel();if(lv>(AG.lvShown||1)){AG.lvShown=lv;agSay(`Level ${lv}!`);if(!AG.still)agFloat(AG.W/2,AG.H*0.42,`Level ${lv}!`,'#FFD166');}
    const h=AG.mod&&AG.mod.hearts;if(h!=null&&h!==AG.lastHearts){if(AG.lastHearts!=null&&h<AG.lastHearts)agSay(`${h} heart${h===1?'':'s'} left`);AG.lastHearts=h;}
    agChCheck();}
  return r;};
// keep the 499w cap check away from free games (it reads playLeftSec for the paid ones only)
const _plsX=playLeftSec;playLeftSec=function(){if(AG&&AG.run&&agFree(AG.key))return Infinity;return _plsX.apply(this,arguments);};
// level on the canvas
const _agHudX=agHUD;agHUD=function(c){_agHudX.apply(this,arguments);if(!c)return;c.save();c.font='800 14px system-ui,sans-serif';c.textAlign='center';c.fillStyle='rgba(15,23,42,.55)';
  agRound(c,AG.W/2-34,46,68,22,10);c.fill();c.fillStyle='#fff';c.textBaseline='middle';c.fillText('Level '+agLevel(),AG.W/2,57);c.restore();};
// screen-reader live region + names inside the game screen
const _gsAGX=gameShellAG;gameShellAG=function(){const r=_gsAGX.apply(this,arguments);const sc=document.querySelector('.ag-screen');
  if(sc&&!document.getElementById('agLive'))sc.insertAdjacentHTML('beforeend','<div id="agLive" class="sr-only" aria-live="polite" role="status"></div>');
  const cf=document.querySelector('.ag-top .coin-chip');if(cf)cf.setAttribute('aria-label',`${coinStore().bal} coins`);return r;};
// calm mode never starts music
if(typeof AGS!=='undefined'&&AGS.music){const _mus=AGS.music;AGS.music=function(){if(document.documentElement.classList.contains('a-calm'))return;return _mus.apply(this,arguments);};}
// finish: level reached, challenge, free-game wording
const _agEndX=agEnd;
agEnd=function(){if(AG.over)return _agEndX.apply(this,arguments);const key=AG.key,lv=agLevel(),free=agFree(key),ch=agChallenge(key),chDone=agChDone(key),just=AG.chJust;
  if(AG.mod&&AG.mod.finish)try{AG.mod.finish();}catch(e){}const r=_agEndX.apply(this,arguments);
  setTimeout(()=>{const go=document.querySelector('.ag-screen .game-over');if(!go||go.querySelector('.ag-lvl'))return;
    go.querySelector('.go-hi').insertAdjacentHTML('afterend',`<div class="ag-lvl">📈 Reached level ${lv}${ch?` · 🎯 ${ch.t}: ${chDone?(just?'done today! +2 stars':'done today ✓'):'not yet'}`:''}${agChStreak()?` · 🔥 ${agChStreak()}-day streak`:''}</div>${AG.mod&&AG.mod.summary?`<div class="ag-sum">${AG.mod.summary()}</div>`:''}`);
    if(free){const pa=[...go.querySelectorAll('button')].find(b=>/Play again/.test(b.textContent));if(pa)pa.innerHTML='🔄 Play again';const t=go.querySelector('.ag-time');if(t)t.textContent='Free learning game — no coins or game time used.';
      const hi=go.querySelector('.go-hi');if(hi)hi.innerHTML=hi.innerHTML.replace(/ · .*coin pickup.*$/,'');}},1250);
  return r;};
// early exit wording for free games
const _agEarlyX=agEarlyExit;
agEarlyExit=function(){const free=agFree(AG.key);if(free&&AG.mod&&AG.mod.finish)try{AG.mod.finish();}catch(e){}
  if(free){const c=coinStore(),b=c.bal;AG.t=Math.max(AG.t||0,1);const r=_agEarlyX.apply(this,arguments);c.bal=b;const t=document.querySelector('.ag-time');if(t)t.textContent='Free learning game — no coins or game time used.';
    const pa=[...document.querySelectorAll('.ag-early button')].find(x=>/Play again/.test(x.textContent));if(pa)pa.innerHTML='🔄 Play again';return r;}
  return _agEarlyX.apply(this,arguments);};

// ── garage: items can also be unlocked free with stars earned ──
function garStars(g){return g.c?Math.round(g.c*1.2):0;}
const _garTapX=garageTap;
garageTap=function(k){const c=coinStore(),g=GARAGE.find(x=>x.k===k);if(g&&!c.owned.includes(k)&&garStars(g)&&starsEarned()>=garStars(g)){c.owned.push(k);c[g.kind]=g.v;save();FX.win&&FX.win();
  toast('⭐','Unlocked with stars!',`${g.n} is yours — you’ve earned ${starsEarned()} stars.`);return openGarage();}return _garTapX.apply(this,arguments);};
const _garOpenX=openGarage;
openGarage=function(){const r=_garOpenX.apply(this,arguments);const c=coinStore(),se=starsEarned();
  document.querySelectorAll('.gar-item').forEach(b=>{const k=(b.getAttribute('onclick')||'').match(/garageTap\('(\w+)'\)/);if(!k)return;const g=GARAGE.find(x=>x.k===k[1]);if(!g||c.owned.includes(g.k)||!garStars(g))return;
    const sm=b.querySelector('small');if(sm&&!sm.dataset.st){sm.dataset.st=1;sm.insertAdjacentHTML('beforeend',` <span class="gar-or">${se>=garStars(g)?'· ⭐ free now!':`· or ⭐ ${garStars(g)} earned`}</span>`);}
    b.setAttribute('aria-label',`${g.n}, costs ${g.c} coins, or unlocks free at ${garStars(g)} stars earned (you have ${se})`);});
  const act=document.querySelector('.act-body');if(act&&!act.querySelector('.gar-st'))act.insertAdjacentHTML('afterbegin',`<p class="gar-st">⭐ You’ve earned <b>${se}</b> stars. Items unlock free when your stars earned reach the ⭐ number — or spend coins.</p>`);
  return r;};

// ════════════════ TOWER BUILDER ════════════════
const TB={init(){const W=AG.W,H=AG.H;this.bh=Math.max(22,Math.round(H/18));this.base={x:W*0.2,w:W*0.6};this.stack=[{x:this.base.x,w:this.base.w}];this.cur=null;this.cam=0;this.hearts=3;this.perfect=0;this.fall=[];this.spawn();},
  spawn(){const top=this.stack[this.stack.length-1],lv=agLevel();this.cur={x:-top.w,w:top.w,dir:1,sp:AG.W*(0.38+0.09*Math.min(8,lv-1)+0.01*this.stack.length)};if(Math.random()<.5){this.cur.x=AG.W;this.cur.dir=-1;}},
  drop(){const c=this.cur;if(!c)return;const top=this.stack[this.stack.length-1];const l=Math.max(c.x,top.x),r=Math.min(c.x+c.w,top.x+top.w),ov=r-l;
    if(ov<=4){this.hearts--;agHit(c.x+c.w/2,this.y(this.stack.length),false);this.fall.push({x:c.x,w:c.w,y:this.y(this.stack.length),v:0});agSay(this.hearts>0?`Missed! ${this.hearts} left`:'Tower done');
      if(this.hearts<=0){this.cur=null;return agEnd();}return this.spawn();}
    let x=l,w=ov;if(Math.abs(c.x-top.x)<6){x=top.x;w=top.w;this.perfect++;AG.score+=5;AGS.play('star',0.5);if(!AG.still)agFloat(x+w/2,this.y(this.stack.length)-10,'Perfect! +5','#7CF29C');agGrab(1,x+w/2,this.y(this.stack.length));}
    else{if(c.x<top.x)this.fall.push({x:c.x,w:top.x-c.x,y:this.y(this.stack.length),v:0});else this.fall.push({x:top.x+top.w,w:c.x+c.w-(top.x+top.w),y:this.y(this.stack.length),v:0});AGS.play('thud',0.5);}
    this.stack.push({x,w});AG.score+=10;this.spawn();},
  y(i){return AG.H-40-(i+1)*this.bh+this.cam;},
  tap(){this.drop();},key(k){if(k===' '||k==='ArrowDown'||k==='ArrowUp')this.drop();},swipe(){this.drop();},
  update(dt){const c=this.cur;if(c){c.x+=c.dir*c.sp*dt;const W=AG.W;if(c.x+c.w>W+c.w*0.2&&c.dir>0)c.dir=-1;if(c.x<-c.w*0.2&&c.dir<0)c.dir=1;}
    const want=Math.max(0,(this.stack.length-9)*this.bh);this.cam+=(want-this.cam)*Math.min(1,dt*4);
    for(const f of this.fall){f.v+=900*dt;f.y+=f.v*dt;}this.fall=this.fall.filter(f=>f.y<AG.H+80);if(AG.t>=120)agEnd();},
  floors(){return this.stack.length-1;},
  summary(){const f=this.floors();return `🏙️ ${f} floor${f===1?'':'s'} × 3 m = <b>${f*3} m</b> tall · ${this.perfect} perfect drop${this.perfect===1?'':'s'}`;},
  draw(c){const W=AG.W,H=AG.H,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#BFE3FF');g.addColorStop(1,'#FFF1D6');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#7BC67E';c.fillRect(0,H-40+this.cam,W,40);const cols=(typeof TB_THEMES!=='undefined'&&TB_THEMES[coinStore().tower])||['#F97316','#3B82F6','#22C55E','#EAB308','#A855F7','#EF4444'];
    this.stack.forEach((b,i)=>{const y=this.y(i-1)-this.bh;if(i===0){c.fillStyle='#64748B';c.fillRect(b.x,this.y(-1),b.w,this.bh);return;}c.fillStyle=cols[i%cols.length];c.fillRect(b.x,this.y(i-1),b.w,this.bh-2);c.fillStyle='rgba(255,255,255,.35)';
      for(let wx=b.x+6;wx<b.x+b.w-10;wx+=18)c.fillRect(wx,this.y(i-1)+5,8,this.bh-12);void y;});
    for(const f of this.fall){c.fillStyle='rgba(100,116,139,.8)';c.fillRect(f.x,f.y,f.w,this.bh-2);}
    if(this.cur){c.fillStyle=cols[this.stack.length%cols.length];c.fillRect(this.cur.x,this.y(this.stack.length-1),this.cur.w,this.bh-2);}
    c.fillStyle='#1B2A4A';c.font='800 16px system-ui,sans-serif';c.textAlign='left';c.fillText(`${this.floors()} floor${this.floors()===1?'':'s'} × 3 m = ${this.floors()*3} m`,12,H-14);
    if(AG.t<4){c.textAlign='center';c.font='700 18px system-ui';c.fillText('Tap to drop!',W/2,H*0.6);}}};

// ════════════════ MAZE RUNNER ════════════════
const MZ={init(){this.hearts=null;this.stars=0;this.mazes=0;this.build(7);},
  build(n){this.n=n;const g=[];for(let y=0;y<n;y++){g.push([]);for(let x=0;x<n;x++)g[y].push({n:1,s:1,e:1,w:1,v:0});}
    const st=[[0,0]];g[0][0].v=1;const D={n:[0,-1,'s'],s:[0,1,'n'],e:[1,0,'w'],w:[-1,0,'e']};
    while(st.length){const [x,y]=st[st.length-1];const opts=Object.entries(D).filter(([,[dx,dy]])=>{const a=x+dx,b=y+dy;return a>=0&&b>=0&&a<n&&b<n&&!g[b][a].v;});
      if(!opts.length){st.pop();continue;}const [d,[dx,dy,o]]=opts[Math.floor(Math.random()*opts.length)];g[y][x][d]=0;g[y+dy][x+dx][o]=0;g[y+dy][x+dx].v=1;st.push([x+dx,y+dy]);}
    this.g=g;this.px=0;this.py=0;this.ex=n-1;this.ey=n-1;this.items=[];const want=3+Math.floor(n/3);
    while(this.items.length<want){const x=Math.floor(Math.random()*n),y=Math.floor(Math.random()*n);if((x+y>1)&&!(x===this.ex&&y===this.ey)&&!this.items.some(i=>i.x===x&&i.y===y))this.items.push({x,y});}
    this.mv=null;this.dirTxt();},
  dirTxt(){const dx=this.ex-this.px,dy=this.ey-this.py;const ns=dy>0?'South':dy<0?'North':'',ew=dx>0?'East':dx<0?'West':'';this.dir=(ns&&ew?ns+'-'+ew.toLowerCase():ns||ew)||'here';},
  go(d){const D={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]};const cell=this.g[this.py][this.px];if(cell[d]){AGS.play('thud',0.25);return agSay('Wall that way');}
    this.px+=D[d][0];this.py+=D[d][1];AGS.play('tick',0.2);const i=this.items.findIndex(t=>t.x===this.px&&t.y===this.py);
    if(i>=0){this.items.splice(i,1);this.stars++;AG.score+=10;agGrab(1,null,null);AGS.play('star',0.5);agSay('Star!');}
    this.dirTxt();if(this.px===this.ex&&this.py===this.ey){this.mazes++;AG.score+=30+this.n*2;AGS.play('go',0.6);agSay(`Maze ${this.mazes} done! Next maze is bigger.`);this.build(Math.min(15,this.n+2));}},
  key(k){const m={ArrowUp:'n',ArrowDown:'s',ArrowRight:'e',ArrowLeft:'w'}[k];if(m)this.go(m);},swipe(d){this.go({up:'n',down:'s',left:'w',right:'e'}[d]);},
  tap(p){const s=this.cs(),ox=this.ox(),oy=this.oy();const cx=ox+(this.px+0.5)*s,cy=oy+(this.py+0.5)*s,dx=p.x-cx,dy=p.y-cy;if(Math.abs(dx)>Math.abs(dy))this.go(dx>0?'e':'w');else this.go(dy>0?'s':'n');},
  cs(){return Math.floor(Math.min(AG.W-20,AG.H-90)/this.n);},ox(){return Math.floor((AG.W-this.cs()*this.n)/2);},oy(){return 70;},
  update(){if(AG.t>=120)agEnd();},
  summary(){return `🧭 ${this.mazes} maze${this.mazes===1?'':'s'} solved · ⭐ ${this.stars} stars collected`;},
  draw(c){const W=AG.W,H=AG.H;c.fillStyle='#ECFDF5';c.fillRect(0,0,W,H);const s=this.cs(),ox=this.ox(),oy=this.oy();
    c.strokeStyle='#0F766E';c.lineWidth=Math.max(2,s/8);c.lineCap='round';c.beginPath();
    for(let y=0;y<this.n;y++)for(let x=0;x<this.n;x++){const q=this.g[y][x],X=ox+x*s,Y=oy+y*s;if(q.n){c.moveTo(X,Y);c.lineTo(X+s,Y);}if(q.w){c.moveTo(X,Y);c.lineTo(X,Y+s);}
      if(y===this.n-1&&q.s){c.moveTo(X,Y+s);c.lineTo(X+s,Y+s);}if(x===this.n-1&&q.e){c.moveTo(X+s,Y);c.lineTo(X+s,Y+s);}}c.stroke();
    c.font=`${Math.floor(s*0.6)}px system-ui`;c.textAlign='center';c.textBaseline='middle';for(const t of this.items)c.fillText('⭐',ox+(t.x+.5)*s,oy+(t.y+.5)*s);
    c.fillText('🏁',ox+(this.ex+.5)*s,oy+(this.ey+.5)*s);c.fillStyle='#F97316';c.beginPath();c.arc(ox+(this.px+.5)*s,oy+(this.py+.5)*s,s*0.32,0,7);c.fill();
    c.fillStyle='#134E4A';c.font='800 15px system-ui,sans-serif';c.fillText(`Maze ${this.mazes+1} · Exit is ${this.dir} · ⭐ ${this.items.length} left`,W/2,H-14);
  }};

// ════════════════ BALLOON POP MATH ════════════════
function bpOpts(ans){const s=new Set([ans]);const d=[1,2,3,5,10,-1,-2,-10];let i=0;while(s.size<4&&i<40){const v=ans+d[Math.floor(Math.random()*d.length)]*(1+Math.floor(i/8));if(v>=0||ans<0)s.add(v);i++;}return shuf([...s]).map(String);}
function bpFromQ(q,code){if(!q||q.type!=='mc'||!Array.isArray(q.opts)||q.opts.length<3||q.dgSvg||q.svg)return null;const opts=q.opts.map(String);if(opts.some(o=>o.length>12||/<|svg/.test(o)))return null;
  const t=String(q.question||'').replace(/<[^>]+>/g,'');if(!t||t.length>150)return null;return {text:t,ans:String(q.answer),opts:shuf(opts.slice(0,4).includes(String(q.answer))?opts.slice(0,4):[String(q.answer)].concat(opts.filter(o=>o!==String(q.answer)).slice(0,3))),why:String(q.explanation||q.expl||'').replace(/<[^>]+>/g,'').slice(0,200),sol:code,src:''};}
function bpNextQ(){const B=BP,g=+gradeContent()||4;B.qn++;
  const i=B.retry.findIndex(r=>r.due<=B.qn);if(i>=0){const r=B.retry.splice(i,1)[0].q;return Object.assign({},r,{src:'again',opts:shuf(r.opts.slice())});}
  if(B.qn>1){// due mistakes from practice (spaced), then weak skills
    const due=(ST.missed||[]).filter(m=>m.subj==='math'&&m.grade===ST.grade&&(!m.due||m.due<=todayKey())&&!B.usedM.includes(m.id));
    for(const m of due){const q=bpFromQ(m.q,m.code);B.usedM.push(m.id);if(q){q.src='mistake';return q;}}
    if(B.qn%2===0){const weak=((STRANDS[g]||{}).math||[]).map(st=>({st,r:getSkill('math',st.code)})).filter(x=>x.r&&x.r.n>0&&x.r.score<70).sort((a,b)=>a.r.score-b.r.score);
      for(const w of weak.slice(0,3)){for(let t=0;t<5;t++){let q=null;try{q=bpFromQ(_mqArc(w.st.gen),w.st.code);}catch(e){}if(q){q.src='weak';return q;}}}}}
  const f=factGen(g,B.qn===1?1:B.lv);return {text:f.text+' = ?',ans:String(f.ans),opts:bpOpts(f.ans),why:f.why,sol:f.sol,src:'fact'};}
const BP={init(){Object.assign(this,{hearts:3,lv:1,streak:0,qn:0,n:0,c:0,retry:[],usedM:[],skills:{},balloons:[],pops:[],lock:0,teach:''});this.next();},
  next(){this.q=bpNextQ();const W=AG.W,k=this.q.opts.length;this.balloons=this.q.opts.map((o,i)=>({o,i,x:W*(i+0.5)/k,y:AG.H*(0.62+Math.random()*0.3),vy:(38+12*this.lv+Math.random()*12)*(AG.still?0.6:1),ph:Math.random()*6,col:['#F43F5E','#3B82F6','#22C55E','#F59E0B'][i%4],gone:false}));
    bpPanel();agSay(`Question: ${this.q.text}`);},
  pick(i){if(this.lock>0)return;const b=this.balloons[i];if(!b||b.gone)return;const ok=b.o===this.q.ans,code=this.q.sol;const sk=code?(this.skills[code]||(this.skills[code]={n:0,c:0})):null;this.n++;if(sk)sk.n++;
    b.gone=true;this.pops.push({x:b.x,y:b.y,t:0,col:ok?b.col:'#94A3B8'});
    if(ok){this.c++;if(sk)sk.c++;this.streak++;AG.score+=10*this.lv;agGrab(1,null,null);AGS.play('coin',0.6);if(this.streak%3===0&&this.lv<5){this.lv++;agSay(`Level ${this.lv}! Faster balloons.`);}
      this.teach='';this.lock=0.5;setTimeout(()=>{if(AG.run&&!AG.over&&AG.mod===BP)this.next();},AG.still?200:450);}
    else{this.streak=0;this.lv=Math.max(1,this.lv-1);this.hearts--;AGS.play('thud',0.6);
      this.teach=`<b>${esc(this.q.text.replace(/ = \?$/,''))} = ${esc(this.q.ans)}</b>${this.q.why?' — '+esc(this.q.why):''} <span class="gt-again">You’ll see it again soon.</span>`;
      if(!this.retry.some(r=>r.q.text===this.q.text))this.retry.push({q:this.q,due:this.qn+2});agSay(`Not quite. The answer is ${this.q.ans}.`);
      if(this.hearts<=0){bpPanel();return agEnd();}this.lock=1.2;setTimeout(()=>{if(AG.run&&!AG.over&&AG.mod===BP)this.next();},1600);}
    bpPanel();},
  key(k){if(/^[1-4]$/.test(k))this.pick(+k-1);},
  tap(p){let best=-1,bd=1e9;this.balloons.forEach((b,i)=>{if(b.gone)return;const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=i;}});if(best>=0&&bd<70)this.pick(best);},
  update(dt){this.lock=Math.max(0,this.lock-dt);for(const b of this.balloons){if(b.gone)continue;b.y-=b.vy*dt;b.ph+=dt*2;if(b.y<60){b.y=AG.H+40;}}for(const p of this.pops)p.t+=dt;this.pops=this.pops.filter(p=>p.t<0.5);
    if(AG.t>=120||this.n>=15)agEnd();},
  finish(){actRecord('balloon',this.n,this.c,this.skills,this.lv);},
  summary(){return `🎈 ${this.c} of ${this.n} right · level ${this.lv}${this.retry.length?` · practice again: ${this.retry.map(r=>esc(r.q.text.replace(/ = \?$/,''))).slice(0,3).join(', ')}`:''}`;},
  draw(c){const W=AG.W,H=AG.H,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#E0F2FE');g.addColorStop(1,'#FDF2F8');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(const b of this.balloons){if(b.gone)continue;const x=b.x+(AG.still?0:Math.sin(b.ph)*6),y=b.y;c.strokeStyle='#64748B';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y+34);c.lineTo(x,y+70);c.stroke();
      c.fillStyle=b.col;c.beginPath();c.ellipse(x,y,32,38,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-10,y-14,7,11,-0.4,0,7);c.fill();
      c.fillStyle='#fff';c.font=`900 ${b.o.length>5?15:20}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(b.o,x,y);c.font='800 11px system-ui';c.fillText(String(b.i+1),x,y+24);}
    for(const p of this.pops){c.strokeStyle=p.col;c.lineWidth=3;for(let a=0;a<8;a++){const r=20+p.t*80;c.beginPath();c.moveTo(p.x+Math.cos(a)*r*0.5,p.y+Math.sin(a)*r*0.5);c.lineTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);c.stroke();}}}};
function bpPanel(){let el=document.getElementById('agPanel');const body=document.getElementById('gameBody');if(!body)return;
  if(!el){body.insertAdjacentHTML('afterbegin','<div id="agPanel" class="ag-panel"></div>');el=document.getElementById('agPanel');}const B=BP,q=B.q;if(!q)return;
  el.innerHTML=`<div class="bp-q" aria-live="polite"><span class="bp-src">${q.src==='mistake'?'🔁 From your practice mistakes':q.src==='weak'?'💪 A skill to grow':q.src==='again'?'🔁 Try this one again':''}</span><b>${esc(q.text)}</b>${ST.settings.readAloud!==false?`<button class="snd-btn bp-say" onclick="speak(BP.q.text.replace(/ = \\?$/,''))" aria-label="Read the question aloud">🗣️</button>`:''}</div>
    ${B.teach?`<div class="g-teach" role="status">${B.teach}</div>`:''}
    <div class="bp-opts">${B.balloons.map((b,i)=>`<button class="bp-opt" ${b.gone?'disabled':''} onclick="BP.pick(${i})" aria-label="Answer ${i+1}: ${esc(b.o)}"><span aria-hidden="true">🎈${i+1}</span> ${esc(b.o)}</button>`).join('')}</div>
    <div class="bp-hud">Level ${B.lv} · 🔥 ${B.streak} · ${B.c}/${B.n} right · ${'❤️'.repeat(Math.max(0,B.hearts))}</div>`;}

// ════════════════ WORD RACER ════════════════
function wrWords(){const g=+gradeContent()||4;const bank=(WORD_BANK[g]||WORD_BANK[typeof gcNum==='function'?gcNum():4]||[]).filter(x=>/^[a-z]+$/i.test(x.w)&&x.w.length>=3&&x.w.length<=10);return shuf(bank.slice());}
const WR={init(){Object.assign(this,{hearts:null,words:wrWords(),wi:0,i:0,pos:0,pace:0,done:0,n:0,c:0,retry:[],skills:{},teach:'',goal:5,lv:1,boost:0});const s=AG_SKILL.wordrace();void s;this.next();},
  next(){const due=this.retry.findIndex(r=>r.due<=this.done);this.w=due>=0?this.retry.splice(due,1)[0].w:this.words[this.wi++%Math.max(1,this.words.length)];this.i=0;
    const extra='aeioustrnl'.split('').filter(ch=>!this.w.w.includes(ch));this.tiles=shuf(this.w.w.split('').concat(shuf(extra).slice(0,Math.min(3,1+Math.floor(this.w.w.length/4)))));this.used=[];wrPanel();agSay(`New word. Clue: means ${this.w.syn}. ${this.w.w.length} letters.`);},
  letter(ch,ti){if(AG.over)return;const want=this.w.w[this.i].toLowerCase();ch=String(ch).toLowerCase();const s=arcFind('read',/Vocabulary|Synonym|Word/);const code=s?s.code:null;
    const sk=code?(this.skills[code]||(this.skills[code]={n:0,c:0})):null;this.n++;if(sk)sk.n++;
    if(ch===want){this.c++;if(sk)sk.c++;this.i++;if(ti!=null)this.used.push(ti);else{const k=this.tiles.findIndex((t,j)=>t.toLowerCase()===ch&&!this.used.includes(j));if(k>=0)this.used.push(k);}
      this.pos+=1/(this.w.w.length*this.goal)*0.9;AG.score+=2;AGS.play('tick',0.3);this.teach='';
      if(this.i>=this.w.w.length){this.done++;this.pos+=0.1/this.goal;AG.score+=10;AGS.play('star',0.5);agGrab(1,null,null);agSay(`You spelled ${this.w.w}!`);if(this.done%2===0&&this.lv<5)this.lv++;
        if(this.pos>=1){this.win=true;return agEnd();}this.next();return;}}
    else{AGS.play('thud',0.4);this.teach=`The next letter is <b>“${esc(want)}”</b>: <b>${esc(this.w.w.slice(0,this.i))}<u>${esc(want)}</u>${esc(this.w.w.slice(this.i+1))}</b> means “${esc(this.w.syn)}”. <span class="gt-again">This word comes back later.</span>`;
      if(!this.retry.some(r=>r.w.w===this.w.w))this.retry.push({w:this.w,due:this.done+2});agSay(`The next letter is ${want}.`);}
    wrPanel();},
  key(k){},
  update(dt){const speed=(0.010+0.0025*this.lv+0.0015*Math.min(3,Math.max(0,(+gradeContent()||4)-3)/3))*(AG.still?0.85:1);this.pace+=speed*dt;if(this.pace>=1){this.win=false;agEnd();}if(AG.t>=150)agEnd();},
  finish(){actRecord('wordrace',this.n,this.c,this.skills,this.lv);},
  summary(){return `🏁 ${this.win?'You beat the pace car!':'The pace car won this time.'} · ${this.done} word${this.done===1?'':'s'} spelled${this.retry.length?` · practice: ${this.retry.map(r=>esc(r.w.w)).join(', ')}`:''}`;},
  draw(c){const W=AG.W,H=AG.H;c.fillStyle='#1E293B';c.fillRect(0,0,W,H);const lane=(y,p,col,lab)=>{c.fillStyle='#334155';c.fillRect(20,y-22,W-40,44);c.strokeStyle='#FDE047';c.setLineDash([12,10]);c.beginPath();c.moveTo(20,y);c.lineTo(W-40,y);c.stroke();c.setLineDash([]);
      const x=30+(W-100)*Math.min(1,p);c.fillStyle=col;c.fillRect(x,y-14,46,28);c.fillStyle='#0F172A';c.fillRect(x+6,y-18,10,6);c.fillRect(x+30,y-18,10,6);c.fillRect(x+6,y+12,10,6);c.fillRect(x+30,y+12,10,6);
      c.fillStyle='#fff';c.font='800 13px system-ui';c.textAlign='left';c.fillText(lab,24,y-28);};
    lane(H*0.38,this.pos,'#F97316','You');lane(H*0.68,this.pace,'#94A3B8','Pace car');for(let y=0;y<H;y+=20){c.fillStyle=(y/20)%2?'#fff':'#0F172A';c.fillRect(W-38,y,14,20);}
    c.fillStyle='#E2E8F0';c.font='800 15px system-ui';c.textAlign='center';c.fillText(`${this.done} of ${this.goal} words`,W/2,H-16);}};
function wrPanel(){let el=document.getElementById('agPanel');const body=document.getElementById('gameBody');if(!body)return;
  if(!el){body.insertAdjacentHTML('afterbegin','<div id="agPanel" class="ag-panel"></div>');el=document.getElementById('agPanel');}const R=WR;if(!R.w)return;
  el.innerHTML=`<div class="bp-q"><span class="bp-src">Clue (${R.w.w.length} letters)</span><b>Means “${esc(R.w.syn)}”</b>${ST.settings.readAloud!==false?`<button class="snd-btn bp-say" onclick="speak(WR.w.w)" aria-label="Hear the word">🗣️</button>`:''}</div>
    <div class="wr-slots" role="img" aria-label="Your word so far: ${esc(R.w.w.slice(0,R.i))||'no letters yet'}, ${R.w.w.length} letters">${R.w.w.split('').map((ch,j)=>`<span class="wr-slot${j<R.i?' on':''}">${j<R.i?esc(ch):''}</span>`).join('')}</div>
    ${R.teach?`<div class="g-teach" role="status">${R.teach}</div>`:''}
    <div class="wr-tiles">${R.tiles.map((t,j)=>`<button class="wr-tile" ${R.used.includes(j)?'disabled':''} onclick="WR.letter('${t}',${j})" aria-label="Letter ${t}">${esc(t)}</button>`).join('')}</div>
    <p class="wr-kb">Tip: you can type the letters on a keyboard.</p>`;}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{if(!AG.run||AG.over||AG.mod!==WR||AG.paused||AG.cd>0)return;if(/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();WR.letter(e.key,null);}});

// direction pad for Maze Runner (big, labeled, keyboard reachable)
function mzPad(){const body=document.getElementById('gameBody');if(!body||document.getElementById('mzPad'))return;
  body.insertAdjacentHTML('beforeend',`<div id="mzPad" class="mz-pad" role="group" aria-label="Move"><button onclick="MZ.go('n')" aria-label="Move north">⬆ N</button><button onclick="MZ.go('w')" aria-label="Move west">⬅ W</button><button onclick="MZ.go('e')" aria-label="Move east">E ➡</button><button onclick="MZ.go('s')" aria-label="Move south">⬇ S</button></div>`);}
function tbPad(){const body=document.getElementById('gameBody');if(!body||document.getElementById('tbPad'))return;body.insertAdjacentHTML('beforeend',`<div id="tbPad" class="mz-pad one"><button onclick="if(AG.cd<=0)TB.drop()" aria-label="Drop the block">⬇ Drop</button></div>`);}
Object.assign(AG_MODS,{tower:TB,maze:MZ,balloon:BP,wordrace:WR});
const _agStartPanels=agStart;
agStart=function(key){const r=_agStartPanels.apply(this,arguments);if(key==='maze')mzPad();if(key==='tower')tbPad();if(key==='balloon')bpPanel();if(key==='wordrace')wrPanel();
  if(['maze','tower','balloon','wordrace'].includes(key)){const body=document.getElementById('gameBody');if(body)body.classList.add('ag-stack');agFitCanvas();}return r;};
// after panels/pads are added, shrink the canvas (CSS size only) so everything fits on one screen
function agFitCanvas(){const cv=AG.cv,body=document.getElementById('gameBody');if(!cv||!body)return;
  const vh=window.innerHeight||800,top=(document.querySelector('.ag-top')||{}).offsetHeight||60;let extra=0;for(const el of body.children)if(el!==cv&&el.id!=='agLive')extra+=el.offsetHeight||0;
  const maxW=Math.min(640,(body.clientWidth||360)-8),cap={wordrace:300,tower:620,maze:560,balloon:560}[AG.key]||600;
  const H=Math.round(Math.max(240,Math.min(cap,vh-top-extra-20))),W=Math.round(Math.max(280,AG.key==='maze'?Math.min(maxW,H+20):maxW)),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';AG.W=W;AG.H=H;if(AG.cx)AG.cx.setTransform(dpr,0,0,dpr,0,0);
  try{AG.mod.init();}catch(e){}if(AG.key==='balloon')bpPanel();if(AG.key==='wordrace')wrPanel();}

// record learning-game answers (for the parent report)
function actRecord(key,n,c,skills,lv){const a=arcStore();a.log.push({d:todayKey(),t:Date.now(),k:key,n,c,lv,sec:Math.round(AG.t||0),how:'done',skills:Object.entries(skills||{}).map(([code,v])=>({code,n:v.n,c:v.c}))});if(a.log.length>200)a.log.splice(0,a.log.length-200);
  const st=a.stk[key]||(a.stk[key]={});if(!st.first)st.first=Date.now();save();}
const _gtX=gameTitle;gameTitle=function(k){return AGAMES[k]?AGAMES[k].title:_gtX(k);};
const _giX=gameIcon;gameIcon=function(k){return AGAMES[k]?AGAMES[k].icon:_giX(k);};

// ── Arcade cards for the new games + labels ──
const _rtAG2=renderTab;
renderTab=function(){const r=_rtAG2.apply(this,arguments);if(ST.tab!=='arcade')return r;
  document.querySelectorAll('#tabContent .ag-card').forEach(b=>{const m=(b.getAttribute('onclick')||'').match(/agEnter\('(\w+)'\)/);if(!m)return;const k=m[1],old=b.querySelector('.arc-badge');if(old)old.remove();
    const L=coinStore().limit,left=playLeftSec(),sk=AG_SKILL[k]?AG_SKILL[k]():'';const ch=agChallenge(k);
    b.insertAdjacentHTML('beforeend',`<span class="arc-badge arc-${agFree(k)?'free':'cost'}">${agFree(k)?'Free · learning':`🪙 ${COIN.round} coins${L?` · ${fmtPlay(left)} left today`:''}`}</span>${sk?`<span class="ag-sk">${esc(sk.replace(/ — .*/,''))}</span>`:''}${ch?`<span class="ag-chb">${agChDone(k)?'🎯 ✓ challenge done':'🎯 +2⭐ challenge'}</span>`:''}`);});
  return r;};
// parent report: game time vs cap, learning-game skills are already in the skills table
const _rrAG2=renderReport;
renderReport=function(){const r=_rrAG2.apply(this,arguments);const box=document.querySelector('.report .rep-games');if(box&&!box.querySelector('.rep-cap')){const c=coinStore(),L=c.limit;
    box.insertAdjacentHTML('beforeend',`<p class="rep-cap"><b>Action-game time today:</b> ${fmtPlay(playSecToday())}${L?` of the ${L}-minute daily limit (${fmtPlay(playLeftSec())} left)`:' (no daily limit set)'}. Free learning games (Balloon Pop Math, Word Racer and the classic Arcade) don’t use game time or coins.</p>`);}
  return r;};
