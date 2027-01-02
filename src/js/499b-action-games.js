// ═══════════════════════════════════════════════════════════════
// ACTION GAMES + COINS
// Coins come mainly from learning (correct practice answers, study guides, the daily plan,
// Fact Sprint, thinking games). Each action-game round costs a few coins; coins grabbed in a
// game win some back, up to a daily cap. A grown-up sets a daily play-time limit.
// Games: Road Rush, Sky Flyer, Jungle Run, Bumper Derby — one canvas engine, touch + keyboard.
// Art and sound effects: Kenney (kenney.nl), CC0 public domain (see 499a-ag-assets.js).
// Music: original chiptune loops played live by the small synth below.
// ═══════════════════════════════════════════════════════════════
const COIN={round:5,gameCap:40,start:25};
function coinStore(){const x=ST.extras||(ST.extras={});
  if(!x.coin)x.coin={bal:COIN.start,owned:['car_red','run_player','plane_red'],car:'red',runner:'player',plane:'red',gameDay:{},play:{},guides:{},limit:15,music:true,v:2};
  const c=x.coin;
  if(c.v!==2){const m={fox:'player',panda:'female',tiger:'adventurer',robot:'soldier',unicorn:'soldier'};   // first version used emoji runners
    c.owned=[...new Set(c.owned.map(k=>k.startsWith('run_')?'run_'+(m[k.slice(4)]||'player'):k).concat(['run_player','plane_red']))];
    c.runner=m[c.runner]||c.runner||'player';if(!['player','female','adventurer','soldier'].includes(c.runner))c.runner='player';
    c.plane=c.plane||'red';if(c.music==null)c.music=true;c.v=2;}
  if(!c.limitSet&&c.limit===30)c.limit=15;   // default daily game time is 15 minutes unless a grown-up chose otherwise
  return c;}
// every coin change is labeled and kept in a short history shown in the Arcade
function coinLog(n,why){const c=coinStore();c.log=c.log||[];c.log.push({t:Date.now(),n,why:why||'Correct answer in practice'});if(c.log.length>40)c.log.splice(0,c.log.length-40);}
function coinAdd(n,why){if(!n)return;const c=coinStore();c.bal=Math.max(0,c.bal+n);coinLog(n,why);save();
  if(why)toast('🪙',`${n>0?'+':''}${n} coin${Math.abs(n)===1?'':'s'}`,why);
  else{const h=document.querySelector('#fbCard .fb2-h');if(h&&!h.querySelector('.coin-earn'))h.insertAdjacentHTML('beforeend',` <span class="coin-earn" title="Coins come from learning">+${n} coin${n===1?'':'s'}</span>`);}}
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

// ---- sprites ----
const AGI={img:null,ok:false};
function agAtlas(){if(!AGI.img&&typeof Image!=='undefined'){const i=new Image();i.onload=()=>{AGI.ok=true;};i.src=asset('games/action/atlas.webp');AGI.img=i;}return AGI;}
// draw a sprite centred on (x,y), w×h (h defaults to keep the frame's shape)
function spr(c,k,x,y,w,h,rot,alpha,flip){const f=AG_FRAMES[k];if(!f)return;if(h==null)h=w*f[3]/f[2];
  c.save();c.translate(x,y);if(rot)c.rotate(rot);if(flip)c.scale(-1,1);if(alpha!=null)c.globalAlpha=alpha;
  if(AGI.ok)c.drawImage(AGI.img,f[0],f[1],f[2],f[3],-w/2,-h/2,w,h);else{c.fillStyle='#888';c.fillRect(-w/2,-h/2,w,h);}c.restore();}
function sprH(k,w){const f=AG_FRAMES[k];return f?w*f[3]/f[2]:w;}
const AG_PAT={};function agPattern(c,k){if(AG_PAT[k])return AG_PAT[k];if(!AGI.ok||typeof document==='undefined')return k==='t_grass'?'#3FA34D':'#8FA3B0';
  const f=AG_FRAMES[k],cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const x=cv.getContext('2d');if(!x)return '#8FA3B0';
  x.drawImage(AGI.img,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);return (AG_PAT[k]=c.createPattern(cv,'repeat'));}

// ---- sound: Kenney effects + an original chiptune synth ----
const AGS=(function(){let ctx=null,master=null,musG=null,buf=null,loading=false,timer=null,song=null,step=0,next=0,rate=1,noise=null;
  function ac(){if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0.9;master.connect(ctx.destination);
      musG=ctx.createGain();musG.gain.value=0.28;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;musG.connect(lp);lp.connect(master);}catch(e){ctx=null;}}
    if(ctx&&ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx&&ctx.createGain?ctx:null;}
  function load(){if(buf||loading||!ac()||typeof fetch==='undefined')return;loading=true;
    fetch('./audio/ag_sfx.mp3').then(r=>r.arrayBuffer()).then(a=>ctx.decodeAudioData(a)).then(b=>{buf=b;}).catch(()=>{loading=false;});}
  function play(name,vol){if(!FX.isOn()||!ac())return;const s=AG_SFX[name];
    if(!buf||!s){load();return;}const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buf;g.gain.value=vol==null?0.8:vol;src.connect(g);g.connect(master);src.start(0,s[0],s[1]);}
  const mf=m=>440*Math.pow(2,(m-69)/12);
  function tone(type,m,t,d,vol,dest){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=mf(m);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.008);g.gain.setValueAtTime(vol,t+Math.max(0.01,d*0.6));g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(dest||musG);o.start(t);o.stop(t+d+0.03);}
  function nz(){if(noise)return noise;const b=ctx.createBuffer(1,ctx.sampleRate*0.3,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return (noise=b);}
  function drum(kind,t){if(kind==='k'){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+0.12);
      g.gain.setValueAtTime(0.9,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.16);o.connect(g);g.connect(musG);o.start(t);o.stop(t+0.18);return;}
    const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nz();f.type=kind==='h'?'highpass':'bandpass';f.frequency.value=kind==='h'?7000:1800;
    const d=kind==='h'?0.04:0.13;g.gain.setValueAtTime(kind==='h'?0.25:0.55,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);s.connect(f);f.connect(g);g.connect(musG);s.start(t);s.stop(t+d+0.02);}
  const CH={M:[0,4,7],m:[0,3,7]};
  // A song: key (MIDI), a 4-chord progression, and two 16-step melodies written as chord-tone numbers
  // (0 root, 1 third, 2 fifth, 3 octave, 4 high third, 5 high fifth; '-' holds the note, '.' rests).
  function tick(){if(!song||!ctx)return;const sd=60/song.bpm/4/rate;
    while(next<ctx.currentTime+0.12){const bar=Math.floor(step/16)%16,s=step%16,sec=Math.floor(bar/4),ch=song.prog[bar%4],tones=CH[ch[1]];
      const mel=(song.form[sec%song.form.length]==='B'?song.B:song.A).split(' '),tk=mel[s];
      if(tk!=='-'&&tk!=='.'){let len=1;while(mel[s+len]==='-')len++;const n=+tk,oct=Math.floor(n/3),deg=tones[n%3];
        tone(song.lead,song.key+12+ch[0]+deg+12*oct,next,len*sd*0.95,0.11);}
      if(s%2===0){const b=song.bass[(s/2)%song.bass.length];if(b!=='.'){const off=b==='o'?12:b==='f'?7:0;tone('triangle',song.key-12+ch[0]+off,next,sd*1.8,0.32);}}
      for(const k in song.drums)if(song.drums[k][s]==='x')drum(k,next);
      if(s===0&&song.pad)tone('sine',song.key+ch[0]+tones[1]+12,next,sd*15,0.05);
      step++;next+=sd;}}
  return {play,load,ac,
    music(s){this.stop();if(!s||!FX.isOn()||!coinStore().music||!ac())return;song=s;step=0;rate=1;next=ctx.currentTime+0.06;timer=setInterval(tick,25);tick();},
    stop(){if(timer)clearInterval(timer);timer=null;song=null;},
    playing(){return !!song;},
    rate(r){rate=Math.max(0.8,Math.min(1.35,r));},
    jingle(kind){if(!FX.isOn()||!ac())return;const t=ctx.currentTime+0.02,seq=kind==='win'?[[72,.1],[76,.1],[79,.1],[84,.14],[79,.1],[84,.35]]:[[67,.18],[66,.18],[65,.18],[64,.5]];
      let x=t;for(const [m,d] of seq){tone('square',m,x,d,0.12,master);tone('triangle',m-12,x,d,0.2,master);x+=d;}}};})();
