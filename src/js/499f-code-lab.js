// ═══════════════════════════════════════════════════════════════
// SPARK CODE — a Code tab for grades 4–8.
//   Robot Lab: program a LEGO-League-style robot on a mission mat with blocks worded like the
//   SPIKE app; every program is also shown as Python and JavaScript.
//   Game Maker (499g): build real games with blocks.
// Blocks: Blockly (Apache-2.0), loaded on demand from assets/vendor/blockly.js.
// ═══════════════════════════════════════════════════════════════
IC.code='<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>';
IC.robot='<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M3 12v4M21 12v4"/>';
CL_TABS.code=['code','Code'];
function codeOK(){return (+gradeContent()||4)>=4;}
function codeStore(){const x=ST.extras||(ST.extras={});return x.code||(x.code={robot:{},game:{},projects:[]});}
let BLOCKLY_WAIT=null;
function codeLoadBlockly(){if(window.Blockly&&window.javascript&&window.python)return Promise.resolve();
  if(!BLOCKLY_WAIT)BLOCKLY_WAIT=new Promise((ok,no)=>{const s=document.createElement('script');s.src=asset('vendor/blockly.js');s.onload=()=>{try{codeDefineBlocks();ok();}catch(e){no(e);}};s.onerror=no;document.head.appendChild(s);});
  return BLOCKLY_WAIT;}

// ---- the Code tab ----
const _rtCode=renderTab;
renderTab=function(){_rtCode.apply(this,arguments);if(ST.tab!=='code')return;const c=document.getElementById('tabContent');if(!c)return;
  if(!codeOK()){c.innerHTML=`<div class="cl-pagehead"><h1>Code</h1><p>Spark Code is for grades 4 to 8. Keep learning — it unlocks in 4th grade!</p></div>`;return;}
  const s=codeStore(),done=RB_LEVELS.filter(l=>(s.robot[l.id]||{}).stars).length,gm=Object.keys(s.game).length;
  c.innerHTML=`<div class="cl-pagehead"><h1>Spark Code</h1><p>Program robots, build games, and learn how computers and AI think.</p></div>
    <div class="code-hub">
      <button class="code-card rb" onclick="openRobotMap()"><span class="code-ic">🤖</span><b>Robot Lab</b><small>Program a robot to finish missions on a competition mat — just like LEGO League. See your program in Python and JavaScript.</small><span class="code-prog">${done}/${RB_LEVELS.length} missions</span></button>
      <button class="code-card gm" onclick="openGameMaker()"><span class="code-ic">🎮</span><b>Game Maker</b><small>Snap blocks together to build your own games with real game art, then play them and share them with your family.</small><span class="code-prog">${gm} games started</span></button>
      <div class="code-card soon"><span class="code-ic">🧠</span><b>AI Lab</b><small>Teach a computer to recognize things, build a chatbot, and learn how AI really works.</small><span class="code-prog">Coming soon</span></div>
      <div class="code-card soon"><span class="code-ic">⌨️</span><b>Real Code</b><small>Type real JavaScript (and Python) and rebuild Road Rush yourself.</small><span class="code-prog">Coming soon</span></div>
    </div>`;};
const _rdCode=renderDash;
renderDash=function(){_rdCode.apply(this,arguments);if(!codeOK())return;
  const side=document.querySelector('.cl-side [data-tab="arcade"]');if(side&&!document.querySelector('.cl-side [data-tab="code"]'))side.insertAdjacentHTML('afterend',clNav('code'));
  const bot=document.querySelector('.cl-bot [data-tab="arcade"]');if(bot&&!document.querySelector('.cl-bot [data-tab="code"]'))
    bot.insertAdjacentHTML('afterend',`<button class="${ST.tab==='code'?'active':''}" data-tab="code" onclick="switchTab('code')">${ic('code')}<span>Code</span></button>`);};

// ═══ ROBOT LAB ═══
// The mat is 200 × 120 cm (x right, y down). Heading 0 = up, 90 = right.
const RB_W=200,RB_H=120,RB_R=9;
const RB_TOOL={
  move:['rb_move'],turn:['rb_turn'],arm:['rb_arm'],speed:['rb_speed'],startstop:['rb_start','rb_stop'],wait:['rb_wait'],
  sensors:['rb_color','rb_dist','rb_wait_until'],loops:['controls_repeat_ext'],ifs:['controls_if','controls_ifelse','logic_compare','logic_operation'],
  vars:['VARS','math_number','math_arithmetic','math_change'],fun:['rb_display','rb_beep']};
