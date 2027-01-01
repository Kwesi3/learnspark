// ═══════════════════════════════════════════════════════════════
// SPARK QUEST — a Prodigy-style adventure. Travel through five lands, battle monsters by casting
// spells, and every spell is a question from the child's own grade: Fire = math, Water = reading,
// Leaf = science, Thunder = history/social studies, Star = writing. Monsters have a weakness, so
// kids mix subjects. Win battles to level up, earn coins and collect animal pets.
// It's learning, so it's free to play, earns coins, and doesn't count toward the game-time limit.
// Art: Kenney (kenney.nl), CC0. Questions: makeQ() — the same banks as practice, picked toward weaker skills.
// ═══════════════════════════════════════════════════════════════
const QZ=[
  {k:'meadow',n:'Sunny Meadow',mons:['slimeGreen','snail','ladybug','wormGreen'],boss:'slimeBlue',bossN:'King Bloop',pet:'rabbit'},
  {k:'woods',n:'Mushroom Woods',mons:['frog','mouse','bee','wormPink'],boss:'slimePurple',bossN:'Grape Goo',pet:'owl'},
  {k:'desert',n:'Cactus Desert',mons:['snail','fly','mouse','saw'],boss:'slimeBlock',bossN:'Block Boss',pet:'giraffe'},
  {k:'coast',n:'Frosty Shore',mons:['fishBlue','fishGreen','fishPink','barnacle'],boss:'barnacle',bossN:'Captain Chomp',pet:'penguin'},
  {k:'castle',n:'Moonlight Woods',mons:['bee','fly','slimeBlock','saw'],boss:'slimePurple',bossN:'Shadow Slime',pet:'narwhal'}];
const QMON={slimeGreen:'Bloop',slimeBlue:'Blue Bloop',slimePurple:'Grape',slimeBlock:'Cubey',snail:'Shelly',ladybug:'Dotty',wormGreen:'Wiggles',wormPink:'Noodle',
  frog:'Croaky',mouse:'Squeak',bee:'Buzz',fly:'Zippy',saw:'Spinner',fishBlue:'Splash',fishGreen:'Bubbles',fishPink:'Coral',barnacle:'Chomper'};
const QSPELLS=[{s:'math',n:'Fire Bolt',ic:'🔥',col:'#FF7A2F',fx:'fx_flame_02'},{s:'read',n:'Water Splash',ic:'💧',col:'#3BA7FF',fx:'fx_twirl_02'},
  {s:'sci',n:'Leaf Storm',ic:'🌿',col:'#3DDC6A',fx:'fx_magic_02'},{s:'hist',n:'Thunder',ic:'⚡',col:'#FFD60A',fx:'fx_spark_04'},{s:'write',n:'Star Burst',ic:'✨',col:'#C77DFF',fx:'fx_star_06'}];
const QPETS=['rabbit','owl','giraffe','penguin','narwhal','panda','monkey','chick','frog','duck','pig','elephant','bear','parrot','hippo','dog'];
const QPET_N={rabbit:'Bun',owl:'Hoot',giraffe:'Stretch',penguin:'Waddles',narwhal:'Sparkle',panda:'Bamboo',monkey:'Cheeky',chick:'Peep',frog:'Hopper',duck:'Quackers',pig:'Truffle',elephant:'Peanut',bear:'Honey',parrot:'Polly',hippo:'Bubbles',dog:'Biscuit'};
function questStore(){const x=ST.extras||(ST.extras={});
  if(!x.quest)x.quest={lvl:1,xp:0,cleared:{},pets:[],pet:null,stats:{},wins:0,answered:0,right:0};return x.quest;}
function qNeed(l){return 40+l*20;}
function qMaxHP(){return 40+questStore().lvl*10;}
function qSpellsHere(){return QSPELLS.filter(sp=>skillsFor(sp.s).length);}
function qWeak(m){let h=0;for(const ch of m)h=(h*31+ch.charCodeAt(0))>>>0;const sp=qSpellsHere();return sp[h%sp.length].s;}
function qZoneOpen(i){return i===0||(questStore().cleared[QZ[i-1].k]||0)>=5;}

