// ═══════════════════════════════════════════════════════════════
// GAME MAKER — build real games with event blocks. Starter games show how it works; kids change
// them or start from scratch. Games run on a small engine with the Kenney art. Games can be shared
// with the family on this device (another learner can play or remix them). See the JavaScript too.
// ═══════════════════════════════════════════════════════════════
const GM_W=360,GM_H=480,GM_FLOOR=430;
const GM_COL={event:'#F5C518',sprite:'#4C97FF',game:'#FF8C1A',look:'#9966FF'};
const GM_KINDS={coin:['i_coinGold',30],star:['f_starGold',32],gem:['i_gemBlue',28],rock:['o_barrel_red',32],cone:['o_cone_straight',30],
  bee:['e_bee',40],slime:['e_slimeGreen',42],snail:['e_snail',44],car:['car_blue_2',34],tree:['o_tree_small',48]};
const GM_LOOKS={car:()=>[carSpr(),34],plane:()=>[`plane_${coinStore().plane||'red'}_1`,62],runner:()=>[`ch_${coinStore().runner||'player'}_stand`,46],
  robot:()=>['ch_soldier_stand',46],bee:()=>['e_bee',44],slime:()=>['e_slimeGreen',46]};
const GM_BG={sky:'Sky',road:'Race track',meadow:'Meadow',night:'Night',grass:'Grass'};
const GM_SOUNDS=[['coin','coin'],['crash','crash'],['jump','jump'],['star','star'],['pop','pop'],['beep','tick']];
function gmDefineBlocks(){const B=Blockly,J=javascript.javascriptGenerator,JO=javascript.Order;
  const num=n=>({type:'input_value',name:n,check:'Number'}),dd=(n,o)=>({type:'field_dropdown',name:n,options:o});
  const kinds=Object.keys(GM_KINDS).map(k=>[k,k]),looks=Object.keys(GM_LOOKS).map(k=>[k,k]),keys=[['← left','left'],['→ right','right'],['↑ up','up'],['↓ down','down'],['space / tap','space']];
  const ev=(type,msg,args,extra)=>Object.assign({type,message0:msg+' %'+(args.length+1)+' %'+(args.length+2),args0:args.concat([{type:'input_dummy'},{type:'input_statement',name:'DO'}]),colour:GM_COL.event},extra||{});
  const st=(type,msg,args,col,tip)=>({type,message0:msg,args0:args,inputsInline:true,previousStatement:null,nextStatement:null,colour:col,tooltip:tip||''});
  B.defineBlocksWithJsonArray([
    ev('gm_when_start','▶ when game starts',[]),ev('gm_every_frame','🔁 every frame',[]),
    ev('gm_on_key','⌨️ when %1 pressed',[dd('K',keys)]),ev('gm_every','⏱ every %1 seconds',[num('S')]),
    ev('gm_on_touch','💥 when player touches a %1',[dd('KIND',kinds)]),
    {type:'gm_key_held',message0:'%1 is held down',args0:[dd('K',keys)],output:'Boolean',colour:GM_COL.event},
    st('gm_look','player looks like %1',[dd('L',looks)],GM_COL.look),
    st('gm_bg','set background to %1',[dd('BG',Object.entries(GM_BG).map(([k,v])=>[v,k]))],GM_COL.look),
    st('gm_goto','move player to x %1 y %2',[num('X'),num('Y')],GM_COL.sprite,'x goes 0 (left) to 360 (right). y goes 0 (top) to 480 (bottom).'),
    st('gm_move','move player by x %1 y %2',[num('X'),num('Y')],GM_COL.sprite,'Negative x moves left. Negative y moves up.'),
    st('gm_keep','keep player on the screen',[],GM_COL.sprite),
    st('gm_spawn','make a %1 at x %2 y %3 moving x %4 y %5',[dd('KIND',kinds),num('X'),num('Y'),num('VX'),num('VY')],GM_COL.sprite,'Moving numbers are pixels per frame.'),
    st('gm_remove','remove it',[],GM_COL.sprite,'Use inside “when player touches” to remove the thing you touched.'),
    st('gm_gravity','turn gravity %1',[dd('G',[['on','1'],['off','0']])],GM_COL.sprite,'With gravity on, the player falls to the ground and can jump.'),
    st('gm_jump','player jumps',[],GM_COL.sprite),
    {type:'gm_player_x',message0:'player %1',args0:[dd('A',[['x','x'],['y','y']])],output:'Number',colour:GM_COL.sprite},
    st('gm_score','change score by %1',[num('N')],GM_COL.game),
    {type:'gm_get',message0:'%1',args0:[dd('V',[['score','score'],['lives','lives']])],output:'Number',colour:GM_COL.game},
    st('gm_lives','set lives to %1',[num('N')],GM_COL.game),st('gm_lives_ch','change lives by %1',[num('N')],GM_COL.game),
    st('gm_say','say %1',[{type:'field_input',name:'T',text:'Go!'}],GM_COL.game),
    st('gm_sound','play sound %1',[dd('S',GM_SOUNDS)],GM_COL.game),
    st('gm_over','game over: %1',[dd('W',[['you win! 🏆','win'],['try again 💥','lose']])],GM_COL.game)]);
  const v=(b,n,d)=>J.valueToCode(b,n,JO.NONE)||d,body=b=>J.statementToCode(b,'DO');
  J.forBlock.gm_when_start=b=>`G.onStart(() => {\n${body(b)}});\n`;
  J.forBlock.gm_every_frame=b=>`G.onFrame(() => {\n${body(b)}});\n`;
  J.forBlock.gm_on_key=b=>`G.onKey('${b.getFieldValue('K')}', () => {\n${body(b)}});\n`;
  J.forBlock.gm_every=b=>`G.every(${v(b,'S','1')}, () => {\n${body(b)}});\n`;
  J.forBlock.gm_on_touch=b=>`G.onTouch('${b.getFieldValue('KIND')}', (it) => {\n${body(b)}});\n`;
  J.forBlock.gm_key_held=b=>[`G.held('${b.getFieldValue('K')}')`,JO.FUNCTION_CALL];
  J.forBlock.gm_look=b=>`G.look('${b.getFieldValue('L')}');\n`;J.forBlock.gm_bg=b=>`G.background('${b.getFieldValue('BG')}');\n`;
  J.forBlock.gm_goto=b=>`G.goTo(${v(b,'X','180')}, ${v(b,'Y','400')});\n`;J.forBlock.gm_move=b=>`G.move(${v(b,'X','0')}, ${v(b,'Y','0')});\n`;
  J.forBlock.gm_keep=()=>'G.keepOnScreen();\n';
  J.forBlock.gm_spawn=b=>`G.make('${b.getFieldValue('KIND')}', ${v(b,'X','180')}, ${v(b,'Y','0')}, ${v(b,'VX','0')}, ${v(b,'VY','0')});\n`;
  J.forBlock.gm_remove=b=>{let p=b.getSurroundParent();while(p&&p.type!=='gm_on_touch')p=p.getSurroundParent();return p?'G.remove(it);\n':'// “remove it” only works inside “when player touches”\n';};
  J.forBlock.gm_gravity=b=>`G.gravity(${b.getFieldValue('G')==='1'});\n`;J.forBlock.gm_jump=()=>'G.jump();\n';
  J.forBlock.gm_player_x=b=>[`G.player.${b.getFieldValue('A')}`,JO.MEMBER];
  J.forBlock.gm_score=b=>`G.addScore(${v(b,'N','1')});\n`;J.forBlock.gm_get=b=>[`G.${b.getFieldValue('V')}`,JO.MEMBER];
  J.forBlock.gm_lives=b=>`G.setLives(${v(b,'N','3')});\n`;J.forBlock.gm_lives_ch=b=>`G.setLives(G.lives + (${v(b,'N','-1')}));\n`;
  J.forBlock.gm_say=b=>`G.say(${J.quote_(b.getFieldValue('T'))});\n`;J.forBlock.gm_sound=b=>`G.sound('${b.getFieldValue('S')}');\n`;
  J.forBlock.gm_over=b=>`G.gameOver(${b.getFieldValue('W')==='win'});\n`;}
