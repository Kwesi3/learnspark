// ═══════════════════════════════════════════════════════════════
// ASK SPARKY — a homework helper that asks Claude. Only in the claude.ai copy (the `sample`
// capability); hidden everywhere else. Sparky gives hints first and shows a full worked answer
// only after two hints or when the child asks to see it. Photos of homework are sent with the
// question and never stored. A short log of questions (text only) stays on this device for grown-ups.
// ═══════════════════════════════════════════════════════════════
let SPARKY_AI=null,SPARKY_IMG=false;
(async()=>{try{if(window.claude&&window.claude.use){SPARKY_AI=await window.claude.use('sample');
  if(SPARKY_AI){try{SPARKY_IMG=!!(await SPARKY_AI.limits()).images;}catch(e){SPARKY_IMG=false;}askRefresh();}}}catch(e){SPARKY_AI=null;}})();
const ASK={open:false,msgs:[],hints:0,ctx:null,img:null,busy:false,listening:false,ctrl:null,practice:null};

function askRules(){const g=ST.grade||4;return `You are Sparky, a cheerful cartoon rocket who tutors a grade ${g} student in Virginia (Virginia Standards of Learning).
Rules:
- Talk like a kind teacher to a ${g+5}-year-old: short sentences, everyday words, 2 to 5 sentences per reply. Plain text only, no markdown, no links.
- HINTS FIRST. Do not give the final answer right away. Hint 1: ask a guiding question or point to the first step. Hint 2: show the next step more clearly.
- Hints already given in this conversation: ${ASK.hints}. Only if that number is 2 or more, or the child clearly asks to see the answer, show a complete worked solution step by step and say the answer.
- If the child gives an answer, say whether it is right. If it is wrong, say what went well and give a hint, without shaming.
- Stay on schoolwork (math, reading, writing, science, history). If asked about anything else, kindly steer back to learning.
- Never ask for or repeat personal information (full name, address, school, passwords). If the child seems upset, unsafe, or talks about being hurt, tell them kindly to talk to a grown-up they trust right away, and stop tutoring on that topic.
- If a photo is unclear or not schoolwork, say so and ask for a clearer picture of the problem.
- Never make up facts; if unsure, say so.`;}
function askContextText(){const c=ASK.ctx;if(!c)return '';
  return `\nThe child is working on this ${c.kind}${c.sol?` (SOL ${c.sol})`:''}:\n${c.text}${c.opts?`\nChoices: ${c.opts.join(' | ')}`:''}${c.answer?`\nCorrect answer (for your hints only; do not reveal unless allowed): ${c.answer}`:''}`;}

// context: the question on screen, or the study guide page
function askCurrentContext(){
  if(typeof SGS!=='undefined'&&document.querySelector('.sg-card')&&SGS.gen&&STUDY[SGS.gen]){const g=STUDY[SGS.gen];const card=document.querySelector('.sg-card');
    return {kind:'study guide page',sol:(findSkill(SGS.subj,SGS.code)||{}).code,text:`${g.title}: ${sgText(card.innerText||'').slice(0,1500)}`};}
  if(typeof SESSION!=='undefined'&&SESSION.q&&document.querySelector('.qc')){const q=SESSION.q;const ans=q.answer!=null?q.answer:(q.answers||q.correct);
    return {kind:'practice question',sol:q.sol||SESSION.code,text:plain(q.question||(q.passage||'')).slice(0,1200),opts:(q.opts||[]).map(o=>plain(String(o))),answer:ans!=null?plain(Array.isArray(ans)?ans.join(', '):String(ans)):null};}
  return null;}

function askOpen(fromQuestion){if(!SPARKY_AI)return;ASK.open=true;
  const ctx=fromQuestion?askCurrentContext():null;
  if(!ASK.msgs.length||JSON.stringify(ctx)!==JSON.stringify(ASK.ctx)){ASK.msgs=[];ASK.hints=0;ASK.img=null;ASK.practice=null;}
  ASK.ctx=ctx;askDraw();}
