// ═══════════════════════════════════════════════════════════════
// THINKING GAMES — Odd One Out (categories and "why") and Pattern Puzzles (shape matrices).
// They build the reasoning behind verbal and nonverbal puzzles: noticing what things share,
// saying why, and finding the rule in a pattern. A grown-up can set an extra-practice focus
// (saved only on this device) that adds one of them to Today's 15 minutes.
// ═══════════════════════════════════════════════════════════════

// ---------- Odd One Out ----------
// Items are unique across categories within a level, so the odd one out is never ambiguous.
const OOO_CATS=[
  // level 1 — pictures, what things are
  {l:1,why:'They are all fruits.',it:['🍎 apple','🍌 banana','🍇 grapes','🍓 strawberry','🍊 orange','🍐 pear','🍉 watermelon','🍒 cherries']},
  {l:1,why:'They are all vegetables.',it:['🥕 carrot','🥦 broccoli','🌽 corn','🥔 potato','🧅 onion','🥬 lettuce','🍆 eggplant']},
  {l:1,why:'They all live in the ocean.',it:['🐙 octopus','🐠 tropical fish','🐬 dolphin','🐳 whale','🦀 crab','🦈 shark']},
  {l:1,why:'They are all birds.',it:['🦅 eagle','🐦 bluebird','🦉 owl','🦆 duck','🦜 parrot','🐓 rooster']},
  {l:1,why:'They are all musical instruments.',it:['🎸 guitar','🎹 piano','🥁 drum','🎺 trumpet','🎻 violin','🪗 accordion']},
  {l:1,why:'They are all tools.',it:['🔨 hammer','🪛 screwdriver','🔧 wrench','🪚 saw','🪓 axe']},
  {l:1,why:'They are all kinds of weather.',it:['🌧️ rain','❄️ snow','🌪️ tornado','⛈️ thunderstorm','🌫️ fog']},
  {l:1,why:'They are all sports balls.',it:['⚽ soccer ball','🏀 basketball','🏈 football','⚾ baseball','🎾 tennis ball','🏐 volleyball']},
  // level 2 — pictures, what things DO or are like
  {l:2,why:'They all give off light.',it:['💡 light bulb','🔦 flashlight','🕯️ candle','☀️ sun','🏮 lantern']},
  {l:2,why:'They are all used to write or draw.',it:['✏️ pencil','🖊️ pen','🖍️ crayon','🖌️ paintbrush']},
  {l:2,why:'They all tell time.',it:['⏰ alarm clock','⌚ watch','⏳ hourglass','🕰️ mantel clock','📅 calendar']},
  {l:2,why:'They are all things you carry other things in.',it:['🎒 backpack','🧺 basket','📦 box','🪣 bucket','👜 handbag']},
  {l:2,why:'They all have wheels.',it:['🚗 car','🚲 bicycle','🛴 scooter','🚜 tractor','🛹 skateboard','🚌 bus']},
  {l:2,why:'They all fly but are not animals.',it:['🎈 balloon','🪁 kite','🚀 rocket','🪂 parachute']},
  {l:2,why:'They all keep you warm.',it:['🧤 gloves','🧣 scarf','🧥 coat','☕ hot cocoa','🧦 wool socks']},
  {l:2,why:'They are all frozen or icy cold.',it:['🧊 ice cube','⛄ snowman','🍦 ice cream','🍧 shaved ice']},
  {l:2,why:'They are all insects (six legs).',it:['🐜 ant','🐝 bee','🦋 butterfly','🐞 ladybug','🦗 cricket']},
  // level 3 — words, ideas
  {l:3,why:'They all mean happy.',it:['glad','cheerful','joyful','delighted','content']},
  {l:3,why:'They all mean very big.',it:['huge','enormous','gigantic','vast','massive']},
  {l:3,why:'They are all units of length.',it:['inch','meter','mile','foot','centimeter']},
  {l:3,why:'They are all units of time.',it:['minute','hour','decade','century','second']},
  {l:3,why:'They are all planets.',it:['Mars','Venus','Saturn','Neptune','Jupiter']},
  {l:3,why:'They are all mammals.',it:['whale','elephant','dolphin','horse','bear']},
  {l:3,why:'They are all prime numbers.',it:['2','3','5','7','11','13']},
  {l:3,why:'They are all shapes with four sides.',it:['square','rhombus','trapezoid','rectangle','parallelogram']},
  {l:3,why:'They are all action words (verbs).',it:['run','jump','swim','think','build']},
  {l:3,why:'They are all states that border Virginia.',it:['Maryland','Kentucky','Tennessee','North Carolina','West Virginia']},
  {l:3,why:'They are all fractions equal to one half.',it:['2/4','3/6','5/10','4/8','6/12']},
  {l:3,why:'They are all producers (they make their own food).',it:['grass','oak tree','algae','fern','sunflower']},
];
// "Tricky" sets: the odd one looks like it belongs, so you must think about what the others share.
const OOO_TRICKY=[
  {it:['whale','dolphin','seal'],odd:'shark',why:'They are all mammals; a shark is a fish.'},
  {it:['ant','bee','beetle'],odd:'spider',why:'They are all insects with six legs; a spider has eight legs.'},
  {it:['grass','fern','algae'],odd:'mushroom',why:'They all make their own food; a mushroom is a decomposer.'},
  {it:['9','15','21'],odd:'14',why:'They are all odd numbers; 14 is even.'},
  {it:['square','rectangle','rhombus'],odd:'triangle',why:'They all have four sides; a triangle has three.'},
  {it:['Washington','Jefferson','Madison'],odd:'Lincoln',why:'They were all presidents born in Virginia; Lincoln was born in Kentucky.'},
  {it:['🐧 penguin','🐔 chicken','🦃 turkey'],odd:'🦇 bat',why:'They are all birds; a bat is a mammal.'},
  {it:['🍅 tomato','🍎 apple','🍑 peach'],odd:'🥕 carrot',why:'They all grow from flowers and hold seeds (fruits); a carrot is a root.'},
  {it:['freeze','melt','boil'],odd:'shiny',why:'They are all changes of state; “shiny” describes how something looks.'},
  {it:['quickly','slowly','quietly'],odd:'quiet',why:'They are all adverbs ending in -ly that describe how; “quiet” is an adjective.'},
];
function oooRound(level){
  if(level===3&&Math.random()<0.4){const t=pick(OOO_TRICKY);
    const right=t.why.split(';')[0]+'.',others=shuf(OOO_CATS.filter(c=>c.l===3&&c.why!==right).map(c=>c.why)).slice(0,2);
    return {items:shuf([...t.it,t.odd]),odd:t.odd,why:t.why.split(';')[0]+'.',whyFull:t.why,whyOpts:shuf([t.why.split(';')[0]+'.',...others])};}
  const pool=OOO_CATS.filter(c=>c.l===level),cat=pick(pool),other=pick(pool.filter(c=>c!==cat));
  const three=shuf(cat.it).slice(0,3),odd=pick(other.it.filter(x=>!cat.it.includes(x)));
  const whyOpts=shuf([cat.why,other.why,pick(pool.filter(c=>c!==cat&&c!==other)).why]);
  return {items:shuf([...three,odd]),odd,why:cat.why,whyFull:`${cat.why} The odd one out is ${odd.replace(/^\S+ /,'')}.`,whyOpts};}
