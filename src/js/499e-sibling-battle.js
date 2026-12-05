// ═══════════════════════════════════════════════════════════════
// SIBLING BATTLE — two learners share one device and take turns. Each player's spells ask
// questions from THEIR OWN grade, so a 4th grader and a 6th grader can play fairly.
// A correct answer hits the other player; a wrong answer shows the right answer and passes the turn.
// Answers by the learner who is signed in also count toward their skill progress.
// ═══════════════════════════════════════════════════════════════
const DU={run:false,raf:0,last:0,t:0,cx:null,W:0,H:0,p:[],turn:0,q:null,shots:[],sparks:[],nums:[],bid:0,over:false};
const DU_CH=['player','female','adventurer','soldier'];
function duPlayers(){return Object.entries(PROFILES.list||{}).map(([id,p])=>({id,name:p.name||'Player',grade:normGrade(p.grade||4),avatar:p.avatar||'🙂'}));}
let DU_SETUP=null;
function openDuel(){qAtlas();AGS.load();QS_VIEW='battle';const all=duPlayers(),me=PROFILES.active;
  if(!DU_SETUP){const other=all.find(p=>p.id!==me);DU_SETUP={a:me,b:other?other.id:'guest',gg:4,ca:qHero(),cb:qHero()==='female'?'player':'female'};}
  const S=DU_SETUP,opt=(sel,which)=>all.map(p=>`<option value="${p.id}"${p.id===sel?' selected':''}>${p.avatar} ${escH(p.name)} · Grade ${p.grade}</option>`).join('')+(which==='b'?`<option value="guest"${sel==='guest'?' selected':''}>🙂 A friend (guest)</option>`:'');
  const chars=(cur,which)=>DU_CH.map(ch=>`<button class="du-ch${cur===ch?' on':''}" onclick="DU_SETUP.c${which}='${ch}';openDuel()" aria-label="Character ${ch}${cur===ch?', chosen':''}">${qPic('h_'+ch+'_stand',40,56)}</button>`).join('');
  questShell(`<h2 class="qs-h">🤝 Sibling battle</h2><p class="qs-tip">Take turns on this device. Each player’s spells ask questions from <b>their own grade</b>. Get it right to hit the other player — first to zero health loses!</p>
    <div class="du-setup">${['a','b'].map((w,i)=>`<div class="du-pl"><b>Player ${i+1}</b>
      <select aria-label="Player ${i+1}" onchange="DU_SETUP.${w}=this.value;openDuel()">${opt(S[w],w)}</select>
      ${w==='b'&&S.b==='guest'?`<label class="du-gg">Guest’s grade <select onchange="DU_SETUP.gg=+this.value">${[1,2,3,4,5,6,7,8].map(g=>`<option${g===S.gg?' selected':''}>${g}</option>`).join('')}</select></label>`:''}
      <div class="du-chs">${chars(S['c'+w],w)}</div></div>`).join('<div class="du-vs">VS</div>')}</div>
    ${S.a===S.b?'<p class="du-warn">Pick two different players.</p>':''}
    <button class="game-play-btn" ${S.a===S.b?'disabled':''} onclick="duStart()">⚔️ Start the battle</button>`,'Sibling battle');}
