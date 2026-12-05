// ═══════════════════════════════════════════════════════════════
// ARCADE BY GRADE — the quick-math games (Speed Math, Math Asteroids, Number Ninja) draw from a
// separate level for each grade 1–8, following Virginia's grade-by-grade math, and each Arcade game
// is shown only to the grades it fits. Answers are always whole numbers (the games use number targets).
// ═══════════════════════════════════════════════════════════════
const ARC_FACTS={
  1:[()=>{const a=rng(1,10),b=rng(0,10);return [`${a} + ${b}`,a+b];},()=>{const a=rng(5,20),b=rng(0,Math.min(10,a));return [`${a} − ${b}`,a-b];},
     ()=>{const a=rng(1,9);return [`${a} + ${a}`,a*2];}],
  2:[()=>{const a=rng(10,60),b=rng(1,39);return [`${a} + ${b}`,a+b];},()=>{const a=rng(20,99),b=rng(1,a-1);return [`${a} − ${b}`,a-b];},
     ()=>{const a=rng(1,5)*10,b=rng(1,4)*10;return [`${a} + ${b}`,a+b];},()=>{const a=rng(10,18),b=rng(2,9);return [`${a} − ${b}`,a-b];}],
  3:[()=>{const a=rng(2,10),b=pick([2,5,10,3,4]);return [`${a} × ${b}`,a*b];},()=>{const b=pick([2,5,10,3,4]),q=rng(1,10);return [`${b*q} ÷ ${b}`,q];},
     ()=>{const a=rng(100,600),b=rng(10,299);return [`${a} + ${b}`,a+b];},()=>{const a=rng(200,900),b=rng(10,199);return [`${a} − ${b}`,a-b];}],
  4:[()=>{const a=rng(2,12),b=rng(2,12);return [`${a} × ${b}`,a*b];},()=>{const b=rng(2,12),q=rng(2,12);return [`${b*q} ÷ ${b}`,q];},
     ()=>{const a=rng(11,40),b=rng(2,6);return [`${a} × ${b}`,a*b];},()=>{const a=rng(150,999),b=rng(100,999);return [`${a} + ${b}`,a+b];}],
  5:[()=>{const a=rng(12,99),b=rng(3,9);return [`${a} × ${b}`,a*b];},()=>{const b=rng(11,15),q=rng(2,12);return [`${b*q} ÷ ${b}`,q];},
     ()=>{const a=rng(2,9),b=rng(2,6),c=rng(2,6);return [`${a} + ${b} × ${c}`,a+b*c];},()=>{const n=rng(2,15);return [`${n} × ${n}`,n*n];}],
  6:[()=>{const a=rng(-12,12),b=rng(-12,12);return [`(${a}) + (${b})`,a+b];},()=>{const a=rng(-10,10),b=rng(-10,10);return [`(${a}) − (${b})`,a-b];},
     ()=>{const n=rng(2,12);return [`${n}²`,n*n];},()=>{const a=rng(2,9),b=rng(1,6),c=rng(2,5);return [`(${a} + ${b}) × ${c}`,(a+b)*c];},
     ()=>{const e=rng(1,4);return [`10^${e}`.replace('^1','¹').replace('^2','²').replace('^3','³').replace('^4','⁴'),10**e];}],
  7:[()=>{const a=rng(-9,9),b=rng(-9,9);return [`(${a}) × (${b})`,a*b];},()=>{const b=pick([-9,-8,-6,-5,-4,-3,-2,2,3,4,5,6,8,9]),q=rng(-9,9);return [`(${b*q}) ÷ (${b})`,q];},
     ()=>{const p=pick([10,20,25,50]),n=pick([20,40,60,80,100,120,200]);return [`${p}% of ${n}`,p*n/100];},()=>{const n=rng(2,15);return [`√${n*n}`,n];},
     ()=>{const a=rng(-15,15),b=rng(-15,15);return [`(${a}) − (${b})`,a-b];}],
  8:[()=>{const n=rng(2,20);return [`√${n*n}`,n];},()=>{const n=rng(1,5);return [`${n}³`,n**3];},
     ()=>{const x=rng(-9,12),a=rng(2,15);return [`x + ${a} = ${x+a}, so x =`,x];},()=>{const x=rng(-8,9),a=rng(2,9),b=rng(1,12);return [`${a}x + ${b} = ${a*x+b}, so x =`,x];},
     ()=>{const x=rng(-5,6),a=rng(2,6),b=rng(-9,9);return [`${a}x ${b<0?'−':'+'} ${Math.abs(b)} when x = ${x}`,a*x+b];}]};