function oooLabel(x){const m=x.match(/^(\S+) (.+)$/);return m&&/\p{Extended_Pictographic}/u.test(m[1])?{ic:m[1],t:m[2]}:{ic:'',t:x};}
let OOO=null;const OOO_N=10;
function startOddOne(){ST.currentGame='oddone';OOO={i:0,score:0,r:null,phase:'pick'};oooNext();}
function oooLevel(){return OOO.i<3?1:OOO.i<6?2:3;}
function oooNext(){if(OOO.i>=OOO_N)return oooEnd();OOO.r=oooRound(oooLevel());OOO.phase='pick';oooDraw();}
function oooDraw(msg){const r=OOO.r;
  gameShell(`<div class="ooo">
    <div class="ooo-top"><span>Puzzle ${OOO.i+1} of ${OOO_N}</span><span>⭐ ${OOO.score}</span></div>
    <h2 class="ooo-q">${OOO.phase==='pick'?'Which one does NOT belong?':'Why do the other three go together?'}</h2>
    <div class="ooo-grid">${r.items.map((x,k)=>{const L=oooLabel(x);const st=OOO.phase!=='pick'?(x===r.odd?' odd':' dim'):'';
      return `<button class="ooo-card${st}" onclick="oooPick(${k})" ${OOO.phase!=='pick'?'disabled':''} aria-label="${esc(L.t)}">${L.ic?`<span class="ooo-ic" aria-hidden="true">${L.ic}</span>`:''}<span class="ooo-t">${esc(L.t)}</span></button>`;}).join('')}</div>
    ${OOO.phase==='why'?`<div class="ooo-why">${r.whyOpts.map((w,k)=>`<button class="opt" onclick="oooWhy(${k},this)"><span class="opt-l">${'ABC'[k]}</span>${esc(w)}</button>`).join('')}</div>`:''}
    <div class="ooo-fb" id="oooFb" aria-live="polite">${msg||''}</div></div>`,'🧩','Odd One Out');}