function askClose(){ASK.open=false;if(ASK.ctrl)ASK.ctrl.abort();askMicStop();const s=document.getElementById('askSheet');if(s)s.remove();}
function askDraw(){let el=document.getElementById('askSheet');
  if(!el){el=document.createElement('div');el.className='sheet-wrap';el.id='askSheet';el.onclick=e=>{if(e.target===el)askClose();};document.body.appendChild(el);}
  el.innerHTML=`<div class="sheet ask" role="dialog" aria-label="Ask Sparky">
    <div class="sheet-h"><span class="ask-h">${mascot(40,ASK.busy?'think':'wave')} Ask Sparky</span><button class="icon-btn" onclick="askClose()" aria-label="Close">✕</button></div>
    ${ASK.ctx?`<div class="ask-ctx"><b>Helping with:</b> <span id="askCtx"></span></div>`:''}
    <div class="ask-log" id="askLog" aria-live="polite"></div>
    ${ASK.practice?'<div id="askPractice" class="ask-practice"></div>':''}
    <div class="ask-chips"></div>
    <div class="ask-in">
      <label class="ask-photo${SPARKY_IMG?'':' hide'}" title="Snap a homework problem" aria-label="Take or choose a photo of a homework problem">📷<input type="file" accept="image/*" capture="environment" onchange="askPhoto(this)"></label>
      <textarea id="askTxt" rows="1" placeholder="${ASK.ctx?'Ask about this question…':'Ask Sparky anything about schoolwork…'}" aria-label="Your question"></textarea>
      ${typeof CLAUDE_DICT!=='undefined'&&CLAUDE_DICT?`<button class="ask-mic${ASK.listening?' on':''}" onclick="askMic()" aria-pressed="${ASK.listening}" aria-label="Talk to Sparky">🎤</button>`:''}
      <button class="btn btn-pri ask-send" onclick="askSend()" ${ASK.busy?'disabled':''}>Send</button></div>
    ${ASK.img?`<div class="ask-imgnote">📷 Photo attached <button class="link-btn" onclick="ASK.img=null;askDraw()">remove</button></div>`:''}
    <p class="ask-note muted">Sparky can make mistakes. Check big answers with a grown-up.</p></div>`;
  // chips (built safely)
  const chips=el.querySelector('.ask-chips');chips.textContent='';
  (ASK.ctx?['I don’t get it','Give me a hint','Is my answer right?','Show me the answer']:['Help me with my homework','Explain something to me','Quiz me']).forEach(t=>{
    const b=document.createElement('button');b.className='ask-chip';b.textContent=t;b.onclick=()=>{document.getElementById('askTxt').value=t;askSend();};chips.appendChild(b);});
  if(ASK.ctx)document.getElementById('askCtx').textContent=ASK.ctx.text.slice(0,140)+(ASK.ctx.text.length>140?'…':'');
  const log=document.getElementById('askLog');
  if(!ASK.msgs.length){const p=document.createElement('p');p.className='ask-msg a';p.textContent=ASK.ctx?'Hi! I’m here to help you think it through. What part is tricky?':`Hi ${ST.name||''}! Ask me about any schoolwork${SPARKY_IMG?', or snap a photo of a homework problem':''}.`;log.appendChild(p);}
  ASK.msgs.forEach((m,i)=>{const p=document.createElement('div');p.className='ask-msg '+(m.role==='user'?'u':'a');p.textContent=m.content||'…';
    if(m.role==='assistant'&&m.content&&!ASK.busy){const sp=document.createElement('button');sp.className='ask-say';sp.setAttribute('aria-label','Read this out loud');sp.textContent='🔊';sp.onclick=()=>sayText(m.content,.92);p.appendChild(sp);}
    log.appendChild(p);});
  if(ASK.practice)askDrawPractice();
  const last=ASK.msgs[ASK.msgs.length-1];
  if(last&&last.role==='assistant'&&!ASK.busy&&ASK.msgs.length>=2&&!ASK.practice){const b=document.createElement('button');b.className='btn btn-sec ask-more';b.textContent='🎯 Practice 3 like this';b.onclick=askMakePractice;log.appendChild(b);}
  log.scrollTop=log.scrollHeight;const t=document.getElementById('askTxt');
  t.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();askSend();}});}

async function askPhoto(inp){const f=inp.files&&inp.files[0];if(!f)return;
  // shrink big phone photos before sending
  try{const bmp=await createImageBitmap(f);const s=Math.min(1,1600/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);ASK.img=await new Promise(r=>c.toBlob(r,'image/jpeg',0.85));}catch(e){ASK.img=f;}
  const t=document.getElementById('askTxt');const keep=t?t.value:'';askDraw();const t2=document.getElementById('askTxt');if(t2){t2.value=keep||'Can you help me with this problem?';t2.focus();}}

