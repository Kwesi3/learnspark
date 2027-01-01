// After the parent test starts: practice pack, sticky notices, opening coin balance, feedback drafts.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.print=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s);
E("window.confetti=()=>{};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};");
E(`(()=>{const p=blankLearner('Kid',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);
  const m=STRANDS[4].math,r=STRANDS[4].read;[[ 'math',m[2].code,10,3],['read',r[5].code,8,3],['math',m[0].code,10,9]].forEach(([s,c,n,k])=>{const x=ensureSkill(s,c);x.n=n;x.c=k;x.score=20;});save();ST.tab='learn';renderDash();})()`);
const hold=()=>new Promise(r=>{const b=D.getElementById('gateBtn');b.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));setTimeout(r,2300);});
(async()=>{
// 1 practice pack
const row=[...D.querySelectorAll('.cl-link')].find(b=>/Printable practice pack/.test(b.textContent));row?ok('Learn tab has “Printable practice pack”'):bad('no pack row');
E('openPack()');const secs=[...D.querySelectorAll('.pk-sec')];const heads=secs.map(s=>s.querySelector('.pk-sh').textContent);
secs.length>=3&&heads[0].includes(E('STRANDS[4].math[2].code'))&&new Set(heads.map(h=>h.split(' · ')[0])).size>=2?ok(`the pack covers the weakest skills first, across subjects (${secs.length} sections, starting with “${heads[0]}”)`):bad('pack sections '+heads);
const qn=D.querySelectorAll('.pk-page .ws-q').length;qn>=12&&/Directions/.test($('.pk-page').textContent)&&/not an official SOL test/.test($('.pk-page').textContent)?ok(`${qn} numbered questions with SOL-test style directions and the practice-only note`):bad('pack body '+qn);
!$('.ws-keypage')?ok('no answer key unless a grown-up turns it on'):bad('key shown by default');
E(`GATE_OK_UNTIL=0;pkKey()`);$('#gateBtn')&&!$('.ws-keypage')?ok('turning on the answer key asks for the grown-up check'):bad('key not gated');
await hold();const keys=D.querySelectorAll('.ws-keypage .ws-keys li').length;keys===qn?ok(`after the check, the answer key prints on its own page (${keys} answers)`):bad('keys '+keys);
E('window.location.hash').includes('pack')?ok('the pack has its own link (#/pack)'):bad('pack route');
E(`renderReport()`);$('.report .pk-btn')?ok('the parent report offers a pack from the “Practice next” skills'):bad('report pack button');
// 2 sticky notices
E(`ST.tab='learn';renderDash();toast('🪙','+5 coins','Daily quest')`);const box=$('#noteBox');
box&&box.classList.contains('note-stick')&&w.getComputedStyle(box).pointerEvents==='none'&&w.getComputedStyle(box.querySelector('.note-x')).pointerEvents==='auto'?ok('notices stick in view when scrolled; taps go through to buttons underneath, except the ✕'):bad('sticky '+(box&&box.className));
// 3 opening balance
E(`(()=>{const c=ST.extras.coin;if(c)delete c.log;})()`);const first=E(`JSON.stringify(coinStore().log[0])`);/Starting coins|already had/.test(first)&&/"open":1/.test(first)?ok('coin history starts with the opening balance ('+JSON.parse(first).n+' coins)'):bad('opening '+first);
E(`coinAdd(3,'Test reward');ST.tab='arcade';renderDash()`);/Starting coins|already had/.test($('.coin-hist').textContent)?ok('the Arcade coin history shows the opening balance line'):bad('history no opening');
// 4 feedback
E(`GATE_OK_UNTIL=0;openSettings();openFeedback()`);$('#gateBtn')?ok('Send feedback (in Settings) asks for the grown-up check first'):bad('feedback not gated');
E(`closeSheet();beginPractice('math',STRANDS[4].math[0].code);GATE_OK_UNTIL=Date.now()+60000;openFeedback()`);$('#gateBtn')?ok('even right after another grown-up check, Send feedback asks again'):bad('feedback reused an earlier pass');await hold();const pre=$('#fbTa').value,hrefs=[...D.querySelectorAll('a.fb-go')].map(a=>decodeURIComponent(a.getAttribute('href')));
/Grade: 4/.test(pre)&&/Screen: Practice · SOL 4\.NS\.1/.test(pre)&&/Version:/.test(pre)&&/Device:/.test(pre)&&!/Kid/.test(pre+hrefs.join(''))?ok('the draft has grade, screen, version and device — and never the child’s name'):bad('draft '+pre);
!/SmartScore|score|correct|answer:/i.test(pre.replace('What happened, or your idea:',''))?ok('no scores or answers in the draft'):bad('score in draft');
hrefs[0].startsWith('https://github.com/Kwesi3/learnspark/issues/new?')?ok('the main route is a pre-filled GitHub issue'):bad('gh '+hrefs[0]);
hrefs[1].startsWith('mailto:learnspark.feedback@gmail.com?')&&/^https:\/\/wa\.me\/\?text=/.test(hrefs[2])?ok('the email draft goes to the project inbox; the WhatsApp draft has no recipient'):bad('recipients '+hrefs[1]+' '+hrefs[2]);
!/wa\.me\/\d/.test(E('fbOpen.toString()+fbLinks.toString()'))&&!/learnspark\.feedback@gmail/.test(require('fs').readFileSync(require('path').join(__dirname,'../dist/app.html'),'utf8'))?ok('no phone number in the code, and the inbox address never appears whole in the page source'):bad('contact in code');
E(`(()=>{const t=document.getElementById('fbTa');t.value+='My son Kid got stuck here';fbSync();})()`);const gh=decodeURIComponent($('a.fb-go').getAttribute('href'));
/Kid/.test(gh)&&$('a.fb-go').classList.contains('is-off')&&!$('#fbPii').hidden&&/child’s name/.test($('#fbPii').textContent)?ok('the parent can edit the draft; typing the child’s name shows a warning and turns the send buttons off'):bad('edit/pii '+$('#fbPii').textContent);
E(`(()=>{const t=document.getElementById('fbTa');t.value='Grade: 4 - The clock question was confusing';fbSync();})()`);/clock question/.test(decodeURIComponent($('a.fb-go').getAttribute('href')))&&!$('a.fb-go').classList.contains('is-off')?ok('the edited text goes into the links'):bad('edited text not in links');
E(`renderAbout()`);$('.fb-about')?ok('About has a Send feedback button'):bad('about feedback');
console.log(fail?`\n${fail} FAILED`:'\nall next-step checks passed');process.exit(fail?1:0);})();