function oooPick(k){const r=OOO.r,x=r.items[k];
  if(x===r.odd){OOO.score+=10;FX.correct();OOO.phase='why';oooDraw('<b>Yes!</b> Now explain it.');}
  else{FX.wrong();OOO.phase='why';oooDraw(`Not quite — the odd one out is <b>${esc(oooLabel(r.odd).t)}</b>. Can you say why?`);}}
function oooWhy(k,b){const r=OOO.r,w=r.whyOpts[k];document.querySelectorAll('.ooo-why .opt').forEach(x=>x.disabled=true);
  const fb=document.getElementById('oooFb');
  if(w===r.why){b.classList.add('correct');OOO.score+=5;FX.correct();fb.innerHTML=`<b>Great thinking!</b> ${esc(r.whyFull)}`;}
  else{b.classList.add('wrong');FX.wrong();fb.innerHTML=`${esc(r.whyFull)}`;}
  fb.insertAdjacentHTML('beforeend',`<div><button class="btn btn-pri tg-next" style="margin-top:12px;max-width:220px" onclick="OOO.i++;oooNext()">Next →</button></div>`);}
function oooEnd(){thinkDone('oddone');saveHi('oddone',OOO.score);ST.xp+=Math.round(OOO.score/5);save();
  gameOverCard('🧩','Puzzles done!',OOO.score,`out of ${OOO_N*15} · best ${ST.gameHi.oddone||0}`,()=>startOddOne());}

// ---------- Pattern Puzzles ----------
const PP_SHAPES=['circle','square','triangle','star','diamond','hexagon'];
const PP_FILLS=[{k:'solid',c:'#2F6FE0',t:'solid'},{k:'stripe',c:'#E4573D',t:'striped'},{k:'outline',c:'#1B2A4A',t:'outline'}];
const PP_SIZES=[{k:0.6,t:'small'},{k:0.8,t:'medium'},{k:1,t:'large'}];
let PP_ID=0;
function ppShape(s,cx,cy,r){
  const poly=(n,rot)=>Array.from({length:n},(_,i)=>{const a=rot+i*2*Math.PI/n;return `${(cx+r*Math.cos(a)).toFixed(1)},${(cy+r*Math.sin(a)).toFixed(1)}`;}).join(' ');
  if(s==='circle')return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
  if(s==='square')return `<rect x="${cx-r*0.85}" y="${cy-r*0.85}" width="${r*1.7}" height="${r*1.7}"/>`;
  if(s==='triangle')return `<polygon points="${poly(3,-Math.PI/2)}"/>`;
  if(s==='diamond')return `<polygon points="${poly(4,-Math.PI/2)}"/>`;
  if(s==='hexagon')return `<polygon points="${poly(6,0)}"/>`;
  const pts=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;return `${(cx+rr*Math.cos(a)).toFixed(1)},${(cy+rr*Math.sin(a)).toFixed(1)}`;}).join(' ');
  return `<polygon points="${pts}"/>`;}
function ppCell(c,big){const id='pp'+(PP_ID++),f=PP_FILLS[c.fill],sz=PP_SIZES[c.size].k,n=c.count;
  const pos={1:[[45,45]],2:[[27,45],[63,45]],3:[[45,24],[25,64],[65,64]],4:[[27,27],[63,27],[27,63],[63,63]]}[n];
  const r=(n===1?30:n===2?17:14)*sz;
  const paint=f.k==='solid'?`fill="${f.c}" stroke="${f.c}"`:f.k==='stripe'?`fill="url(#${id})" stroke="${f.c}"`:`fill="#fff" stroke="${f.c}"`;
  return `<svg viewBox="0 0 90 90" class="pp-svg${big?' big':''}" aria-hidden="true"><defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="${f.c}"/></pattern></defs>
    <g ${paint} stroke-width="3" stroke-linejoin="round">${pos.map(([x,y])=>ppShape(PP_SHAPES[c.shape],x,y,r)).join('')}</g></svg>`;}
