// Parent-test fixes: search mode, fresh grown-up checks, fixed ← targets, honest story certificate, one mastery rule.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.print=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s);
E("window.confetti=()=>{};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};");
E(`(()=>{const p=blankLearner('Kid',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);save();ST.tab='learn';renderDash();})()`);
const type=(id,v)=>{const i=D.getElementById(id);i.value=v;i.dispatchEvent(new w.Event('input'));};
const vis=el=>{for(let e=el;e&&e!==D.body;e=e.parentElement)if(e.hidden)return false;return true;};
// 1 search
E(`openSubject('math')`);const before=[...D.querySelectorAll('.skill-row, .sk-row, #strands button')].filter(vis).length;
type('ssSubj','zzqx');const rows=[...D.querySelectorAll('#strands button, .skill-row, .sk-row')].filter(b=>vis(b)&&!b.closest('.ss')&&!b.closest('.topbar'));
/No skills match/.test($('#ssSubjN').textContent)&&rows.length===0&&before>5?ok(`a search with no results hides the full Math list (was ${before} buttons, now 0) and says so`):bad(`still showing ${rows.length} skills`);
$('.ss-clear')?ok('a “Clear search — show all skills” button appears'):bad('no clear button');
type('ssSubj','fraction');const res=D.querySelectorAll('#ssSubjR .ss-row').length,other=[...D.querySelectorAll('#strands button, .skill-row')].filter(b=>vis(b)&&!b.closest('.ss')&&!b.closest('.topbar')).length;
res>0&&other===0?ok(`a matching search shows only its ${res} result(s)`):bad(`results ${res}, others ${other}`);
E(`ssClear('ssSubj')`);const after=[...D.querySelectorAll('.skill-row, .sk-row, #strands button')].filter(vis).length;after===before&&!$('.ss-clear')?ok('clearing the search brings the full list back'):bad(`after clear ${after}/${before}`);
E(`ST.tab='learn';renderDash()`);type('ssHome','zzqx');const homeSubj=$('.cl-subjects');homeSubj&&!vis(homeSubj)?ok('on Home, a search hides the subject list too'):bad('home list still visible');
// 2 fresh gates
E(`closeSheet();GATE_OK_UNTIL=Date.now()+300000;openFeedback()`);$('#gateBtn')?ok('Send feedback asks for the grown-up check even just after another check passed'):bad('feedback reused a pass');
E(`closeSheet();GATE_OK_UNTIL=Date.now()+300000;openPack();pkKey()`);$('#gateBtn')?ok('the answer key asks every time too'):bad('key reused a pass');
E(`closeSheet();GATE_OK_UNTIL=Date.now()+300000;resetLearner()`);!$('#gateBtn')?ok('other grown-up actions still get the 5-minute pass'):bad('reset broke');E('closeSheet()');
// 3 fixed back targets
const back=()=>{E(`document.querySelector('.tb-back').click()`);return E('RT.cur');};
const seq=[];for(let i=0;i<3;i++){E(`ST.tab='awards';renderDash();renderTestSetup()`);seq.push(back());}
seq.every(x=>x==='awards')?ok('Tests opened from Awards: ← goes back to Awards every time ('+seq.join(', ')+')'):bad('tests back '+seq);
E(`ST.tab='awards';renderDash();renderTestSetup();startTest()`);E(`document.querySelector('.topbar .tb-back').click()`);E(`[...document.querySelectorAll('#sheet button')].find(b=>/Leave/.test(b.textContent)).click()`);
let r=back();r==='awards'?ok('leaving a test, then ← on Tests, still goes to Awards — not Learn'):bad('after test back → '+r);
E(`ST.tab='learn';renderDash();renderTestSetup()`);r=back();r==='learn'?ok('Tests opened from Learn: ← goes to Learn'):bad('tests from learn → '+r);
E(`ST.tab='arcade';renderDash();renderReport()`);r=back();r==='arcade'?ok('Parent report ← returns to the tab it was opened from'):bad('report back → '+r);
E(`renderReport();openPack()`);r=back();r==='report'?ok('a pack opened from the report goes back to the report'):bad('pack back → '+r);
E(`ST.tab='stories';renderDash();openPack()`);r=back();r==='stories'?ok('a pack opened from a tab goes back to that tab'):bad('pack back2 → '+r);
E(`ST.tab='learn';renderDash();renderAbout();renderCoverage()`);r=back();const r2=back();r==='about'&&r2==='learn'?ok('What’s covered ← About ← Learn (no loop back to What’s covered)'):bad('coverage chain '+r+' '+r2);
E(`RT.from={};RT.cur='tests';renderTestSetup()`);r=back();r==='learn'?ok('a page opened straight from a link goes to its fixed parent (Tests → Learn)'):bad('link back → '+r);
// 4 certificate
const bk=E(`(()=>{const b=STORIES.find(x=>x.pages&&x.pages.length>1);openBook(b.id);READ.wordsRead=0;READ.pagesHeard=0;finishBook();return b.title;})()`);
E(`[...document.querySelectorAll('.btns button')].find(x=>/Certificate/.test(x.textContent)).click()`);let c=$('.cert-screen').textContent;
!/out loud/.test(c)&&/finished the book/.test(c)?ok('with the mic unused, the certificate says “finished the book”, not “read it out loud”'):bad('cert: '+c.slice(0,200));
E(`(()=>{const b=STORIES.find(x=>x.title===${JSON.stringify(bk)});openBook(b.id);READ.wordsRead=40;READ.pagesHeard=1;finishBook();})()`);E(`[...document.querySelectorAll('.btns button')].find(x=>/Certificate/.test(x.textContent)).click()`);c=$('.cert-screen').textContent;
/reading 40 words out loud/.test(c)&&!/whole book/.test(c)?ok('some pages read aloud → “reading 40 words out loud”'):bad('cert2: '+c.slice(0,200));
E(`(()=>{const b=STORIES.find(x=>x.title===${JSON.stringify(bk)});openBook(b.id);READ.wordsRead=200;READ.pagesHeard=b.pages.length;finishBook();})()`);E(`[...document.querySelectorAll('.btns button')].find(x=>/Certificate/.test(x.textContent)).click()`);c=$('.cert-screen').textContent;
/whole book out loud/.test(c)?ok('every page heard → “read the whole book out loud”'):bad('cert3');
// 5 mastery wording
const m1=E(`ACH.find(a=>a.id==='m1').d`);/90\+ on two different days/.test(m1)&&!/100/.test(m1)?ok('Awards “First Mastery” uses the same rule: '+m1):bad('m1 '+m1);
E(`ST.tab='awards';renderDash()`);const aw=[...D.querySelectorAll('body > :not(script)')].map(e=>e.textContent).join(' ');/First Mastery/.test(aw)&&!/SmartScore 100/.test(aw)?ok('the Awards tab shows First Mastery and never says SmartScore 100'):bad('awards says 100');
console.log(fail?`\n${fail} FAILED`:'\nall parent-test fixes pass');process.exit(fail?1:0);