// ---- art ----
const QAT={img:null,ok:false,tint:{}};
function qAtlas(){if(!QAT.img&&typeof Image!=='undefined'){const i=new Image();i.onload=()=>{QAT.ok=true;};i.src=asset('games/quest/atlas.webp');QAT.img=i;}return QAT;}
function qspr(c,k,x,y,w,h,rot,alpha,flip){const f=QUEST_FRAMES[k];if(!f||!QAT.ok)return;if(h==null)h=w*f[3]/f[2];
  c.save();c.translate(x,y);if(rot)c.rotate(rot);if(flip)c.scale(-1,1);if(alpha!=null)c.globalAlpha=alpha;c.drawImage(QAT.img,f[0],f[1],f[2],f[3],-w/2,-h/2,w,h);c.restore();}
function qTinted(k,col){const id=k+col;if(QAT.tint[id])return QAT.tint[id];const f=QUEST_FRAMES[k];if(!f||!QAT.ok)return null;
  const cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const x=cv.getContext('2d');if(!x)return null;
  x.drawImage(QAT.img,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.globalAlpha=1;x.fillRect(0,0,f[2],f[3]);return (QAT.tint[id]=cv);}
function qfx(c,k,col,x,y,w,rot,alpha,glow){const t=qTinted(k,col);if(!t)return;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.globalAlpha=alpha==null?1:alpha;
  c.drawImage(t,-w/2,-w/2,w,w);c.drawImage(t,-w/2,-w/2,w,w);if(glow){const g=qTinted(k,'#FFFFFF');if(g){c.globalCompositeOperation='lighter';c.drawImage(g,-w/4,-w/4,w/2,w/2);}}c.restore();}
function qPic(k,bw,bh,cls){const f=QUEST_FRAMES[k];if(!f)return '';const s=Math.min(bw/f[2],bh/f[3]);
  return `<span class="gar-spr ${cls||''}" style="width:${(f[2]*s).toFixed(1)}px;height:${(f[3]*s).toFixed(1)}px;background-image:url('${asset('games/quest/atlas.webp')}');background-size:${(QUEST_ATLAS_W*s).toFixed(1)}px auto;background-position:-${(f[0]*s).toFixed(1)}px -${(f[1]*s).toFixed(1)}px"></span>`;}
function qHero(){const r=coinStore().runner;return ['player','female','adventurer','soldier'].includes(r)?r:'player';}

// ---- map ----
function questShell(inner,title){const q=questStore(),need=qNeed(q.lvl);AG.run=false;
  app.innerHTML=`<div id="game" class="screen active ag-screen qs-screen"><div class="game-top ag-top">
    <button class="tb-back" style="background:rgba(255,255,255,.15);color:#fff" onclick="questBack()" aria-label="Back">←</button>
    <div class="game-t">${title||'Spark Quest'}</div>
    <button class="snd-btn" onclick="agToggleMusic(this)" aria-label="Music ${coinStore().music?'on':'off'}">${coinStore().music?'🎵':'<s>🎵</s>'}</button>
    <div class="qs-lvl" title="Level ${q.lvl}">Lv ${q.lvl}<span class="qs-xp"><i style="width:${Math.min(100,q.xp/need*100)}%"></i></span></div>
    <div class="coin-chip">🪙 <span id="agCoins">${coinStore().bal}</span></div></div><div class="qs-body">${inner}</div></div>`;}
let QS_VIEW='map';
function questBack(){AGS.stop();QB.run=false;if(QS_VIEW==='battle'||QS_VIEW==='pets')return openQuest();agHome();}
function openQuest(){qAtlas();AGS.load();QS_VIEW='map';QB.run=false;const q=questStore();
  if(!AGS.playing())AGS.music(AG_SONGS.quest);
  const pet=q.pet?`${qPic('p_'+q.pet,34,34)} ${QPET_N[q.pet]}`:'No pet yet';
  questShell(`<div class="qs-hero">${qPic('h_'+qHero()+'_cheer1',64,88)}<div><b>Your hero · Level ${q.lvl}</b>
      <small>${q.xp} / ${qNeed(q.lvl)} XP to the next level · ${qMaxHP()} health</small>
      <small class="qs-pet">Pet: ${pet}</small></div>
      <button class="btn btn-sec qs-petbtn" onclick="openPets()">🐾 Pets ${q.pets.length}/${QPETS.length}</button></div>
    <p class="qs-tip">Every spell is a question from <b>your grade</b>: ${qSpellsHere().map(sp=>`${sp.ic} ${SUBJ[sp.s]?SUBJ[sp.s].label:sp.s}`).join(' · ')}. Use a monster’s weakness for double damage!</p>
    ${QZ.map((z,i)=>{const open=qZoneOpen(i),done=q.cleared[z.k]||0;
      return `<section class="qs-zone${open?'':' locked'}"><div class="qs-zbg">${qPic('bg_'+z.k,640,640,'qs-zimg')}</div>
        <div class="qs-zhead"><b>${i+1}. ${z.n}</b><span>${open?`${Math.min(done,5)}/5 cleared`:`🔒 Beat ${QZ[i-1].bossN} to unlock`}</span></div>
        <div class="qs-nodes">${[0,1,2,3,4].map(n=>{const boss=n===4,m=boss?z.boss:z.mons[n],can=open&&n<=done,won=n<done;
          return `<button class="qs-node${boss?' boss':''}${won?' won':''}${can&&!won?' next':''}" ${can?`onclick="questBattle(${i},${n})"`:'disabled'}
            aria-label="${boss?z.bossN+' (boss)':QMON[m]}${won?', beaten':can?', ready to battle':', locked'}">${qPic('m_'+m,boss?54:40,boss?54:40)}${won?'<i>✓</i>':''}</button>`;}).join('<span class="qs-path"></span>')}</div></section>`;}).join('')}`);}
function openPets(){QS_VIEW='pets';const q=questStore();
  questShell(`<h2 class="qs-h">Your pets</h2><p class="qs-tip">Pets fight beside you and add an extra hit every few correct answers. Beat each land’s boss for a special pet, and watch for eggs after battles!</p>
    <div class="qs-pets">${QPETS.map(p=>{const own=q.pets.includes(p),on=q.pet===p;
      return `<button class="qs-petc${on?' on':''}${own?'':' unk'}" ${own?`onclick="questStore().pet='${p}';save();openPets()"`:'disabled'} aria-label="${own?QPET_N[p]+(on?', with you':''):'Not found yet'}">
        ${qPic('p_'+p,64,64)}<b>${own?QPET_N[p]:'???'}</b><small>${on?'✓ With you':own?'Tap to bring':'Not found yet'}</small></button>`;}).join('')}</div>`,'Pets');}

// ---- battle ----
const QB={run:false,raf:0,last:0,t:0,cv:null,cx:null,W:0,H:0,hero:{},mon:{},shots:[],sparks:[],nums:[],busy:false};
function questBattle(zi,ni){cancelAnimationFrame(QB.raf);const z=QZ[zi],boss=ni===4,m=boss?z.boss:z.mons[ni],q=questStore();QS_VIEW='battle';
  const hp=boss?90+zi*35:30+zi*14+ni*5;
  Object.assign(QB,{zi,ni,boss,m,name:boss?z.bossN:QMON[m],weak:qWeak(m+zi),mhp:hp,mmax:hp,hhp:qMaxHP(),hmax:qMaxHP(),streak:0,rights:0,bid:(QB.bid||0)+1,won:false,answered:false,levelUp:false,
    shots:[],sparks:[],nums:[],busy:false,t:0,hero:{pose:'stand',pt:0,shake:0},mon:{off:0,shake:0,hit:0,dead:0,alpha:1},q:null});
  AGS.music(boss?AG_SONGS.boss:AG_SONGS.quest);
  questShell(`<div class="qb-wrap"><canvas id="qbCv" class="qb-cv" role="img" aria-label="Battle: your hero against ${QB.name}"></canvas>
    <div class="qb-panel" id="qbPanel" aria-live="polite"></div></div>`,z.n);
  const cv=QB.cv=document.getElementById('qbCv'),W=Math.min(640,(document.querySelector('.qb-wrap')||{}).clientWidth||360),H=Math.round(Math.min(360,Math.max(240,W*0.72))),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';QB.W=W;QB.H=H;QB.cx=null;try{QB.cx=cv.getContext('2d');}catch(e){}if(QB.cx)QB.cx.setTransform(dpr,0,0,dpr,0,0);
  QB.run=true;QB.last=0;if(QB.cx)QB.raf=requestAnimationFrame(qbLoop);
  qbSay(`${boss?'👑 Boss battle! ':''}A wild <b>${QB.name}</b> appears!`,()=>qbSpells());}
function qbSay(html,next){const p=document.getElementById('qbPanel');if(!p)return;p.innerHTML=`<div class="qb-say">${html}</div><button class="game-play-btn qb-go" id="qbNext">${next?'Next ▸':'OK'}</button>`;
  document.getElementById('qbNext').onclick=()=>{FX.click();next&&next();};}
function qbSpells(){const p=document.getElementById('qbPanel');if(!p)return;QB.busy=false;const sp=qSpellsHere();
  p.innerHTML=`<div class="qb-ask">Choose a spell! <span class="qb-weak">${QB.name} is weak to ${QSPELLS.find(s=>s.s===QB.weak).ic} ${QSPELLS.find(s=>s.s===QB.weak).n}</span></div>
    <div class="qb-spells">${sp.map(s=>`<button class="qb-spell${s.s===QB.weak?' weak':''}" style="--sc:${s.col}" onclick="qbCast('${s.s}')"><span>${s.ic}</span><b>${s.n}</b><small>${SUBJ[s.s]?SUBJ[s.s].label:s.s}</small></button>`).join('')}</div>`;}
// pick a skill, leaning toward the ones the child finds harder
function qbPickSkill(subj){const sk=skillsFor(subj).slice();if(!sk.length)return null;sk.sort((a,b)=>scoreOf(subj,a.code)-scoreOf(subj,b.code));
  return Math.random()<0.65?pick(sk.slice(0,Math.max(1,Math.ceil(sk.length/2)))):pick(sk);}
function qbQuestion(subj){for(let i=0;i<12;i++){const s=qbPickSkill(subj);if(!s)break;let q=null;try{q=makeQ(s.gen);}catch(e){}if(q&&q.type==='mc'&&q.opts&&q.opts.length){q._subj=subj;q._code=s.code;q._t=Date.now();return q;}}
  const f=arcadeFact(),o=shuf([...new Set([f.ans,f.ans+1,f.ans+2,f.ans-1,f.ans+10])].slice(0,4));return {type:'mc',badge:'Math',question:`${f.text} = ?`,opts:o,answer:f.ans,explanation:''};}
function qbCast(subj){if(QB.busy)return;QB.busy=true;FX.click();const q=QB.q=qbQuestion(subj);QB.subj=subj;const sp=QSPELLS.find(s=>s.s===subj);
  const p=document.getElementById('qbPanel');
  p.innerHTML=`<div class="qb-q"><div class="qb-qh"><span class="q-badge" style="background:${sp.col}22;color:#1B2A4A">${sp.ic} ${sp.n} · ${q.badge||''}</span>${QB.streak>=2?`<span class="qb-combo">🔥 ${QB.streak} in a row</span>`:''}${voiceOK()?`<button class="speak-mini" onclick="qbSpeak()" aria-label="Read the question aloud">${ic('speaker')}</button>`:''}</div>
    ${q.passage?`<div class="passage">${q.passage}</div>`:''}<div class="q-text">${String(q.question).replace(/\n/g,'<br>')}</div>
    <div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}" onclick="qbAnswer(${i})"><span class="opt-l">${'ABCDEF'[i]}</span>${o}</button>`).join('')}</div></div>`;
  if(gradeContent()<=2)qbSpeak();}
function qbSpeak(){const q=QB.q;if(!q)return;let t=plain(q.question);if(q.opts)t+='. '+q.opts.map((o,i)=>'ABCDEF'[i]+': '+plain(o)).join('. ');speak(t);}
function qbAnswer(i){const q=QB.q;if(!q||QB.answered)return;QB.answered=true;const ok=String(q.opts[i])===String(q.answer),st=questStore();
  document.querySelectorAll('#qbPanel .opt').forEach(b=>{b.disabled=true;const bi=+b.dataset.i;if(String(q.opts[bi])===String(q.answer))b.classList.add('correct');else if(bi===i&&!ok)b.classList.add('wrong');});
  st.answered++;const s=st.stats[QB.subj]||(st.stats[QB.subj]=[0,0]);s[1]++;questCredit(q,ok);
  if(ok){st.right++;s[0]++;QB.streak++;QB.rights++;coinStore().bal++;save();const el=document.getElementById('agCoins');if(el)el.textContent=coinStore().bal;
    AGS.play('star',0.5);const weak=QB.subj===QB.weak,base=10+st.lvl*2+(QB.streak>=3?4:0),dmg=Math.round(base*(weak?2:1)*(QB.boss?0.9:1));qbGainXP(5);
    setTimeout(()=>{QB.answered=false;qbShoot(QB.subj,dmg,weak);},450);}
  else{QB.streak=0;AGS.play('thud',0.6);
    setTimeout(()=>{QB.answered=false;const p=document.getElementById('qbPanel');if(!p)return;
      p.insertAdjacentHTML('beforeend',`<div class="qb-learn"><b>The answer is ${q.answer}.</b>${q.explanation?` ${q.explanation}`:''}</div><button class="game-play-btn qb-go" id="qbNext">Got it ▸</button>`);
      document.getElementById('qbNext').onclick=()=>{FX.click();qbMonsterAttack();};},500);}}
function qbHeroX(){return QB.W*0.22;}function qbMonX(){return QB.W*0.74;}function qbGround(){return QB.H*0.86;}
function qbShoot(subj,dmg,weak){const sp=QSPELLS.find(s=>s.s===subj);QB.hero.pose='action1';QB.hero.pt=0.7;AGS.play('swoosh',0.6);
  document.getElementById('qbPanel').innerHTML=`<div class="qb-say">${sp.ic} ${sp.n}!${weak?' <b>Super effective!</b>':''}</div>`;
  qbFire({x:qbHeroX()+30,y:qbGround()-60,tx:qbMonX(),ty:qbGround()-45,t:0,dur:0.55,sp,dmg,weak});
  const st=questStore();if(st.pet&&QB.rights%3===0)setTimeout(()=>qbFire({x:qbHeroX()-30,y:qbGround()-30,tx:qbMonX(),ty:qbGround()-40,t:0,dur:0.5,sp:{col:'#FFFFFF',fx:'fx_star_06'},dmg:6+st.lvl,pet:true}),350);}
// the hit lands on a timer, so battles work even when the animation isn't drawing
function qbFire(s){const id=QB.bid;QB.shots.push(s);setTimeout(()=>{if(QB.bid!==id||!QB.run)return;s.done=true;qbHit(s);},s.dur*1000);}
function qbHit(s){QB.mhp=Math.max(0,QB.mhp-s.dmg);QB.mon.hit=0.35;QB.mon.shake=0.5;AGS.play(s.weak?'crash':'bump',0.7);
  for(let i=0;i<(s.weak?28:18);i++){const a=Math.random()*7,v=60+Math.random()*200;QB.sparks.push({x:s.tx,y:s.ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:0.6,ml:0.6,col:s.sp.col,fx:s.sp.fx,sz:18+Math.random()*22,r:Math.random()*6});}
  QB.nums.push({x:s.tx,y:s.ty-40,t:0,txt:(s.pet?'🐾 ':'')+'-'+s.dmg,col:s.weak?'#FFD60A':'#fff'});
  if(QB.mhp<=0&&!QB.won){QB.won=true;QB.mon.dead=0.01;setTimeout(qbWin,1300);}
  else if(!s.pet)setTimeout(()=>{if(!QB.won)qbSpells();},700);}
function qbMonsterAttack(){if(!QB.run)return;const z=QB.zi,dmg=7+z*3+(QB.boss?4:0);QB.mon.lunge=0.6;AGS.play('swoosh',0.5);
  document.getElementById('qbPanel').innerHTML=`<div class="qb-say">${QB.name} attacks!</div>`;
  setTimeout(()=>{QB.hhp=Math.max(0,QB.hhp-dmg);QB.hero.pose='hurt';QB.hero.pt=0.6;QB.hero.shake=0.5;AGS.play('thud',0.8);
    QB.nums.push({x:qbHeroX(),y:qbGround()-100,t:0,txt:'-'+dmg,col:'#FF6B6B'});
    if(QB.hhp<=0)setTimeout(qbLose,900);else setTimeout(qbSpells,700);},330);}
function qbGainXP(n){const q=questStore();q.xp+=n;let up=false;while(q.xp>=qNeed(q.lvl)){q.xp-=qNeed(q.lvl);q.lvl++;up=true;}save();
  if(up){QB.levelUp=true;}return up;}
function qbWin(){if(!QB.run)return;const q=questStore(),z=QZ[QB.zi],first=(q.cleared[z.k]||0)===QB.ni;q.wins++;
  if(first)q.cleared[z.k]=QB.ni+1;const coins=QB.boss?(first?15:6):3;coinAdd(coins,QB.boss?'Spark Quest boss defeated':'Spark Quest battle won');const el=document.getElementById('agCoins');if(el)el.textContent=coinStore().bal;
  QB.levelUp=false;qbGainXP(QB.boss?50:15);let pet=null;
  if(QB.boss&&!q.pets.includes(z.pet))pet=z.pet;else if(Math.random()<0.22){const left=QPETS.filter(p=>!q.pets.includes(p)&&!QZ.some(zz=>zz.pet===p));if(left.length)pet=pick(left);}
  if(pet){q.pets.push(pet);if(!q.pet)q.pet=pet;}save();AGS.stop();AGS.jingle('win');QB.hero.pose='cheer1';QB.hero.pt=99;
  const p=document.getElementById('qbPanel');if(!p)return;
  p.innerHTML=`<div class="qb-result"><div class="qb-rt">🎉 You beat ${QB.name}!</div>
    <div class="qb-rw">+${QB.boss?50:15} XP · 🪙 +${coins} coins${QB.levelUp?` · <b>⭐ Level up! You’re level ${q.lvl}</b>`:''}</div>
    ${pet?`<div class="qb-egg">${qPic('p_'+pet,72,72,'qb-pop')}<div><b>${QB.boss?'A new friend!':'You found an egg… it hatched!'}</b><br>${QPET_N[pet]} the ${pet} joins your team.</div></div>`:''}
    ${QB.boss&&first&&QB.zi<QZ.length-1?`<div class="qb-unlock">🗺️ ${QZ[QB.zi+1].n} is now open!</div>`:''}
    ${QB.boss&&first&&QB.zi===QZ.length-1?`<div class="qb-unlock">🏆 You saved all five lands! Keep battling to level up and find every pet.</div>`:''}
    <button class="game-play-btn" onclick="openQuest()">🗺️ Back to the map</button></div>`;
  if(QB.boss||pet)confetti(innerWidth/2,innerHeight/3,70);}
function qbLose(){if(!QB.run)return;AGS.stop();AGS.jingle('lose');const p=document.getElementById('qbPanel');if(!p)return;
  p.innerHTML=`<div class="qb-result"><div class="qb-rt">😴 You need a rest!</div><div class="qb-rw">${QB.name} still has ${QB.mhp} health. Every battle makes you stronger — try again!</div>
    <button class="game-play-btn" onclick="questBattle(${QB.zi},${QB.ni})">⚔️ Try again</button><div style="margin-top:10px"><button class="btn btn-sec" style="max-width:220px;margin:0 auto" onclick="openQuest()">Back to the map</button></div></div>`;}
function qbLoop(ts){if(!QB.run||!document.getElementById('qbCv'))return;const dt=QB.last?Math.min(0.05,(ts-QB.last)/1000):0;QB.last=ts;QB.t+=dt;
  const c=QB.cx,W=QB.W,H=QB.H,gy=qbGround(),h=QB.hero,m=QB.mon;
  if(QAT.ok){const f=QUEST_FRAMES['bg_'+QZ[QB.zi].k],s=Math.max(W/f[2],H/f[3]);c.drawImage(QAT.img,f[0],f[1],f[2],f[3],(W-f[2]*s)/2,H-f[3]*s+H*0.18,f[2]*s,f[3]*s);}
  else{c.fillStyle='#BDEBFF';c.fillRect(0,0,W,H);}
  c.fillStyle='rgba(0,0,0,.18)';[[qbHeroX(),62],[qbMonX(),QB.boss?120:84]].forEach(([x,w])=>{c.beginPath();c.ellipse(x,gy+4,w/2,9,0,0,7);c.fill();});
  // hero
  h.pt-=dt;if(h.pt<=0&&h.pose!=='stand'&&h.pose!=='cheer1')h.pose='stand';h.shake=Math.max(0,h.shake-dt);
  const hk=`h_${qHero()}_${h.pose==='stand'?(Math.floor(QB.t*1.5)%2?'stand':'idle'):h.pose==='cheer1'?(Math.floor(QB.t*4)%2?'cheer1':'cheer2'):h.pose}`;
  c.save();c.shadowColor='rgba(15,23,42,.55)';c.shadowBlur=8;c.shadowOffsetY=2;const hw=Math.min(84,W*0.16),hh=hw*110/80;qspr(c,hk,qbHeroX()+(h.shake?(Math.random()-.5)*10:0),gy-hh/2+2,hw,hh);
  const st=questStore();if(st.pet){const pw=hw*0.62;qspr(c,'p_'+st.pet,qbHeroX()-hw*0.75,gy-pw/2-4-Math.abs(Math.sin(QB.t*3))*8,pw);}
  // monster
  m.hit=Math.max(0,m.hit-dt);m.shake=Math.max(0,m.shake-dt);if(m.lunge>0)m.lunge=Math.max(0,m.lunge-dt);
  if(m.dead){m.dead+=dt;m.alpha=Math.max(0,1-m.dead*1.1);}
  const mw=QB.boss?Math.min(150,W*0.28):Math.min(96,W*0.19),fk='m_'+QB.m+(m.dead&&QUEST_FRAMES['m_'+QB.m+'_dead']?'_dead':m.hit&&QUEST_FRAMES['m_'+QB.m+'_hit']?'_hit':(Math.floor(QB.t*3)%2&&QUEST_FRAMES['m_'+QB.m+'_move']?'_move':''));
  const fr=QUEST_FRAMES[fk],mh=fr?mw*fr[3]/fr[2]:mw,lx=m.lunge>0?-Math.sin((0.6-m.lunge)/0.6*Math.PI)*W*0.3:0,fly=['bee','fly','fishBlue','fishGreen','fishPink'].includes(QB.m);
  const my=(fly?gy-mh/2-30+Math.sin(QB.t*3)*8:gy-mh/2+2)+(m.dead?m.dead*30:0);
  qspr(c,fk,qbMonX()+lx+(m.shake?(Math.random()-.5)*12:0),my,mw,mh,QB.m==='saw'?-QB.t*4:0,m.alpha,true);
  c.restore();
  if(QB.boss&&!m.dead){c.font=`${Math.round(mw*0.3)}px system-ui`;c.textAlign='center';c.fillText('👑',qbMonX()+lx,my-mh/2-4);}
  // spells in flight
  for(const s of QB.shots){s.t+=dt;const k=Math.min(1,s.t/s.dur),x=s.x+(s.tx-s.x)*k,y=s.y+(s.ty-s.y)*k-Math.sin(k*Math.PI)*50;
    for(let i=3;i>=0;i--)qfx(c,s.sp.fx,s.sp.col,x-(i*12)*(s.tx>s.x?1:-1),y+i*2,52-i*9,QB.t*8+i,1-i*0.2,i===0);
    }
  QB.shots=QB.shots.filter(s=>!s.done);
  for(const p of QB.sparks){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt;qfx(c,p.fx,p.col,p.x,p.y,p.sz,p.r+QB.t*3,Math.max(0,p.l/p.ml));}
  QB.sparks=QB.sparks.filter(p=>p.l>0);
  for(const n of QB.nums){n.t+=dt;c.save();c.globalAlpha=Math.max(0,1-n.t/1.1);c.font='900 26px system-ui,sans-serif';c.textAlign='center';c.lineWidth=5;c.lineJoin='round';c.strokeStyle='#1B2A4A';c.fillStyle=n.col;
    c.strokeText(n.txt,n.x,n.y-n.t*40);c.fillText(n.txt,n.x,n.y-n.t*40);c.restore();}
  QB.nums=QB.nums.filter(n=>n.t<1.1);
  // health bars
  qbBar(c,10,10,W*0.42,`You · Lv ${st.lvl}`,QB.hhp,QB.hmax,'#34D399');qbBar(c,W-10-W*0.42,10,W*0.42,QB.name,QB.mhp,QB.mmax,'#F87171',true);
  QB.raf=requestAnimationFrame(qbLoop);}
function qbBar(c,x,y,w,label,v,max,col,right){c.save();c.fillStyle='rgba(15,23,42,.6)';agRound(c,x,y,w,40,10);c.fill();c.fillStyle='#fff';c.font='800 13px system-ui,sans-serif';
  c.textAlign=right?'right':'left';c.fillText(label,right?x+w-8:x+8,y+15);c.textAlign=right?'left':'right';c.fillText(`${v}/${max}`,right?x+8:x+w-8,y+15);
  c.fillStyle='rgba(255,255,255,.2)';agRound(c,x+8,y+22,w-16,10,5);c.fill();c.fillStyle=col;agRound(c,x+8,y+22,Math.max(0,(w-16)*v/max),10,5);c.fill();c.restore();}
AG_SONGS.quest={bpm:112,key:50,lead:'square',pad:true,prog:[[0,'M'],[9,'m'],[5,'M'],[7,'M']],form:['A','A','B','A'],bass:['r','.','f','.','o','.','f','.'],
  A:'0 . 2 . 3 - 2 . 4 . 3 . 2 - - .',B:'3 . 4 . 5 - 4 3 2 . 3 . 1 - - .',drums:{k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}};
AG_SONGS.boss={bpm:148,key:45,lead:'square',prog:[[0,'m'],[8,'M'],[3,'M'],[10,'M']],form:['A','B'],bass:['r','r','o','r','r','r','o','r'],
  A:'3 . 3 2 3 . 5 . 4 . 3 . 2 . 3 .',B:'5 - 4 - 3 - 2 - 3 . 4 . 5 - - .',drums:{k:'x..x..x.x..x..x.',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx'}};

// Battle answers count like practice: the skill's progress bar, the daily goal, and the review list for misses.
function questCredit(q,ok){if(!q||!q._code)return;try{const sec=Math.min(120,(Date.now()-(q._t||Date.now()))/1000),subj=q._subj,code=q._code;
  ST.totalQ++;if(ok)ST.totalC++;const d=dayRec(),before=d.q;d.q++;if(ok)d.c++;d.sec+=sec;ST.subjectN[subj]=(ST.subjectN[subj]||0)+1;
  const r=ensureSkill(subj,code),was=r.score;r.n++;if(ok)r.c++;r.sec+=sec;r.last=Date.now();
  r.score=ok?Math.min(100,r.score+smartGain(r.score)):Math.max(0,r.score-smartLoss(r.score));r.best=Math.max(r.best,r.score);
  if(r.score>=90){const dk=todayKey();r.d90=r.d90||[];if(!r.d90.includes(dk)){r.d90.push(dk);if(r.d90.length>4)r.d90.shift();}}
  if(!r.mastered&&r.d90&&r.d90.length>=2){r.mastered=Date.now();const sk=skillsFor(subj).find(x=>x.code===code);toast('🏅','Skill mastered!',sk?sk.title||sk.name||code:code);}
  ST.strandN[subj+'_'+code]=(ST.strandN[subj+'_'+code]||0)+1;if(!ok)rememberMiss(q,subj,code);if(ok)ST.xp+=5;
  if(before<ST.dailyGoal&&d.q>=ST.dailyGoal)toast('🎯','Daily goal reached!',`${ST.dailyGoal} questions today`);checkAch();save();}catch(e){}}

// ---- Arcade banner + parent report ----
const _rtQS=renderTab;
renderTab=function(){_rtQS.apply(this,arguments);if(ST.tab!=='arcade')return;const c=document.getElementById('tabContent');if(!c)return;qAtlas();
  const head=c.querySelector('.fs-promo')||c.querySelector('.cl-pagehead');const q=questStore();
  const html=`<button class="cl-panel qs-banner" onclick="openQuest()"><span class="qs-bpics" aria-hidden="true">${qPic('h_'+qHero()+'_action1',58,80)}${qPic('m_slimeBlue',62,50)}</span>
    <span class="qs-btxt"><b>🧙 Spark Quest</b><small>Battle monsters with spells — every spell is a question from your grade. Collect pets and level up!</small>
    <span class="qs-bstat">Level ${q.lvl} · ${q.pets.length} pets · free to play, earns coins</span></span><span class="qs-bgo">Play ▸</span></button>`;
  if(head)head.insertAdjacentHTML('afterend',html);else c.insertAdjacentHTML('afterbegin',html);};
const _rrQS=renderReport;
renderReport=function(){_rrQS.apply(this,arguments);const after=document.querySelector('.report .ag-limit')||document.querySelector('.report .tf-card');if(!after)return;const q=questStore();if(!q.answered)return;
  const rows=QSPELLS.filter(sp=>q.stats[sp.s]).map(sp=>{const [r,t]=q.stats[sp.s];return `<li>${sp.ic} ${SUBJ[sp.s]?SUBJ[sp.s].label:sp.s}: ${r} of ${t} right (${Math.round(r/t*100)}%)</li>`;}).join('');
  after.insertAdjacentHTML('afterend',`<div class="rep-box qs-rep"><h2>🧙 Spark Quest</h2><p class="muted">Level ${q.lvl} · ${q.wins} battles won · ${q.pets.length} pets. Questions answered in battles (from this grade’s skills):</p><ul>${rows}</ul></div>`);};
const _agTMQ=agToggleMusic;
agToggleMusic=function(b){_agTMQ.apply(this,arguments);if(coinStore().music&&document.querySelector('.qs-screen'))AGS.music(QB.run&&QB.boss?AG_SONGS.boss:AG_SONGS.quest);};