function gmToolbox(){const n=v=>({shadow:{type:'math_number',fields:{NUM:v}}}),blk=(type,inputs,fields)=>({kind:'block',type,inputs,fields});
  const rnd=(a,b)=>({block:{type:'math_random_int',inputs:{FROM:n(a),TO:n(b)}}});
  return {kind:'categoryToolbox',contents:[
    {kind:'category',name:'Events',colour:GM_COL.event,contents:[blk('gm_when_start'),blk('gm_every_frame'),blk('gm_on_key'),blk('gm_every',{S:n(1)}),blk('gm_on_touch'),blk('gm_key_held')]},
    {kind:'category',name:'Player',colour:GM_COL.sprite,contents:[blk('gm_look'),blk('gm_goto',{X:n(180),Y:n(400)}),blk('gm_move',{X:n(5),Y:n(0)}),blk('gm_keep'),blk('gm_gravity'),blk('gm_jump'),blk('gm_player_x')]},
    {kind:'category',name:'Things',colour:'#3D8BF2',contents:[blk('gm_spawn',{X:rnd(20,340),Y:n(-20),VX:n(0),VY:n(3)}),blk('gm_remove'),blk('gm_bg')]},
    {kind:'category',name:'Game',colour:GM_COL.game,contents:[blk('gm_score',{N:n(1)}),blk('gm_get'),blk('gm_lives',{N:n(3)}),blk('gm_lives_ch',{N:n(-1)}),blk('gm_say'),blk('gm_sound'),blk('gm_over')]},
    {kind:'category',name:'Logic',colour:'#F2A100',contents:[blk('controls_if'),blk('controls_ifelse'),blk('logic_compare',{B:n(10)},{OP:'GT'}),blk('logic_operation'),blk('controls_repeat_ext',{TIMES:n(3)})]},
    {kind:'category',name:'Math',colour:'#16A34A',contents:[blk('math_number'),blk('math_random_int',{FROM:n(1),TO:n(10)}),blk('math_arithmetic',{A:n(1),B:n(1)})]},
    {kind:'category',name:'Variables',colour:'#E8590C',custom:'VARIABLE'}]};}
