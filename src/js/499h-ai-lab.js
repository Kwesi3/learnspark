// ═══════════════════════════════════════════════════════════════
// AI LAB (Spark Code, grades 4–8) — hands-on ways to see how AI works:
//   1. Teach the Computer: draw examples, and a nearest-neighbor model learns to tell them apart.
//   2. Word Predictor: a tiny language model (counts which word comes next) writes stories.
//   3. Build a Chatbot: rules vs. learning; compare with a real AI (claude.ai version).
//   4. Be AI-Smart: scenarios about checking facts, privacy, fake images, bias and fairness.
// Everything runs on this device; nothing the child draws or types leaves it (except a question
// they choose to send to the real AI in the claude.ai version).
// ═══════════════════════════════════════════════════════════════
function aiStore(){const s=codeStore();return s.ai||(s.ai={done:{},sentences:[],bot:null,tests:0});}
function aiDone(k,label){const a=aiStore();if(a.done[k])return;a.done[k]=Date.now();coinStore().bal+=10;save();toast('🧠',`${label} complete!`,'+10 coins');}
const AI_ACTS=[
  {k:'teach',ic:'✏️',n:'Teach the Computer',d:'Draw examples and watch a computer learn to recognize them — the way real AI learns from data.'},
  {k:'words',ic:'💬',n:'Word Predictor',d:'Build a tiny language model that guesses the next word. It’s how chatbots write!'},
  {k:'bot',ic:'🤖',n:'Build a Chatbot',d:'Write rules for your own chatbot, then see what a real AI does differently.'},
  {k:'smart',ic:'🛡️',n:'Be AI-Smart',d:'Real-life puzzles: checking facts, staying private, spotting fakes, and fairness.'}];
function openAILab(){const a=aiStore();
  codeShell('🧠 AI Lab',`<p class="code-intro">AI (artificial intelligence) is software that <b>learns from examples</b> instead of following only the rules a person typed. Try all four labs to see how it works — and how to use it wisely.</p>
    <div class="ai-hub">${AI_ACTS.map(x=>`<button class="ai-card${a.done[x.k]?' done':''}" onclick="aiOpen('${x.k}')"><span class="ai-ic">${x.ic}</span><b>${x.n}</b><small>${x.d}</small><span class="code-prog">${a.done[x.k]?'✓ Done':'Start'}</span></button>`).join('')}</div>`);}
function aiOpen(k){({teach:openTeach,words:openWords,bot:openBot,smart:openSmart})[k]();}

// ═══ 1. TEACH THE COMPUTER ═══
const TM_PRESETS={shapes:['Circle','Triangle'],faces:['Happy 🙂','Sad 🙁'],arrows:['Up ⬆','Down ⬇'],letters:['X','O']};
const TM={labels:['Circle','Triangle'],ex:[[],[]],strokes:[],cur:null,mode:'train',tests:0,cx:null,lastFeat:null};
const TM_N=16;
// turn a drawing into 16×16 numbers: crop to the ink, keep its shape, center it, then soften
function tmFeatures(strokes){const pts=strokes.flat();if(pts.length<2)return null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
  const sz=Math.max(x1-x0,y1-y0,1),ox=(sz-(x1-x0))/2,oy=(sz-(y1-y0))/2,g=new Float32Array(TM_N*TM_N);
  const plot=(x,y)=>{const gx=Math.min(TM_N-1,Math.floor((x-x0+ox)/sz*(TM_N-0.001))),gy=Math.min(TM_N-1,Math.floor((y-y0+oy)/sz*(TM_N-0.001)));g[gy*TM_N+gx]=1;};
  for(const s of strokes){for(let i=0;i<s.length;i++){const [ax,ay]=s[i],[bx,by]=s[Math.min(i+1,s.length-1)],n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/(sz/TM_N/2)));for(let k=0;k<=n;k++)plot(ax+(bx-ax)*k/n,ay+(by-ay)*k/n);}}
  const b=new Float32Array(TM_N*TM_N);for(let y=0;y<TM_N;y++)for(let x=0;x<TM_N;x++){let s=0,w=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=TM_N||yy>=TM_N)continue;const k=dx||dy?0.5:1;s+=g[yy*TM_N+xx]*k;w+=k;}b[y*TM_N+x]=s/w;}
  return Array.from(b);}
