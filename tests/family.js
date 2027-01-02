// Multi-child families: two children on one device never share progress, stars, coins, reports, packs or help.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.print=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
const E=s=>w.eval(s),D=w.document,$=s=>D.querySelector(s),txt=()=>[...D.querySelectorAll('body > :not(script)')].map(e=>e.textContent).join(' ');
E("window.confetti=()=>{};FX.correct=FX.wrong=FX.combo=FX.click=FX.win=()=>{};window.AGS={play(){},stop(){},music(){}};");
E(`window.answer=(good)=>{const q=SESSION.q;if(q.type==='mc')pickOpt(q.opts.findIndex(o=>good?String(o)===String(q.answer):String(o)!==String(q.answer)));else record(good,good?null:'x','');};
   window.mkKid=(n,g,a)=>{const p=blankLearner(n,g,a);PROFILES.list[p.id]=p;persistProfiles();return p.id;};`);
const A=E(`mkKid('Ama',4,'🦊')`),B=E(`mkKid('Kojo',6,'🐼')`);
// Ama practises, earns coins/stars, misses a question, takes a test, reads, opens a pack and asks Sparky
E(`pickLearner('${A}');beginPractice('math',STRANDS[4].math[0].code);for(let i=0;i<8;i++){answer(i!==3);if(typeof nextQuestion==='function')nextQuestion();else if(typeof nextQ==='function')nextQ();}endSession();
   coinAdd(10,'Test reward');addXP(20,3);xs().tests.push({at:Date.now(),label:'Math',n:10,c:7,subj:'math'});rstate().books.pip={stars:2};
   ST.extras.askLog=(ST.extras.askLog||[]).concat([{t:Date.now(),text:'help with fractions'}]);ASK.msgs.push({role:'user',content:'fractions?'});
   T.cur={n:10};GATE_OK_UNTIL=Date.now()+300000;save();openPack();`);
