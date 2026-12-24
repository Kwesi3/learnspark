// AI Lab: the drawing recognizer learns from examples; the word model counts next words; chatbot rules; AI-Smart quiz; hub + report.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://x.github.io/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
w.eval("for(const k of Object.keys(FX))if(typeof FX[k]==='function'&&!['isOn','toggle'].includes(k))FX[k]=()=>{};window.confetti=()=>{};window.toast=()=>{};");
w.eval("(()=>{const p=blankLearner('A',5,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);})()");
// hand-drawn-ish shapes with random size, position and wobble
let seed=7;const R=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
const circle=()=>{const cx=60+R()*180,cy=60+R()*180,r=25+R()*60,pts=[];for(let a=0;a<=Math.PI*2+0.3;a+=0.25)pts.push([cx+Math.cos(a)*r*(1+(R()-.5)*.12),cy+Math.sin(a)*r*(1+(R()-.5)*.12)]);return [pts];};
const tri=()=>{const cx=60+R()*180,cy=60+R()*180,r=25+R()*60,c=[[cx,cy-r],[cx+r*.95,cy+r*.7],[cx-r*.95,cy+r*.7],[cx,cy-r]],pts=[];
  for(let i=0;i<3;i++)for(let k=0;k<=8;k++)pts.push([c[i][0]+(c[i+1][0]-c[i][0])*k/8+(R()-.5)*4,c[i][1]+(c[i+1][1]-c[i][1])*k/8+(R()-.5)*4]);return [pts];};
w.__mk=JSON.stringify({c:Array.from({length:5},circle),t:Array.from({length:5},tri),tc:Array.from({length:30},circle),tt:Array.from({length:30},tri)});
const acc=w.eval(`(()=>{const D=JSON.parse(window.__mk);const ex=[D.c.map(s=>({f:tmFeatures(s)})),D.t.map(s=>({f:tmFeatures(s)}))];let right=0;
  for(const s of D.tc)if(tmPredict(tmFeatures(s),ex,3).best===0)right++;for(const s of D.tt)if(tmPredict(tmFeatures(s),ex,3).best===1)right++;return right/60;})()`);
acc>=0.85?ok(`trained on 5 circles + 5 triangles, it recognizes ${Math.round(acc*100)}% of 60 new drawings (any size or place)`):bad('recognizer accuracy '+acc);
const accBad=w.eval(`(()=>{const D=JSON.parse(window.__mk);const ex=[D.c.map(s=>({f:tmFeatures(s)})).concat(D.t.slice(0,5).map(s=>({f:tmFeatures(s)}))),D.t.slice(0,1).map(s=>({f:tmFeatures(s)}))];let right=0;
  for(const s of D.tt)if(tmPredict(tmFeatures(s),ex,3).best===1)right++;return right/30;})()`);
accBad<acc?ok(`with bad training data (triangles labeled as circles) it gets worse: ${Math.round(accBad*100)}% of triangles right — the “garbage in, garbage out” experiment works`):bad('bad-data experiment shows no effect');
// UI flow
w.eval("renderDash();switchTab('code')");w.document.querySelector('.code-card.ai')?ok('the Code hub now opens the AI Lab'):bad('no AI Lab card');
w.eval('openAILab()');w.document.querySelectorAll('.ai-card').length===4?ok('AI Lab shows 4 labs'):bad('labs');
w.eval('openTeach()');const D=JSON.parse(w.__mk);w.__d=w.__mk;
w.eval(`(()=>{const D=JSON.parse(window.__d);for(let i=0;i<3;i++){TM.strokes=D.c[i];tmAdd(0);TM.strokes=D.t[i];tmAdd(1);}tmMode('test');for(let i=0;i<3;i++){TM.strokes=D.tc[i];tmGuess();}})()`);
w.document.querySelector('.tm-ans')&&w.document.querySelectorAll('.tm-th.hl').length===3?ok('a test drawing shows the guess, confidence bars and the 3 examples that voted'):bad('teach UI');
w.eval('aiStore().done.teach')?ok('Teach the Computer completes after 3+ examples each and 3 tests'):bad('teach not done');
// word predictor
const nx=w.eval("JSON.stringify(wpNext(wpTrain('the cat sat . the cat ran . the dog sat .',1),['the'],1))");
nx==='[{"w":"cat","p":0.6666666666666666},{"w":"dog","p":0.3333333333333333}]'?ok('the word model counts: after “the” → cat 67%, dog 33%'):bad('counts '+nx);
w.eval("openWords();wpAuto()");const story=w.document.getElementById('wpStory').textContent;story.split(' ').length>=8?ok('it writes: “'+story.trim()+'”'):bad('story '+story);
w.eval("document.getElementById('wpNew').value='the robot likes to dance';wpAdd()");w.eval('aiStore().done.words')?ok('Word Predictor completes after writing a story and teaching a sentence'):bad('words not done');
w.eval("WP.model=wpTrain(wpText(),1)");w.eval("wpNext(WP.model,['robot'],1).some(o=>o.w==='likes')")?ok('a taught sentence changes the model (robot → likes)'):bad('own sentence not learned');
w.eval("WP.temp=0;WP.words=['the']");const a1=w.eval("(()=>{const o=[];for(let i=0;i<4;i++)o.push(wpPick(wpNext(WP.model,['the'],1),0));return new Set(o).size;})()");a1===1?ok('creativity 0 always picks the most likely word'):bad('temp 0');
// chatbot
w.eval('openBot()');const r1=w.eval("JSON.stringify(botReply(botStore(),'Hello there!'))"),r2=w.eval("JSON.stringify(botReply(botStore(),'what is the capital of france'))");
JSON.parse(r1).rule===0&&JSON.parse(r2).rule===-1?ok('chatbot rules: “hello” matches rule 1; an unknown question gets the fallback'):bad('bot '+r1+r2);
w.eval("botStore().rules.push({k:'pizza',r:'Pizza is my favorite!'});for(const m of ['hi','robot','pizza please','what is a volcano'])(document.getElementById('botIn').value=m,botSend())");
w.document.querySelectorAll('.bot-msg.bot').length>=4&&w.eval('aiStore().done.bot')?ok('Build a Chatbot completes with 4 rules and 4 test messages'):bad('bot not done');
w.document.querySelector('.bot-cmp')&&w.document.querySelector('.bot-cmp').textContent.includes('No rule matched')?ok('an unknown question explains the limit of rules vs. real AI'):bad('compare text');
// AI-smart quiz
w.eval('openSmart()');for(let i=0;i<8;i++){const it=w.eval('AI_SMART[SMART.order[SMART.i]]');w.eval(`smartAns(${it.a})`);w.document.querySelector('.smart-next').click();}
w.document.body.textContent.includes('AI-Smart')&&w.eval('aiStore().done.smart')?ok('Be AI-Smart: 8 right earns the badge'):bad('smart');
w.eval('renderReport()');w.document.querySelector('.code-rep')?ok('the parent report shows Spark Code progress'):bad('no report card');
process.exit(fail?1:0);