const RB_LEVELS=[
  {id:'drive',n:'First drive',goal:'Drive the robot into the green zone and stop there.',tools:['move','fun'],par:1,start:[20,90,90],
   zones:[{x:70,y:78,w:24,h:24,c:'#86EFAC',l:'GOAL',id:'goal'}],goals:[{t:'zone',z:'goal'}],
   hint:'Use one “move forward” block. The goal is about 60 cm away.'},
  {id:'corner',n:'Turn the corner',goal:'Drive to the green zone at the top. You’ll need to turn!',tools:['move','turn','fun'],par:3,start:[20,90,90],
   zones:[{x:78,y:14,w:26,h:26,c:'#86EFAC',l:'GOAL',id:'goal'}],goals:[{t:'zone',z:'goal'}],
   hint:'Move forward 70 cm, turn left 90°, then move forward about 63 cm.'},
  {id:'square',n:'Square dance',goal:'Drive a square through all 4 flags and come back home. Use a repeat loop!',tools:['move','turn','loops','fun'],par:3,start:[40,95,0],
   cps:[[40,55],[80,55],[80,95],[40,95]],zones:[{x:28,y:83,w:24,h:24,c:'#BFDBFE',l:'HOME',id:'home'}],goals:[{t:'cps'},{t:'zone',z:'home'},{t:'uses',b:'controls_repeat_ext',l:'a repeat loop'}],
   hint:'A square is “move forward 40, turn right 90°” — four times. Put those two blocks inside “repeat 4 times”.'},
  {id:'crystals',n:'Crystal collector',goal:'Collect all 3 crystals, then park in the blue zone.',tools:['move','turn','loops','fun'],par:1,start:[15,60,90],
   items:[[55,60],[95,60],[135,60]],zones:[{x:165,y:48,w:24,h:24,c:'#93C5FD',l:'PARK',id:'park'}],goals:[{t:'collect'},{t:'zone',z:'park'}],
   hint:'All the crystals are in a straight line. How far is it to the blue zone?'},
  {id:'lever',n:'Flip the switch',goal:'Drive up to the red switch and lower the arm to flip it.',tools:['move','turn','arm','fun'],par:4,start:[20,100,90],
   lever:[150,40],goals:[{t:'lever'}],hint:'Get your robot’s front right next to the switch, then use “move arm down”. The switch is up and to the right.'},
  {id:'park',n:'Parking pro',goal:'Park inside the garage, facing up (straight in!).',tools:['move','turn','speed','fun'],par:5,start:[20,100,0],
   zones:[{x:146,y:10,w:26,h:28,c:'#FDE68A',l:'GARAGE',id:'garage'}],walls:[[140,4,4,40],[174,4,4,40]],goals:[{t:'zone',z:'garage'},{t:'heading',h:0,tol:12},{t:'noBump'}],
   hint:'Drive up about 45 cm, turn right, drive across about 139 cm, turn left and drive in. Stay below the garage walls while you cross — bumping them counts as a crash!'},
  {id:'line',n:'Line stopper',goal:'Stop exactly on the black line. Careful — the line moves every time!',tools:['startstop','sensors','move','fun'],par:4,start:[20,60,90],
   setup:(L,r)=>{const x=80+Math.floor(r()*80);L.lines=[[x,10,x,110]];},goals:[{t:'onColor',c:'black'}],random:true,
   hint:'Use “start moving forward”, then “wait until color sensor sees black”, then “stop moving”. That works wherever the line is.'},
  {id:'wall',n:'Wall whisperer',goal:'Drive toward the wall and stop 5–15 cm in front of it without touching it. The wall moves each time!',tools:['startstop','sensors','move','fun'],par:5,start:[20,60,90],
   setup:(L,r)=>{const x=90+Math.floor(r()*80);L.walls=[[x,20,8,80]];},goals:[{t:'dist',min:4,max:15},{t:'noBump'}],random:true,
   hint:'“start moving forward”, “wait until distance < 10”, “stop moving”. Robots in LEGO League use the distance sensor just like this.'},
  {id:'sort',n:'Color sorter',goal:'Read the card under the sensor. Red card → drive to the red zone. Blue card → drive to the blue zone.',tools:['move','turn','sensors','ifs','fun'],par:6,start:[30,60,90],
   setup:(L,r)=>{L.card=r()<0.5?'red':'blue';L.zones=[{x:24,y:52,w:14,h:16,c:L.card==='red'?'#EF4444':'#3B82F6',l:'',id:'card',color:L.card},
     {x:8,y:8,w:34,h:24,c:'#FCA5A5',l:'RED',id:'red',color:'red2'},{x:8,y:88,w:34,h:24,c:'#93C5FD',l:'BLUE',id:'blue',color:'blue2'}];},
   startOnCard:true,goals:[{t:'matchColor'}],random:true,hint:'Use an “if … else” block. If color sensor sees red: turn left 90° and move forward 40. Else: turn right 90° and move forward 40.'},
  {id:'spiral',n:'Growing spiral',goal:'Collect the 4 crystals. Each side of the spiral is 10 cm longer than the last — use a variable!',tools:['move','turn','loops','vars','fun'],par:6,start:[100,60,0],
   items:[[100,50],[120,50],[120,80],[90,80]],goals:[{t:'collect'},{t:'uses',b:'variables_set',l:'a variable'}],
   hint:'Set “side” to 10. Repeat 4 times: move forward “side” cm, turn right 90°, change “side” by 10.'},
  {id:'run',n:'Competition round',goal:'Score as many points as you can in 150 seconds: crystals 10 each, the switch 20, park in the garage 30. Like a real LEGO League match!',
   tools:['move','turn','arm','speed','startstop','sensors','loops','ifs','vars','wait','fun'],par:99,start:[18,100,0],time:150,
   items:[[60,100],[60,60],[100,30]],lever:[160,96],zones:[{x:6,y:84,w:26,h:32,c:'#BBF7D0',l:'HOME',id:'home'},{x:150,y:8,w:28,h:28,c:'#FDE68A',l:'GARAGE',id:'garage'}],
   lines:[[40,80,190,80]],goals:[{t:'score',need:60}],hint:'Plan your route on paper first, like a real team: crystals, then the switch, then the garage. Faster speed saves time but is less precise!'}];