// ---- starter games (Blockly JSON built from a tiny helper) ----
function gmChain(list){let head=null,cur=null;for(const b of list){const node={block:b};if(!head)head=node;else cur.block.next=node;cur=node;}return head;}
const GMN=v=>({shadow:{type:'math_number',fields:{NUM:v}}}),GMR=(a,b)=>({block:{type:'math_random_int',inputs:{FROM:GMN(a),TO:GMN(b)}}});
const GMB=(type,f,i)=>Object.assign({type},f?{fields:f}:{},i?{inputs:i}:{});
const GMEV=(type,x,y,list,f,i)=>Object.assign({type,x,y,inputs:Object.assign({DO:gmChain(list)},i||{})},f?{fields:f}:{});
const GMIF=(cond,list)=>GMB('controls_if',null,{IF0:{block:cond},DO0:gmChain(list)});
const GM_TEMPLATES={
  catcher:{n:'Coin Catcher',ic:'🪙',d:'Catch falling coins with your car. Dodge the barrels!',tips:['Make coins fall faster (change the y moving number).','Make it harder: win at 30 points instead of 20.','Change how your player looks.'],
    blocks:()=>[GMEV('gm_when_start',20,20,[GMB('gm_bg',{BG:'grass'}),GMB('gm_look',{L:'car'}),GMB('gm_goto',null,{X:GMN(180),Y:GMN(420)}),GMB('gm_lives',null,{N:GMN(3)}),GMB('gm_say',{T:'Catch the coins!'})]),
      GMEV('gm_every',20,230,[GMB('gm_spawn',{KIND:'coin'},{X:GMR(20,340),Y:GMN(-20),VX:GMN(0),VY:GMN(3)})],null,{S:GMN(1)}),
      GMEV('gm_every',20,330,[GMB('gm_spawn',{KIND:'rock'},{X:GMR(20,340),Y:GMN(-20),VX:GMN(0),VY:GMN(4)})],null,{S:GMN(2)}),
      GMEV('gm_every_frame',380,20,[GMIF(GMB('gm_key_held',{K:'left'}),[GMB('gm_move',null,{X:GMN(-6),Y:GMN(0)})]),GMIF(GMB('gm_key_held',{K:'right'}),[GMB('gm_move',null,{X:GMN(6),Y:GMN(0)})]),GMB('gm_keep')]),
      GMEV('gm_on_touch',380,250,[GMB('gm_score',null,{N:GMN(1)}),GMB('gm_sound',{S:'coin'}),GMB('gm_remove'),
        GMIF(GMB('logic_compare',{OP:'EQ'},{A:{block:GMB('gm_get',{V:'score'})},B:GMN(20)}),[GMB('gm_over',{W:'win'})])],{KIND:'coin'}),
      GMEV('gm_on_touch',380,470,[GMB('gm_lives_ch',null,{N:GMN(-1)}),GMB('gm_sound',{S:'crash'}),GMB('gm_remove')],{KIND:'rock'})]},
  dodge:{n:'Sky Dodge',ic:'✈️',d:'Fly your plane up and down to dodge the bees. Survive to score!',tips:['Send bees faster (change the x moving number).','Add stars to collect for extra points.','Give the player 5 lives.'],
    blocks:()=>[GMEV('gm_when_start',20,20,[GMB('gm_bg',{BG:'sky'}),GMB('gm_look',{L:'plane'}),GMB('gm_goto',null,{X:GMN(70),Y:GMN(240)}),GMB('gm_lives',null,{N:GMN(3)})]),
      GMEV('gm_every',20,200,[GMB('gm_spawn',{KIND:'bee'},{X:GMN(400),Y:GMR(30,450),VX:GMN(-5),VY:GMN(0)})],null,{S:GMN(0.8)}),
      GMEV('gm_every',20,300,[GMB('gm_score',null,{N:GMN(1)})],null,{S:GMN(1)}),
      GMEV('gm_every_frame',380,20,[GMIF(GMB('gm_key_held',{K:'up'}),[GMB('gm_move',null,{X:GMN(0),Y:GMN(-6)})]),GMIF(GMB('gm_key_held',{K:'down'}),[GMB('gm_move',null,{X:GMN(0),Y:GMN(6)})]),GMB('gm_keep')]),
      GMEV('gm_on_touch',380,250,[GMB('gm_lives_ch',null,{N:GMN(-1)}),GMB('gm_sound',{S:'crash'}),GMB('gm_remove')],{KIND:'bee'})]},
  jumper:{n:'Jungle Jumper',ic:'🏃',d:'Jump over slimes and grab coins. Gravity pulls you down!',tips:['Make the slimes come more often.','Add a “say” when you reach 10 points.','Try “player looks like robot”.'],
    blocks:()=>[GMEV('gm_when_start',20,20,[GMB('gm_bg',{BG:'meadow'}),GMB('gm_look',{L:'runner'}),GMB('gm_goto',null,{X:GMN(70),Y:GMN(400)}),GMB('gm_gravity',{G:'1'}),GMB('gm_lives',null,{N:GMN(3)})]),
      GMEV('gm_on_key',20,230,[GMB('gm_jump'),GMB('gm_sound',{S:'jump'})],{K:'space'}),
      GMEV('gm_every',20,330,[GMB('gm_spawn',{KIND:'slime'},{X:GMN(390),Y:GMN(410),VX:GMN(-5),VY:GMN(0)})],null,{S:GMN(1.6)}),
      GMEV('gm_every',20,430,[GMB('gm_spawn',{KIND:'coin'},{X:GMN(390),Y:GMR(250,380),VX:GMN(-5),VY:GMN(0)})],null,{S:GMN(1.1)}),
      GMEV('gm_on_touch',380,20,[GMB('gm_score',null,{N:GMN(1)}),GMB('gm_sound',{S:'coin'}),GMB('gm_remove')],{KIND:'coin'}),
      GMEV('gm_on_touch',380,170,[GMB('gm_lives_ch',null,{N:GMN(-1)}),GMB('gm_sound',{S:'crash'}),GMB('gm_remove')],{KIND:'slime'})]},
  blank:{n:'Start from scratch',ic:'✨',d:'An empty game — build anything you can imagine!',tips:['Start with “when game starts” and pick a look and a background.','Add “every 1 seconds → make a coin”.','Add “when player touches a coin → change score by 1”.'],
    blocks:()=>[GMEV('gm_when_start',20,20,[GMB('gm_bg',{BG:'sky'}),GMB('gm_look',{L:'runner'}),GMB('gm_goto',null,{X:GMN(180),Y:GMN(400)})])]}};
