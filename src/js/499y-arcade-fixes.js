// ═══════════════════════════════════════════════════════════════
// ARCADE FIXES after parent testing (v52)
//  1. In-game pickups are bonus points, never coins: the HUD says “Bonus +N” (done in 499b).
//  2. Coin history: newest 10, “showing the latest 10 of N”, and a “balance before these”
//     line so the visible entries always add up to the balance. Garage purchases are logged.
//  3. One level number per game: the canvas HUD uses the game’s own level where it has one.
//  4. Stickers for all 8 action games; Garage has Tower Builder blocks and Maze Runner explorers,
//     and Word Racer drives your Garage car.
//  5. How-to-play numbers inline (never clipped); the game strip no longer overlaps the header.
//  6. Daily challenges for Balloon Pop Math and Word Racer; consistent maze wording.
// ═══════════════════════════════════════════════════════════════

// 2 ── coin history that adds up
coinHistHTML=function(){const c=coinStore(),all=c.log||[],L=all.slice(-10).reverse(),sum=L.reduce((a,x)=>a+x.n,0),before=c.bal-sum;
  const when=t=>new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  return `<details class="cl-panel coin-hist"><summary>🪙 Where your coins came from <small>· ${c.bal} now</small></summary>
    ${L.length?`<p class="muted small ch-note">${all.length>10?`Showing the latest 10 of ${all.length} changes.`:`All ${all.length} change${all.length===1?'':'s'}.`} Newest first.</p>
    <ul>${L.map(x=>`<li${x.open?' class="coin-open"':''}><b class="${x.n>0?'plus':'minus'}">${x.n>0?'+':''}${x.n}</b> ${esc(x.why)}<small>${when(x.t)}</small></li>`).join('')}
    ${before!==0?`<li class="coin-before"><b>${before}</b> Balance before these${all.length>L.length?' (earlier changes)':''}</li>`:''}</ul>
    <p class="ch-total"><b>${before!==0?`${before} `:''}${L.map(x=>(x.n>0?'+ ':'− ')+Math.abs(x.n)).reverse().join(' ')} = ${c.bal} coins</b></p>`:'<p class="muted">No coins yet. Right answers in practice earn coins.</p>'}
    <p class="muted small">Coins to spend come only from learning. Each action-game round costs ${COIN.round} coins. Bonus pickups inside games are points, not coins.</p></details>`;};

// 3 ── one level number
agLevel=function(){const m=AG.mod;if(m&&typeof m.levelNow==='function')return Math.max(1,m.levelNow()|0);return 1+Math.floor((AG.t||0)/20);};
BP.levelNow=function(){return this.lv;};WR.levelNow=function(){return this.lv;};MZ.levelNow=function(){return (this.mazes||0)+1;};TB.levelNow=function(){return 1+Math.floor(Math.max(0,(this.stack||[]).length-1)/5);};

// 6 ── challenges for the free learning games (stars only)
const _agChY=agChallenge;
agChallenge=function(key){if(key==='balloon')return {k:'bp8',t:'Get 8 answers right',ok:()=>AG.mod===BP&&BP.c>=8};
  if(key==='wordrace')return {k:'wr3',t:'Spell 3 words',ok:()=>AG.mod===WR&&WR.done>=3};
  if(key==='maze')return {k:'mz2',t:'Solve 2 mazes',ok:()=>AG.mod===MZ&&MZ.mazes>=2};
  if(key==='tower')return {k:'tb10',t:'Build 10 floors',ok:()=>AG.mod===TB&&TB.floors()>=10};
  return _agChY.apply(this,arguments);};

// 4 ── stickers for action games + new Garage sections
const _agEndY=agEnd;
agEnd=function(){if(!AG.over&&AG.key){const a=arcStore(),st=a.stk[AG.key]||(a.stk[AG.key]={});if(!st.first){st.first=Date.now();AG.newStk=true;}else AG.newStk=false;}
  const key=AG.key,r=_agEndY.apply(this,arguments);
  setTimeout(()=>{if(!AG.newStk)return;const go=document.querySelector('.ag-screen .game-over');if(go&&!go.querySelector('.go-stk'))go.querySelector('.go-hi').insertAdjacentHTML('afterend',`<div class="go-stk">🎖️ New sticker: ${AGAMES[key].icon} ${esc(AGAMES[key].title)}!</div>`);},1300);return r;};