function rbRng(seed){let s=seed>>>0||1;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function rbBuild(def,seed){const L=Object.assign({zones:[],items:[],cps:[],walls:[],lines:[]},JSON.parse(JSON.stringify(Object.assign({},def,{setup:null}))));
  if(def.setup)def.setup(L,rbRng(seed||Date.now()));return L;}
// ---- simulation ----
function rbNew(L){const [x,y,h]=L.start;const R={L,x,y,h,arm:'up',speed:50,moving:0,t:0,bumps:0,got:L.items.map(()=>false),cps:L.cps.map(()=>false),lever:false,
  trail:[[x,y]],msg:'',loops:0,abort:false,instant:false,mult:1,hlid:null,steps:0};
  if(L.startOnCard){const c=L.zones.find(z=>z.id==='card');if(c){R.x=c.x+c.w/2-8*Math.sin(h*Math.PI/180);R.y=c.y+c.h/2+8*Math.cos(h*Math.PI/180);R.trail=[[R.x,R.y]];}}
  return R;}
function rbFront(R,d){const a=R.h*Math.PI/180;return [R.x+Math.sin(a)*(d==null?8:d),R.y-Math.cos(a)*(d==null?8:d)];}
function rbHit(R,x,y){if(x<RB_R||y<RB_R||x>RB_W-RB_R||y>RB_H-RB_R)return true;
  for(const [wx,wy,ww,wh] of R.L.walls){const cx=Math.max(wx,Math.min(x,wx+ww)),cy=Math.max(wy,Math.min(y,wy+wh));if(Math.hypot(x-cx,y-cy)<RB_R)return true;}return false;}
function rbColorAt(R,x,y){let col='white';for(const z of R.L.zones)if(x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)col=z.color||({'#86EFAC':'green','#BFDBFE':'blue','#93C5FD':'blue','#FDE68A':'yellow','#BBF7D0':'green','#FCA5A5':'red','#EF4444':'red','#3B82F6':'blue'}[z.c]||'white');
  for(const [x1,y1,x2,y2] of R.L.lines){const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,k=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/l2));if(Math.hypot(x-(x1+k*dx),y-(y1+k*dy))<=1.6)col='black';}
  return col==='red2'?'red':col==='blue2'?'blue':col;}
function rbColor(R){const [x,y]=rbFront(R);return rbColorAt(R,x,y);}
function rbDistance(R){const a=R.h*Math.PI/180,[fx,fy]=rbFront(R);for(let d=0;d<=200;d+=0.5){const x=fx+Math.sin(a)*d,y=fy-Math.cos(a)*d;
    if(x<0||y<0||x>RB_W||y>RB_H)return Math.round(d);for(const [wx,wy,ww,wh] of R.L.walls)if(x>=wx&&x<=wx+ww&&y>=wy&&y<=wy+wh)return Math.round(d);}return 200;}
function rbCheck(R){R.L.items.forEach(([ix,iy],i)=>{if(!R.got[i]&&Math.hypot(R.x-ix,R.y-iy)<10){R.got[i]=true;R.fx='coin';}});
  R.L.cps.forEach(([cx,cy],i)=>{if(!R.cps[i]&&Math.hypot(R.x-cx,R.y-cy)<9)R.cps[i]=true;});
  if(R.L.lever&&!R.lever&&R.arm==='down'){const [fx,fy]=rbFront(R,10);if(Math.hypot(fx-R.L.lever[0],fy-R.L.lever[1])<10){R.lever=true;R.fx='lever';}}}
const RB_DT=1/30;
function rbVel(R){return 8+R.speed*0.34;}            // cm per second (50% ≈ 25 cm/s)
function rbStep(R,dt){R.t+=dt;R.steps++;if(R.moving){const v=rbVel(R)*R.moving*dt,a=R.h*Math.PI/180,nx=R.x+Math.sin(a)*v,ny=R.y-Math.cos(a)*v;
    if(rbHit(R,nx,ny)){R.moving=0;R.bumps++;R.bonk=0.5;return 'bump';}R.x=nx;R.y=ny;const last=R.trail[R.trail.length-1];if(Math.hypot(last[0]-R.x,last[1]-R.y)>1.5)R.trail.push([R.x,R.y]);rbCheck(R);}
  return null;}
// an API for generated programs; each action steps the simulation and waits for animation frames
function rbApi(R){const frame=()=>R.instant?Promise.resolve():new Promise(r=>requestAnimationFrame(()=>r()));
  const guard=()=>{if(R.abort)throw new Error('stop');if(R.t>(R.L.time||120))throw new Error('time');};
  async function until(cond){let n=0;while(!cond()){guard();for(let i=0;i<(R.instant?1:R.mult)&&!cond();i++)rbStep(R,RB_DT);if(!R.instant||++n%200===0)await frame();}}
  return {loops:0,
    hl(id){R.hlid=id;if(R.onHL)R.onHL(id);},
    async move(dir,cm){guard();cm=Math.max(0,+cm||0);const sx=R.x,sy=R.y,b=R.bumps;R.moving=dir;await until(()=>R.bumps>b||Math.hypot(R.x-sx,R.y-sy)>=cm-0.01);
      R.moving=0;const over=Math.hypot(R.x-sx,R.y-sy)-cm;if(over>0&&R.bumps===b){const a=R.h*Math.PI/180;R.x-=Math.sin(a)*over*dir;R.y+=Math.cos(a)*over*dir;}rbCheck(R);await frame();},
    async turn(dir,deg){guard();let left=Math.abs(+deg||0);const rate=60+R.speed*1.2;let n=0;
      while(left>0){guard();for(let i=0;i<(R.instant?1:R.mult)&&left>0;i++){const s=Math.min(left,rate*RB_DT);R.h=(R.h+dir*s+360)%360;left-=s;rbStep(R,RB_DT);}if(!R.instant||++n%200===0)await frame();}
      R.h=Math.round(R.h*1000)/1000;rbCheck(R);await frame();},
    startMove(dir){guard();R.moving=dir;},
    stop(){R.moving=0;},
    async arm(pos){guard();R.arm=pos;rbCheck(R);await until((()=>{let k=8;return ()=>--k<0;})());},
    speed(p){R.speed=Math.max(10,Math.min(100,+p||50));},
    async wait(s){guard();const end=R.t+Math.max(0,+s||0);await until(()=>R.t>=end);},
    async waitUntil(f){guard();await until(f);},
    color(){return rbColor(R);},
    distance(){return rbDistance(R);},
    display(t){R.msg=String(t).slice(0,20);},
    beep(){R.beep=0.4;try{AGS.play('pop',0.5);}catch(e){}}};}