function gmTemplateState(k){return {blocks:{languageVersion:0,blocks:GM_TEMPLATES[k].blocks()}};}
// ---- engine ----
function gmNew(){return {ents:[],player:{x:180,y:400,vy:0,look:'runner',w:46,h:46},score:0,lives:null,bg:'sky',grav:false,held:{},h:{start:[],frame:[],key:{},every:[],touch:{}},
  t:0,over:null,msg:'',msgT:0,loops:0,errs:0,frames:0};}
function gmApi(S){const sz=k=>(GM_KINDS[k]||['i_coinGold',30])[1];
  return {get player(){return S.player;},get score(){return S.score;},get lives(){return S.lives==null?0:S.lives;},set loops(v){S.loops=v;},get loops(){return S.loops;},
    onStart(f){S.h.start.push(f);},onFrame(f){S.h.frame.push(f);},onKey(k,f){(S.h.key[k]=S.h.key[k]||[]).push(f);},every(s,f){S.h.every.push({s:Math.max(0.1,+s||1),f,next:Math.max(0.1,+s||1)});},
    onTouch(k,f){(S.h.touch[k]=S.h.touch[k]||[]).push(f);},held(k){return !!S.held[k];},
    look(l){S.player.look=GM_LOOKS[l]?l:'runner';S.player.w=S.player.h=GM_LOOKS[S.player.look]()[1];},background(b){if(GM_BG[b])S.bg=b;},
    goTo(x,y){S.player.x=+x||0;S.player.y=+y||0;},move(x,y){S.player.x+=+x||0;S.player.y+=+y||0;},
    keepOnScreen(){const p=S.player,hw=p.w/2,hh=p.h/2;p.x=Math.max(hw,Math.min(GM_W-hw,p.x));p.y=Math.max(hh,Math.min(GM_H-hh,p.y));},
    make(k,x,y,vx,vy){if(S.ents.length>120)return;S.ents.push({k,x:+x||0,y:+y||0,vx:+vx||0,vy:+vy||0,w:sz(k),h:sz(k),on:false,dead:false});},
    remove(it){if(it)it.dead=true;},gravity(on){S.grav=!!on;},jump(){if(!S.grav)return;if(S.player.y>=GM_FLOOR-S.player.h/2-1)S.player.vy=-13;},
    addScore(n){S.score+=+n||0;},setLives(n){S.lives=+n||0;if(S.lives<=0&&!S.over)S.over='lose';},
    say(t){S.msg=String(t).slice(0,40);S.msgT=2.2;},sound(s){try{AGS.play(s==='beep'?'tick':s,0.5);}catch(e){}},gameOver(w){if(!S.over)S.over=w?'win':'lose';}};}