function ppDesc(c){return `${c.count} ${PP_SIZES[c.size].t} ${PP_FILLS[c.fill].t} ${PP_SHAPES[c.shape]}${c.count>1?'s':''}`;}
// A rule says how one feature changes: 'row' (same across a row), 'col' (same down a column), 'latin' (each once per row and column), or fixed.
function ppMake(level){
  const shapes=shuf([0,1,2,3,4,5]).slice(0,3),fills=shuf([0,1,2]),sizes=[0,1,2],counts=Math.random()<0.5?[1,2,3]:[3,2,1];
  const plans={1:[['shape','row'],['count','col']],2:pick([[['shape','latin'],['count','col']],[['shape','row'],['fill','col']],[['fill','row'],['count','col']]]),
    3:pick([[['shape','latin'],['fill','row'],['count','col']],[['shape','row'],['fill','latin'],['count','col']],[['shape','latin'],['fill','col'],['count','row']]])}[level];   // size is never a rule: small vs medium is too hard to see
  const vals={shape:shapes,fill:fills,size:sizes,count:counts},rule={};plans.forEach(([a,k])=>rule[a]=k);
  const fixed={shape:shapes[0],fill:pick([0,2]),size:2,count:1};
  const cell=(r,c)=>{const o={};for(const a of ['shape','fill','size','count']){const k=rule[a];const v=vals[a];
    o[a]=k==='row'?v[r]:k==='col'?v[c]:k==='latin'?v[(r+c)%3]:fixed[a];}return o;};
  const grid=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)grid.push(cell(r,c));
  const ans=grid[8],key=o=>`${o.shape}${o.fill}${o.size}${o.count}`,seen=new Set([key(ans)]),opts=[ans];
  const tweak=(base,a)=>{const o={...base};const pool=a==='count'?[1,2,3,4]:a==='shape'?shapes:a==='fill'?[0,1,2]:[0,1,2];o[a]=pick(pool.filter(v=>v!==base[a]));return o;};
  const nOpts=level===1?4:level===2?5:6;let guard=0;
  while(opts.length<nOpts&&guard++<200){const changed=Object.keys(rule);const a=pick(guard<40?changed:['shape','fill','count']);
    const o=tweak(ans,a);if(guard%5===0)Object.assign(o,tweak(o,pick(changed)));if(!seen.has(key(o))){seen.add(key(o));opts.push(o);}}
  const say={row:'stays the same across each row',col:'stays the same down each column',latin:'appears once in every row and every column'};
  const name={shape:'The shape',fill:'The fill (solid, striped, outline)',size:'The size',count:'The number of shapes'};
  const why=plans.map(([a,k])=>a==='count'&&k==='col'?`The number of shapes goes ${counts.join(', ')} across each row.`:`${name[a]} ${say[k]}.`).join(' ');
  return {grid,ans,opts:shuf(opts),why};}
let PP=null;const PP_N=12;
function startPatterns(){ST.currentGame='patterns';PP={i:0,score:0,p:null,done:false};ppNext();}
function ppLevel(){return PP.i<4?1:PP.i<8?2:3;}
function ppNext(){if(PP.i>=PP_N)return ppEnd();PP.p=ppMake(ppLevel());PP.done=false;ppDraw();}
function ppDraw(){const p=PP.p;PP_ID=0;
  gameShell(`<div class="pp">
    <div class="ooo-top"><span>Puzzle ${PP.i+1} of ${PP_N} · Level ${ppLevel()}</span><span>⭐ ${PP.score}</span></div>
    <h2 class="ooo-q">Which picture completes the pattern?</h2>
    <div class="pp-grid" role="img" aria-label="Pattern grid, three rows of three. ${p.grid.slice(0,8).map(ppDesc).join('; ')}; then a missing picture.">
      ${p.grid.map((c,k)=>k===8?`<div class="pp-cell pp-miss" id="ppMiss">?</div>`:`<div class="pp-cell">${ppCell(c)}</div>`).join('')}</div>
    <div class="pp-opts">${p.opts.map((o,k)=>`<button class="pp-opt" onclick="ppPick(${k},this)" aria-label="${ppDesc(o)}">${ppCell(o,true)}</button>`).join('')}</div>
    <div class="ooo-fb" id="ppFb" aria-live="polite"></div></div>`,'🔷','Pattern Puzzles');}
function ppPick(k,b){if(PP.done)return;const p=PP.p,o=p.opts[k],ok=o===p.ans;PP.done=true;
  document.querySelectorAll('.pp-opt').forEach((x,j)=>{x.disabled=true;if(p.opts[j]===p.ans)x.classList.add('correct');});
  if(ok){PP.score+=ppLevel()*5;FX.correct();}else{b.classList.add('wrong');FX.wrong();}
  document.getElementById('ppMiss').innerHTML=ppCell(p.ans);document.getElementById('ppMiss').classList.add('found');
  document.getElementById('ppFb').innerHTML=`<b>${ok?'You found the rule!':'Here is the rule:'}</b> ${esc(p.why)}
    <div><button class="btn btn-pri tg-next" style="margin-top:12px;max-width:220px" onclick="PP.i++;ppNext()">Next →</button></div>`;}