function tmDist(a,b){let s=0;for(let i=0;i<a.length;i++){const d=a[i]-b[i];s+=d*d;}return Math.sqrt(s);}
// k-nearest neighbors: find the most similar examples and let them vote
function tmPredict(f,ex,k){const all=[];ex.forEach((list,c)=>list.forEach((e,i)=>all.push({c,i,d:tmDist(f,e.f)})));if(!all.length)return null;all.sort((p,q)=>p.d-q.d);
  const nn=all.slice(0,Math.min(k||3,all.length)),votes=ex.map(()=>0);for(const n of nn)votes[n.c]+=1/(0.5+n.d);const tot=votes.reduce((s,v)=>s+v,0)||1;
  const conf=votes.map(v=>v/tot),best=conf.indexOf(Math.max(...conf));return {best,conf,nn};}
function openTeach(){TM.strokes=[];TM.mode='train';
  codeShell('✏️ Teach the Computer',`<div class="ai-steps"><b>How it works:</b> You give the computer <b>examples</b> (this is called <b>training data</b>). When you draw something new, it finds the examples that look most like it and lets them vote. Real AI learns the same way — just from millions of examples.</div>
    <div class="tm-top"><label>Teach it to tell apart: <select onchange="tmPreset(this.value)">${Object.entries(TM_PRESETS).map(([k,v])=>`<option value="${k}"${v[0]===TM.labels[0]?' selected':''}>${v.join(' vs ')}</option>`).join('')}<option value="custom">My own two things…</option></select></label>
      <span id="tmCustom" class="tm-custom" hidden><input id="tmA" maxlength="16" placeholder="Sun" aria-label="First thing"> vs <input id="tmB" maxlength="16" placeholder="Moon" aria-label="Second thing"><button class="btn btn-sec" onclick="tmCustomOK()">OK</button></span></div>
    <div class="tm-wrap"><div class="tm-pad"><canvas id="tmCv" class="tm-cv" aria-label="Drawing pad. Draw with your finger or mouse."></canvas>
      <div class="tm-btns" id="tmBtns"></div><div class="tm-modes"><button id="tmTrainB" class="btn btn-sec" onclick="tmMode('train')">1 · Teach it</button><button id="tmTestB" class="btn btn-sec" onclick="tmMode('test')">2 · Test it</button></div></div>
      <div class="tm-side"><div id="tmGuess" class="tm-guess" aria-live="polite"></div><div id="tmEx" class="tm-ex"></div>
      <details class="tm-exp"><summary>🔬 Experiments to try</summary><ul>
        <li><b>Too little data:</b> Clear everything and teach just 1 example of each. Is it still good at guessing?</li>
        <li><b>Bad data:</b> On purpose, add 3 triangles to the circle group. What happens to its guesses? People call this “garbage in, garbage out.”</li>
        <li><b>Something new:</b> Draw a star. It must pick circle or triangle — it can only choose from what it was taught! Real AI can be confidently wrong, too.</li></ul></details></div></div>`,'openAILab()');
  tmSetup();tmDrawEx();tmMode('train');}
function tmPreset(v){const box=document.getElementById('tmCustom');
  if(v==='custom'){if(box)box.hidden=false;return;}if(box)box.hidden=true;TM.labels=TM_PRESETS[v].slice();TM.ex=[[],[]];tmDrawEx();tmMode('train');}
function tmCustomOK(){const a=(document.getElementById('tmA').value||'').trim().slice(0,16),b=(document.getElementById('tmB').value||'').trim().slice(0,16);
  if(!a||!b||a.toLowerCase()===b.toLowerCase()){toast('✏️','Type two different things','');return;}TM.labels=[a,b];TM.ex=[[],[]];document.getElementById('tmCustom').hidden=true;tmDrawEx();tmMode('train');}
function tmSetup(){const cv=document.getElementById('tmCv');const W=Math.min(320,cv.parentElement.clientWidth-8||300),d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=W*d;cv.style.width=cv.style.height=W+'px';
  TM.cx=null;try{TM.cx=cv.getContext('2d');}catch(e){}if(TM.cx){TM.cx.setTransform(d,0,0,d,0,0);}TM.W=W;tmPaint();
  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/(r.width||W),(e.clientY-r.top)*W/(r.height||W)];};
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}TM.cur=[pos(e)];TM.strokes.push(TM.cur);tmPaint();};
  cv.onpointermove=e=>{if(!TM.cur)return;TM.cur.push(pos(e));tmPaint();};
  cv.onpointerup=cv.onpointercancel=()=>{if(!TM.cur)return;TM.cur=null;if(TM.mode==='test')tmGuess();};}