function gmCall(S,f,arg){try{S.loops=0;f(arg);}catch(e){S.errs++;S.lastErr=String(e&&e.message||e);}}
function gmBoot(S,code){const G=gmApi(S);try{new Function('G',code)(G);}catch(e){S.errs++;S.lastErr=String(e.message||e);}
  for(const f of S.h.start)gmCall(S,f);return G;}
function gmKey(S,k){S.held[k]=true;for(const f of S.h.key[k]||[])gmCall(S,f);}
function gmStep(S,dt){if(S.over)return;S.t+=dt;S.frames++;const k=dt*60;S.msgT=Math.max(0,S.msgT-dt);
  for(const f of S.h.frame)gmCall(S,f);
  for(const e of S.h.every)if(S.t>=e.next){e.next+=e.s;gmCall(S,e.f);}
  const p=S.player;if(S.grav){p.vy+=0.7*k;p.y+=p.vy*k;const fl=GM_FLOOR-p.h/2;if(p.y>fl){p.y=fl;p.vy=0;}}
  for(const e of S.ents){e.x+=e.vx*k;e.y+=e.vy*k;if(e.x<-80||e.x>GM_W+80||e.y<-120||e.y>GM_H+80)e.dead=true;
    const touch=!e.dead&&Math.abs(e.x-p.x)<(e.w+p.w)*0.38&&Math.abs(e.y-p.y)<(e.h+p.h)*0.38;
    if(touch&&!e.on){e.on=true;for(const f of S.h.touch[e.k]||[])gmCall(S,f,e);}else if(!touch)e.on=false;}
  S.ents=S.ents.filter(e=>!e.dead);if(S.lives!=null&&S.lives<=0&&!S.over)S.over='lose';}