// run JavaScript produced from the blocks
async function rbRunCode(R,code){const AF=Object.getPrototypeOf(async function(){}).constructor;const api=rbApi(R);
  try{await new AF('R',code)(api);await api.waitUntil(()=>true);R.moving=0;return {ok:true};}
  catch(e){R.moving=0;const m=String(e&&e.message||e);return {ok:false,why:m==='stop'?'stopped':m==='time'?'time':m.includes('loop')?'loop':'error',err:m};}}
function rbScore(R){return R.got.filter(Boolean).length*10+(R.lever?20:0)+(rbInZone(R,'garage')?30:0);}
function rbInZone(R,id){const z=R.L.zones.find(q=>q.id===id);return z&&R.x>=z.x&&R.x<=z.x+z.w&&R.y>=z.y&&R.y<=z.y+z.h;}
function rbJudge(R,types){const out=[];const L=R.L;
  for(const g of L.goals){let ok=false,txt='';
    if(g.t==='zone'){ok=rbInZone(R,g.z);txt=`Stop inside the ${L.zones.find(z=>z.id===g.z).l.toLowerCase()} zone`;}
    else if(g.t==='collect'){const n=R.got.filter(Boolean).length;ok=n===R.got.length;txt=`Collect every crystal (${n}/${R.got.length})`;}
    else if(g.t==='cps'){const n=R.cps.filter(Boolean).length;ok=n===R.cps.length;txt=`Drive through every flag (${n}/${R.cps.length})`;}
    else if(g.t==='lever'){ok=R.lever;txt='Flip the switch with the arm';}
    else if(g.t==='heading'){const d=Math.abs(((R.h-g.h+540)%360)-180);ok=d<=g.tol;txt='Face straight up';}
    else if(g.t==='onColor'){ok=rbColor(R)===g.c;txt=`Stop with the sensor on ${g.c}`;}
    else if(g.t==='dist'){const d=rbDistance(R);ok=d>=g.min&&d<=g.max;txt=`Stop ${g.min}–${g.max} cm from the wall (you’re ${d} cm away)`;}
    else if(g.t==='noBump'){ok=R.bumps===0;txt='No bumping into walls';}
    else if(g.t==='uses'){ok=types.includes(g.b);txt=`Use ${g.l}`;}
    else if(g.t==='matchColor'){ok=rbInZone(R,L.card);txt=`Park in the ${L.card} zone (the card was ${L.card})`;}
    else if(g.t==='score'){const s=rbScore(R);ok=s>=g.need;txt=`Score at least ${g.need} points (you scored ${s})`;}
    out.push({ok,txt});}
  return out;}

