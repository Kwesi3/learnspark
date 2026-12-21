// Spark Code: Code tab (grades 4–8), Robot Lab missions solved by block programs, Python/JS views, Game Maker starter games.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');
const w=new JSDOM(fs.readFileSync(path.join(__dirname,'../dist/app.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://x.github.io/',beforeParse(w){
  w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
let fail=0;const ok=m=>console.log('  ✓',m),bad=m=>{fail++;console.log('  ✗',m);};
w.eval("for(const k of Object.keys(FX))if(typeof FX[k]==='function'&&!['isOn','toggle'].includes(k))FX[k]=()=>{};window.confetti=()=>{};window.toast=()=>{};");
w.eval("(()=>{const p=blankLearner('C',3,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);})()");
(async()=>{
  w.eval('renderDash()');!w.document.querySelector('.cl-bot [data-tab="code"]')?ok('grade 3: no Code tab'):bad('grade 3 sees Code');
  w.eval('ST.grade=4;renderDash()');w.document.querySelector('.cl-bot [data-tab="code"]')?ok('grade 4: Code tab appears'):bad('no Code tab at grade 4');
  w.eval("switchTab('code')");w.document.querySelectorAll('.code-card').length===4?ok('the Code hub shows Robot Lab, Game Maker and what is coming'):bad('hub');
  // load Blockly the way the page does (file contents), then define blocks
  w.eval(fs.readFileSync(path.join(__dirname,'../assets/vendor/blockly.js'),'utf8'));w.eval('codeDefineBlocks()');
  ok('Blockly loaded with JavaScript and Python generators');
  const N=v=>({shadow:{type:'math_number',fields:{NUM:v}}});
  const chain=list=>{let h=null,c=null;for(const b of list){const n={block:b};if(!h)h=n;else c.block.next=n;c=n;}return h;};
  const mv=(cm,d=1)=>({type:'rb_move',fields:{DIR:String(d)},inputs:{CM:N(cm)}}),tn=(deg,d)=>({type:'rb_turn',fields:{DIR:String(d)},inputs:{DEG:N(deg)}});
  const rep=(n,list)=>({type:'controls_repeat_ext',inputs:{TIMES:N(n),DO:chain(list)}});
  const prog=(list,vars)=>({blocks:{languageVersion:0,blocks:[{type:'rb_when_start',x:10,y:10,next:chain(list)}]},variables:vars||[]});
  const SOL={
    drive:prog([mv(60)]),corner:prog([mv(70),tn(90,-1),mv(63)]),square:prog([rep(4,[mv(40),tn(90,1)])]),crystals:prog([mv(162)]),
    lever:prog([mv(130),tn(90,-1),mv(50),{type:'rb_arm',fields:{POS:'down'}}]),park:prog([mv(45),tn(90,1),mv(139),tn(90,-1),mv(30)]),
    line:prog([{type:'rb_start',fields:{DIR:'1'}},{type:'rb_wait_until',inputs:{C:{block:{type:'rb_color',fields:{C:'black'}}}}},{type:'rb_stop'}]),
    wall:prog([{type:'rb_start',fields:{DIR:'1'}},{type:'rb_wait_until',inputs:{C:{block:{type:'logic_compare',fields:{OP:'LT'},inputs:{A:{block:{type:'rb_dist'}},B:N(10)}}}}},{type:'rb_stop'}]),
    sort:prog([{type:'controls_ifelse',inputs:{IF0:{block:{type:'rb_color',fields:{C:'red'}}},DO0:chain([tn(90,-1),mv(40)]),ELSE:chain([tn(90,1),mv(40)])}}]),
    spiral:prog([{type:'variables_set',fields:{VAR:{id:'v1'}},inputs:{VALUE:{block:{type:'math_number',fields:{NUM:10}}}}},
      rep(4,[{type:'rb_move',fields:{DIR:'1'},inputs:{CM:{shadow:{type:'math_number',fields:{NUM:1}},block:{type:'variables_get',fields:{VAR:{id:'v1'}}}}}},tn(90,1),{type:'math_change',fields:{VAR:{id:'v1'}},inputs:{DELTA:N(10)}}])],[{name:'side',id:'v1'}]),
    run:prog([tn(90,1),mv(42),tn(90,-1),mv(40),mv(30),tn(90,1),mv(40),mv(60),tn(90,1),mv(56),{type:'rb_arm',fields:{POS:'down'}},mv(64,-1)])};
  for(const L of w.eval('RB_LEVELS.map(l=>l.id)')){const p=SOL[L];if(!p){bad('no solution for '+L);continue;}
    let allOK=true,detail='';for(let seed=1;seed<=(w.eval(`RB_LEVELS.find(l=>l.id==='${L}').random`)?6:1);seed++){
      w.__p=p;const r=await w.eval(`(async()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(window.__p,ws);const code=codeGen(ws,javascript.javascriptGenerator);
        const def=RB_LEVELS.find(l=>l.id==='${L}'),R=rbNew(rbBuild(def,${seed*977}));R.instant=true;const res=await rbRunCode(R,code);const g=rbJudge(R,codeTypes(ws));
        return JSON.stringify({res,g,x:R.x.toFixed(1),y:R.y.toFixed(1),h:R.h,sc:rbScore(R)});})()`);
      const o=JSON.parse(r);if(!o.g.every(x=>x.ok)){allOK=false;detail=JSON.stringify(o);break;}}
    allOK?ok(`Robot mission “${L}” is solvable with a block program${w.eval(`RB_LEVELS.find(l=>l.id==='${L}').random`)?' (works for 6 random setups)':''}`):bad(`${L}: ${detail}`);}
  // a fixed-distance program must NOT pass the random line mission every time
  {w.__p=prog([mv(100)]);const passes=[];for(let s=1;s<=6;s++){passes.push(await w.eval(`(async()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(window.__p,ws);const R=rbNew(rbBuild(RB_LEVELS.find(l=>l.id==='line'),${s*131}));R.instant=true;await rbRunCode(R,codeGen(ws,javascript.javascriptGenerator));return rbJudge(R,[]).every(g=>g.ok);})()`));}
   passes.some(x=>!x)?ok('guessing a distance fails when the line moves (so kids need the sensor)'):bad('fixed distance always passes');}
  // walls stop the robot and count as bumps
  {w.__p=prog([mv(300)]);const b=await w.eval(`(async()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(window.__p,ws);const R=rbNew(rbBuild(RB_LEVELS[0],1));R.instant=true;await rbRunCode(R,codeGen(ws,javascript.javascriptGenerator));return [R.bumps,R.x<=RB_W-RB_R+0.5];})()`);
   b[0]===1&&b[1]?ok('driving into the mat wall stops the robot (bump counted)'):bad('wall '+b);}
  // infinite loop without motion is caught
  {w.__p=prog([{type:'controls_whileUntil',fields:{MODE:'WHILE'},inputs:{BOOL:{block:{type:'logic_boolean',fields:{BOOL:'TRUE'}}},DO:chain([{type:'rb_stop'}])}}]);
   const r=await w.eval(`(async()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(window.__p,ws);const R=rbNew(rbBuild(RB_LEVELS[0],1));R.instant=true;return (await rbRunCode(R,codeGen(ws,javascript.javascriptGenerator,'R.hl(%1);\\n'))).why;})()`);
   r==='loop'?ok('a forever loop that never moves is stopped safely'):bad('loop guard '+r);}
  // Python + JavaScript views
  {w.__p=SOL.line;const py=w.eval(`(()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(window.__p,ws);return codeGen(ws,python.pythonGenerator);})()`),
     js=w.eval(`(()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(window.__p,ws);return codeGen(ws,javascript.javascriptGenerator);})()`);
   py.includes('robot.start_moving_forward()')&&py.includes('while not (robot.color_sensor() == "black"):')&&py.includes('robot.stop()')?ok('Python view: '+py.trim().split('\n').join(' | ')):bad('python '+py);
   js.includes("await R.waitUntil(() => (R.color() === 'black'));")?ok('JavaScript view shows the same program'):bad('js '+js);}
  // Game Maker: every starter game runs; a simple player wins points and losing all lives ends the game
  for(const k of ['catcher','dodge','jumper','blank']){w.__k=k;const r=w.eval(`(()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(gmTemplateState(window.__k),ws);const code=gmCode(ws,true);
      const S=gmNew();gmBoot(S,code);for(let i=0;i<60*40&&!S.over;i++){
        if(window.__k==='catcher'){const c=S.ents.filter(e=>e.k==='coin').sort((a,b)=>b.y-a.y)[0];S.held.left=c&&c.x<S.player.x-5;S.held.right=c&&c.x>S.player.x+5;}
        if(window.__k==='jumper'&&S.ents.some(e=>e.k==='slime'&&e.x-S.player.x<90&&e.x>S.player.x))gmKey(S,'space');
        gmStep(S,1/60);}
      return JSON.stringify({errs:S.errs,err:S.lastErr,score:S.score,over:S.over,lives:S.lives,n:code.length});})()`);
    const o=JSON.parse(r);o.errs?bad(`${k}: errors ${o.err}`):ok(`Game Maker “${k}”: runs (score ${o.score}, lives ${o.lives}, ${o.over?'ended: '+o.over:'still going'})`);
    if(k==='catcher'&&!(o.score>0))bad('catcher bot scored nothing');}
  {const r=w.eval(`(()=>{const ws=new Blockly.Workspace();Blockly.serialization.workspaces.load(gmTemplateState('dodge'),ws);const S=gmNew();gmBoot(S,gmCode(ws,true));S.player.y=240;for(let i=0;i<60*60&&!S.over;i++)gmStep(S,1/60);return S.over;})()`);
   r==='lose'?ok('standing still in Sky Dodge loses all lives → game over'):bad('dodge never ended: '+r);}
  // sharing with family + remix
  w.eval("gmNewGame('catcher')");const id=w.eval('GMV.id');w.eval('gmShare()');const fam=w.eval('gmFamily().length');fam===1?ok('Share with family puts the game in the family arcade'):bad('share');
  w.eval("(()=>{const p=blankLearner('Sib',6,'🦖');PROFILES.list[p.id]=p;activateProfile(p.id);})()");w.eval('openGameMaker()');
  w.document.body.textContent.includes('Family arcade')?ok('another learner sees the shared game in Family arcade'):bad('family arcade missing');
  process.exit(fail?1:0);})();