function gmDraw(c,S){const W=GM_W,H=GM_H;
  if(S.bg==='night'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0B1026');g.addColorStop(1,'#312E81');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<50;i++)c.fillRect((i*73)%W,(i*131)%H,2,2);}
  else if(S.bg==='road'){c.fillStyle=agPattern(c,'t_grass');c.fillRect(0,0,W,H);c.fillStyle=agPattern(c,'t_asphalt');c.save();c.translate(0,(S.t*240)%128);c.fillRect(60,-128,240,H+128);c.restore();}
  else if(S.bg==='grass'){c.fillStyle=agPattern(c,'t_grass');c.fillRect(0,0,W,H);}
  else if(S.bg==='meadow'){if(AGI.ok)spr(c,'run_bg',W/2,H/2-30,H+60,H+60);else{c.fillStyle='#BDEBFF';c.fillRect(0,0,W,H);}
    const t=40,o=(S.t*300)%t;for(let x=-o;x<W+t;x+=t){spr(c,'g_grassMid',x+t/2,GM_FLOOR+t/2,t+1,t+1);for(let y=GM_FLOOR+t;y<H;y+=t)spr(c,'g_grassCenter',x+t/2,y+t/2,t+1,t+1);}}
  else{const bw=H*800/480;spr(c,'sky_bg',W/2,H/2,bw,H);}
  for(const e of S.ents){const [k]=GM_KINDS[e.k]||['i_coinGold'];spr(c,k,e.x,e.y,e.w,null,e.k==='car'?Math.PI:0,1,e.vx<0&&['bee','slime','snail'].includes(e.k));}
  const [pk,pw]=GM_LOOKS[S.player.look]();spr(c,pk,S.player.x,S.player.y,pw,null,0,1,false);
  c.save();c.fillStyle='rgba(15,23,42,.6)';agRound(c,8,8,110,30,10);c.fill();c.fillStyle='#fff';c.font='800 16px system-ui';c.textBaseline='middle';c.fillText(`⭐ ${S.score}`,18,23);
  if(S.lives!=null){c.textAlign='right';c.fillText('❤️'.repeat(Math.max(0,Math.min(8,S.lives))),W-10,23);}
  if(S.msgT>0&&S.msg){c.textAlign='center';c.font='900 24px system-ui';c.lineWidth=6;c.strokeStyle='#1B2A4A';c.fillStyle='#FFD166';c.strokeText(S.msg,W/2,H*0.3);c.fillText(S.msg,W/2,H*0.3);}
  if(S.over){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,W,H);c.textAlign='center';c.font='900 34px system-ui';c.fillStyle=S.over==='win'?'#7CF29C':'#FF8A8A';c.fillText(S.over==='win'?'You win! 🏆':'Game over',W/2,H/2-10);
    c.font='700 18px system-ui';c.fillStyle='#fff';c.fillText(`Score: ${S.score}`,W/2,H/2+24);}
  c.restore();}
// ---- screens ----
const GMV={ws:null,id:null,S:null,raf:0,run:false,last:0,view:'blocks',shared:false};
function gmFamily(){try{return JSON.parse(localStorage.getItem('ls_family_games')||'[]');}catch(e){return [];}}
function gmFamilySave(list){try{localStorage.setItem('ls_family_games',JSON.stringify(list.slice(-40)));}catch(e){}}
function openGameMaker(){const s=codeStore(),mine=Object.entries(s.game),fam=gmFamily().filter(g=>g.by!==ST.name);
  codeShell('🎮 Game Maker',`<p class="code-intro">Pick a starter game to see how it works, then change it to make it yours — or start from scratch.</p>
    <h2 class="sec-title">Start a new game</h2><div class="gm-grid">${Object.entries(GM_TEMPLATES).map(([k,t])=>`<button class="gm-card" onclick="gmNewGame('${k}')"><span>${t.ic}</span><b>${t.n}</b><small>${t.d}</small></button>`).join('')}</div>
    ${mine.length?`<h2 class="sec-title">My games</h2><div class="gm-grid">${mine.sort((a,b)=>(b[1].at||0)-(a[1].at||0)).map(([id,g])=>`<div class="gm-card mine"><span>${(GM_TEMPLATES[g.tpl]||{}).ic||'🎮'}</span><b>${esc(g.name)}</b>
      <div class="gm-acts"><button class="btn btn-pri" onclick="gmOpen('${id}')">Edit &amp; play</button><button class="btn btn-sec" onclick="gmDelete('${id}')" aria-label="Delete ${esc(g.name)}">🗑</button></div></div>`).join('')}</div>`:''}
    ${fam.length?`<h2 class="sec-title">Family arcade</h2><p class="muted">Games your family shared on this device.</p><div class="gm-grid">${fam.map((g,i)=>`<div class="gm-card fam"><span>${(GM_TEMPLATES[g.tpl]||{}).ic||'🎮'}</span><b>${esc(g.name)}</b><small>by ${esc(g.by)}</small>
      <div class="gm-acts"><button class="btn btn-pri" onclick="gmRemix(${gmFamily().indexOf(g)})">Play &amp; remix</button></div></div>`).join('')}</div>`:''}`);}