// ---- blocks (SPIKE-style wording) ----
const RB_COL={move:'#E84AC0',motor:'#1E88E5',sensor:'#16A3C8',control:'#F2A100',light:'#8B5CF6',event:'#F5C518'};
function codeDefineBlocks(){const B=Blockly,J=javascript.javascriptGenerator,P=python.pythonGenerator,JO=javascript.Order,PO=python.Order;
  const num=(n,v)=>({type:'input_value',name:n,check:'Number'});
  B.defineBlocksWithJsonArray([
    {type:'rb_when_start',message0:'▶ when program starts',nextStatement:null,colour:RB_COL.event,hat:'cap',tooltip:'Your program starts here.'},
    {type:'rb_move',message0:'move %1 for %2 cm',args0:[{type:'field_dropdown',name:'DIR',options:[['forward ⬆','1'],['backward ⬇','-1']]},num('CM')],inputsInline:true,previousStatement:null,nextStatement:null,colour:RB_COL.move,tooltip:'Drive straight for a distance.'},
    {type:'rb_turn',message0:'turn %1 %2 degrees',args0:[{type:'field_dropdown',name:'DIR',options:[['right ↻','1'],['left ↺','-1']]},num('DEG')],inputsInline:true,previousStatement:null,nextStatement:null,colour:RB_COL.move,tooltip:'Spin in place. 90 degrees is a quarter turn.'},
    {type:'rb_start',message0:'start moving %1',args0:[{type:'field_dropdown',name:'DIR',options:[['forward ⬆','1'],['backward ⬇','-1']]}],previousStatement:null,nextStatement:null,colour:RB_COL.move,tooltip:'Keep driving until you say stop.'},
    {type:'rb_stop',message0:'stop moving',previousStatement:null,nextStatement:null,colour:RB_COL.move},
    {type:'rb_speed',message0:'set movement speed to %1 %',args0:[num('P')],inputsInline:true,previousStatement:null,nextStatement:null,colour:RB_COL.move,tooltip:'Faster is quicker but harder to stop exactly.'},
    {type:'rb_arm',message0:'move arm %1',args0:[{type:'field_dropdown',name:'POS',options:[['down ⬇','down'],['up ⬆','up']]}],previousStatement:null,nextStatement:null,colour:RB_COL.motor,tooltip:'The arm motor (port C) lifts and lowers the attachment.'},
    {type:'rb_color',message0:'color sensor sees %1',args0:[{type:'field_dropdown',name:'C',options:[['black','black'],['red','red'],['blue','blue'],['green','green'],['yellow','yellow'],['white','white']]}],output:'Boolean',colour:RB_COL.sensor,tooltip:'Looks at the mat just in front of the robot.'},
    {type:'rb_dist',message0:'distance sensor (cm)',output:'Number',colour:RB_COL.sensor,tooltip:'How far it is to the wall or object in front.'},
    {type:'rb_wait_until',message0:'wait until %1',args0:[{type:'input_value',name:'C',check:'Boolean'}],previousStatement:null,nextStatement:null,colour:RB_COL.control},
    {type:'rb_wait',message0:'wait %1 seconds',args0:[num('S')],inputsInline:true,previousStatement:null,nextStatement:null,colour:RB_COL.control},
    {type:'rb_display',message0:'show %1 on the light matrix',args0:[{type:'field_input',name:'T',text:'Hi!'}],previousStatement:null,nextStatement:null,colour:RB_COL.light},
    {type:'rb_beep',message0:'beep 🔔',previousStatement:null,nextStatement:null,colour:RB_COL.light}]);
  const v=(g,b,n,o,d)=>g.valueToCode(b,n,o)||d;
  J.forBlock.rb_when_start=()=>'';P.forBlock.rb_when_start=()=>'';
  J.forBlock.rb_move=(b,g)=>`await R.move(${b.getFieldValue('DIR')}, ${v(g,b,'CM',JO.NONE,'0')});\n`;
  P.forBlock.rb_move=(b,g)=>`robot.move_${b.getFieldValue('DIR')==='1'?'forward':'backward'}(${v(g,b,'CM',PO.NONE,'0')})\n`;
  J.forBlock.rb_turn=(b,g)=>`await R.turn(${b.getFieldValue('DIR')}, ${v(g,b,'DEG',JO.NONE,'0')});\n`;
  P.forBlock.rb_turn=(b,g)=>`robot.turn_${b.getFieldValue('DIR')==='1'?'right':'left'}(${v(g,b,'DEG',PO.NONE,'0')})\n`;
  J.forBlock.rb_start=b=>`R.startMove(${b.getFieldValue('DIR')});\n`;P.forBlock.rb_start=b=>`robot.start_moving_${b.getFieldValue('DIR')==='1'?'forward':'backward'}()\n`;
  J.forBlock.rb_stop=()=>'R.stop();\n';P.forBlock.rb_stop=()=>'robot.stop()\n';
  J.forBlock.rb_speed=(b,g)=>`R.speed(${v(g,b,'P',JO.NONE,'50')});\n`;P.forBlock.rb_speed=(b,g)=>`robot.set_speed(${v(g,b,'P',PO.NONE,'50')})\n`;
  J.forBlock.rb_arm=b=>`await R.arm('${b.getFieldValue('POS')}');\n`;P.forBlock.rb_arm=b=>`robot.arm_${b.getFieldValue('POS')}()\n`;
  J.forBlock.rb_color=b=>[`(R.color() === '${b.getFieldValue('C')}')`,JO.EQUALITY];P.forBlock.rb_color=b=>[`robot.color_sensor() == "${b.getFieldValue('C')}"`,PO.RELATIONAL];
  J.forBlock.rb_dist=()=>['R.distance()',JO.FUNCTION_CALL];P.forBlock.rb_dist=()=>['robot.distance_cm()',PO.FUNCTION_CALL];
  J.forBlock.rb_wait_until=(b,g)=>`await R.waitUntil(() => ${v(g,b,'C',JO.NONE,'false')});\n`;
  P.forBlock.rb_wait_until=(b,g)=>`while not (${v(g,b,'C',PO.NONE,'False')}):\n    pass\n`;
  J.forBlock.rb_wait=(b,g)=>`await R.wait(${v(g,b,'S',JO.NONE,'1')});\n`;P.forBlock.rb_wait=(b,g)=>`time.sleep(${v(g,b,'S',PO.NONE,'1')})\n`;
  J.forBlock.rb_display=b=>`R.display(${J.quote_(b.getFieldValue('T'))});\n`;P.forBlock.rb_display=b=>`robot.show(${P.quote_(b.getFieldValue('T'))})\n`;
  J.forBlock.rb_beep=()=>'R.beep();\n';P.forBlock.rb_beep=()=>'robot.beep()\n';
  if(typeof gmDefineBlocks==='function')gmDefineBlocks();}
function rbToolbox(L){const sh=(t,n)=>({kind:'block',type:t,inputs:{[n[0]]:{shadow:{type:'math_number',fields:{NUM:n[1]}}}}});
  const BL={rb_move:sh('rb_move',['CM',20]),rb_turn:sh('rb_turn',['DEG',90]),rb_speed:sh('rb_speed',['P',50]),rb_wait:sh('rb_wait',['S',1]),
    controls_repeat_ext:sh('controls_repeat_ext',['TIMES',4]),rb_wait_until:{kind:'block',type:'rb_wait_until',inputs:{C:{block:{type:'rb_color',fields:{C:'black'}}}}},
    logic_compare:{kind:'block',type:'logic_compare',inputs:{A:{block:{type:'rb_dist'}},B:{shadow:{type:'math_number',fields:{NUM:10}}}},fields:{OP:'LT'}},
    math_change:sh('math_change',['DELTA',10])};
  const cats=[['Movement',RB_COL.move,['move','turn','speed','startstop']],['Motors',RB_COL.motor,['arm']],['Sensors',RB_COL.sensor,['sensors']],['Control',RB_COL.control,['loops','ifs','wait']],
    ['Variables','#E8590C',['vars']],['Light & Sound',RB_COL.light,['fun']]];
  const out=[];for(const [name,col,keys] of cats){const ks=keys.filter(k=>L.tools.includes(k));if(!ks.length)continue;
    if(ks.includes('vars')){out.push({kind:'category',name,colour:col,custom:'VARIABLE'});
      out.push({kind:'category',name:'Math',colour:'#16A34A',contents:[{kind:'block',type:'math_number'},{kind:'block',type:'math_arithmetic'}]});continue;}
    const contents=[];for(const k of ks)for(const t of RB_TOOL[k]){if(t==='rb_wait_until'){contents.push(BL[t]);contents.push({kind:'block',type:'logic_compare',inputs:BL.logic_compare.inputs,fields:BL.logic_compare.fields});continue;}
      contents.push(BL[t]||{kind:'block',type:t});}
    out.push({kind:'category',name,colour:col,contents});}
  return {kind:'categoryToolbox',contents:out};}
