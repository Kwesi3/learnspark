// Final polish after review: inline notices, live personal-details block, empty weeks, coin labels, links.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s);
E("window.confetti=()=>{};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};window.AGS={play(){},stop(){},music(){}};");
E(`(()=>{const p=blankLearner('Kid',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);ST.tab='learn';renderDash();})()`);
// 1 notices sit in the page, not over it
E(`document.querySelectorAll('.ach').forEach(e=>e.remove());toast('🪙','+5 coins','Daily quest')`);
$('#tabContent #noteBox .note-inline')&&!$('.ach')?ok('outside practice, notices appear as a line at the top of the content, not floating over it'):bad('notice overlay');
// 2 report a problem
E(`beginPractice('math',STRANDS[4].math[0].code);qrOpen();const t=document.getElementById('qrNote');t.value='wrong answer, email mom@example.com';t.dispatchEvent(new Event('input'));`);
const btn=$('#sheet .sync-acts .btn-pri');/email address/.test($('#qrPii').textContent)&&btn.disabled?ok('typing an email shows “This looks like an email address…” and Save waits'):bad('pii live '+$('#qrPii').textContent+' '+btn.disabled);
E(`localStorage.removeItem('ls_qreports');qrSave()`);E(`localStorage.getItem('ls_qreports')`)===null?ok('Save does nothing while personal details are there'):bad('saved anyway');
E(`const t=document.getElementById('qrNote');t.value='wrong answer';t.dispatchEvent(new Event('input'));qrSave();`);
!btn.disabled&&JSON.parse(E(`localStorage.getItem('ls_qreports')`)||'[]').length===1?ok('after removing it, the report saves'):bad('save after fix');
// 3 weekly chart
E(`ST.days={};dayRec().q=6;dayRec().c=5;save();renderReport();`);const empties=D.querySelectorAll('.wk-col.wk-empty').length;
empties===7&&/no practice/.test($('.wk-col.wk-empty').textContent)?ok('weeks with no practice say “no practice” with a 0 and no bar'):bad('empty weeks '+empties);
// 4 coins labeled
E(`(()=>{const c=coinStore();c.log=[];beginPractice('math',STRANDS[4].math[0].code);const q=SESSION.q;if(q.type==='mc')pickOpt(q.opts.findIndex(o=>String(o)===String(q.answer)));else record(true,null,'');})()`);
/\+1 coin/.test($('#fbCard').textContent)?ok('a right answer shows “+1 coin” in the answer card'):bad('no +1 coin label');
E(`(()=>{const d=dqStore();d.list[0].p=99;dqClaim(0);ST.tab='arcade';renderDash();})()`);
const hist=$('.coin-hist')&&$('.coin-hist').textContent;/Daily quest/.test(hist||'')&&/Correct answer in practice/.test(hist||'')?ok('the Arcade shows where coins came from (daily quest, right answers…)'):bad('coin history '+hist);
const sources=['499c-spark-quest','499d-daily-quests','499f-code-lab','499g-game-maker','499h-ai-lab'].map(f=>fs.readFileSync(path.join(__dirname,'../src/js/'+f+'.js'),'utf8'));
sources.every(s=>!/\.bal\+=/.test(s))?ok('no coins are added anywhere without a label'):bad('unlabeled coin changes remain');
// 5 links
E(`ST.tab='learn';renderDash();openSubject('math')`);const h1=w.location.hash;E(`beginPractice('math','4.NS.1')`);const h2=w.location.hash;E(`openLesson('read','4.RV.1.H')`);const h3=w.location.hash;
h1==='#/subject/math'&&h2==='#/skill/math/4.NS.1'&&h3==='#/learn/read/4.RV.1.H'?ok(`subject, practice and lesson screens have their own links (${h1}, ${h2}, ${h3})`):bad(`hashes ${h1} ${h2} ${h3}`);
E(`rtShow(rtParse())`);/Context Clues/.test(D.body.textContent)?ok('opening a lesson link shows that lesson'):bad('deep link');
console.log(fail?`\n${fail} FAILED`:'\nall polish checks passed');process.exit(fail?1:0);
