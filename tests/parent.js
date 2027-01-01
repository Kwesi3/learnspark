// Phase 5: parent report, accessibility settings, checks page, changelog, local report-a-problem.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.print=()=>{w.__printed=1;};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s);
E("FX.correct=FX.wrong=FX.combo=FX.click=()=>{};");
E(`window.mk=(g)=>{const p=blankLearner('Kid',g,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);return p.id;};mk(4);`);
// 1 parent report
E(`(()=>{const m=STRANDS[4].math;const a=ensureSkill('math',m[0].code);a.n=9;a.c=7;a.sec=300;a.score=55;a.last=Date.now();dayRec().q=9;dayRec().c=7;dayRec().sec=300;save();renderReport();})()`);
const rep=$('.report').textContent.replace(/\s+/g,' ');
const need=[['SOL code per skill',/4\.NS\.1/],['mastery status',/Practicing|Not started/],['accuracy with counts',/78% of 9/],['time',/5 min/],['streak',/day streak/],['weekly chart',/Weekly practice \(last 8 weeks\)/],['practice next',/Practice next/],['mastery rule',/90 or higher on two different days/],['not-an-official-score note',/not SOL test scores/]];
const miss=need.filter(([n,re])=>!re.test(rep)).map(x=>x[0]);
miss.length?bad('report missing: '+miss.join(', ')):ok('parent report has SOL codes, mastery, accuracy with counts (78% of 9), time, streak, weekly chart, practice next and the mastery rule');
D.querySelectorAll('.rep-next li').length===3?ok('“Practice next” lists the top 3 skills, each with its reason'):bad('practice next count '+D.querySelectorAll('.rep-next li').length);
D.querySelectorAll('.wk-col').length===8&&$('.wk-chart').getAttribute('aria-label').includes('9 questions')?ok('the weekly chart has 8 weeks and a text description for screen readers'):bad('weekly chart');
E(`savePDF()`);/Save as PDF/.test($('#sheet').textContent)?ok('Save as PDF explains how, then opens the print window'):bad('pdf sheet');E(`document.querySelector('#sheet .btn-pri').click()`);E('window.__printed')?ok('print window opens'):bad('print');
// 2 accessibility settings
E(`openSettings()`);const rows=[...D.querySelectorAll('#a11ySec .set-row b')].map(b=>b.textContent);
['Dyslexia-friendly font','Larger text','High contrast','Calm mode','Reduce motion'].every(x=>rows.includes(x))?ok('Settings has dyslexia-friendly font, larger text, high contrast, calm mode and reduce motion'):bad('a11y rows '+rows);
const names=[...D.querySelectorAll('#a11ySec button.toggle')].map(b=>b.getAttribute('role')+':'+b.getAttribute('aria-label'));
names.every(n=>/^switch:.+/.test(n))?ok('each setting is a named switch for screen readers'):bad('switch names '+names);
D.querySelectorAll('#a11ySec button.toggle').forEach(b=>b.click());
const cls=D.documentElement.className;['a-dys','a-big','a-hc','a-calm','a-still'].every(c=>cls.includes(c))?ok('turning them on applies to the whole app'):bad('classes '+cls);
E(`window.__conf=0;const o=window.__cfOrig;`);const cf=E(`(()=>{let n=0;const c=document.createElement('canvas');const before=document.querySelectorAll('canvas').length;confetti(10,10,20);return document.querySelectorAll('canvas').length-before;})()`);
cf===0?ok('calm mode and reduce motion stop confetti'):bad('confetti still runs');
E(`ST.name='Other';const keep=ST.settings.dys;mk(6);`);!D.documentElement.classList.contains('a-dys')?ok('settings belong to each learner (a new learner starts with them off)'):bad('settings leaked');
E(`ST.settings.dys=true;save();setScreen('<div></div>');`);D.documentElement.classList.contains('a-dys')?ok('the setting stays on across screens'):bad('not reapplied');
E(`ST.settings.dys=false;ST.settings.big=false;ST.settings.hc=false;ST.settings.calm=false;ST.settings.still=false;save();setScreen('<div></div>')`);
// 3 font is embedded (works offline)
/font-family:'OpenDyslexic'/.test(D.documentElement.innerHTML)&&/data:font\/woff2/.test(D.documentElement.innerHTML)?ok('the OpenDyslexic font is built in, so it works offline'):bad('font missing');
// 4 accessibility page
E(`renderA11y()`);const ap=D.body.textContent;/Checked for this release/.test(ap)&&/Keyboard/.test(ap)&&/Screen-reader names/.test(ap)&&E('location.hash').includes('accessibility')?ok('the Accessibility page lists each setting and what is checked every release (#/accessibility)'):bad('a11y page');
// 5 checks page
E(`renderChecks()`);const rowsT=[...D.querySelectorAll('.tc-tbl tbody tr')];const okN=rowsT.filter(r=>r.querySelector('.tc-ok')).length;
rowsT.length>=8&&okN===rowsT.length?ok(`“How LearnSpark is checked” runs ${rowsT.length} worked examples live, all match`):bad(`checks ${okN}/${rowsT.length}: `+rowsT.filter(r=>!r.querySelector('.tc-ok')).map(r=>r.textContent).join(' | '));
const dates=[...D.querySelectorAll('.chg time')].map(t=>t.getAttribute('datetime'));
dates.length>=10&&dates.every(d=>/^\d{4}-\d{2}-\d{2}$/.test(d))&&dates.join()===dates.slice().sort().reverse().join()?ok(`dated changelog with ${dates.length} entries, newest first`):bad('changelog '+dates);
E(`renderAbout()`);/How LearnSpark is checked/.test(D.body.textContent)&&/Accessibility/.test(D.body.textContent)?ok('About links to both pages'):bad('about links');
// 6 report a problem: local, warns, scrubs
E(`(()=>{localStorage.removeItem('ls_qreports');mk(4);beginPractice('math',STRANDS[4].math[0].code);qrOpen();})()`);
/don’t include names, email addresses, phone numbers/.test($('#sheet').textContent)?ok('report-a-problem warns not to include personal details'):bad('no warning');
E(`document.getElementById('qrNote').value='Wrong answer. Email me at mom@example.com or 540-555-1234';qrSave();`);
const blocked=E(`localStorage.getItem('ls_qreports')`)===null&&/email address and a phone number/.test($('#qrPii').textContent);
const scrub=E(`piiScrub('Email mom@example.com or 540-555-1234').out`);
blocked&&!/example\.com|555/.test(scrub)?ok(`an email or phone number blocks saving until removed, and is scrubbed as a backstop (“${scrub}”)`):bad('scrub '+blocked+' '+scrub);
const net=fs.readFileSync(path.join(__dirname,'../src/js/497-question-reports.js'),'utf8')+fs.readFileSync(path.join(__dirname,'../src/js/499r-trust2.js'),'utf8');
!/fetch\(|XMLHttpRequest|sendBeacon/.test(net)?ok('reports are never sent anywhere by the app (no network code); they stay in this device’s storage'):bad('network code found');
console.log(fail?`\n${fail} FAILED`:'\nall parent/teacher trust checks passed');process.exit(fail?1:0);