function rbTheme(){return Blockly.Theme.defineTheme('spark',{base:Blockly.Themes.Classic,fontStyle:{family:'Nunito, system-ui, sans-serif',weight:'800',size:12},
  componentStyles:{workspaceBackgroundColour:'#F8FAFF',toolboxBackgroundColour:'#1E293B',toolboxForegroundColour:'#fff',flyoutBackgroundColour:'#E2E8F0',flyoutOpacity:1}});}
// generate code from the blocks under “when program starts” only
function codeGen(ws,gen,prefix){const hat=ws.getTopBlocks(true).find(b=>b.type==='rb_when_start'||b.type==='gm_when_start');if(!hat)return '';
  gen.STATEMENT_PREFIX=prefix||null;gen.INFINITE_LOOP_TRAP=prefix?'if (++R.loops > 20000) throw new Error("loop");\n':null;
  gen.init(ws);let code=gen.blockToCode(hat);code=gen.finish(code);gen.STATEMENT_PREFIX=null;gen.INFINITE_LOOP_TRAP=null;return code;}
function codeTypes(ws){return ws.getAllBlocks(false).filter(b=>!b.isShadow()).map(b=>b.type);}

// ---- Robot Lab screens ----
let RBV={ws:null,L:null,def:null,R:null,raf:0,running:false,view:'blocks',seed:1};
function codeShell(title,inner,back){AGS.stop&&AGS.stop();
  app.innerHTML=`<div class="screen active code-screen"><div class="code-top"><button class="tb-back" onclick="${back||"renderDash();switchTab('code')"}" aria-label="Back">←</button>
    <div class="code-title">${title}</div><div class="coin-chip">🪙 ${coinStore().bal}</div></div><div class="code-body">${inner}</div></div>`;}
function openRobotMap(){const s=codeStore();
  codeShell('🤖 Robot Lab',`<p class="code-intro">Program your robot with blocks, just like the SPIKE app you use in LEGO League. Finish a mission to unlock the next one. Use fewer blocks to earn ⭐⭐⭐.</p>
    <div class="rb-map">${RB_LEVELS.map((l,i)=>{const r=s.robot[l.id]||{},open=i===0||(s.robot[RB_LEVELS[i-1].id]||{}).stars;
      return `<button class="rb-lv${r.stars?' done':''}" ${open?`onclick="openRobot('${l.id}')"`:'disabled'} aria-label="Mission ${i+1}: ${l.n}${r.stars?`, ${r.stars} stars`:open?'':', locked'}">
        <span class="rb-num">${open?i+1:'🔒'}</span><b>${l.n}</b><small>${l.id==='run'&&r.best!=null?`Best score ${r.best}`:''}</small><span class="rb-stars">${r.stars?'⭐'.repeat(r.stars)+'☆'.repeat(3-r.stars):''}</span></button>`;}).join('')}</div>`);}
async function openRobot(id){const def=RB_LEVELS.find(l=>l.id===id);if(!def)return;RBV.def=def;RBV.seed=(Date.now()%100000)+1;RBV.L=rbBuild(def,RBV.seed);RBV.R=rbNew(RBV.L);RBV.view='blocks';
  const i=RB_LEVELS.indexOf(def);
  codeShell(`Mission ${i+1}: ${def.n}`,`<div class="rb-goal"><b>🎯 ${def.goal}</b><button class="rb-hintb" onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden">💡 Hint</button><span class="rb-hint" hidden>${def.hint}</span></div>
    <div class="rb-wrap"><div class="rb-left"><div class="rb-tabs" role="tablist"><button role="tab" aria-selected="true" data-v="blocks" onclick="rbView('blocks')">🧩 Blocks</button><button role="tab" data-v="py" onclick="rbView('py')">🐍 Python</button><button role="tab" data-v="js" onclick="rbView('js')">⚡ JavaScript</button></div>
      <div id="rbWs" class="rb-ws"><div class="code-loading">Loading blocks…</div></div><pre id="rbCode" class="rb-code" hidden></pre></div>
      <div class="rb-right"><canvas id="rbCv" class="rb-cv" role="img" aria-label="The mission mat and your robot"></canvas>
        <div class="rb-btns"><button class="btn btn-pri rb-run" id="rbRun" onclick="rbRun()">▶ Run</button><button class="btn btn-sec" onclick="rbStop()">■ Stop</button><button class="btn btn-sec" onclick="rbReset()">↺ Reset</button>
          <label class="rb-fast"><input type="checkbox" id="rbFast"> Fast</label></div>
        <div id="rbOut" class="rb-out" aria-live="polite">Drag blocks under <b>▶ when program starts</b>, then press Run.</div></div></div>`,'openRobotMap()');
  rbSizeCanvas();rbDraw();
  try{await codeLoadBlockly();}catch(e){document.getElementById('rbWs').innerHTML='<p class="code-loading">Couldn’t load the blocks. Check your connection and try again.</p>';return;}
  const host=document.getElementById('rbWs');if(!host)return;host.innerHTML='';
  const ws=RBV.ws=Blockly.inject(host,{toolbox:rbToolbox(def),renderer:'zelos',theme:rbTheme(),media:asset('vendor/media/'),trashcan:true,zoom:{controls:true,startScale:0.75,wheel:false},move:{scrollbars:true,drag:true,wheel:true},sounds:false});
  const saved=(codeStore().robot[id]||{}).prog;
  try{if(saved)Blockly.serialization.workspaces.load(saved,ws);}catch(e){}
  if(!ws.getTopBlocks().some(b=>b.type==='rb_when_start')){const h=ws.newBlock('rb_when_start');h.initSvg();h.render();h.moveBy(24,24);h.setDeletable(false);}
  ws.getTopBlocks().forEach(b=>{if(b.type==='rb_when_start')b.setDeletable(false);});
  ws.addChangeListener(e=>{if(e.isUiEvent)return;const s=codeStore(),r=s.robot[id]||(s.robot[id]={});r.prog=Blockly.serialization.workspaces.save(ws);save();if(RBV.view!=='blocks')rbView(RBV.view);});}