function escH(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function duStart(){const S=DU_SETUP,all=duPlayers(),find=id=>id==='guest'?{id:'guest',name:'Guest',grade:S.gg,avatar:'🙂'}:all.find(p=>p.id===id);
  const a=find(S.a),b=find(S.b);if(!a||!b||S.a===S.b)return;cancelAnimationFrame(DU.raf);
  Object.assign(DU,{p:[Object.assign({},a,{ch:S.ca,hp:100,streak:0,right:0,pose:'stand',pt:0,shake:0}),Object.assign({},b,{ch:S.cb,hp:100,streak:0,right:0,pose:'stand',pt:0,shake:0})],
    turn:Math.random()<0.5?0:1,shots:[],sparks:[],nums:[],bid:DU.bid+1,over:false,t:0,zone:pick(QZ).k});
  AGS.music(AG_SONGS.boss);
  questShell(`<div class="qb-wrap"><canvas id="duCv" class="qb-cv" role="img" aria-label="Battle between ${escH(a.name)} and ${escH(b.name)}"></canvas><div class="qb-panel" id="duPanel" aria-live="polite"></div></div>`,'Sibling battle');
  const cv=document.getElementById('duCv'),W=Math.min(640,(document.querySelector('.qb-wrap')||{}).clientWidth||360),H=Math.round(Math.min(340,Math.max(230,W*0.62))),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';DU.W=W;DU.H=H;DU.cx=null;try{DU.cx=cv.getContext('2d');}catch(e){}if(DU.cx)DU.cx.setTransform(dpr,0,0,dpr,0,0);
  DU.run=true;DU.last=0;if(DU.cx)DU.raf=requestAnimationFrame(duLoop);duPass();}
// run something with the app set to a player's grade (questions and spell list come from that grade)
function duAsGrade(g,fn){const g0=ST.grade;ST.grade=g;try{return fn();}finally{ST.grade=g0;}}
function duPass(){const P=DU.p[DU.turn],el=document.getElementById('duPanel');if(!el)return;
  el.innerHTML=`<div class="qb-say du-pass">${P.avatar} <b>${escH(P.name)}</b>’s turn! <small>Grade ${P.grade} questions</small></div><button class="game-play-btn qb-go" id="duGo">I’m ready ▸</button>`;
  document.getElementById('duGo').onclick=()=>{FX.click();duSpells();};}
function duSpells(){const P=DU.p[DU.turn],el=document.getElementById('duPanel');if(!el)return;const sp=duAsGrade(P.grade,qSpellsHere);
  el.innerHTML=`<div class="qb-ask">${escH(P.name)}, choose a spell!</div><div class="qb-spells">${sp.map(s=>`<button class="qb-spell" style="--sc:${s.col}" onclick="duCast('${s.s}')"><span>${s.ic}</span><b>${s.n}</b><small>${SUBJ[s.s]?SUBJ[s.s].label:s.s}</small></button>`).join('')}</div>`;}
function duCast(subj){const P=DU.p[DU.turn];FX.click();
  const q=DU.q=duAsGrade(P.grade,()=>P.id===PROFILES.active?qbQuestion(subj):(()=>{for(let i=0;i<12;i++){const sk=pick(skillsFor(subj));let x=null;try{x=makeQ(sk.gen);}catch(e){}if(x&&x.type==='mc'&&x.opts&&x.opts.length)return x;}return qbQuestion(subj);})());
  DU.subj=subj;DU.answered=false;const s=QSPELLS.find(x=>x.s===subj);
  document.getElementById('duPanel').innerHTML=`<div class="qb-q"><div class="qb-qh"><span class="q-badge" style="background:${s.col}22;color:#1B2A4A">${s.ic} ${escH(P.name)} · ${q.badge||''}</span>${voiceOK()?`<button class="speak-mini" onclick="duSpeak()" aria-label="Read the question aloud">${ic('speaker')}</button>`:''}</div>
    ${q.passage?`<div class="passage">${q.passage}</div>`:''}<div class="q-text">${String(q.question).replace(/\n/g,'<br>')}</div>
    <div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}" onclick="duAnswer(${i})"><span class="opt-l">${'ABCDEF'[i]}</span>${o}</button>`).join('')}</div></div>`;
  if(P.grade<=2)duSpeak();}
function duSpeak(){const q=DU.q;if(!q)return;let t=plain(q.question);if(q.opts)t+='. '+q.opts.map((o,i)=>'ABCDEF'[i]+': '+plain(o)).join('. ');speak(t);}
function duAnswer(i){const q=DU.q,P=DU.p[DU.turn],O=DU.p[1-DU.turn];if(!q||DU.answered)return;DU.answered=true;const ok=String(q.opts[i])===String(q.answer);
  document.querySelectorAll('#duPanel .opt').forEach(b=>{b.disabled=true;const bi=+b.dataset.i;if(String(q.opts[bi])===String(q.answer))b.classList.add('correct');else if(bi===i&&!ok)b.classList.add('wrong');});
  if(P.id===PROFILES.active)questCredit(q,ok);
  if(ok){P.streak++;P.right++;AGS.play('star',0.5);const dmg=20+(P.streak>=2?5:0),sp=QSPELLS.find(x=>x.s===DU.subj),id=DU.bid;
    setTimeout(()=>{if(DU.bid!==id)return;P.pose='action1';P.pt=0.7;AGS.play('swoosh',0.6);document.getElementById('duPanel').innerHTML=`<div class="qb-say">${sp.ic} ${escH(P.name)} casts ${sp.n}!</div>`;
      const fromX=DU.turn===0?DU.W*0.22:DU.W*0.78,toX=DU.turn===0?DU.W*0.78:DU.W*0.22,gy=DU.H*0.86,shot={x:fromX,y:gy-60,tx:toX,ty:gy-55,t:0,dur:0.55,sp};
      DU.shots.push(shot);setTimeout(()=>{if(DU.bid!==id)return;shot.done=true;O.hp=Math.max(0,O.hp-dmg);O.pose='hurt';O.pt=0.6;O.shake=0.5;AGS.play('bump',0.8);
        for(let k=0;k<20;k++){const a=Math.random()*7,v=60+Math.random()*200;DU.sparks.push({x:toX,y:gy-55,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:0.6,ml:0.6,col:sp.col,fx:sp.fx,sz:18+Math.random()*22,r:Math.random()*6});}
        DU.nums.push({x:toX,y:gy-120,t:0,txt:'-'+dmg,col:'#FFD60A'});
        setTimeout(()=>{if(DU.bid!==id)return;if(O.hp<=0)duWin(DU.turn);else{DU.turn=1-DU.turn;duPass();}},900);},550);},450);}
  else{P.streak=0;AGS.play('thud',0.6);setTimeout(()=>{const el=document.getElementById('duPanel');if(!el)return;
    el.insertAdjacentHTML('beforeend',`<div class="qb-learn"><b>The answer is ${q.answer}.</b>${q.explanation?` ${q.explanation}`:''}</div><button class="game-play-btn qb-go" id="duNext">Pass to ${escH(O.name)} ▸</button>`);
    document.getElementById('duNext').onclick=()=>{FX.click();DU.turn=1-DU.turn;duPass();};},500);}}
function duWin(w){DU.over=true;dqEvent('duel');const W=DU.p[w],L=DU.p[1-w];W.pose='cheer1';W.pt=99;AGS.stop();AGS.jingle('win');
  const x=ST.extras||(ST.extras={}),d=x.duel||(x.duel={played:0,wins:{}});d.played++;d.wins[W.name]=(d.wins[W.name]||0)+1;save();
  document.getElementById('duPanel').innerHTML=`<div class="qb-result"><div class="qb-rt">🏆 ${escH(W.name)} wins!</div>
    <div class="qb-rw">${escH(W.name)}: ${W.right} right · ${escH(L.name)}: ${L.right} right. Great battling, both of you!</div>
    <button class="game-play-btn" onclick="duStart()">🔄 Rematch</button><div style="margin-top:10px"><button class="btn btn-sec" style="max-width:220px;margin:0 auto" onclick="openQuest()">Back to the map</button></div></div>`;
  confetti(innerWidth/2,innerHeight/3,70);}
function duLoop(ts){if(!DU.run||!document.getElementById('duCv'))return;const dt=DU.last?Math.min(0.05,(ts-DU.last)/1000):0;DU.last=ts;DU.t+=dt;const c=DU.cx,W=DU.W,H=DU.H,gy=H*0.86;
  if(QAT.ok){const f=QUEST_FRAMES['bg_'+DU.zone],s=Math.max(W/f[2],H/f[3]);c.drawImage(QAT.img,f[0],f[1],f[2],f[3],(W-f[2]*s)/2,H-f[3]*s+H*0.18,f[2]*s,f[3]*s);}else{c.fillStyle='#BDEBFF';c.fillRect(0,0,W,H);}
  DU.p.forEach((P,i)=>{const x=i===0?W*0.22:W*0.78;c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(x,gy+4,31,9,0,0,7);c.fill();
    P.pt-=dt;if(P.pt<=0&&P.pose!=='stand'&&P.pose!=='cheer1')P.pose='stand';P.shake=Math.max(0,P.shake-dt);
    const k=`h_${P.ch}_${P.pose==='stand'?(Math.floor(DU.t*1.5+i)%2?'stand':'idle'):P.pose==='cheer1'?(Math.floor(DU.t*4)%2?'cheer1':'cheer2'):P.pose}`,hw=Math.min(84,W*0.16),hh=hw*110/80;
    c.save();c.shadowColor='rgba(15,23,42,.55)';c.shadowBlur=8;qspr(c,k,x+(P.shake?(Math.random()-.5)*10:0),gy-hh/2+2,hw,hh,0,1,i===1);c.restore();
    if(!DU.over&&DU.turn===i){c.save();c.font='22px system-ui';c.textAlign='center';c.fillText('▼',x,gy-hh-8+Math.sin(DU.t*5)*4);c.restore();}
    qbBar(c,i===0?10:W-10-W*0.42,10,W*0.42,`${P.name} · Gr ${P.grade}`,P.hp,100,i===0?'#34D399':'#60A5FA',i===1);});
  for(const s of DU.shots){s.t+=dt;const k=Math.min(1,s.t/s.dur),x=s.x+(s.tx-s.x)*k,y=s.y+(s.ty-s.y)*k-Math.sin(k*Math.PI)*50;
    for(let i=3;i>=0;i--)qfx(c,s.sp.fx,s.sp.col,x-(i*12)*(s.tx>s.x?1:-1),y+i*2,52-i*9,DU.t*8+i,1-i*0.2,i===0);}
  DU.shots=DU.shots.filter(s=>!s.done);
  for(const p of DU.sparks){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt;qfx(c,p.fx,p.col,p.x,p.y,p.sz,p.r+DU.t*3,Math.max(0,p.l/p.ml));}DU.sparks=DU.sparks.filter(p=>p.l>0);
  for(const n of DU.nums){n.t+=dt;c.save();c.globalAlpha=Math.max(0,1-n.t/1.1);c.font='900 26px system-ui,sans-serif';c.textAlign='center';c.lineWidth=5;c.lineJoin='round';c.strokeStyle='#1B2A4A';c.fillStyle=n.col;
    c.strokeText(n.txt,n.x,n.y-n.t*40);c.fillText(n.txt,n.x,n.y-n.t*40);c.restore();}DU.nums=DU.nums.filter(n=>n.t<1.1);
  DU.raf=requestAnimationFrame(duLoop);}
const _qbackDU=questBack;questBack=function(){DU.run=false;DU.bid++;return _qbackDU.apply(this,arguments);};
const _oqDU=openQuest;
openQuest=function(){DU.run=false;DU.bid++;const r=_oqDU.apply(this,arguments);const b=document.querySelector('.qs-petbtn');
  if(b)b.insertAdjacentHTML('afterend',`<button class="btn btn-sec qs-petbtn du-btn" onclick="openDuel()">🤝 Sibling battle</button>`);return r;};