function tmPaint(){const c=TM.cx;if(!c)return;const W=TM.W;c.fillStyle='#fff';c.fillRect(0,0,W,W);c.strokeStyle='#E2E8F0';c.lineWidth=1;c.strokeRect(0.5,0.5,W-1,W-1);
  c.strokeStyle='#1E293B';c.lineWidth=7;c.lineCap=c.lineJoin='round';for(const s of TM.strokes){c.beginPath();s.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(s.length===1)c.lineTo(s[0][0]+0.1,s[0][1]);c.stroke();}
  if(!TM.strokes.length){c.fillStyle='#94A3B8';c.font='700 15px Nunito,system-ui';c.textAlign='center';c.fillText(TM.mode==='train'?'Draw an example here':'Draw something to test',W/2,W/2);}}
function tmClear(){TM.strokes=[];tmPaint();const g=document.getElementById('tmGuess');if(g&&TM.mode==='test')g.innerHTML='<p>Draw something and I’ll guess!</p>';}
function tmMode(m){TM.mode=m;TM.strokes=[];tmPaint();document.getElementById('tmTrainB').classList.toggle('on',m==='train');document.getElementById('tmTestB').classList.toggle('on',m==='test');
  const enough=TM.ex.every(l=>l.length>=1);const b=document.getElementById('tmBtns');
  b.innerHTML=m==='train'?TM.labels.map((l,i)=>`<button class="btn btn-pri tm-add tm-c${i}" onclick="tmAdd(${i})">+ Add as “${esc(l)}”</button>`).join('')+`<button class="btn btn-sec" onclick="tmClear()">Clear</button>`
    :`<button class="btn btn-sec" onclick="tmClear()">Clear and draw again</button>`;
  document.getElementById('tmGuess').innerHTML=m==='train'?`<p>Draw a <b>${esc(TM.labels[0])}</b> or a <b>${esc(TM.labels[1])}</b>, then press the matching button. Add at least <b>3 of each</b>.</p>`
    :enough?'<p>Draw something and I’ll guess!</p>':'<p>Teach me at least one example of each first!</p>';}
function tmAdd(c){const f=tmFeatures(TM.strokes);if(!f){toast('✏️','Draw something first','');return;}const thumb=TM.strokes.map(s=>s.slice());TM.ex[c].push({f,thumb});TM.strokes=[];tmPaint();tmDrawEx();FX.click&&FX.click();
  if(TM.ex.every(l=>l.length>=3))document.getElementById('tmGuess').innerHTML='<p>✅ Nice training data! Now press <b>2 · Test it</b> and draw something new.</p>';}