function ppEnd(){thinkDone('patterns');saveHi('patterns',PP.score);ST.xp+=Math.round(PP.score/5);save();
  gameOverCard('🔷','Patterns done!',PP.score,`out of ${PP_N*10} · best ${ST.gameHi.patterns||0}`,()=>startPatterns());}

// ---------- register in the Arcade ----------
Object.assign(GAMES,{
  oddone:{icon:'🧩',title:'Odd One Out',desc:'Find it, then say why',grad:'linear-gradient(135deg,#0E9F8F,#0B6E64)'},
  patterns:{icon:'🔷',title:'Pattern Puzzles',desc:'Find the missing picture',grad:'linear-gradient(135deg,#5B5BD6,#3730A3)'},
});
const _launchThink=launchGame;
launchGame=function(key){const m={oddone:startOddOne,patterns:startPatterns};
  if(m[key]){ST.currentGame=key;FX.click();const g=GAMES[key];
    return intro(g.icon,g.title,{oddone:'Look at four things. Tap the one that does NOT belong — then pick the reason the other three go together.',
      patterns:'Each grid follows a rule. Look across the rows and down the columns, then tap the picture that fits the empty square.'}[key],m[key]);}
  return _launchThink(key);};

// ---------- grown-up focus (device only) + Today's 15 minutes ----------
function thinkStore(){const x=ST.extras||(ST.extras={});return x.think||(x.think={focus:'none',day:{}});}
function thinkDone(g){thinkStore().day[g]=todayKey();}
function thinkGameToday(){const f=thinkStore().focus;if(f==='words')return 'oddone';if(f==='patterns')return 'patterns';
  if(f==='both')return new Date().getDate()%2?'oddone':'patterns';return null;}
const _dpHTMLThink=dpHTML;
dpHTML=function(){let h=_dpHTMLThink();const g=thinkGameToday();if(!g)return h;
  const done=thinkStore().day[g]===todayKey(),G=GAMES[g];
  const li=`<li class="dp-step${done?' done':''}"><button class="dp-go" onclick="launchGame('${g}')"><span class="dp-ic" aria-hidden="true">${done?'✓':G.icon}</span>
    <span class="dp-b"><b>Think: ${G.title}</b><small>${G.desc} · 3 min</small></span><span class="dp-arr" aria-hidden="true">${done?'':'›'}</span></button></li>`;
  return h.replace('</ol>',li+'</ol>');};
let THINK_UNLOCK=0;
function thinkFocusCard(){const f=thinkStore().focus;const opts=[['none','No extra focus'],['words','Word & category thinking (Odd One Out)'],['patterns','Shape patterns (Pattern Puzzles)'],['both','Both, on alternate days']];
  if(!THINK_UNLOCK)return `<div class="rep-box tf-card"><h2>🧠 Extra practice focus</h2><p class="muted">For grown-ups. Adds a short thinking game to Today’s 15 minutes. Saved only on this device.</p>
    <button class="btn btn-sec tf-hold" onpointerdown="thinkHold(this)" onpointerup="thinkHoldEnd()" onpointerleave="thinkHoldEnd()" onkeydown="if(event.key==='Enter'){THINK_UNLOCK=1;renderReport();}">Grown-ups: press and hold to change</button></div>`;
  return `<div class="rep-box tf-card"><h2>🧠 Extra practice focus</h2><p class="muted">Adds a 3-minute thinking game to ${esc(ST.name)}’s daily plan. Saved only on this device.</p>
    <div class="tf-opts" role="radiogroup" aria-label="Extra practice focus">${opts.map(([k,t])=>`<button role="radio" aria-checked="${f===k}" class="tf-opt${f===k?' on':''}" onclick="thinkSetFocus('${k}')">${t}</button>`).join('')}</div></div>`;}
let _thinkT=null;
function thinkHold(b){b.classList.add('holding');_thinkT=setTimeout(()=>{THINK_UNLOCK=1;renderReport();},1500);}
function thinkHoldEnd(){clearTimeout(_thinkT);const b=document.querySelector('.tf-hold');if(b)b.classList.remove('holding');}
function thinkSetFocus(k){thinkStore().focus=k;save();renderReport();toast('🧠','Focus saved',k==='none'?'No extra thinking game':'Added to Today’s 15 minutes');}
const _rrThink=renderReport;
renderReport=function(){_rrThink.apply(this,arguments);const h=document.querySelector('.report .rep-head');
  if(h)h.insertAdjacentHTML('afterend',thinkFocusCard());};