const AG_SONGS={
  roadrush:{bpm:152,key:48,lead:'square',prog:[[0,'M'],[9,'m'],[5,'M'],[7,'M']],form:['A','A','B','A'],bass:['r','o','r','o','r','o','r','o'],
    A:'1 . 2 . 3 . 2 . 1 . 2 . 4 - 3 .',B:'3 - - 4 5 - 4 - 3 - - 2 1 - 2 -',drums:{k:'x.......x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}},
  flyer:{bpm:118,key:53,lead:'triangle',pad:true,prog:[[0,'M'],[9,'m'],[10,'M'],[0,'M']],form:['A','B'],bass:['r','.','f','.','o','.','f','.'],
    A:'0 2 3 4 3 2 0 2 3 4 5 4 3 - - .',B:'5 - 4 - 3 - 2 - 3 - 4 - 3 - - -',drums:{k:'x.......x.......',h:'..x...x...x...x.'}},
  runner:{bpm:140,key:55,lead:'square',prog:[[0,'M'],[9,'m'],[5,'M'],[7,'M']],form:['A','A','B','B'],bass:['r','f','o','f','r','f','o','f'],
    A:'3 . 3 2 3 . 4 . 5 . 4 . 3 . . .',B:'2 . 3 . 4 . 3 . 2 . 1 . 0 - - .',drums:{k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.'}},
  derby:{bpm:160,key:45,lead:'square',prog:[[0,'M'],[5,'M'],[7,'M'],[5,'M']],form:['A','B'],bass:['r','r','o','r','r','r','o','r'],
    A:'3 3 . 3 . 2 3 . 4 - 3 . 2 . 3 .',B:'5 . 4 . 3 . 4 . 5 - - . 4 3 2 .',drums:{k:'x...x...x...x...',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx'}}};

// ---- garage ----
const CAR_SPR={red:'car_red_1',blue:'car_blue_1',green:'car_green_1',purple:'car_black_1',gold:'car_yellow_1',rainbow:'car_blue_3'};
const GARAGE=[
  {k:'car_red',kind:'car',v:'red',n:'Orange racer',c:0},{k:'car_blue',kind:'car',v:'blue',n:'Blue bolt',c:30},
  {k:'car_green',kind:'car',v:'green',n:'Green machine',c:30},{k:'car_purple',kind:'car',v:'purple',n:'Midnight',c:50},
  {k:'car_gold',kind:'car',v:'gold',n:'Golden champ',c:120},{k:'car_rainbow',kind:'car',v:'rainbow',n:'Turbo racer',c:200},
  {k:'plane_red',kind:'plane',v:'red',n:'Red flyer',c:0},{k:'plane_blue',kind:'plane',v:'blue',n:'Blue sky',c:25},
  {k:'plane_green',kind:'plane',v:'green',n:'Green wing',c:25},{k:'plane_yellow',kind:'plane',v:'yellow',n:'Sunny',c:60},
  {k:'run_player',kind:'runner',v:'player',n:'Sam',c:0},{k:'run_female',kind:'runner',v:'female',n:'Maya',c:40},
  {k:'run_adventurer',kind:'runner',v:'adventurer',n:'Explorer',c:40},{k:'run_soldier',kind:'runner',v:'soldier',n:'Ranger',c:80}];
const GAR_SECT={car:'Cars (Road Rush and Bumper Derby)',plane:'Planes (Sky Flyer)',runner:'Runners (Jungle Run)'};
function carSpr(){return CAR_SPR[coinStore().car]||'car_red_1';}
function garPic(g){const k=g.kind==='car'?CAR_SPR[g.v]:g.kind==='plane'?`plane_${g.v}_1`:`ch_${g.v}_stand`,f=AG_FRAMES[k];if(!f)return '';
  const box=g.kind==='plane'?{w:88,h:73}:g.kind==='car'?{w:38,h:70}:{w:52,h:72},s=Math.min(box.w/f[2],box.h/f[3]);
  return `<span class="gar-spr" style="width:${(f[2]*s).toFixed(1)}px;height:${(f[3]*s).toFixed(1)}px;background-image:url('${asset('games/action/atlas.webp')}');background-size:${(2048*s).toFixed(1)}px auto;background-position:-${(f[0]*s).toFixed(1)}px -${(f[1]*s).toFixed(1)}px"></span>`;}
function agHome(){renderDash();switchTab('arcade');}
function openGarage(){const c=coinStore();
  setScreen(`<div class="screen active"><div class="topbar calm" style="--acc:#0B6E64"><button class="tb-back" onclick="agHome()" aria-label="Back">←</button>
    <div class="tb-user"><div class="tb-name" style="color:#fff">Garage</div><div class="tb-sub" style="color:rgba(255,255,255,.9)">Spend coins on cars, planes and runners</div></div>
    <div class="coin-chip">🪙 ${c.bal}</div></div>
    <div class="act-body">${Object.keys(GAR_SECT).map(kind=>`<h2 class="sec-title">${GAR_SECT[kind]}</h2>
      <div class="gar-grid">${GARAGE.filter(g=>g.kind===kind).map(g=>{const own=c.owned.includes(g.k),on=c[kind]===g.v;
        return `<button class="gar-item${on?' on':''}" onclick="garageTap('${g.k}')" aria-label="${g.n}${own?(on?', in use':', owned'):', costs '+g.c+' coins'}">
          <span class="gar-pic">${garPic(g)}</span><b>${g.n}</b><small>${on?'✓ In use':own?'Tap to use':`🪙 ${g.c}`}</small></button>`;}).join('')}</div>`).join('')}
      <p class="muted" style="text-align:center">Earn coins by practicing, finishing study guides, and doing Today’s 15 minutes.</p>
      <p class="muted ag-credit">Game art and sound effects by Kenney (kenney.nl), free to use under CC0.</p></div></div>`);}
function garageTap(k){const c=coinStore(),g=GARAGE.find(x=>x.k===k);if(!g)return;
  if(c.owned.includes(k)){c[g.kind]=g.v;save();FX.click();return openGarage();}
  if(c.bal<g.c){toast('🪙','Not enough coins yet',`${g.n} costs ${g.c} coins — keep practicing!`);return;}
  inPageConfirm(`Buy ${g.n} for ${g.c} coins?`,'Buy it',()=>{c.bal-=g.c;coinLog(-g.c,`Bought ${g.n} in the Garage`);c.owned.push(k);c[g.kind]=g.v;save();FX.win();openGarage();});}

// ---- engine ----
const AG={key:null,mod:null,raf:0,last:0,run:false,paused:false,keys:{},ptr:null,cv:null,cx:null,W:0,H:0,score:0,got:0,t:0,over:false,cd:0,shake:0,parts:[],floats:[],id:0};
const AGAMES={
  roadrush:{icon:'🏎️',title:'Road Rush',desc:'Dodge traffic, grab bonuses',grad:'linear-gradient(135deg,#E4573D,#B42318)',help:'Tap the left or right side (or use the arrow keys) to change lanes. Dodge the traffic, cones and oil, and grab bonus pickups for points. Three crashes and the race is over!'},
  flyer:{icon:'✈️',title:'Sky Flyer',desc:'Fly between the rocks',grad:'linear-gradient(135deg,#38BDF8,#1D4ED8)',help:'Tap (or press Space) to lift your plane. Fly through the gaps between the rocks and collect stars. Three bumps and you land!'},
  runner:{icon:'🏃',title:'Jungle Run',desc:'Jump and slide past critters',grad:'linear-gradient(135deg,#1D9A5B,#0B6E3A)',help:'Tap (or press Up) to jump — tap again in the air for a double jump. Swipe down (or press Down) to slide under bees and flies. Grab the coins!'},
  derby:{icon:'🚗',title:'Bumper Derby',desc:'Bump cars off the arena',grad:'linear-gradient(135deg,#E8B020,#B7791F)',help:'Hold your finger where you want to drive (or use the arrow keys). Bump the other cars off the arena, and don’t fall off yourself! Rounds last 60 seconds.'}};
function agEnter(key){const g=AGAMES[key],c=coinStore();agAtlas();AGS.load();AGS.stop();AG.run=false;cancelAnimationFrame(AG.raf);AG.key=key;
  if(playLeftSec()<=0)return agMsg('⏰','Game time is done for today','You’ve used today’s game time. Come back tomorrow — or keep learning to earn more coins!');
  if(c.bal<COIN.round)return agMsg('🪙',`A round costs ${COIN.round} coins`,`You have ${c.bal}. Earn coins by practicing questions, finishing a study guide, or doing Today’s 15 minutes.`,true);
  gameShellAG(`<div class="game-start ag-start"><div class="ag-start-pic">${agPreview(key)}</div><div class="game-start-t">${g.title}</div>
    <div class="game-start-d">${g.help}</div><div class="ag-cost">🪙 ${COIN.round} coins to play · you have ${c.bal}${isFinite(playLeftSec())?` · ${Math.ceil(playLeftSec()/60)} min of game time left today`:''}</div>
    <button class="game-play-btn" id="playBtn">▶ Play</button></div>`);
  document.getElementById('playBtn').onclick=()=>{AGS.ac();agStart(key);};}
function agPreview(key){const c=coinStore(),g={roadrush:{kind:'car',v:c.car},flyer:{kind:'plane',v:c.plane},runner:{kind:'runner',v:c.runner},derby:{kind:'car',v:c.car}}[key];
  return (g&&garPic(g))||AGAMES[key].icon;}
function agMsg(ic,t,d,learn){gameShellAG(`<div class="game-start"><div class="game-start-ic">${ic}</div><div class="game-start-t">${t}</div><div class="game-start-d">${d}</div>
  ${learn?`<button class="game-play-btn" onclick="renderDash();switchTab('learn')">📚 Go learn</button>`:''}<div style="margin-top:12px"><button class="btn btn-sec" style="max-width:200px;margin:0 auto" onclick="agQuit()">Back to Arcade</button></div></div>`);}
function gameShellAG(inner){const g=AGAMES[AG.key]||{icon:'🎮',title:'Games'},c=coinStore();
  app.innerHTML=`<div id="game" class="screen active ag-screen"><div class="game-top ag-top">
    <button class="tb-back" style="background:rgba(255,255,255,.15);color:#fff" onclick="agQuit()" aria-label="Back to Arcade">←</button>
    <div class="game-t">${g.title}</div>
    <button class="snd-btn" id="agPause" onclick="agTogglePause()" aria-label="Pause" style="display:none">⏸</button>
    <button class="snd-btn" onclick="agToggleMusic(this)" aria-label="Music ${c.music?'on':'off'}">${c.music?'🎵':'<s>🎵</s>'}</button>
    <button class="snd-btn" onclick="toggleSound(this);if(!FX.isOn())AGS.stop();" aria-label="Sound">${FX.isOn()?'🔊':'🔇'}</button>
    <div class="coin-chip">🪙 <span id="agCoins">${c.bal}</span></div></div><div class="ag-body" id="gameBody">${inner}</div></div>`;}
function agToggleMusic(b){const c=coinStore();c.music=!c.music;save();b.innerHTML=c.music?'🎵':'<s>🎵</s>';b.setAttribute('aria-label','Music '+(c.music?'on':'off'));
  if(c.music&&AG.run&&!AG.over&&!AG.paused)AGS.music(AG_SONGS[AG.key]);else AGS.stop();}
function agTogglePause(){if(!AG.run||AG.over)return;AG.paused=!AG.paused;if(AG.paused)AGS.stop();else AGS.music(AG_SONGS[AG.key]);
  const b=document.getElementById('agPause');if(b){b.textContent=AG.paused?'▶':'⏸';b.setAttribute('aria-label',AG.paused?'Resume':'Pause');}}
function agStart(key){const c=coinStore();if(c.bal<COIN.round)return agEnter(key);c.bal-=COIN.round;coinLog(-COIN.round,'Played a round of '+((AGAMES[key]&&AGAMES[key].title)||'an action game'));save();
  AG.id++;AG.key=key;AG.mod=AG_MODS[key];Object.assign(AG,{score:0,got:0,t:0,over:false,keys:{},ptr:null,paused:false,cd:3.2,lastCd:4,shake:0,parts:[],floats:[]});
  gameShellAG(`<canvas id="agCv" class="ag-cv" tabindex="0" aria-label="${AGAMES[key].title} game. ${AGAMES[key].help}"></canvas>`);
  const pb=document.getElementById('agPause');if(pb)pb.style.display='';
  const cv=AG.cv=document.getElementById('agCv'),body=document.getElementById('gameBody'),top=document.querySelector('.ag-top');
  const availH=(window.innerHeight||700)-(top&&top.offsetHeight?top.offsetHeight:60)-6;
  const H=Math.max(380,Math.min(availH,820)),wide=key==='runner'||key==='flyer',W=Math.max(300,Math.min(body.clientWidth||360,Math.round(H*(wide?1.45:0.75)),wide?960:560)),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';AG.W=W;AG.H=H;
  AG.cx=null;try{AG.cx=cv.getContext('2d');}catch(e){}if(AG.cx)AG.cx.setTransform(dpr,0,0,dpr,0,0);
  agBindInput(cv);AG.mod.init();AG.run=true;AG.last=0;try{cv.focus();}catch(e){}
  AGS.music(AG_SONGS[key]);if(AG.cx)AG.raf=requestAnimationFrame(agLoop);}
function agLoop(ts){if(!AG.run)return;const dt=AG.last?Math.min(0.033,(ts-AG.last)/1000):0;AG.last=ts;
  if(!AG.paused&&!AG.over){
    if(AG.cd>0){AG.cd-=dt;const n=Math.ceil(AG.cd);if(n<AG.lastCd){AG.lastCd=n;AGS.play(n>0?'tick':'go',0.7);}}
    else{AG.t+=dt;const c=coinStore(),k=todayKey();c.play[k]=(c.play[k]||0)+dt;AG.mod.update(dt);}}
  if(!AG.paused)agFx(dt);
  const c=AG.cx;c.save();if(AG.shake>0){c.translate((Math.random()-.5)*AG.shake*14,(Math.random()-.5)*AG.shake*14);}
  AG.mod.draw(c);agFxDraw(c);c.restore();agHUD(c);
  if(AG.cd>0)agBig(c,Math.ceil(AG.cd)>0?String(Math.ceil(AG.cd)):'GO!');
  if(AG.paused)agPauseOverlay(c);AG.raf=requestAnimationFrame(agLoop);}
function agStep(n,dt){for(let i=0;i<n;i++)AG.mod.update(dt||1/60);}   // used by tests
// particles + floating text
function agBurst(x,y,n,cols,sp,life,size,grav){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=sp*(0.4+Math.random()*0.8);
  AG.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life,max:life,size:size*(0.6+Math.random()*0.8),col:cols[i%cols.length],g:grav||0});}}
function agPuff(x,y,n,vx,vy,sz){for(let i=0;i<n;i++)AG.parts.push({x:x+(Math.random()-.5)*10,y:y+(Math.random()-.5)*10,vx:(vx||0)+(Math.random()-.5)*40,vy:(vy||0)+(Math.random()-.5)*40,life:0.7,max:0.7,size:sz||22,puff:true,g:0});}
function agFloat(x,y,txt,col){const m=/^\+(\d+)$/.exec(txt),near=m&&AG.floats.find(f=>f.n&&f.t<0.35&&Math.hypot(f.x-x,f.y-f.t*60-y)<70);
  if(near){near.n+=+m[1];near.txt='+'+near.n;near.t=0;near.x=x;near.y=y;return;}AG.floats.push({x,y,txt,col:col||'#FFD166',t:0,n:m?+m[1]:0});}
function agFx(dt){AG.shake=Math.max(0,AG.shake-dt*2.5);
  for(const p of AG.parts){p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}AG.parts=AG.parts.filter(p=>p.life>0);if(AG.parts.length>220)AG.parts.splice(0,AG.parts.length-220);
  for(const f of AG.floats)f.t+=dt;AG.floats=AG.floats.filter(f=>f.t<0.8);}
function agFxDraw(c){for(const p of AG.parts){const a=Math.max(0,p.life/p.max);
    if(p.puff)spr(c,'f_puffSmall',p.x,p.y,p.size*(1.6-a*0.6),null,0,a*0.8);
    else{c.globalAlpha=a;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(0.5+a*0.5),0,7);c.fill();c.globalAlpha=1;}}
  for(const f of AG.floats){c.save();c.globalAlpha=1-f.t/0.8;c.font='900 22px system-ui,sans-serif';c.textAlign='center';c.lineWidth=4;c.lineJoin='round';c.strokeStyle='#1B2A4A';c.fillStyle=f.col;
    c.strokeText(f.txt,f.x,f.y-f.t*60);c.fillText(f.txt,f.x,f.y-f.t*60);c.restore();}}
function agBig(c,txt){c.save();c.font='900 84px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=10;c.strokeStyle='#1B2A4A';c.fillStyle=txt==='GO!'?'#7CF29C':'#FFD166';
  const s=1+(((AG.cd%1)+1)%1)*0.35;c.translate(AG.W/2,AG.H*0.42);c.scale(s,s);c.strokeText(txt,0,0);c.fillText(txt,0,0);c.restore();}
function agHUD(c){c.save();c.fillStyle='rgba(15,23,42,.55)';agRound(c,8,8,112,34,12);c.fill();agRound(c,AG.W-112,8,104,34,12);c.fill();
  c.fillStyle='#fff';c.font='800 17px system-ui,sans-serif';c.textBaseline='middle';c.textAlign='left';c.fillText(`⭐ ${Math.floor(AG.score)}`,18,26);
  c.textAlign='right';c.font='800 15px system-ui,sans-serif';c.fillText(`Bonus +${AG.got}`,AG.W-18,26);
  if(AG.mod.hearts!=null){c.textAlign='center';c.font='22px system-ui';c.fillText('❤️'.repeat(Math.max(0,AG.mod.hearts))+'🤍'.repeat(Math.max(0,3-AG.mod.hearts)),AG.W/2,26);}c.restore();}
function agPauseOverlay(c){c.save();c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,AG.W,AG.H);c.fillStyle='#fff';c.font='800 30px system-ui,sans-serif';c.textAlign='center';
  c.fillText('Paused',AG.W/2,AG.H/2-14);c.font='600 18px system-ui,sans-serif';c.fillText('Tap to keep playing',AG.W/2,AG.H/2+20);c.restore();}
function agRound(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
const AG_KEYMAP={a:'ArrowLeft',d:'ArrowRight',w:'ArrowUp',s:'ArrowDown'},AG_GAMEKEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '];
function agKeyDown(e){if(!AG.run||AG.over||!document.getElementById('agCv'))return;const k=AG_KEYMAP[e.key]||e.key;
  if(k==='Escape'||k==='p'){agTogglePause();return;}if(!AG_GAMEKEYS.includes(k))return;e.preventDefault();if(AG.paused){agTogglePause();return;}
  if(!AG.keys[k]){AG.keys[k]=true;if(AG.cd<=0&&AG.mod.key)AG.mod.key(k);}}
function agKeyUp(e){AG.keys[AG_KEYMAP[e.key]||e.key]=false;}
if(typeof document!=='undefined'){document.addEventListener('keydown',agKeyDown);document.addEventListener('keyup',agKeyUp);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&AG.run&&!AG.over&&!AG.paused)agTogglePause();});}
function agBindInput(cv){
  const pos=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*AG.W/(r.width||AG.W),y:(e.clientY-r.top)*AG.H/(r.height||AG.H)};};
  cv.onpointerdown=e=>{e.preventDefault();if(AG.paused){agTogglePause();return;}const p=pos(e);AG.ptr={...p,sx:p.x,sy:p.y,done:false};
    try{cv.setPointerCapture(e.pointerId);}catch(x){}if(AG.cd<=0&&AG.mod.down)AG.mod.down(p);};
  cv.onpointermove=e=>{if(!AG.ptr)return;const p=pos(e),s=AG.ptr;s.x=p.x;s.y=p.y;const dx=s.x-s.sx,dy=s.y-s.sy;
    if(!s.done&&(Math.abs(dx)>34||Math.abs(dy)>34)&&AG.cd<=0&&AG.mod.swipe){s.done=true;AG.mod.swipe(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));}};
  cv.onpointerup=cv.onpointercancel=()=>{const s=AG.ptr;AG.ptr=null;if(!s||s.done||AG.cd>0)return;if(AG.mod.tap)AG.mod.tap({x:s.sx,y:s.sy});};
  cv.oncontextmenu=e=>e.preventDefault();}