async function askSend(){if(ASK.busy||!SPARKY_AI)return;const t=document.getElementById('askTxt');const txt=(t&&t.value||'').trim();if(!txt&&!ASK.img)return;
  askMicStop();const userText=txt||'Can you help me with this problem?';
  if(/answer|show me|just tell/i.test(userText))ASK.wantAnswer=true;
  ASK.msgs.push({role:'user',content:userText+(ASK.img?' [photo]':'')});askLogPush(userText,!!ASK.img);
  const reply={role:'assistant',content:''};ASK.msgs.push(reply);ASK.busy=true;askDraw();
  const convo=ASK.msgs.slice(0,-1).map((m,i)=>({role:m.role,content:i===0?`${askRules()}${askContextText()}\n\nChild: ${m.content}`:m.content}));
  ASK.ctrl=new AbortController();const img=ASK.img;ASK.img=null;
  try{const r=await SPARKY_AI(convo,{signal:ASK.ctrl.signal,cache:false,modelTier:img?'default':'quick',images:img?[img]:undefined,
      onText:({text})=>{reply.content=text==='Thinking...'?'Thinking…':text;const msgs=document.querySelectorAll('#askLog .ask-msg.a');const el=msgs[msgs.length-1];if(el)el.textContent=reply.content;}});
    reply.content=(r&&r.text||'').trim()||'Hmm, I’m not sure. Can you ask another way?';
    if(!/^(yes|right|correct|great|nice)/i.test(reply.content))ASK.hints++;}
  catch(e){reply.content=e&&e.code==='not_granted'?'Sparky needs permission to help. A grown-up can allow it, then try again.':e&&e.code==='rate_limited'?'Sparky needs a short rest. Try again in a minute!':e&&e.name==='AbortError'?'(stopped)':'Sparky couldn’t answer just now. Try again in a moment.';
    if(e&&e.code==='not_granted'){SPARKY_AI=null;askRefresh();}}
  ASK.busy=false;ASK.ctrl=null;if(ASK.open)askDraw();}

// "Practice 3 like this": Sparky writes three similar problems with answers; the child answers them here.
async function askMakePractice(){if(ASK.busy)return;ASK.busy=true;askDraw();
  const convo=ASK.msgs.filter(m=>m.content).map(m=>m.role==='user'?'Child: '+m.content:'Sparky: '+m.content).join('\n');
  try{const r=await SPARKY_AI.json(`${askRules()}${askContextText()}\nConversation so far:\n${convo}\n\nWrite 3 new practice problems like the one above for a grade ${ST.grade||4} student, a little easier first and a little harder last. Each has 4 answer choices with exactly one correct. Reply as JSON: {"problems":[{"q":"...","choices":["...","...","...","..."],"answer":"one of the choices exactly","why":"one short sentence"}]}`,{cache:false,modelTier:'default'});
    const ps=(r&&r.problems||[]).filter(p=>p&&p.q&&Array.isArray(p.choices)&&p.choices.length>=2&&p.choices.includes(p.answer)).slice(0,3);
    ASK.practice=ps.length?{ps:ps.map(p=>({...p,choices:shuf(p.choices),picked:null})),c:0}:null;
    if(!ps.length)ASK.msgs.push({role:'assistant',content:'I couldn’t make practice problems this time. Try asking again!'});}
  catch(e){ASK.msgs.push({role:'assistant',content:'I couldn’t make practice problems just now.'});}
  ASK.busy=false;askDraw();}
function askDrawPractice(){const box=document.getElementById('askPractice');if(!box)return;box.textContent='';const P=ASK.practice;
  const h=document.createElement('div');h.className='les-k';h.textContent='Your turn — 3 practice problems';box.appendChild(h);
  P.ps.forEach((p,i)=>{const d=document.createElement('div');d.className='ask-pq';const q=document.createElement('p');q.className='ask-pqq';q.textContent=`${i+1}. ${p.q}`;d.appendChild(q);
    p.choices.forEach(ch=>{const b=document.createElement('button');b.className='opt';b.textContent=ch;
      if(p.picked!==null){b.disabled=true;if(ch===p.answer)b.classList.add('correct');else if(ch===p.picked)b.classList.add('wrong');}
      b.onclick=()=>{p.picked=ch;if(ch===p.answer){P.c++;FX.correct();ST.xp+=2;save();}else FX.wrong();askDraw();};d.appendChild(b);});
    if(p.picked!==null){const w=document.createElement('p');w.className='ask-why';w.textContent=(p.picked===p.answer?'✓ ':'Answer: '+p.answer+'. ')+(p.why||'');d.appendChild(w);}
    box.appendChild(d);});
  if(P.ps.every(p=>p.picked!==null)){const s=document.createElement('p');s.className='ask-score';s.textContent=`You got ${P.c} of ${P.ps.length}! ${P.c===P.ps.length?'You’ve got it! 🚀':'Ask me about the ones you missed.'}`;box.appendChild(s);}}