function arcadeFact(){const g=Math.min(8,Math.max(1,+gradeContent()||4));const [t,ans]=pick(ARC_FACTS[g])();return {text:String(t).replace(/-/g,'−'),ans};}
// which Arcade games fit which grades
const GAME_GRADES={elevator:[6,8],mapquest:[3,5],pizza:[3,6],fracmatch:[3,6],timeline:[3,8],whoami:[2,8],detective:[2,8],solquiz:[2,8]};
function gameForGrade(k){const r=GAME_GRADES[k],g=+gradeContent()||4;return !r||(g>=r[0]&&g<=r[1]);}
// word banks for the youngest and the oldest learners (the middle grades already have their own)
if(typeof WORD_BANK!=='undefined'){
  const W=(w,syn,o1,o2)=>({w,syn,opts:[syn,o1,o2]});
  WORD_BANK[1]=[W('big','large','small','wet'),W('happy','glad','sad','cold'),W('fast','quick','slow','soft'),W('little','small','huge','loud'),
    W('shut','close','open','jump'),W('begin','start','end','sleep'),W('yell','shout','whisper','eat'),W('pretty','lovely','ugly','late'),
    W('sick','ill','well','tall'),W('hop','jump','sit','swim'),W('grin','smile','frown','cry'),W('road','street','river','tree')];
  WORD_BANK[2]=[W('chilly','cold','hot','bright'),W('giggle','laugh','cry','run'),W('tidy','neat','messy','loud'),W('tiny','very small','very big','very fast'),
    W('scared','afraid','brave','sleepy'),W('gift','present','problem','park'),W('finish','end','start','share'),W('angry','mad','calm','kind'),
    W('silent','quiet','noisy','sunny'),W('glance','quick look','long sleep','loud sound'),W('sleepy','tired','awake','hungry'),W('gentle','soft','rough','fast')];
  WORD_BANK[3]=WORD_BANK[3]&&WORD_BANK[3]!==WORD_BANK[4]?WORD_BANK[3]:WORD_BANK[2].concat(WORD_BANK[4].slice(0,6));
  WORD_BANK[7]=[W('benevolent','kind','cruel','careless'),W('candid','honest','secretive','tired'),W('meticulous','very careful','sloppy','quick'),
    W('obsolete','out of date','brand new','popular'),W('ambiguous','unclear','obvious','loud'),W('diligent','hard-working','lazy','friendly'),
    W('scrutinize','examine closely','ignore','destroy'),W('frugal','thrifty','wasteful','generous'),W('tenacious','persistent','weak','gentle'),
    W('lethargic','sluggish','energetic','angry'),W('elated','overjoyed','miserable','bored'),W('concise','brief','wordy','unclear')];
  WORD_BANK[8]=[W('ubiquitous','found everywhere','very rare','very old'),W('pragmatic','practical','dreamy','careless'),W('ephemeral','short-lived','permanent','heavy'),
    W('meticulous','precise','careless','noisy'),W('cacophony','harsh noise','sweet music','silence'),W('benign','harmless','dangerous','sad'),
    W('exacerbate','make worse','make better','explain'),W('resilient','able to recover','fragile','stubborn'),W('vindicate','clear of blame','accuse','forget'),
    W('verbose','wordy','silent','brief'),W('austere','severe and plain','fancy','cheerful'),W('mitigate','lessen','increase','repeat')];}