function agGrab(n,x,y){const left=Infinity;   // pickups are game points; no coin cap neededAGS.play('coin',0.45);if(x!=null)agBurst(x,y,8,['#FFD166','#FFF3B0'],120,0.4,4);
  if(left<=0){if(x!=null)agFloat(x,y,'Daily coin max','#fff');return;}const g=Math.min(n||1,left);AG.got+=g;if(x!=null)agFloat(x,y,'+'+g);
  const el=document.getElementById('agCoins');if(el)el.textContent=coinStore().bal;}
function agHit(x,y,big){AGS.play(big?'crash':'thud',0.9);AG.shake=big?1:0.6;agBurst(x,y,big?22:12,['#FFD166','#FF8A3D','#fff'],big?260:180,0.5,5,300);agPuff(x,y,big?6:3);
  try{if(navigator.vibrate)navigator.vibrate(big?160:80);}catch(e){}}
function agEnd(){if(AG.over)return;AG.over=true;const id=AG.id,c=coinStore(),k=todayKey(),won=AG.got;c.gameDay[k]=(c.gameDay[k]||0)+won;   // coin pickups score points only: coins to spend come from learning
  const sc=Math.floor(AG.score);ST.gameHi=ST.gameHi||{};const best=ST.gameHi[AG.key]||0,isNew=sc>best&&sc>0;if(isNew)ST.gameHi[AG.key]=sc;save();
  AGS.stop();AGS.jingle(isNew?'win':'lose');
  setTimeout(()=>{if(AG.id!==id||!document.getElementById('agCv'))return;AG.run=false;cancelAnimationFrame(AG.raf);
    gameShellAG(`<div class="game-over"><div class="go-emoji">${isNew?'🏆':agPreview(AG.key)}</div><div class="go-t">${isNew?'New high score!':'Nice run!'}</div>
      <div class="go-score">${sc}</div><div class="go-hi">Best ${Math.max(best,sc)} · Bonus pickups: ${won} (points only — coins to spend come from learning)</div>
      <button class="game-play-btn" onclick="agEnter('${AG.key}')">🔄 Play again (🪙 ${COIN.round})</button>
      <div style="margin-top:14px"><button class="btn btn-sec" style="max-width:220px;margin:0 auto" onclick="agQuit()">Back to Arcade</button></div></div>`);
    if(isNew)confetti(innerWidth/2,innerHeight/3,60);},1100);}