function gmNewGame(tpl){const s=codeStore(),id='g'+Date.now().toString(36);const n=Object.values(s.game).filter(g=>g.tpl===tpl).length;
  s.game[id]={name:GM_TEMPLATES[tpl].n+(n?` ${n+1}`:''),tpl,prog:gmTemplateState(tpl),at:Date.now()};save();dqEvent&&dqEvent('make');gmOpen(id);}
function gmRemix(i){const g=gmFamily()[i];if(!g)return;const s=codeStore(),id='g'+Date.now().toString(36);s.game[id]={name:g.name+' (remix)',tpl:g.tpl,prog:g.prog,at:Date.now(),from:g.by};save();gmOpen(id);}
function gmDelete(id){inPageConfirm('Delete this game? This can’t be undone.','Delete',()=>{delete codeStore().game[id];save();openGameMaker();});}
async function gmOpen(id){const g=codeStore().game[id];if(!g)return openGameMaker();GMV.id=id;GMV.view='blocks';const t=GM_TEMPLATES[g.tpl]||GM_TEMPLATES.blank;
  codeShell(`🎮 <input class="gm-name" value="${esc(g.name)}" aria-label="Game name" onchange="codeStore().game['${id}'].name=this.value.slice(0,40)||'My game';save()">`,
    `<div class="rb-wrap gm-wrap"><div class="rb-left"><div class="rb-tabs" role="tablist"><button role="tab" aria-selected="true" data-v="blocks" onclick="gmView('blocks')">🧩 Blocks</button><button role="tab" data-v="js" onclick="gmView('js')">⚡ JavaScript</button></div>
      <div id="gmWs" class="rb-ws gm-ws"><div class="code-loading">Loading blocks…</div></div><pre id="gmCode" class="rb-code" hidden></pre>
      <details class="gm-tips"><summary>💡 Ideas to try</summary><ul>${t.tips.map(x=>`<li>${x}</li>`).join('')}</ul></details></div>
      <div class="rb-right gm-right"><canvas id="gmCv" class="gm-cv" tabindex="0" aria-label="Your game. Use the arrow keys or the buttons below."></canvas>
        <div class="gm-pad" aria-label="Game controls"><button data-k="left" aria-label="Left">◀</button><button data-k="up" aria-label="Up">▲</button><button data-k="space" aria-label="Jump or tap">⤒</button><button data-k="down" aria-label="Down">▼</button><button data-k="right" aria-label="Right">▶</button></div>
        <div class="rb-btns"><button class="btn btn-pri rb-run" onclick="gmPlay()">▶ Play</button><button class="btn btn-sec" onclick="gmStopGame()">■ Stop</button>
          <button class="btn btn-sec" onclick="gmShare()">📤 Share with family</button></div><div id="gmOut" class="rb-out" aria-live="polite">Press Play to test your game. Change blocks, then play again!</div></div></div>`,'gmStopGame();openGameMaker()');
  gmSizeCanvas();agAtlas();GMV.S=gmNew();gmBoot(GMV.S,'');gmPaint();gmBindPad();
  try{await codeLoadBlockly();}catch(e){document.getElementById('gmWs').innerHTML='<p class="code-loading">Couldn’t load the blocks. Check your connection and try again.</p>';return;}
  const host=document.getElementById('gmWs');if(!host)return;host.innerHTML='';
  const ws=GMV.ws=Blockly.inject(host,{toolbox:gmToolbox(),renderer:'zelos',theme:rbTheme(),media:asset('vendor/media/'),trashcan:true,zoom:{controls:true,startScale:0.62,wheel:false},move:{scrollbars:true,drag:true,wheel:true},sounds:false});
  try{Blockly.serialization.workspaces.load(g.prog,ws);}catch(e){}
  if(!g.arranged){ws.cleanUp();g.arranged=1;save();}
  GMV.S=gmNew();gmBoot(GMV.S,gmCode(ws,true));gmPaint();
  ws.addChangeListener(e=>{if(e.isUiEvent)return;const gg=codeStore().game[id];if(!gg)return;gg.prog=Blockly.serialization.workspaces.save(ws);gg.at=Date.now();save();if(GMV.view==='js')gmView('js');});}
function gmCode(ws,trap){const J=javascript.javascriptGenerator,ev=['gm_when_start','gm_every_frame','gm_on_key','gm_every','gm_on_touch'];
  J.INFINITE_LOOP_TRAP=trap?'if (++G.loops > 5000) throw new Error("loop");\n':null;J.init(ws);
  let code=ws.getTopBlocks(true).filter(b=>ev.includes(b.type)).map(b=>J.blockToCode(b)).join('\n');code=J.finish(code);J.INFINITE_LOOP_TRAP=null;return code;}