function rbView(v){RBV.view=v;document.querySelectorAll('.rb-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v));
  const ws=document.getElementById('rbWs'),pre=document.getElementById('rbCode');if(!ws||!pre||!RBV.ws)return;
  ws.style.display=v==='blocks'?'':'none';pre.hidden=v==='blocks';if(v==='blocks'){Blockly.svgResize(RBV.ws);return;}
  const code=v==='py'?'from learnspark import robot\nimport time\n\n'+codeGen(RBV.ws,python.pythonGenerator):'// LearnSpark robot (JavaScript)\n'+codeGen(RBV.ws,javascript.javascriptGenerator);
  pre.textContent=code.trim()?code:'(Your program is empty — add blocks under “when program starts”.)';}
function rbSizeCanvas(){const cv=document.getElementById('rbCv');if(!cv)return;const W=Math.min(560,cv.parentElement.clientWidth||340),H=Math.round(W*RB_H/RB_W),d=Math.min(2,devicePixelRatio||1);
  cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';RBV.s=W/RB_W;RBV.cx=null;try{RBV.cx=cv.getContext('2d');}catch(e){}if(RBV.cx)RBV.cx.setTransform(d*RBV.s,0,0,d*RBV.s,0,0);}
function rbDraw(){const c=RBV.cx,R=RBV.R,L=RBV.L;if(!c||!R)return;agAtlas();
  c.fillStyle='#F7F3E8';c.fillRect(0,0,RB_W,RB_H);c.strokeStyle='rgba(0,0,0,.05)';c.lineWidth=0.3;for(let x=10;x<RB_W;x+=10){c.beginPath();c.moveTo(x,0);c.lineTo(x,RB_H);c.stroke();}for(let y=10;y<RB_H;y+=10){c.beginPath();c.moveTo(0,y);c.lineTo(RB_W,y);c.stroke();}
  for(const z of L.zones){c.fillStyle=z.c;c.fillRect(z.x,z.y,z.w,z.h);if(z.l){c.fillStyle='rgba(15,23,42,.55)';c.font='800 4px Nunito,system-ui';c.textAlign='center';c.fillText(z.l,z.x+z.w/2,z.y+z.h/2+1.5);}}
  c.strokeStyle='#111';c.lineWidth=2.6;c.lineCap='round';for(const [x1,y1,x2,y2] of L.lines){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
  for(const [x,y,w,h] of L.walls){c.fillStyle='#64748B';c.fillRect(x,y,w,h);c.fillStyle='#94A3B8';c.fillRect(x,y,w,1.5);}
  L.cps.forEach(([x,y],i)=>{c.fillStyle=R.cps[i]?'#10B981':'#F59E0B';c.beginPath();c.moveTo(x,y);c.lineTo(x,y-7);c.lineTo(x+5,y-5.5);c.lineTo(x,y-4);c.fill();c.fillStyle='#334155';c.fillRect(x-0.3,y-7,0.6,7);});
  L.items.forEach(([x,y],i)=>{if(R.got[i])return;if(typeof spr==='function'&&AGI.ok)spr(c,'i_gemBlue',x,y,7);else{c.fillStyle='#38BDF8';c.beginPath();c.moveTo(x,y-3.5);c.lineTo(x+3,y);c.lineTo(x,y+3.5);c.lineTo(x-3,y);c.fill();}});
  if(L.lever){const [x,y]=L.lever;c.fillStyle='#334155';c.fillRect(x-4,y-4,8,8);c.strokeStyle=R.lever?'#10B981':'#EF4444';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);const a=R.lever?0.7:-0.7;c.lineTo(x+Math.sin(a)*7,y-Math.cos(a)*7);c.stroke();}
  c.strokeStyle='rgba(232,74,192,.55)';c.lineWidth=0.8;c.lineCap='round';c.beginPath();R.trail.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  // robot (top view)
  c.save();c.translate(R.x,R.y);c.rotate(R.h*Math.PI/180);if(R.bonk>0){c.translate((Math.random()-.5)*1.2,0);}
  c.fillStyle='#1E293B';c.fillRect(-8.5,-5,2.6,10);c.fillRect(5.9,-5,2.6,10);
  c.fillStyle='#FFFFFF';c.strokeStyle='#1E293B';c.lineWidth=0.8;agRound(c,-6.5,-8,13,16,2.5);c.fill();c.stroke();c.fillStyle='#FACC15';agRound(c,-4.5,-3,9,8,1.5);c.fill();
  c.fillStyle='#0EA5E9';c.fillRect(-1.5,-1,3,3);
  c.fillStyle=R.arm==='down'?'#1E88E5':'#93C5FD';c.fillRect(-5,-11.5,10,R.arm==='down'?3.5:2);
  c.fillStyle={black:'#111',red:'#EF4444',blue:'#3B82F6',green:'#22C55E',yellow:'#EAB308',white:'#E2E8F0'}[rbColor(R)]||'#fff';c.beginPath();c.arc(0,-8,1.4,0,7);c.fill();
  c.restore();
  if(R.msg){c.fillStyle='rgba(15,23,42,.85)';agRound(c,R.x-14,R.y-22,28,8,2);c.fill();c.fillStyle='#FDE68A';c.font='800 4.5px Nunito,system-ui';c.textAlign='center';c.fillText(R.msg,R.x,R.y-16.5);}
  if(R.L.time&&RBV.running){c.fillStyle='rgba(15,23,42,.75)';agRound(c,RB_W-46,3,43,9,2);c.fill();c.fillStyle='#fff';c.font='800 5px Nunito,system-ui';c.textAlign='right';c.fillText(`⏱ ${Math.max(0,Math.ceil(R.L.time-R.t))}s · ${rbScore(R)} pts`,RB_W-5,9.5);}
  if(R.bonk>0)R.bonk-=1/30;}
function rbLoopDraw(){rbDraw();if(RBV.running)RBV.raf=requestAnimationFrame(rbLoopDraw);}
function rbReset(){rbStop();RBV.L=rbBuild(RBV.def,RBV.seed=(Date.now()%100000)+1);RBV.R=rbNew(RBV.L);rbDraw();const o=document.getElementById('rbOut');if(o)o.innerHTML='Robot back at the start. Press Run when you’re ready.';}
function rbStop(){if(RBV.R)RBV.R.abort=true;RBV.running=false;if(RBV.ws)RBV.ws.highlightBlock(null);}
async function rbRun(){if(!RBV.ws||RBV.running)return;const ws=RBV.ws,def=RBV.def;
  RBV.L=rbBuild(def,RBV.seed=(Date.now()%100000)+1);const R=RBV.R=rbNew(RBV.L);R.mult=document.getElementById('rbFast').checked?4:1;
  R.onHL=id=>{try{ws.highlightBlock(id);}catch(e){}};
  const code=codeGen(ws,javascript.javascriptGenerator,'R.hl(%1);\n');const out=document.getElementById('rbOut');
  if(!code.replace(/R\.hl\([^)]*\);\n/g,'').trim()){out.innerHTML='Your program is empty! Drag blocks from the left and snap them under <b>▶ when program starts</b>.';return;}
  RBV.running=true;document.getElementById('rbRun').disabled=true;out.innerHTML='Running…';rbLoopDraw();
  const res=await rbRunCode(R,code);RBV.running=false;cancelAnimationFrame(RBV.raf);ws.highlightBlock(null);rbDraw();
  const b=document.getElementById('rbRun');if(b)b.disabled=false;if(!document.getElementById('rbOut'))return;
  if(res.why==='stopped'){out.innerHTML='Stopped.';return;}
  const types=codeTypes(ws),goals=rbJudge(R,types),win=goals.every(g=>g.ok);
  let extra='';
  if(res.why==='time')extra=`<p>⏱ Time’s up! ${def.time?'The match is over.':'Your robot ran out of time — is it stuck in a loop?'}</p>`;
  if(res.why==='loop')extra='<p>🔁 Your program looped forever without moving. Add a stop condition.</p>';
  if(res.why==='error')extra=`<p>Something went wrong: ${esc(res.err)}</p>`;
  if(win&&def.random){const fails=[];for(let k=1;k<=3;k++){const L2=rbBuild(def,RBV.seed+k*7919),R2=rbNew(L2);R2.instant=true;await rbRunCode(R2,codeGen(ws,javascript.javascriptGenerator));if(!rbJudge(R2,types).every(g=>g.ok))fails.push(k);}
    if(fails.length){out.innerHTML=`<p class="rb-near">😮 It worked this time — but I moved the ${def.id==='sort'?'card color':def.id==='wall'?'wall':'line'} and tried again, and it missed. A real robot needs a program that works <b>every</b> time. Try using a sensor!</p>`;return;}}
  if(win){const s=codeStore(),r=s.robot[def.id]||(s.robot[def.id]={}),n=types.filter(t=>t!=='rb_when_start'&&t!=='math_number').length,stars=n<=def.par?3:2,first=!r.stars;
    if(def.id==='run'){const sc=rbScore(R);r.best=Math.max(r.best||0,sc);}
    const gain=(first?10:0)+(stars===3&&(r.stars||0)<3?5:0);r.stars=Math.max(r.stars||0,stars);if(gain)coinAdd(gain,first?'Robot Lab mission complete':'3 stars in Robot Lab');else save();
    AGS.jingle&&AGS.jingle('win');confetti(innerWidth/2,innerHeight/3,60);
    const nxt=RB_LEVELS[RB_LEVELS.indexOf(def)+1];
    out.innerHTML=`<div class="rb-win"><b>🎉 Mission complete! ${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</b>${stars<3?`<span>You used ${n} blocks. Can you do it in ${def.par}? That’s ⭐⭐⭐.</span>`:'<span>Super efficient program!</span>'}${gain?`<span>🪙 +${gain} coins</span>`:''}
      ${def.id==='run'?`<span>Score: ${rbScore(R)} points</span>`:''}${nxt?`<button class="btn btn-pri rb-next" onclick="openRobot('${nxt.id}')">Next mission ▸</button>`:''}</div>`;return;}
  out.innerHTML=`${extra}<p><b>Not yet — keep going!</b></p><ul class="rb-goals">${goals.map(g=>`<li class="${g.ok?'ok':''}">${g.ok?'✅':'⬜'} ${g.txt}</li>`).join('')}</ul>${R.bumps?'<p>💥 Your robot bumped into something.</p>':''}`;}
addEventListener('resize',()=>{if(document.getElementById('rbCv')){rbSizeCanvas();rbDraw();}});
