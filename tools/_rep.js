const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const w=new JSDOM(fs.readFileSync(__dirname+'/../dist/app.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://kwesi3.github.io/learnspark/',beforeParse(w){w.AudioContext=function(){return{}};w.scrollTo=()=>{};w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){}});}}).window;
w.eval("window.toast=()=>{}");
console.log(w.eval(`(()=>{const gen='e4_ri1c',S=ELA[gen];const pools=[1,2,3].map(l=>{const s=new Set();for(let i=0;i<5000;i++)s.add(elaSig(elaRaw(S,l)));return s.size;});
let rep=0,ex='';for(let t=0;t<400;t++){const p=blankLearner('T',4,'🦊');PROFILES.list[p.id]=p;activateProfile(p.id);const sg=[];const qs=[];for(let i=0;i<70;i++){const q=makeQ(gen);const s=elaSig(q);if(sg.includes(s)){rep++;ex=JSON.stringify([q.passage,q.question,q.answer,qs[sg.indexOf(s)].lvl,q.lvl]).slice(0,300);}sg.push(s);qs.push(q);}delete PROFILES.list[p.id];}
return 'pools '+pools+' repeats in 400 weeks: '+rep+' '+ex;})()`));