function gmView(v){GMV.view=v;document.querySelectorAll('.rb-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v));
  const ws=document.getElementById('gmWs'),pre=document.getElementById('gmCode');if(!ws||!pre||!GMV.ws)return;ws.style.display=v==='blocks'?'':'none';pre.hidden=v==='blocks';
  if(v==='blocks'){Blockly.svgResize(GMV.ws);return;}pre.textContent='// Your game in JavaScript. G is the game engine.\n'+gmCode(GMV.ws,false);}
function gmSizeCanvas(){const cv=document.getElementById('gmCv');if(!cv)return;const avail=Math.min(cv.parentElement.clientWidth||340,420),W=Math.min(avail,Math.round((innerHeight-260)*0.75)),w=Math.max(260,W),h=Math.round(w*GM_H/GM_W),d=Math.min(2,devicePixelRatio||1);
  cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';GMV.cx=null;try{GMV.cx=cv.getContext('2d');}catch(e){}if(GMV.cx)GMV.cx.setTransform(d*w/GM_W,0,0,d*w/GM_W,0,0);}
function gmPaint(){if(GMV.cx&&GMV.S)gmDraw(GMV.cx,GMV.S);}
function gmPlay(){if(!GMV.ws)return;gmStopGame();const S=GMV.S=gmNew();const code=gmCode(GMV.ws,true);gmBoot(S,code);GMV.run=true;GMV.last=0;
  const out=document.getElementById('gmOut');out.textContent=code.trim()?'Playing! Use the arrow keys, space, or the buttons.':'Your game has no event blocks yet. Start with “when game starts”.';
  const cv=document.getElementById('gmCv');try{cv.focus();}catch(e){}
  const loop=ts=>{if(!GMV.run)return;const dt=GMV.last?Math.min(0.05,(ts-GMV.last)/1000):1/60;GMV.last=ts;gmStep(S,dt);gmPaint();
    if(S.errs&&!S._shown){S._shown=1;out.textContent='⚠️ Something in your blocks didn’t work: '+S.lastErr;}
    if(S.over){GMV.run=false;gmPaint();AGS.jingle&&AGS.jingle(S.over==='win'?'win':'lose');out.innerHTML=`${S.over==='win'?'🏆 You won!':'💥 Game over.'} Score ${S.score}. Change something and press Play again!`;
      const g=codeStore().game[GMV.id];if(g&&!g.played){g.played=1;coinAdd(5,'Tested your own game in Game Maker');out.innerHTML+=' <b>🪙 +5 coins for testing your game!</b>';}return;}
    GMV.raf=requestAnimationFrame(loop);};GMV.raf=requestAnimationFrame(loop);}
function gmStopGame(){GMV.run=false;cancelAnimationFrame(GMV.raf);}
function gmBindPad(){document.querySelectorAll('.gm-pad button').forEach(b=>{const k=b.dataset.k;
  b.onpointerdown=e=>{e.preventDefault();if(GMV.S)gmKey(GMV.S,k);};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(GMV.S)GMV.S.held[k]=false;};});
  const cv=document.getElementById('gmCv');if(cv){cv.onpointerdown=()=>{if(GMV.S&&GMV.run)gmKey(GMV.S,'space');};cv.onpointerup=()=>{if(GMV.S)GMV.S.held.space=false;};}}
const GM_KEYMAP={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'space'};
document.addEventListener('keydown',e=>{const k=GM_KEYMAP[e.key];if(!k||!GMV.run||!document.getElementById('gmCv'))return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  e.preventDefault();if(!GMV.S.held[k])gmKey(GMV.S,k);});
document.addEventListener('keyup',e=>{const k=GM_KEYMAP[e.key];if(k&&GMV.S)GMV.S.held[k]=false;});
function gmShare(){const g=codeStore().game[GMV.id];if(!g)return;const list=gmFamily().filter(x=>!(x.by===ST.name&&x.name===g.name));list.push({by:ST.name,name:g.name,tpl:g.tpl,prog:g.prog,at:Date.now()});gmFamilySave(list);
  const out=document.getElementById('gmOut');if(out)out.innerHTML='📤 Shared! Your family can play and remix it in Game Maker → Family arcade (on this device only).';}