const a0=E(`JSON.stringify({stars:ST.stars,coins:coinStore().bal,q:ST.totalQ,missed:ST.missed.length,tests:xs().tests.length,books:Object.keys(rstate().books).length,pack:PK.qs&&PK.qs.length,ask:(ST.extras.askLog||[]).length})`);
const av=JSON.parse(a0);av.q>=8&&av.coins>25&&av.stars>0?ok(`Ama has her own progress (${a0})`):bad('setup '+a0);
// switch to Kojo
E(`pickLearner('${B}')`);
const b=JSON.parse(E(`JSON.stringify({name:ST.name,grade:ST.grade,stars:ST.stars,coins:coinStore().bal,q:ST.totalQ,missed:ST.missed.length,tests:xs().tests.length,books:Object.keys(rstate().books).length,skills:Object.keys(ST.skills).length,ask:(ST.extras&&ST.extras.askLog||[]).length,mem:{pack:!!PK.qs,askMsgs:ASK.msgs.length,test:!!T.cur,gate:Date.now()<GATE_OK_UNTIL}})`));
b.name==='Kojo'&&b.grade===6?ok('switching makes Kojo (Grade 6) the learner'):bad('switch '+JSON.stringify(b));
b.stars===0&&b.q===0&&b.skills===0&&b.missed===0?ok('Kojo starts with none of Ama’s answers, stars, skills or mistakes'):bad('progress leaked '+JSON.stringify(b));
b.coins===25&&b.tests===0&&b.books===0&&b.ask===0?ok('Kojo has his own coins (25 to start), no test history, books or Sparky log'):bad('extras leaked '+JSON.stringify(b));
!b.mem.pack&&b.mem.askMsgs===0&&!b.mem.test?ok('nothing from Ama’s session stays in memory (pack, Sparky help, test in progress)'):bad('memory leaked '+JSON.stringify(b.mem));
!b.mem.gate?ok('a grown-up check passed for Ama does not carry over to Kojo'):bad('gate carried over');
E(`ST.tab='learn';renderDash()`);const home=txt();!/Ama/.test(home)?ok('Kojo’s home screen never shows Ama'):bad('Ama on Kojo home');
E(`renderReport()`);let rep=$('.report').textContent;/Kojo/.test($('.report .tb-sub').textContent)&&/Grade 6/.test($('.report .tb-sub').textContent)?ok('the parent report is Kojo’s (Grade 6)'):bad('report header '+$('.report .tb-sub').textContent);
E(`openPack()`);const pk=E(`JSON.stringify(PK.skills.map(s=>s.code||s[1]||s))`);/^\["?6|6\./.test(pk)&&!/4\.NS/.test(pk)?ok('Kojo’s practice pack is built from Grade 6 skills'):bad('pack skills '+pk);
/Grade 6 Practice Pack/.test($('.pk-page').textContent)&&$('.pk-page .ws-name .ws-line').textContent==='Kojo'?ok('the printed pack says Grade 6 and has Kojo’s name on the Name line'):bad('pack header');
// Kojo does a little, then back to Ama: her data is intact
E(`beginPractice('math',STRANDS[6].math[0].code);answer(true);save();`);
E(`pickLearner('${A}')`);const a1=E(`JSON.stringify({stars:ST.stars,coins:coinStore().bal,q:ST.totalQ,missed:ST.missed.length,tests:xs().tests.length,books:Object.keys(rstate().books).length,pack:PK.qs&&PK.qs.length,ask:(ST.extras.askLog||[]).length})`);
const a1v=JSON.parse(a1);a1v.stars===av.stars&&a1v.coins===av.coins&&a1v.q===av.q&&a1v.missed===av.missed&&a1v.tests===1&&a1v.books===1&&a1v.ask===1?ok('back to Ama: everything of hers is exactly as she left it'):bad('Ama changed '+a0+' → '+a1);
E(`openPack()`);/Grade 4 Practice Pack/.test($('.pk-page').textContent)&&$('.pk-page .ws-name .ws-line').textContent==='Ama'?ok('Ama’s pack is rebuilt from her own Grade 4 skills'):bad('Ama pack');
// saved data on disk: two separate profiles
const disk=JSON.parse(E(`localStorage.getItem('lsva_profiles')`));disk.list[A].totalQ===av.q&&disk.list[B].totalQ===1?ok('saved on the device as two separate profiles'):bad('disk '+disk.list[A].totalQ+' '+disk.list[B].totalQ);
// Who's learning cards
E(`renderWho()`);const cards=[...D.querySelectorAll('.who-card:not(.who-add)')].map(c=>c.textContent.replace(/\s+/g,' '));
cards.some(c=>/Ama.*Grade 4 · ⭐ \d+ · 🏅 \d+.*Practiced (today|yesterday)/.test(c))&&cards.some(c=>/Kojo.*Grade 6 · ⭐ 0 · 🏅 0.*Practiced (today|yesterday)/.test(c))?ok('Who’s learning shows each child’s grade, stars, mastered skills and last practice'):bad('cards '+cards.join(' | '));
$('#whoManage')?ok('Who’s learning has “Manage learners (grown-ups)”'):bad('no manage');
// manage: gated, lists both, delete asks again and can be undone; cancel keeps the child
E(`GATE_OK_UNTIL=0;famManage()`);$('#gateBtn')&&!$('.fm-list')?ok('Manage learners asks for the grown-up check'):bad('manage not gated');
E(`closeSheet();GATE_OK_UNTIL=Date.now()+300000;famManage()`);D.querySelectorAll('.fm-row').length===2?ok('after the check, both children are listed with Edit, Report and Delete'):bad('manage rows');
E(`famDelete('${B}')`);$('#dzYes')&&/Delete Kojo/.test($('#sheet').textContent)&&/backup/i.test($('#sheet').textContent)?ok('Delete asks “Delete Kojo?” with a backup option'):bad('delete confirm');
E(`document.getElementById('dzNo').click()`);E(`1`);!!E(`PROFILES.list['${B}']`)&&$('.fm-list')?ok('Cancel keeps Kojo and returns to Manage learners'):bad('cancel');
E(`famDelete('${B}');document.getElementById('dzYes').click()`);!E(`PROFILES.list['${B}']`)&&/Kojo was deleted/.test(($('#undoBar')||{}).textContent||'')?ok('confirming deletes only Kojo, with an Undo bar'):bad('delete');
!!E(`PROFILES.list['${A}']`)&&E(`PROFILES.list['${A}'].totalQ`)===av.q?ok('Ama is untouched by Kojo’s deletion'):bad('Ama hurt by delete');
E(`undoRestore()`);E(`PROFILES.list['${B}']&&PROFILES.list['${B}'].totalQ`)===1?ok('Undo brings Kojo back with his progress'):bad('undo');
// edit from manage returns to manage
E(`GATE_OK_UNTIL=Date.now()+300000;famManage();famEdit('${B}');_form.grade=5;formSave()`);E(`PROFILES.list['${B}'].grade`)===5&&$('.fm-list')?ok('editing Kojo’s grade from Manage saves it and returns to the list'):bad('edit');
E(`PROFILES.list['${B}'].grade=6;persistProfiles();closeSheet()`);
// report switcher
E(`pickLearner('${A}');renderReport()`);const chips=[...D.querySelectorAll('.report .fam-c')];chips.length===2&&chips.find(c=>c.classList.contains('on')).textContent.includes('Ama')?ok('the parent report has a child switcher (Ama selected)'):bad('report chips');
chips.find(c=>/Kojo/.test(c.textContent)).click();/Kojo/.test($('.report .tb-sub').textContent)&&E('ST.name')==='Kojo'?ok('tapping Kojo shows Kojo’s report'):bad('report switch');
E(`openPack()`);[...D.querySelectorAll('.ws-screen .fam-c')].find(c=>/Ama/.test(c.textContent)).click();E('ST.name')==='Ama'&&/Grade 4 Practice Pack/.test($('.pk-page').textContent)?ok('the pack screen switches child too (now Ama’s Grade 4 pack)'):bad('pack switch');
// single child: no switcher clutter
E(`(()=>{const keep=JSON.stringify(PROFILES.list);for(const id of Object.keys(PROFILES.list))if(id!=='${A}')delete PROFILES.list[id];activateProfile('${A}');renderReport();window.__n=document.querySelectorAll('.fam-sw').length;PROFILES.list=JSON.parse(keep);})()`);E('window.__n')===0?ok('with one child, no switcher is shown'):bad('switcher with one child');
console.log(fail?`\n${fail} FAILED`:'\nall family checks passed');process.exit(fail?1:0);