// voice: reuse the claude.ai dictation already used by Story Time
function askMic(){if(typeof CLAUDE_DICT==='undefined'||!CLAUDE_DICT)return;if(ASK.listening)return askMicStop();
  ASK.listening=true;CLAUDE_DICT.start().catch(()=>{ASK.listening=false;askDraw();});askDraw();}
function askMicStop(){if(!ASK.listening)return;ASK.listening=false;try{CLAUDE_DICT.stop();}catch(e){}}
const _pfAsk=pushFinal;
pushFinal=function(t){if(ASK.listening){const el=document.getElementById('askTxt');if(el&&t&&t.trim())el.value=(el.value?el.value+' ':'')+t.trim();return;}return _pfAsk.apply(this,arguments);};

// grown-up log (text only, this device)
function askLogPush(text,photo){const x=ST.extras||(ST.extras={});const L=x.askLog||(x.askLog=[]);
  L.push({d:Date.now(),t:text.slice(0,200),p:photo?1:0,ctx:ASK.ctx?ASK.ctx.sol||ASK.ctx.kind:''});if(L.length>60)L.shift();save();}
const _rrAsk=renderReport;
renderReport=function(){_rrAsk.apply(this,arguments);const L=(ST.extras&&ST.extras.askLog)||[];if(!SPARKY_AI&&!L.length)return;
  const h=document.querySelector('.report .rep-head');if(!h)return;const box=document.createElement('div');box.className='rep-box';
  const t=document.createElement('h2');t.textContent='🚀 Questions asked to Sparky';box.appendChild(t);
  if(!L.length){const p=document.createElement('p');p.className='muted';p.textContent='None yet. Questions appear here (text only — photos are not saved).';box.appendChild(p);}
  else{const ul=document.createElement('ul');ul.className='ask-hist';L.slice(-12).reverse().forEach(e=>{const li=document.createElement('li');
    li.textContent=`${new Date(e.d).toLocaleDateString()} · ${e.ctx?e.ctx+' · ':''}${e.p?'📷 ':''}${e.t}`;ul.appendChild(li);});box.appendChild(ul);}
  const tf=document.querySelector('.report .tf-card');(tf||h).insertAdjacentElement('afterend',box);};

// buttons: on questions, study guides, and the home tools
function askBtnHTML(cls){return SPARKY_AI?`<button class="ask-btn ${cls||''}" onclick="askOpen(true)" aria-label="Ask Sparky for help">${mascot(26,'wave')}<span>Ask Sparky</span></button>`:'';}
function askRefresh(){try{askInject();askQBtn();}catch(e){}}
function askInject(){if(!SPARKY_AI||document.querySelector('.ask-btn'))return;
  const sg=document.querySelector('.sg-card .speak');if(sg){sg.insertAdjacentHTML('afterend',askBtnHTML('in-sg'));return;}
}
// practice and review questions only — never during a practice test
function askAllowedHere(){return typeof SESSION!=='undefined'&&SESSION&&['skill','review'].includes(SESSION.mode);}
const _rqAsk=renderQuestion;
renderQuestion=function(){const r=_rqAsk.apply(this,arguments);
  askQBtn();return r;};
function askQBtn(){if(!SPARKY_AI||!askAllowedHere()||document.querySelector('.ask-btn.in-q'))return;
  const qt=[...document.querySelectorAll('.qc .q-text')].pop();if(qt)qt.insertAdjacentHTML('afterend',askBtnHTML('in-q'));}
const _setScreenAsk=setScreen;
setScreen=function(){const r=_setScreenAsk.apply(this,arguments);if(SPARKY_AI)setTimeout(askInject,0);return r;};
const _rtAsk=renderTab;
renderTab=function(){_rtAsk.apply(this,arguments);if(!SPARKY_AI||ST.tab!=='learn')return;const c=document.getElementById('tabContent');const dp=c&&c.querySelector('.dp');
  if(dp&&!c.querySelector('.ask-home'))dp.insertAdjacentHTML('beforebegin',`<button class="cl-panel ask-home" onclick="askOpen(false)">${mascot(52,'wave')}<span><b>Ask Sparky</b><small>Stuck on homework? Ask a question${SPARKY_IMG?' or snap a photo':''}.</small></span><span class="cl-btn">Ask</span></button>`);};
