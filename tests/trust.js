// Phase 1 trust fixes: subject label, plan survives grade switch, routes + back, stars agree, a11y names, grown-up gate + undo, outside links, combo sound.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  const param=()=>({set value(v){if(!Number.isFinite(v))throw new TypeError('non-finite');},get value(){return 0;},setValueAtTime(v){if(!Number.isFinite(v))throw new TypeError('non-finite');},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}});
  const node=()=>({connect(){return this;},disconnect(){},start(){},stop(){},frequency:param(),gain:param(),type:'',Q:param(),detune:param()});
  w.AudioContext=function(){return {currentTime:0,state:'running',destination:{},resume(){return Promise.resolve();},createOscillator:node,createGain:node,createBiquadFilter:node,createBufferSource:node,createBuffer(){return {getChannelData:()=>new Float32Array(8)};},createDynamicsCompressor:node};};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=q=>({matches:/max-width:700px/.test(q),addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};const $=s=>w.document.querySelector(s);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
w.eval("window.confetti=()=>{};window.toast=()=>{};");
w.eval("(()=>{const p=blankLearner('Test Learner',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);renderDash();})()");
(async()=>{
  const hd=$('.cl-next .cl-sub').textContent,kick=$('.cl-next .cl-kick').textContent;
  !/Virginia Studies|Math|Science|Reading|Writing/.test(hd)&&/SOL/.test(kick)?ok(`Continue learning header no longer names a subject (“${hd}”); the card does (“${kick.trim()}”)`):bad('header '+hd);
  // plan survives a grade switch
  w.eval("(()=>{const d=ST.extras.daily;DP_STEP='skill';beginPractice(d.skill.subj,d.skill.code);for(let i=0;i<2;i++){record(true,String(SESSION.q.answer),'');nextQuestion();}renderDash();})()");
  const before=w.eval("dpDone(dpState())&&(getSkill(ST.extras.daily.skill.subj,ST.extras.daily.skill.code).n-ST.extras.daily.skill.base)");
  w.eval("clGrade(5)");w.eval("clGrade(4)");const after=w.eval("getSkill(ST.extras.daily.skill.subj,ST.extras.daily.skill.code).n-ST.extras.daily.skill.base");
  before===2&&after===2?ok('Today’s plan keeps its progress across a grade switch (2/8 → switch away and back → 2/8)'):bad(`plan ${before} → ${after}`);
  w.eval("ST.extras.dpBonusDay=null");
  // routes
  w.eval("switchTab('arcade')");w.location.hash.includes('/arcade')?ok('tabs have links (#/arcade)'):bad('hash '+w.location.hash);
  w.eval("switchTab('awards');renderTestSetup()");w.location.hash.includes('/tests')?ok('Tests has its own link (#/tests)'):bad('tests hash');
  w.eval("startTest()");$('.topbar .tb-back').click();await sleep(50);[...w.document.querySelectorAll('#sheet button')].find(b=>/Leave/.test(b.textContent)).click();await sleep(50);
  /SOL Practice Test/.test(($('.tb-name')||{}).textContent||'')?ok('leaving a test returns to Tests, not Awards'):bad('leave test → '+w.eval('ST.tab'));
  w.eval("renderDash();switchTab('code');renderReport()");$('.tb-back').click();await sleep(80);
  w.eval("ST.tab")==='code'&&$('#dash')?ok('Back from the Parent Report returns to where it was opened'):bad('report back → '+w.eval('ST.tab'));
  // stars agree
  w.eval("(()=>{beginPractice(ST.extras.daily.skill.subj,ST.extras.daily.skill.code);for(let i=0;i<6;i++){record(true,String(SESSION.q.answer),'');nextQuestion();}endSession();})()");
  const line=($('.earn-line')||{}).textContent||'';const stars=w.eval('ST.stars');
  w.eval("renderDash();switchTab('awards')");const aw=$('.wallet').textContent,closet=[...w.document.querySelectorAll('.sec-title')].map(e=>e.textContent).find(t=>/closet/.test(t));
  line.includes(`${stars} stars to spend`)&&aw.includes(`${stars} stars to spend`)&&closet.includes(`${stars} star`)&&w.eval('starsEarned()')>=stars?ok(`stars agree on the session summary, rewards strip and closet (${stars} to spend)`):bad(`stars ${stars} | ${line} | ${aw} | ${closet}`);
  // a11y names
  w.eval("beginPractice(ST.extras.daily.skill.subj,ST.extras.daily.skill.code)");const names=[...w.document.querySelectorAll('.act-top button')].map(b=>b.getAttribute('aria-label')||b.textContent.trim());
  names.includes('Back')&&names.includes('Finish practice')?ok('practice buttons have distinct names: '+names.join(' / ')):bad('names '+names);
  w.eval('renderDash()');const labels=[...w.document.querySelectorAll('.cl-bot button span')].map(s=>s.textContent);labels.length>=5&&labels.every(Boolean)?ok('every bottom-bar item has a text label: '+labels.join(', ')):bad('labels');
  // grown-up gate + undo
  w.eval('openSettings()');[...w.document.querySelectorAll('#sheet .btn-danger')][0].click();/Grown-ups only/.test($('#sheet .sheet-h').textContent)?ok('Reset asks for the grown-up press-and-hold first'):bad('no gate on reset');
  const q0=w.eval('ST.totalQ');w.eval("GATE_OK_UNTIL=Date.now()+60000;closeSheet();resetLearner()");$('#dzYes')&&/backup/i.test($('#sheet').textContent)?ok('after the gate: confirm screen with “save a backup file first”'):bad('no confirm');
  $('#dzYes').click();const q1=w.eval('ST.totalQ');w.eval('undoRestore()');const q2=w.eval('ST.totalQ');
  q1===0&&q2===q0&&q0>0?ok(`reset can be undone (${q0} → 0 → ${q2} questions)`):bad(`undo ${q0} ${q1} ${q2}`);
  w.eval('GATE_OK_UNTIL=0;openSync()');/Grown-ups only/.test($('#sheet .sheet-h').textContent)?ok('Backup and restore are behind the grown-up gate'):bad('sync not gated');w.eval('closeSheet()');
  // outside links
  w.eval("renderAbout()");$('a[href*="doe.virginia.gov"]').click();/Grown-ups only|Leaving LearnSpark/.test($('#sheet .sheet-h').textContent)&&/leaving LearnSpark/i.test($('#sheet').textContent)?ok('outside links show “You are leaving LearnSpark” first'):bad('no interstitial');
  /version 1\.1/.test($('#privVer').textContent)&&/Kwesi3\/learnspark\/issues/.test($('#privVer').innerHTML)?ok('privacy notice shows version, date and a contact'):bad('privacy');
  // combo sound bug
  let threw=null;try{w.eval('FX.combo()');}catch(e){threw=e.message;}!threw?ok('combo sound no longer throws without a streak number'):bad(threw);
  process.exit(fail?1:0);})();