function agQuit(){AG.run=false;AG.id++;cancelAnimationFrame(AG.raf);AGS.stop();agHome();}

// ---- Road Rush ----
const RR={init(){const W=AG.W;this.rx=W*0.14;this.rw=W*0.72;this.lw=this.rw/3;this.cw=this.lw*0.58;this.ch=sprH('car_red_1',this.cw);
    this.lane=1;this.x=this.lx(1);this.tilt=0;this.cars=[];this.items=[];this.wrecks=[];this.deco=[];this.speed=300;this.road=0;this.spawn=0.8;this.cspawn=1;this.ospawn=3;this.hearts=3;this.inv=0;this.spin=0;
    for(let y=-100;y<AG.H+200;y+=110)this.deco.push({side:Math.random()<.5?0:1,y,k:Math.random()<.4?'o_tree_large':'o_tree_small'});},
  lx(l){return this.rx+this.lw*(l+0.5);},py(){return AG.H-this.ch*0.9;},
  key(k){if(k==='ArrowLeft')this.move(-1);if(k==='ArrowRight')this.move(1);},
  tap(p){this.move(p.x<AG.W/2?-1:1);},swipe(d){if(d==='left')this.move(-1);if(d==='right')this.move(1);},
  move(d){if(this.spin>0)return;const l=Math.max(0,Math.min(2,this.lane+d));if(l!==this.lane){this.lane=l;AGS.play('swoosh',0.25);}},
  update(dt){const H=AG.H;this.speed=Math.min(700,300+AG.t*9);AGS.rate(0.95+(this.speed-300)/1000);this.road+=this.speed*dt;AG.score+=this.speed*dt/40;
    const dx=this.lx(this.lane)-this.x;this.x+=dx*Math.min(1,dt*12);this.tilt=Math.max(-0.3,Math.min(0.3,dx/220));
    this.inv=Math.max(0,this.inv-dt);this.spin=Math.max(0,this.spin-dt);
    if((this.spawn-=dt)<=0){this.spawn=Math.max(0.5,1.15-AG.t*0.011);const free=[0,1,2].filter(l=>!this.cars.some(c=>c.l===l&&c.y<this.ch*1.6));
      if(free.length>1){const l=pick(free),mine=carSpr().split('_')[1],cols=['red','blue','green','yellow','black'].filter(x=>x!==mine);
        this.cars.push({l,y:-this.ch,v:0.25+Math.random()*0.3,k:`car_${pick(cols)}_${rng(1,5)}`});}}
    if((this.cspawn-=dt)<=0){this.cspawn=0.8;const l=rng(0,2);if(!this.cars.some(c=>c.l===l&&c.y<60))for(let i=0;i<3;i++)this.items.push({l,y:-30-i*48,k:'coin'});}
    if((this.ospawn-=dt)<=0){this.ospawn=Math.max(1.8,4-AG.t*0.03);const l=rng(0,2);if(!this.cars.some(c=>c.l===l&&c.y<100))this.items.push({l,y:-40,k:pick(['o_cone_straight','o_oil','o_barrel_red','o_tires_white'])});}
    const py=this.py();
    for(const c of this.cars){c.y+=this.speed*c.v*dt;
      if(!this.inv&&Math.abs(c.y-py)<this.ch*0.85&&Math.abs(this.x-this.lx(c.l))<this.cw*0.8){this.crash(this.x,py-this.ch*0.4);
        c.dead=1;this.wrecks.push({x:this.lx(c.l),y:c.y,k:c.k,r:0,vr:(Math.random()<.5?-1:1)*7,vx:(this.lx(c.l)<this.x?-1:1)*140,vy:-this.speed*0.25,t:0});}}
    for(const k of this.items){k.y+=this.speed*dt;if(k.got||k.fly||Math.abs(k.y-py)>this.ch*0.6||Math.abs(this.x-this.lx(k.l))>this.cw*0.75)continue;
      if(k.k==='coin'){k.got=1;agGrab(1,this.lx(k.l),k.y);}
      else if(this.inv)continue;
      else if(k.k==='o_oil'){k.got=1;this.spin=0.9;this.inv=1.2;AGS.play('swoosh',0.7);agFloat(this.x,py-40,'Slippery!','#9AE6FF');agPuff(this.x,py,3);}
      else{this.crash(this.x,py-this.ch*0.4,true);k.fly={vx:(Math.random()-.5)*300,vy:-400,r:0};}}
    for(const k of this.items)if(k.fly){k.fly.vy+=900*dt;k.y+=k.fly.vy*dt;k.fx=(k.fx||0)+k.fly.vx*dt;k.fly.r+=8*dt;}
    for(const w of this.wrecks){w.t+=dt;w.x+=w.vx*dt;w.y+=(w.vy+this.speed)*dt;w.r+=w.vr*dt;w.vr*=Math.pow(0.4,dt);w.vx*=Math.pow(0.3,dt);if(Math.random()<dt*10)agPuff(w.x,w.y,1,0,this.speed*0.5,26);}
    for(const d of this.deco){d.y+=this.speed*dt;if(d.y>H+120){d.y-=H+330;d.side=Math.random()<.5?0:1;d.k=Math.random()<.4?'o_tree_large':'o_tree_small';}}
    this.cars=this.cars.filter(c=>c.y<H+this.ch&&!c.dead);this.items=this.items.filter(k=>k.y<H+80&&!(k.got&&k.k!=='o_oil')&&!(k.k==='o_oil'&&k.got&&k.y>H));this.wrecks=this.wrecks.filter(w=>w.y<H+150&&w.t<3);
    if(this.spin>0&&Math.random()<dt*20)agPuff(this.x,py+this.ch*0.3,1,0,this.speed*0.6,18);},
  crash(x,y,small){this.hearts--;this.inv=1.6;agHit(x,y,!small);agFloat(x,y-20,small?'Bonk!':'CRASH!','#FF8A3D');if(this.hearts<=0)agEnd();},
  draw(c){const W=AG.W,H=AG.H,o=this.road%128;c.fillStyle=agPattern(c,'t_grass');c.save();c.translate(0,o);c.fillRect(0,-128,W,H+128);c.restore();
    for(const d of this.deco){const sz=d.k==='o_tree_large'?this.rx*1.3:this.rx*1.0;spr(c,d.k,d.side?W-this.rx/2:this.rx/2,d.y,sz);}
    c.fillStyle=agPattern(c,'t_asphalt');c.save();c.translate(0,o);c.fillRect(this.rx,-128,this.rw,H+128);c.restore();
    const kh=32,ko=this.road%(kh*2);for(let i=-2;i*kh<H+kh;i++){const y=i*kh+ko;c.fillStyle=(i&1)?'#fff':'#E8562A';c.fillRect(this.rx-8,y,8,kh);c.fillRect(this.rx+this.rw,y,8,kh);}
    c.fillStyle='rgba(255,255,255,.85)';const dl=70,doff=this.road%dl;for(let y=-dl+doff;y<H;y+=dl){c.fillRect(this.rx+this.lw-3,y,6,38);c.fillRect(this.rx+this.lw*2-3,y,6,38);}
    for(const k of this.items){const x=this.lx(k.l)+(k.fx||0);if(k.k==='coin'){const s=Math.abs(Math.cos(AG.t*6+k.y*0.02));spr(c,'i_coinGold',x,k.y,32*Math.max(0.2,s),32);}
      else spr(c,k.k,x,k.y,k.k==='o_oil'?this.lw*0.7:this.lw*0.42,null,k.fly?k.fly.r:0);}
    for(const car of this.cars)spr(c,car.k,this.lx(car.l),car.y,this.cw,null,Math.PI);
    for(const w of this.wrecks)spr(c,w.k,w.x,w.y,this.cw,null,Math.PI+w.r);
    if(!(this.inv&&!this.spin&&Math.floor(AG.t*12)%2))spr(c,carSpr(),this.x,this.py(),this.cw,null,this.spin>0?this.spin*14:this.tilt);}};