function tmThumb(strokes,sz){const pts=strokes.flat();if(!pts.length)return '';let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
  const s=Math.max(x1-x0,y1-y0,1),p=s*0.15;return `<svg viewBox="${x0-p} ${y0-p} ${s+2*p} ${s+2*p}" width="${sz}" height="${sz}" aria-hidden="true">${strokes.map(st=>`<polyline points="${st.map(q=>q.map(v=>v.toFixed(0)).join(',')).join(' ')}" fill="none" stroke="#1E293B" stroke-width="${(s/12).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;}
function tmDrawEx(hl){const el=document.getElementById('tmEx');if(!el)return;
  el.innerHTML=TM.labels.map((l,c)=>`<div class="tm-grp tm-c${c}"><b>${esc(l)} · ${TM.ex[c].length} examples</b><div class="tm-ths">${TM.ex[c].map((e,i)=>`<span class="tm-th${hl&&hl.some(n=>n.c===c&&n.i===i)?' hl':''}">${tmThumb(e.thumb,40)}</span>`).join('')||'<small>None yet</small>'}</div></div>`).join('');}
function tmGuess(){const f=tmFeatures(TM.strokes),g=document.getElementById('tmGuess');if(!f||!g)return;const p=tmPredict(f,TM.ex,3);if(!p){g.innerHTML='<p>Teach me some examples first!</p>';return;}
  TM.tests++;const pct=p.conf.map(v=>Math.round(v*100));
  g.innerHTML=`<p class="tm-ans">I think it’s a <b>${esc(TM.labels[p.best])}</b>!</p>${TM.labels.map((l,i)=>`<div class="tm-bar tm-c${i}"><span>${esc(l)}</span><i style="width:${pct[i]}%"></i><em>${pct[i]}%</em></div>`).join('')}
    <p class="tm-why">Why? Your drawing looks most like the <b>${p.nn.length}</b> highlighted examples, so they voted.${pct[p.best]<70?' I’m not very sure — maybe teach me more examples?':''}</p>`;
  tmDrawEx(p.nn);if(TM.tests>=3&&TM.ex.every(l=>l.length>=3))aiDone('teach','Teach the Computer');}

// ═══ 2. WORD PREDICTOR (a tiny language model) ═══
const WP_BOOK=`the cat sat on the mat . the dog ran to the park . the cat ran up the tree . the dog likes to play in the park .
the bird sang a happy song . the bird flew over the tree . a big dog sat by the door . the little cat likes to sleep in the sun .
the rocket flew to the moon . the moon is bright at night . the stars shine at night . the sun is a big star .
we like to read books at school . the teacher read a story to the class . the class went to the park . we played a game at school .
the robot can move and turn . the robot likes to help . the robot found a red crystal . the team built a robot for the contest .
the dragon flew over the castle . the dragon likes to eat pizza . the knight read a map . the knight found the dragon in the cave .
i like to eat pizza . i like to play games . i like to read about space . my friend likes to play soccer in the park .
the sun is hot . the moon is cold . the cat is soft . the robot is smart . the game is fun . the story is funny .`;
const WP={n:1,model:null,words:[],temp:0.7};
function wpTokens(t){return String(t).toLowerCase().replace(/[^a-z' .!?]/g,' ').replace(/[!?]/g,' . ').split(/\s+/).filter(Boolean);}
// count which word follows each word (or each pair of words)
function wpTrain(text,n){const tk=wpTokens(text),m={};for(let i=0;i+n<tk.length;i++){const key=tk.slice(i,i+n).join(' '),nx=tk[i+n];(m[key]=m[key]||{})[nx]=(m[key][nx]||0)+1;}return m;}
function wpNext(m,ctx,n){const key=ctx.slice(-n).join(' ');let d=m[key];if(!d&&n>1)return null;if(!d)return null;const tot=Object.values(d).reduce((s,v)=>s+v,0);
  return Object.entries(d).map(([w,c])=>({w,p:c/tot})).sort((a,b)=>b.p-a.p);}
function wpPick(opts,temp){if(!opts||!opts.length)return null;if(temp<=0.05)return opts[0].w;const ws=opts.map(o=>Math.pow(o.p,1/temp)),tot=ws.reduce((s,v)=>s+v,0);let r=Math.random()*tot;for(let i=0;i<opts.length;i++){r-=ws[i];if(r<=0)return opts[i].w;}return opts[0].w;}
function wpText(){return WP_BOOK+' '+aiStore().sentences.join(' . ')+' .';}
function openWords(){WP.words=['the'];WP.model=wpTrain(wpText(),WP.n);const a=aiStore();
  codeShell('💬 Word Predictor',`<div class="ai-steps"><b>How it works:</b> This little model read a short book and <b>counted which word comes after each word</b>. To write, it picks a likely next word, then does it again and again. Chatbots like Ask Sparky work this way too — but they read billions of sentences and look much further back.</div>
    <div class="wp-wrap"><div class="wp-main"><div class="wp-story" id="wpStory" aria-live="polite"></div>
      <div class="wp-row"><button class="btn btn-pri" onclick="wpStep()">➕ Next word</button><button class="btn btn-pri" onclick="wpAuto()">✨ Write 12 words</button><button class="btn btn-sec" onclick="wpRestart()">↺ Start over</button></div>
      <div class="wp-row"><label>Start with: <input id="wpStart" value="the" maxlength="20" onchange="wpRestart(this.value)" aria-label="Starting word"></label>
        <label>Look back: <select onchange="WP.n=+this.value;WP.model=wpTrain(wpText(),WP.n);wpRestart()"><option value="1">1 word</option><option value="2">2 words</option></select></label>
        <label>Creativity <input type="range" min="0" max="1.5" step="0.1" value="${WP.temp}" oninput="WP.temp=+this.value" aria-label="Creativity"></label></div>
      <div id="wpOpts" class="wp-opts"></div></div>
      <div class="wp-side"><b>📚 Teach it your own sentences</b><small>Type a sentence and add it to the book. (Don’t type real names or addresses!)</small>
        <div class="wp-row"><input id="wpNew" maxlength="120" placeholder="the robot likes to dance" aria-label="New sentence"><button class="btn btn-sec" onclick="wpAdd()">Add</button></div>
        <div class="wp-mine">${a.sentences.map(s=>`<span>${esc(s)}</span>`).join('')||'<small>No sentences yet.</small>'}</div>
        <details class="tm-exp"><summary>🔬 Experiments to try</summary><ul><li>Set creativity to 0. It always picks the most likely word — boring and repeats!</li><li>Set creativity high. It gets creative… and silly.</li><li>Switch “look back” to 2 words. The sentences make more sense, because it remembers more.</li><li>Add 3 sentences about your favorite thing, then start with a word from them.</li></ul></details></div></div>`,'openAILab()');
  wpShow();}
function wpShow(){const st=document.getElementById('wpStory'),op=document.getElementById('wpOpts');if(!st)return;st.textContent=WP.words.join(' ').replace(/ \./g,'.');
  const opts=wpNext(WP.model,WP.words,WP.n);
  const ctxw=WP.words.slice(-WP.n).join(' ');
  op.innerHTML=opts?`<b>What could come next ${ctxw==='.'?'at the start of a new sentence':`after “${esc(ctxw.replace(/ \./g,'.'))}”`}?</b>${opts.slice(0,6).map(o=>`<button class="wp-opt" onclick="wpUse('${o.w.replace(/'/g,"\\'")}')"><span>${esc(o.w==='.'?'(end of sentence)':o.w)}</span><i style="width:${Math.round(o.p*100)}%"></i><em>${Math.round(o.p*100)}%</em></button>`).join('')}`
    :`<b>Hmm — I never saw “${esc(WP.words.slice(-WP.n).join(' '))}” in my book, so I don’t know what comes next.</b> That’s why AI needs lots of training data! Try another start word or teach me a sentence.`;}
function wpUse(w){WP.words.push(w);if(WP.words.length>60)WP.words=WP.words.slice(-60);wpShow();}
function wpStep(){const w=wpPick(wpNext(WP.model,WP.words,WP.n),WP.temp);if(w)wpUse(w);else wpShow();}
function wpAuto(){for(let i=0;i<12;i++){const w=wpPick(wpNext(WP.model,WP.words,WP.n),WP.temp);if(!w)break;WP.words.push(w);}wpShow();const a=aiStore();a.stories=(a.stories||0)+1;save();
  if(a.stories>=1&&a.sentences.length>=1)aiDone('words','Word Predictor');}
function wpRestart(s){const v=wpTokens(s||(document.getElementById('wpStart')||{}).value||'the');WP.words=v.length?v:['the'];wpShow();}
function wpAdd(){const el=document.getElementById('wpNew');const t=(el.value||'').trim();if(wpTokens(t).length<3){toast('✏️','Type a sentence of 3+ words','');return;}const a=aiStore();a.sentences.push(t.slice(0,120));if(a.sentences.length>30)a.sentences.shift();save();
  WP.model=wpTrain(wpText(),WP.n);el.value='';const m=document.querySelector('.wp-mine');if(m)m.innerHTML=a.sentences.map(s=>`<span>${esc(s)}</span>`).join('');if((a.stories||0)>=1)aiDone('words','Word Predictor');}

// ═══ 3. BUILD A CHATBOT ═══
function botStore(){const a=aiStore();if(!a.bot)a.bot={name:'Beep',emoji:'🤖',rules:[{k:'hi, hello, hey',r:'Hi! I’m Beep the chatbot. Ask me about robots!'},{k:'robot',r:'Robots follow programs. I follow rules too!'},{k:'name',r:'My name is Beep.'}],fallback:'Sorry, I don’t know that one. I only know my rules!',log:[]};return a.bot;}
function botReply(bot,msg){const m=' '+String(msg).toLowerCase().replace(/[^a-z0-9 ]/g,' ')+' ';
  for(let i=0;i<bot.rules.length;i++){const keys=bot.rules[i].k.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);if(keys.some(k=>m.includes(' '+k+' ')||(k.length>3&&m.includes(k))))return {text:bot.rules[i].r,rule:i};}
  return {text:bot.fallback,rule:-1};}
function openBot(){const b=botStore();
  codeShell('🤖 Build a Chatbot',`<div class="ai-steps"><b>How it works:</b> Your chatbot uses <b>rules</b>: if a message has certain words, it gives the reply you wrote. That’s how early chatbots worked. Modern AI chatbots learned from huge amounts of text instead, so they can answer things nobody wrote a rule for — but they can still be wrong.</div>
    <div class="bot-wrap"><div class="bot-rules"><div class="wp-row"><input id="botName" value="${esc(b.name)}" maxlength="16" aria-label="Chatbot name" onchange="botStore().name=this.value.slice(0,16)||'Beep';save()"><input id="botEmoji" value="${esc(b.emoji)}" maxlength="4" aria-label="Chatbot emoji" class="bot-emo" onchange="botStore().emoji=this.value||'🤖';save()"></div>
      <b>Rules</b><div id="botRules"></div><button class="btn btn-sec" onclick="botAddRule()">+ Add a rule</button>
      <label class="bot-fb">If no rule matches, say: <input value="${esc(b.fallback)}" maxlength="120" onchange="botStore().fallback=this.value.slice(0,120);save()" aria-label="Reply when no rule matches"></label></div>
      <div class="bot-chat"><div id="botLog" class="bot-log" aria-live="polite"></div><div class="wp-row"><input id="botIn" maxlength="140" placeholder="Say something to your bot…" aria-label="Message" onkeydown="if(event.key==='Enter')botSend()"><button class="btn btn-pri" onclick="botSend()">Send</button></div>
        <div id="botCmp" class="bot-cmp"></div></div></div>`,'openAILab()');
  botDrawRules();botDrawLog();}
function botDrawRules(){const b=botStore(),el=document.getElementById('botRules');if(!el)return;
  el.innerHTML=b.rules.map((r,i)=>`<div class="bot-rule" id="botR${i}"><span>If the message has</span><input value="${esc(r.k)}" maxlength="60" aria-label="Rule ${i+1} words (separate with commas)" onchange="botStore().rules[${i}].k=this.value;save()">
    <span>reply</span><input value="${esc(r.r)}" maxlength="140" aria-label="Rule ${i+1} reply" onchange="botStore().rules[${i}].r=this.value;save()"><button class="bot-del" onclick="botStore().rules.splice(${i},1);save();botDrawRules()" aria-label="Delete rule ${i+1}">✕</button></div>`).join('');}
function botAddRule(){const b=botStore();if(b.rules.length>=12)return;b.rules.push({k:'',r:''});save();botDrawRules();const ins=document.querySelectorAll('#botRules .bot-rule:last-child input');if(ins[0])ins[0].focus();}
function botDrawLog(){const b=botStore(),el=document.getElementById('botLog');if(!el)return;
  el.innerHTML=b.log.slice(-20).map(m=>`<div class="bot-msg ${m.who}">${m.who==='bot'?`<span class="bot-av">${esc(b.emoji)}</span>`:''}<p>${esc(m.t)}${m.who==='bot'?`<small>${m.rule>=0?`used rule ${m.rule+1}`:'no rule matched'}</small>`:''}</p></div>`).join('')||`<p class="muted">Say hi to ${esc(b.name)}!</p>`;el.scrollTop=1e6;}
let BOT_LASTQ='';
function botSend(){const inp=document.getElementById('botIn'),t=(inp.value||'').trim();if(!t)return;inp.value='';BOT_LASTQ=t;const b=botStore(),r=botReply(b,t);
  b.log.push({who:'me',t});b.log.push({who:'bot',t:r.text||'…',rule:r.rule});if(b.log.length>40)b.log=b.log.slice(-40);const a=aiStore();a.tests=(a.tests||0)+1;save();botDrawLog();
  document.querySelectorAll('.bot-rule').forEach((el,i)=>el.classList.toggle('fired',i===r.rule));
  const cmp=document.getElementById('botCmp');
  cmp.innerHTML=r.rule<0?`<p>🤔 <b>No rule matched.</b> A rule-based bot only knows what you wrote. ${SPARKY_AI?`<button class="btn btn-sec" onclick="botAskAI()">Ask a real AI the same thing</button>`:'A real AI chatbot learned patterns from lots of text, so it would try to answer — but you should still check what it says!'}</p>`:'';
  if(b.rules.filter(x=>x.k.trim()&&x.r.trim()).length>=4&&a.tests>=4)aiDone('bot','Build a Chatbot');}
async function botAskAI(){const q=BOT_LASTQ;const cmp=document.getElementById('botCmp');if(!SPARKY_AI||!cmp)return;cmp.innerHTML='<p>Asking a real AI…</p>';
  try{const r=await SPARKY_AI([{role:'user',content:`You are answering a child in grades 4-8 who is learning how AI chatbots differ from rule-based bots. Be kind, safe and brief (2 sentences). If the question asks for personal information or anything unsafe, gently decline. Question: ${String(q).slice(0,200)}`}],{cache:false,modelTier:'quick'});
    cmp.innerHTML=`<div class="bot-real"><b>✨ Real AI said:</b><p>${esc((r&&r.text||'').trim()||'…')}</p><small>Nobody wrote a rule for this — the AI learned patterns from lots of text. That makes it flexible, but it can still make mistakes, so check important facts!</small></div>`;}
  catch(e){cmp.innerHTML='<p>The real AI couldn’t answer just now. Try again later.</p>';}}

// ═══ 4. BE AI-SMART ═══
const AI_SMART=[
  {q:'You ask an AI chatbot for a fact for your school report. It sounds very sure. What should you do?',o:['Copy it — AI is always right','Check it in a trusted source, like a book or a teacher-approved website','Ask the same AI again until it agrees'],a:1,e:'AI can sound confident and still be wrong (sometimes it even makes things up). Always double-check important facts.'},
  {q:'A chatbot in a game asks for your home address and school name. What do you do?',o:['Tell it — it’s just a computer','Don’t share it, and tell a grown-up','Share only your school'],a:1,e:'Never share private information like your address, school, full name or passwords with any app or AI. Tell a grown-up you trust.'},
  {q:'You see a picture online of a cat riding a dolphin. It looks real. What’s true?',o:['If it looks real, it is real','AI can make pictures that look real but aren’t — look for clues and check where it came from','Only videos can be fake'],a:1,e:'AI can create realistic fake pictures, videos and voices. Look for odd details (hands, text, shadows) and check trusted sources.'},
  {q:'An AI learned to recognize dogs from pictures of only big dogs. A friend shows it a tiny puppy. What might happen?',o:['It recognizes the puppy perfectly','It might get it wrong, because its training data didn’t include small dogs','It learns about puppies by itself instantly'],a:1,e:'AI only knows what was in its training data. Missing examples cause mistakes — this is called bias. Good data includes all kinds of examples.'},
  {q:'Your teacher says you may use AI to help study, but not to write your essay. What’s a good way to use it?',o:['Have AI write the essay and change a few words','Ask AI to quiz you or explain an idea, then write the essay yourself','Don’t tell anyone you used it'],a:1,e:'Follow your teacher’s rules. Use AI to learn and practice — like a tutor — not to do the work for you. Be honest about how you used it.'},
  {q:'Which of these uses AI?',o:['A light switch','A phone app that recognizes a song from a few seconds of music','A pencil sharpener'],a:1,e:'Song recognition learned patterns from millions of songs — that’s AI. Things that just follow a fixed action (a switch) aren’t AI.'},
  {q:'An AI chatbot says something mean or upsetting to you. What should you do?',o:['Argue with it for an hour','Stop chatting and tell a grown-up you trust','Keep it a secret'],a:1,e:'AI can produce hurtful or wrong things. You did nothing wrong — stop, and tell a trusted grown-up.'},
  {q:'A robot your team built bumps into the wall because of a bug. Who should fix it?',o:['Nobody — robots fix themselves','The people who built and programmed it','The wall'],a:1,e:'People design, program and test robots and AI, so people are responsible for fixing mistakes and making them safe and fair.'}];
const SMART={i:0,right:0,answered:false,order:[]};
function openSmart(){SMART.i=0;SMART.right=0;SMART.order=shuf(AI_SMART.map((_,i)=>i));codeShell('🛡️ Be AI-Smart','<div id="smartBox" class="smart-box"></div>','openAILab()');smartShow();}
function smartShow(){const box=document.getElementById('smartBox');if(!box)return;SMART.answered=false;
  if(SMART.i>=AI_SMART.length){const pass=SMART.right>=6;if(pass)aiDone('smart','Be AI-Smart');
    box.innerHTML=`<div class="smart-end"><div class="smart-badge">${pass?'🛡️':'📘'}</div><b>${SMART.right} of ${AI_SMART.length} right</b><p>${pass?'You earned the <b>AI-Smart</b> badge! You know how to use AI wisely and safely.':'Good try! Get 6 or more right to earn the AI-Smart badge.'}</p><div class="wp-row"><button class="btn btn-pri" onclick="openSmart()">Try again</button><button class="btn btn-sec" onclick="openAILab()">Back to AI Lab</button></div></div>`;return;}
  const it=AI_SMART[SMART.order[SMART.i]],ord=shuf(it.o.map((_,i)=>i));
  box.innerHTML=`<div class="smart-n">Question ${SMART.i+1} of ${AI_SMART.length}</div><div class="q-text">${it.q}</div><div class="opts">${ord.map(i=>`<button class="opt" data-i="${i}" onclick="smartAns(${i})">${it.o[i]}</button>`).join('')}</div><div id="smartFb"></div>`;}
function smartAns(i){if(SMART.answered)return;SMART.answered=true;const it=AI_SMART[SMART.order[SMART.i]],ok=i===it.a;if(ok)SMART.right++;
  document.querySelectorAll('#smartBox .opt').forEach(b=>{b.disabled=true;const bi=+b.dataset.i;if(bi===it.a)b.classList.add('correct');else if(bi===i)b.classList.add('wrong');});
  document.getElementById('smartFb').innerHTML=`<div class="qb-learn"><b>${ok?'✅ Right!':'Not quite.'}</b> ${it.e}</div><button class="btn btn-pri smart-next" onclick="SMART.i++;smartShow()">Next ▸</button>`;}

// ---- hook into the Code hub and the parent report ----
const _rtAI=renderTab;
renderTab=function(){_rtAI.apply(this,arguments);if(ST.tab!=='code'||!codeOK())return;const soon=[...document.querySelectorAll('#tabContent .code-card.soon')].find(c=>c.textContent.includes('AI Lab'));if(!soon)return;
  const n=Object.keys(aiStore().done).length;soon.outerHTML=`<button class="code-card ai" onclick="openAILab()"><span class="code-ic">🧠</span><b>AI Lab</b><small>Teach a computer to recognize drawings, build a word-predicting AI and a chatbot, and learn to use AI wisely.</small><span class="code-prog">${n}/4 labs</span></button>`;};
const _rrCode=renderReport;
renderReport=function(){_rrCode.apply(this,arguments);if(!codeOK())return;const after=document.querySelector('.report .qs-rep')||document.querySelector('.report .ag-limit')||document.querySelector('.report .tf-card');if(!after)return;
  const s=codeStore(),stars=RB_LEVELS.reduce((t,l)=>t+((s.robot[l.id]||{}).stars||0),0),missions=RB_LEVELS.filter(l=>(s.robot[l.id]||{}).stars).length,games=Object.keys(s.game).length,ai=aiStore();
  if(!missions&&!games&&!Object.keys(ai.done).length)return;
  after.insertAdjacentHTML('afterend',`<div class="rep-box code-rep"><h2>💻 Spark Code</h2><ul>
    <li>🤖 Robot Lab: ${missions} of ${RB_LEVELS.length} missions (${stars} stars)${(s.robot.run||{}).best!=null?` · best competition score ${s.robot.run.best}`:''}</li>
    <li>🎮 Game Maker: ${games} game${games===1?'':'s'} made</li>
    <li>🧠 AI Lab: ${AI_ACTS.filter(x=>ai.done[x.k]).map(x=>x.n).join(', ')||'not started'}</li></ul>
    <p class="muted">Covers ideas in Virginia’s Computer Science standards: algorithms and programming (sequences, loops, conditions, variables, events), sensors and robots, and AI and its impacts.</p></div>`);};