GARAGE.push({k:'tower_classic',kind:'tower',v:'classic',n:'Rainbow blocks',c:0},{k:'tower_candy',kind:'tower',v:'candy',n:'Candy blocks',c:25},{k:'tower_ocean',kind:'tower',v:'ocean',n:'Ocean blocks',c:25},{k:'tower_forest',kind:'tower',v:'forest',n:'Forest blocks',c:40},
  {k:'mazer_orange',kind:'mazer',v:'orange',n:'Orange explorer',c:0},{k:'mazer_blue',kind:'mazer',v:'blue',n:'Blue explorer',c:15},{k:'mazer_purple',kind:'mazer',v:'purple',n:'Purple explorer',c:15},{k:'mazer_gold',kind:'mazer',v:'gold',n:'Gold explorer',c:40});
GAR_SECT.tower='Blocks (Tower Builder)';GAR_SECT.mazer='Explorers (Maze Runner)';GAR_SECT.car='Cars (Road Rush, Bumper Derby and Word Racer)';
const TB_THEMES={classic:['#F97316','#3B82F6','#22C55E','#EAB308','#A855F7','#EF4444'],candy:['#F9A8D4','#F472B6','#C084FC','#FDE68A','#A5F3FC','#FB7185'],
  ocean:['#0EA5E9','#0284C7','#38BDF8','#14B8A6','#0369A1','#7DD3FC'],forest:['#15803D','#4D7C0F','#65A30D','#A16207','#166534','#84CC16']};
const MZ_COL={orange:'#F97316',blue:'#2563EB',purple:'#7C3AED',gold:'#D97706'};
const CAR_COL={red:'#F97316',blue:'#2563EB',green:'#16A34A',purple:'#1F2937',gold:'#EAB308',rainbow:'#0EA5E9'};
(function(){const c=()=>coinStore();const own=k=>{const s=c();if(!s.owned.includes(k))s.owned.push(k);};
  const _cs=coinStore;coinStore=function(){const s=_cs.apply(this,arguments);if(!s.tower){s.tower='classic';if(!s.owned.includes('tower_classic'))s.owned.push('tower_classic');}if(!s.mazer){s.mazer='orange';if(!s.owned.includes('mazer_orange'))s.owned.push('mazer_orange');}return s;};void own;})();
const _garPicY=garPic;
garPic=function(g){if(g.kind==='tower'){const t=TB_THEMES[g.v]||TB_THEMES.classic;return `<svg class="gar-svg" viewBox="0 0 60 60" aria-hidden="true">${[0,1,2,3].map(i=>`<rect x="${10+(i%2)*3}" y="${46-i*12}" width="${40-(i%2)*6}" height="11" rx="2" fill="${t[i]}"/>`).join('')}</svg>`;}
  if(g.kind==='mazer')return `<svg class="gar-svg" viewBox="0 0 60 60" aria-hidden="true"><path d="M6 6h48v48H6z M6 22h22 M38 6v26 M22 38h32" fill="none" stroke="#0F766E" stroke-width="3"/><circle cx="16" cy="14" r="7" fill="${MZ_COL[g.v]||'#F97316'}"/></svg>`;
  return _garPicY.apply(this,arguments);};
// use the chosen looks in the games
{const d=MZ.draw;MZ.draw=function(c){d.call(this,c);const s=this.cs(),ox=this.ox(),oy=this.oy();c.fillStyle=MZ_COL[coinStore().mazer]||'#F97316';c.beginPath();c.arc(ox+(this.px+.5)*s,oy+(this.py+.5)*s,s*0.32,0,7);c.fill();};}
{const d=WR.draw;WR.draw=function(c){d.call(this,c);const W=AG.W,H=AG.H,y=H*0.38,x=30+(W-100)*Math.min(1,this.pos);c.fillStyle=CAR_COL[coinStore().car]||'#F97316';c.fillRect(x,y-14,46,28);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(x+30,y-9,10,18);};}