// ---- Sky Flyer ----
const FL={init(){this.y=AG.H*0.45;this.v=0;this.cols=[];this.spawn=0.4;this.stars=[];this.hearts=3;this.inv=0;this.started=false;this.bg=0;this.n=0;this.gh=AG.H*0.09;},
  flap(){this.started=true;this.v=-310;AGS.play('flap',0.35);agPuff(AG.W*0.28-30,this.y+10,2,-120,60,16);},tap(){this.flap();},swipe(){this.flap();},key(k){if(k===' '||k==='ArrowUp')this.flap();},
  update(dt){const H=AG.H,W=AG.W,sp=150+Math.min(100,AG.t*2.4);this.bg+=sp*dt;AGS.rate(0.95+(sp-150)/500);this.inv=Math.max(0,this.inv-dt);
    if(!this.started){this.y=H*0.45+Math.sin(AG.t*3)*10;return;}
    this.v=Math.min(520,this.v+800*dt);this.y+=this.v*dt;
    if(this.y<40){this.y=40;this.v=Math.max(0,this.v);}
    const gap=Math.max(H*0.3,H*0.42-AG.t*1.4),floor=H-this.gh;
    if((this.spawn-=dt)<=0){this.spawn=1.75;const top=70+Math.random()*(floor-gap-140);this.n++;this.cols.push({x:W+70,top,gap,passed:false});
      this.stars.push({x:W+70,y:top+gap/2,k:this.n%4===0?'f_starGold':'f_starSilver'});}
    const px=W*0.28,r=20;
    for(const k of this.cols){k.x-=sp*dt;if(!k.passed&&k.x<px){k.passed=true;AG.score+=1;}
      if(!this.inv&&(this.inRock(px,this.y,r,k.x,0,k.top,true)||this.inRock(px,this.y,r,k.x,k.top+k.gap,floor,false)))this.bump(px);}
    for(const s of this.stars){s.x-=sp*dt;if(!s.got&&Math.hypot(s.x-px,s.y-this.y)<36){s.got=1;agGrab(s.k==='f_starGold'?2:1,s.x,s.y);AGS.play('star',0.4);}}
    if(this.y>floor-r){this.y=floor-r;this.v=-380;if(!this.inv)this.bump(px);}
    this.cols=this.cols.filter(k=>k.x>-90);this.stars=this.stars.filter(s=>s.x>-30&&!s.got);
    if(Math.random()<dt*8)agPuff(px-36,this.y+6,1,-sp,0,12);},
  // rocks are spikes: wide at the base, a point at the tip
  inRock(px,py,r,x,y0,y1,down){const len=y1-y0;if(len<=0)return false;const bw=78;
    for(const yy of [py-r*0.6,py,py+r*0.6]){if(yy<y0||yy>y1)continue;const f=down?(y1-yy)/len:(yy-y0)/len,half=bw/2*(1-f)+4;if(Math.abs(px-x)<half+r*0.7)return true;}return false;},
  bump(px){this.hearts--;this.inv=1.5;this.v=-200;agHit(px,this.y,false);agFloat(px,this.y-30,'Bump!','#FF8A3D');if(this.hearts<=0)agEnd();},
  draw(c){const W=AG.W,H=AG.H,bh=H,bw=bh*800/480,off=(this.bg*0.25)%bw;for(let x=-off;x<W;x+=bw-1)spr(c,'sky_bg',x+bw/2,H/2,bw,bh);
    const floor=H-this.gh;for(const k of this.cols){spr(c,'f_rockDown',k.x,k.top/2,96,k.top+6);spr(c,'f_rock',k.x,k.top+k.gap+(floor-k.top-k.gap)/2,96,floor-k.top-k.gap+6);}
    for(const s of this.stars){const b=Math.sin(AG.t*5+s.x*0.05)*4;spr(c,s.k,s.x,s.y+b,s.k==='f_starGold'?40:32);}
    const gw=this.gh*808/71,go=this.bg%gw;for(let x=-go;x<W;x+=gw-1)spr(c,'f_groundGrass',x+gw/2,H-this.gh/2,gw,this.gh);
    const px=W*0.28,fr=1+Math.floor(AG.t*20)%3,col=coinStore().plane||'red';
    if(!(this.inv&&Math.floor(AG.t*12)%2))spr(c,`plane_${col}_${fr}`,px,this.y,74,null,this.started?Math.max(-0.45,Math.min(0.7,this.v/650)):0);
    if(!this.started&&AG.cd<=0){c.save();c.fillStyle='#1B2A4A';c.font='800 24px system-ui';c.textAlign='center';c.fillText('Tap to fly!',W/2,H*0.68);c.restore();}}};

// ---- Jungle Run ----
const JR={init(){this.tile=48;this.gy=AG.H-this.tile*1.6;this.y=0;this.v=0;this.jumps=0;this.slide=0;this.obs=[];this.coins=[];this.spawn=1.4;this.hearts=3;this.inv=0;this.bg=0;this.hurt=0;},
  jump(){if(this.jumps<2){this.v=this.jumps?-560:-660;this.jumps++;this.slide=0;AGS.play('jump',0.4);if(this.jumps===2)agPuff(AG.W*0.22,this.gy+this.y,3,0,60,16);}},
  duck(){if(this.y===0){if(this.slide<=0)AGS.play('swoosh',0.3);this.slide=0.75;}else this.v=Math.max(this.v,600);},
  tap(){this.jump();},swipe(d){if(d==='up')this.jump();if(d==='down')this.duck();},key(k){if(k===' '||k==='ArrowUp')this.jump();if(k==='ArrowDown')this.duck();},
  update(dt){const sp=290+Math.min(260,AG.t*6);this.bg+=sp*dt;AG.score+=sp*dt/50;AGS.rate(0.95+(sp-290)/900);
    this.inv=Math.max(0,this.inv-dt);this.slide=Math.max(0,this.slide-dt);this.hurt=Math.max(0,this.hurt-dt);
    this.v+=1750*dt;this.y=Math.min(0,this.y+this.v*dt);if(this.y===0){this.v=0;this.jumps=0;}
    if((this.spawn-=dt)<=0){this.spawn=Math.max(0.8,1.55-AG.t*0.01)+Math.random()*0.55;const fly=AG.t>6&&Math.random()<0.38;
      this.obs.push({x:AG.W+60,fly,k:fly?pick(['bee','fly','ladybug']):pick(['slimeGreen','snail','saw']),ph:Math.random()*6});
      if(Math.random()<0.65)for(let i=0;i<4;i++)this.coins.push({x:AG.W+170+i*40,y:fly?-34:-96-Math.sin(i/3*Math.PI)*50});}
    const px=AG.W*0.22,ph=this.slide?40:84,top=this.gy+this.y-ph;
    for(const o of this.obs){o.x-=sp*dt*(o.k==='snail'?0.85:1);o.ph+=dt;if(o.hit||this.inv||Math.abs(o.x-px)>34)continue;
      const hit=o.fly?top<this.gy-62:this.gy+this.y>this.gy-40;if(hit){o.hit=1;this.hearts--;this.inv=1.4;this.hurt=0.5;agHit(px,this.gy-50,false);agFloat(px,this.gy-110,'Ouch!','#FF8A3D');if(this.hearts<=0)agEnd();}}
    for(const k of this.coins){k.x-=sp*dt;if(!k.got&&Math.abs(k.x-px)<30&&Math.abs((this.gy+k.y)-(top+ph/2))<52){k.got=1;agGrab(1,k.x,this.gy+k.y);}}
    this.obs=this.obs.filter(o=>o.x>-80);this.coins=this.coins.filter(k=>k.x>-30&&!k.got);},
  draw(c){const W=AG.W,H=AG.H,gy=this.gy,bs=H,off=(this.bg*0.2)%bs;for(let x=-off;x<W;x+=bs-1)spr(c,'run_bg',x+bs/2,H/2,bs,bs);
    const t=this.tile,go=this.bg%t;for(let x=-go;x<W+t;x+=t){spr(c,'g_grassMid',x+t/2,gy+t/2,t+1,t+1);for(let y=gy+t;y<H;y+=t)spr(c,'g_grassCenter',x+t/2,y+t/2,t+1,t+1);}
    for(const o of this.obs){const f=Math.floor(o.ph*6)%2?'_move':'',k='e_'+o.k+(AG_FRAMES['e_'+o.k+f]?f:''),fr=AG_FRAMES[k],h=o.fly?40:(o.k==='saw'?52:44),w=h*fr[2]/fr[3],y=o.fly?gy-82+Math.sin(o.ph*5)*5:gy-h/2+2;
      spr(c,k,o.x,y,w,h,o.k==='saw'?-o.ph*10:0,o.hit?0.4:1,!o.fly);}
    for(const k of this.coins){const s=Math.abs(Math.cos(AG.t*6+k.x*0.02));spr(c,'i_coinGold',k.x,gy+k.y,30*Math.max(0.2,s),30);}
    const ch=coinStore().runner||'player',pose=this.hurt?'hurt':this.slide?'slide':this.y<0?(this.v<0?'jump':'fall'):(Math.floor(AG.t*10)%2?'walk1':'walk2');
    if(!(this.inv&&!this.hurt&&Math.floor(AG.t*12)%2)){const w=66,h=sprH('ch_player_stand',w);spr(c,`ch_${ch}_${pose}`,W*0.22,gy+this.y-h/2+6,w,h);}}};

// ---- Bumper Derby ----
const BD={init(){const W=AG.W,H=AG.H;this.cx=W/2;this.cy=H/2+16;this.R=Math.min(W,H)*0.43;this.time=60;this.hearts=3;this.coins=[];this.cs=1.5;this.lastTick=60;
    this.cars=[{x:this.cx,y:this.cy+this.R*0.45,vx:0,vy:0,a:0,me:true,k:carSpr(),out:0,fall:0}];
    const mine=carSpr().split('_')[1];['blue','green','yellow','black','red'].filter(c=>c!==mine).slice(0,3).forEach((col,i)=>{const a=-Math.PI/2+(i-1)*0.9;
      this.cars.push({x:this.cx+Math.cos(a)*this.R*0.5,y:this.cy+Math.sin(a)*this.R*0.5,vx:0,vy:0,a:a-Math.PI/2,k:`car_${col}_${rng(1,5)}`,out:0,fall:0});});},
  update(dt){this.time-=dt;const sec=Math.ceil(this.time);if(sec<=5&&sec<this.lastTick&&sec>0){this.lastTick=sec;AGS.play('tick',0.6);}
    if(this.time<=0){AG.score+=Math.max(0,this.hearts)*5;return agEnd();}const me=this.cars[0],acc=560;AGS.rate(this.time<15?1.12:1);
    let ax=0,ay=0;if(AG.keys.ArrowLeft)ax-=1;if(AG.keys.ArrowRight)ax+=1;if(AG.keys.ArrowUp)ay-=1;if(AG.keys.ArrowDown)ay+=1;
    if(AG.ptr){const dx=AG.ptr.x-me.x,dy=AG.ptr.y-me.y,d=Math.hypot(dx,dy);if(d>14){ax=dx/d;ay=dy/d;}}
    const al=Math.hypot(ax,ay);if(al>1){ax/=al;ay/=al;}
    if(!me.out){me.vx+=ax*acc*dt;me.vy+=ay*acc*dt;}
    for(const c of this.cars.slice(1)){if(c.out)continue;const others=this.cars.filter(o=>o!==c&&!o.out);
      const score=o=>Math.hypot(o.x-c.x,o.y-c.y)-(o.me?60:0),tg=others.sort((p,q)=>score(p)-score(q))[0];
      if(tg){let dx=tg.x-c.x,dy=tg.y-c.y;if(Math.hypot(c.x-this.cx,c.y-this.cy)>this.R*0.78){dx=this.cx-c.x;dy=this.cy-c.y;}const d=Math.hypot(dx,dy)||1;
        const k=0.6+Math.min(0.3,AG.t*0.006);c.vx+=dx/d*acc*k*dt;c.vy+=dy/d*acc*k*dt;}}
    for(const c of this.cars){if(c.out){c.fall+=dt;if((c.out-=dt)<=0)this.respawn(c);continue;}c.vx*=Math.pow(0.35,dt);c.vy*=Math.pow(0.35,dt);
      const sp=Math.hypot(c.vx,c.vy),mx=310;if(sp>mx){c.vx*=mx/sp;c.vy*=mx/sp;}c.x+=c.vx*dt;c.y+=c.vy*dt;
      if(sp>25){const ta=Math.atan2(c.vy,c.vx)+Math.PI/2,da=((ta-c.a+Math.PI*3)%(Math.PI*2))-Math.PI;c.a+=da*Math.min(1,dt*8);}}
    const r=22;for(let i=0;i<this.cars.length;i++)for(let j=i+1;j<this.cars.length;j++){const a=this.cars[i],b=this.cars[j];if(a.out||b.out)continue;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<r*2&&d>0){const nx=dx/d,ny=dy/d,ov=r*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;
        const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const imp=-1.7*rv/2;a.vx-=imp*nx;a.vy-=imp*ny;b.vx+=imp*nx;b.vy+=imp*ny;a.hit=b;b.hit=a;
          if(Math.abs(rv)>110){AGS.play('bump',Math.min(1,Math.abs(rv)/300));agBurst((a.x+b.x)/2,(a.y+b.y)/2,10,['#FFD166','#fff','#FF8A3D'],200,0.35,4);if(a.me||b.me)AG.shake=0.35;}}}}
    for(const c of this.cars){if(c.out)continue;if(Math.hypot(c.x-this.cx,c.y-this.cy)>this.R+4){c.out=2.2;c.fall=0;AGS.play('swoosh',0.6);
      if(c.me){this.hearts--;AG.shake=0.8;agFloat(c.x,c.y,'Oops!','#FF8A3D');if(this.hearts<=0)return agEnd();}
      else{const mine=c.hit&&c.hit.me,p=mine?10:4;AG.score+=p;agFloat(c.x,c.y,'+'+p,mine?'#7CF29C':'#FFD166');if(mine)AGS.play('star',0.5);}}}
    if((this.cs-=dt)<=0){this.cs=2.4;const a=Math.random()*7,rr=Math.random()*this.R*0.7;this.coins.push({x:this.cx+Math.cos(a)*rr,y:this.cy+Math.sin(a)*rr,t:6});}
    for(const k of this.coins){k.t-=dt;if(!k.got&&!me.out&&Math.hypot(k.x-me.x,k.y-me.y)<34){k.got=1;agGrab(1,k.x,k.y);}}this.coins=this.coins.filter(k=>k.t>0&&!k.got);
    for(const c of this.cars)if(!c.out&&Math.hypot(c.vx,c.vy)>230&&Math.random()<dt*6)agPuff(c.x,c.y,1,-c.vx*0.2,-c.vy*0.2,14);},
  respawn(c){const a=Math.random()*7;c.x=this.cx+Math.cos(a)*this.R*0.3;c.y=this.cy+Math.sin(a)*this.R*0.3;c.vx=c.vy=0;c.out=0;c.fall=0;c.hit=null;agPuff(c.x,c.y,4);AGS.play('pop',0.5);},
  draw(c){const W=AG.W,H=AG.H;c.fillStyle=agPattern(c,'t_grass');c.fillRect(0,0,W,H);
    c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(this.cx+6,this.cy+12,this.R+12,0,7);c.fill();
    const seg=28;for(let i=0;i<seg;i++){c.fillStyle=i%2?'#fff':'#E8562A';c.beginPath();c.moveTo(this.cx,this.cy);c.arc(this.cx,this.cy,this.R+12,i/seg*Math.PI*2,(i+1)/seg*Math.PI*2);c.fill();}
    c.save();c.beginPath();c.arc(this.cx,this.cy,this.R,0,7);c.fillStyle=agPattern(c,'t_asphalt');c.fill();c.clip();
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;c.setLineDash([18,14]);c.beginPath();c.arc(this.cx,this.cy,this.R*0.5,0,7);c.stroke();c.setLineDash([]);c.restore();
    for(const k of this.coins){const s=Math.abs(Math.cos(AG.t*6+k.x));spr(c,'i_coinGold',k.x,k.y,30*Math.max(0.2,s),30,0,k.t<1.5?(Math.floor(k.t*8)%2?0.4:1):1);}
    const cw=40;for(const car of this.cars){if(car.out){const f=Math.max(0,1-car.fall*1.2);if(f>0)spr(c,car.k,car.x,car.y,cw*f,null,car.a+car.fall*6,f);continue;}
      spr(c,car.k,car.x,car.y,cw,null,car.a);
      if(car.me){c.save();c.fillStyle='#fff';c.strokeStyle='#1B2A4A';c.lineWidth=4;c.font='900 13px system-ui';c.textAlign='center';c.strokeText('YOU',car.x,car.y-40);c.fillText('YOU',car.x,car.y-40);c.restore();}}
    c.save();c.fillStyle='rgba(15,23,42,.6)';agRound(c,W/2-46,H-44,92,34,12);c.fill();c.fillStyle=this.time<10?'#FFD166':'#fff';c.font='800 19px system-ui';c.textAlign='center';c.textBaseline='middle';
    c.fillText(`⏱ ${Math.ceil(Math.max(0,this.time))}s`,W/2,H-27);c.restore();}};
const AG_MODS={roadrush:RR,flyer:FL,runner:JR,derby:BD};

// ---- Arcade section + grown-up settings ----
const _rtAG=renderTab;
renderTab=function(){_rtAG.apply(this,arguments);if(ST.tab!=='arcade')return;const c=document.getElementById('tabContent');if(!c)return;agAtlas();
  const head=c.querySelector('.fs-promo')||c.querySelector('.cl-pagehead');const cs=coinStore(),left=playLeftSec();
  const html=`<section class="cl-panel ag-sec"><div class="cl-sh"><h2>🎮 Action games</h2><span class="coin-chip big">🪙 ${cs.bal}</span></div>
    <p class="muted ag-sub">Each round costs ${COIN.round} coins. Earn coins by learning${isFinite(left)?` · ${Math.ceil(left/60)} min of game time left today`:''}.</p>
    <div class="ag-grid">${Object.entries(AGAMES).map(([k,g])=>`<button class="ag-card" style="background:${g.grad}" onclick="agEnter('${k}')"><span class="ag-ic" aria-hidden="true">${agPreview(k)}</span><b>${g.title}</b><small>${g.desc}</small><span class="ag-best">Best ${(ST.gameHi||{})[k]||0}</span></button>`).join('')}</div>
    <button class="btn btn-sec ag-garage" onclick="openGarage()">🚘 Garage — cars, planes and runners</button></section>`;
  if(head)head.insertAdjacentHTML('afterend',html);else c.insertAdjacentHTML('afterbegin',html);};
const _rrAG=renderReport;
renderReport=function(){_rrAG.apply(this,arguments);const tf=document.querySelector('.report .tf-card');if(!tf)return;const cs=coinStore();
  const mins=Math.round(playSecToday()/60);
  const body=!THINK_UNLOCK?`<p class="muted">Today: ${mins} min of action games · ${cs.bal} coins. Unlock above to change the daily limit.</p>`
    :`<p class="muted">Today: ${mins} min played · ${cs.bal} coins. Limit for action games each day:</p><div class="tf-opts" role="radiogroup" aria-label="Daily game time">${[[15,'15 minutes'],[30,'30 minutes'],[45,'45 minutes'],[60,'1 hour'],[0,'No limit']].map(([v,t])=>`<button role="radio" aria-checked="${cs.limit===v}" class="tf-opt${cs.limit===v?' on':''}" onclick="coinStore().limit=${v};coinStore().limitSet=1;save();renderReport()">${t}</button>`).join('')}</div>`;
  tf.insertAdjacentHTML('afterend',`<div class="rep-box tf-card ag-limit"><h2>🎮 Game time</h2>${body}</div>`);};
