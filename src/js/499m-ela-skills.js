// ── ENGLISH SKILLS (Phase 2): Reading & Writing to Math depth ─────────────
// Each row: [SOL code, skill name, short description, families]. Codes are Virginia 2024
// English SOL sub-standards where the letter is known; otherwise the standard itself.
// Every skill gets: generated questions at three levels, a hint, a "why" for the answer and
// for each wrong choice, worked examples, and a study guide built from its families.
const ELA_SKILLS={
 1:{read:[['1.FFR.2','Rhyming Words','Hear and find words that rhyme',['rhyme']],['1.FFR.3.A','Short Vowels, Blends & Digraphs','Short vowel sounds; sh, ch, th, bl, st…',['vowels','onset']],
   ['1.FFR.3.D','Syllables','Clap and count syllables',['syll']],['1.RV.1','Compound Words & Word Meanings','Build compound words; same and opposite',['compound','syn']],
   ['1.RL.1','Characters & Story Order','Describe characters; retell in order',['traits','plot']],['1.RI.1','Main Idea & Details','What a text is mostly about',['main']]],
  write:[['1.LU.1.A','Complete Sentences','Build sentences that tell a whole thought',['sb','frag']],['1.LU.1.B','Plural Nouns','One cat, two cats',['plural']],['1.LU.1.E','Past-Tense Verbs','Yesterday I went…',['irr']],
   ['1.LU.1.F','Subject–Verb Agreement','The dog runs. The dogs run.',['sv']],['1.LU.1.G','A or An','An apple, a ball',['articles']],['1.LU.2.A','Capital Letters','Names, I, and the first word',['cap']],
   ['1.LU.2.B','Ending Punctuation','Period, question mark, exclamation point',['endp']],['1.W.2','Write Sentences','Write with a word bank',['compose','sb','para']],['1.W.3.A','Edit Sentences','Fix capitals, end marks, and agreement',['cap','endp','sv']]]},
 2:{read:[['2.FFR.3.A','Blends & Digraphs','sh, ch, th, wh, bl, st, tr…',['onset']],['2.FFR.3.B','Vowel Teams & Bossy R','ai, ee, oa; ar, or, er',['vowels','rctrl']],['2.FFR.3.C','Syllables','Count syllables in longer words',['syll','compound']],
   ['2.FFR.3.D','Prefixes & Suffixes','un-, re-, -ful, -less',['affix']],['2.RV.1.D','Homophones','see/sea, their/there',['homo']],['2.RV.1.E','Word Parts & Opposites','Compound words, synonyms, antonyms',['compound','syn']],
   ['2.RL.1','Characters & Lessons','Character traits and story lessons',['traits','theme']],['2.RI.1','Main Idea','Main idea and key details',['main']],['2.RI.2','Text Features','Headings, captions, glossary',['feat']]],
  write:[['2.LU.1.A','Compound Sentences','Join ideas with and, but, or, so',['conj']],['2.LU.1.C','Plural Nouns','-s, -es, -ies, and irregular plurals',['plural']],['2.LU.1.E','Irregular Verbs','went, saw, ate, ran',['irr']],
   ['2.LU.1.F','Subject–Verb Agreement','Match subjects and verbs',['sv']],['2.LU.1.H','Contractions & Possessives','don’t, Maya’s',['apos']],['2.LU.1.I','Double Negatives','One “no” is enough',['dblneg']],
   ['2.LU.2.A','End Punctuation','Telling, asking, excited, commands',['endp']],['2.LU.2.B','Commas in Letters & Dates','Dear Sam, / June 5, 2026',['comma']],['2.LU.2.C','Spelling','Tricky grade 2 words',['spell']],
   ['2.W.2.A','Topic Sentences & Order','Start with the big idea; order the steps',['para','revise']],['2.W.2','Write About It','Short writing with a word bank',['compose','sb']]]},
 3:{read:[['3.FFR.3.A','Vowel Teams & Bossy R','Long vowel teams and r-controlled vowels',['vowels','rctrl']],['3.FFR.3.B','Syllables','Break longer words into syllables',['syll','compound']],['3.FFR.3.C','Prefixes & Suffixes','pre-, dis-, mis-, -able, -ness',['affix']],
   ['3.RV.1.D','Homophones','Pick the right spelling for the meaning',['homo']],['3.RV.1.E','Synonyms, Antonyms & Shades','Same, opposite, and stronger words',['syn','shades']],['3.RV.1.I','Dictionary Skills','Guide words, ABC order, multiple meanings',['abc','multi']],
   ['3.RL.1','Characters, Plot & Lesson','Traits, story order, and theme',['traits','theme','plot']],['3.RL.2','Figurative Language & Poems','Similes, metaphors, rhyme',['fig','poem']],['3.RI.1','Main Idea, Fact & Opinion','Big idea; facts versus opinions',['main','factop']],
   ['3.RI.2.A','Text Structure','Sequence, cause/effect, compare',['struct']],['3.RI.2.B','Text Features','Glossary, index, captions, diagrams',['feat']]],
  write:[['3.LU.1.A','Compound Sentences','Join with a comma and and/but/or/so',['conj']],['3.LU.1.B','Complete Sentences','Find and fix fragments',['frag','sb']],['3.LU.1.C','Comparatives & Superlatives','taller, tallest; more, most',['comp']],
   ['3.LU.1.D','Irregular Verbs','Past tense that breaks the -ed rule',['irr']],['3.LU.1.E','Subject–Verb Agreement','Including tricky subjects',['sv']],['3.LU.1.F','Double Negatives','Avoid two negatives',['dblneg']],
   ['3.LU.2.A','Commas','Series, dates, places, letters',['comma']],['3.LU.2.B','Apostrophes','Contractions and possessives',['apos']],['3.LU.2.C','Capitalization','Names, places, days, months',['cap']],
   ['3.LU.2.D','Spelling','Grade 3 spelling patterns',['spell']],['3.W.2.A','Paragraphs & Transitions','Topic sentence, order, transitions',['para','revise']],['3.W.2','Write a Paragraph','Plan and write with a word bank',['compose']]]},
 4:{read:[['4.RV.1.C','Prefixes & Suffixes','Affixes change meaning',['affix']],['4.RV.1.D','Homophones','its/it’s, your/you’re, to/too/two',['homo']],['4.RV.1.E','Synonyms & Antonyms','Same and opposite meanings',['syn']],
   ['4.RV.1.G','Shades of Meaning','warm → hot → scorching',['shades']],['4.RV.1.H','Context Clues','Use nearby words to find meaning',['ctx']],['4.RV.1.I','Dictionary Skills','Guide words, multiple meanings',['abc','multi']],
   ['4.RL.1.A','Theme','The lesson of a story',['theme']],['4.RL.1.C','Characters & Inference','Traits, actions, and clues',['traits','infer']],['4.RL.2.A','Figurative & Sensory Language','Similes, metaphors, personification',['fig']],
   ['4.RL.2.B','Genres','Fable, myth, biography, poetry…',['genre','poem']],['4.RL.2.D','First & Third Person','Who is telling the story?',['pov']],['4.RI.1.A','Main Idea & Summary','Main idea and key details',['main']],
   ['4.RI.1.C','Fact & Opinion','Can it be proven?',['factop']],['4.RI.2.A','Text Structure','Cause/effect, compare, sequence',['struct']],['4.RI.2.B','Text Features','Where to find information',['feat']],
   ['4.RI.2.C','Author’s Purpose','Persuade, inform, entertain, explain',['purpose']],['4.RI.3.B','Firsthand & Secondhand Accounts','Was the writer there?',['accounts']]],
  write:[['4.W.1','Types of Writing','Narrative, opinion, informative, how-to',['modes','purpose']],['4.W.2.A','Paragraphs','Topic sentence, details, conclusion',['para','revise']],['4.W.3.A','Revise with Precise Words','Replace vague words',['precise','revise']],
   ['4.LU.1.A','Complete Sentences','Fragments and word order',['frag','sb']],['4.LU.1.B','Conjunctions','and, but, or, so, because',['conj']],['4.LU.1.C','Comparing Adjectives','-er/-est and more/most',['comp']],
   ['4.LU.1.D','Modal Verbs','can, may, might, must, should',['modal']],['4.LU.1.E','Subject–Verb Agreement','Tricky subjects and phrases',['sv']],['4.LU.1.F','Pronoun Agreement','Pronouns match their nouns',['pron']],
   ['4.LU.2.A','Commas','Series, dates, places, intro words',['comma']],['4.LU.2.B','Dialogue Punctuation','Quotation marks and commas',['dlg']],['4.LU.2.C','Apostrophes','Contractions and possessives',['apos']],
   ['4.LU.2.D','Spelling','Grade 4 tricky words',['spell']],['4.LU.2.E','Reference Tools','Dictionary, thesaurus, atlas, glossary',['refs','abc']],['4.W.2','Write a Paragraph','Plan and write with a word bank',['compose']]]},
 5:{read:[['5.RV.1.C','Prefixes & Suffixes','Affixes and meaning',['affix']],['5.RV.1.D','Homophones','affect/effect, than/then',['homo']],['5.RV.1.E','Synonyms & Antonyms','Same and opposite',['syn']],
   ['5.RV.1.F','Greek & Latin Roots','bio, geo, port, dict…',['roots']],['5.RV.1.H','Shades of Meaning','Strength and connotation',['shades']],['5.RV.1.I','Context Clues','Infer word meanings',['ctx']],
   ['5.RL.1.A','Theme','Lessons and messages',['theme']],['5.RL.1.B','Plot & Conflict','Plot stages and conflict types',['plot']],['5.RL.1.C','Characters','Traits and inferences',['traits','infer']],
   ['5.RL.2.B','Figurative Language','Simile, metaphor, hyperbole, idiom',['fig']],['5.RL.2.C','Poetry & Sound','Rhyme scheme and sound devices',['poem','fig']],['5.RL.3.B','Point of View','First and third person',['pov']],
   ['5.RI.1.A','Main Idea','Main idea and details',['main']],['5.RI.1.C','Reasons & Evidence','Which evidence supports a point?',['claims','factop']],['5.RI.2.A','Text Structure','Organization and signal words',['struct']],
   ['5.RI.2.B','Text Features','Using features to locate facts',['feat']],['5.RI.2.C','Author’s Purpose','Why the author wrote it',['purpose']],['5.RI.3.B','Firsthand & Secondhand Accounts','Compare accounts of events',['accounts']]],
  write:[['5.LU.1.A','Combining Sentences','Compound and complex sentences',['conj','types','sb']],['5.LU.1.B','Adverbs','How, when, where',['adverb']],['5.LU.1.C','Interjections, Prepositions & Conjunctions','Wow! under… and…',['pos5']],
   ['5.LU.1.D','Verb Tense','Keep tenses consistent; irregular verbs',['tense','irr']],['5.LU.1.E','Subject–Verb Agreement','Tricky subjects',['sv']],['5.LU.2.A','Commas in Compound Sentences','Comma before the conjunction',['comma']],
   ['5.LU.2.B','Colons','Lists and time',['colon:colon']],['5.LU.2.C','Hyphens','Compound numbers and words',['colon:hyphen']],['5.LU.2.D','Spelling','Grade 5 spelling',['spell']],
   ['5.W.2','Paragraphs & Transitions','Organize and connect ideas',['para','revise']],['5.W.3.A','Precise Words','Revise for vivid language',['precise','revise']],['5.W.1','Write to Explain','Plan and write with a word bank',['compose']]]},
 6:{read:[['6.RV.1.B','Context Clues','Figure out unfamiliar words',['ctx']],['6.RV.1.C','Greek & Latin Roots','Roots and affixes',['roots','affix']],['6.RV.1.D','Synonyms & Antonyms','Word relationships',['syn']],
   ['6.RV.1.E','Figurative Language','Figures of speech and idioms',['fig']],['6.RL.1.A','Theme','Themes and lessons',['theme']],['6.RL.1.B','Plot','Plot stages',['plot']],['6.RL.1.C','Conflict','Types of conflict',['plot']],
   ['6.RL.1.D','Static & Dynamic Characters','Who changes?',['charRole','traits']],['6.RL.1.E','Protagonist & Antagonist','Character roles and traits',['charRole','infer']],['6.RL.2.A','Poetic Elements','Rhyme scheme and sound',['poem','fig']],
   ['6.RL.2.B','Tone & Style','Word choice sets the tone',['tone','infer']],['6.RL.2.C','Point of View','First, third limited, omniscient',['pov']],['6.RI.1.A','Main Idea','Main idea and summary',['main']],
   ['6.RI.1.C','Claims & Evidence','Does the evidence support the claim?',['claims','factop']],['6.RI.2.A','Text Features','Features that locate information',['feat']],['6.RI.2.B','Organization & Word Choice','Text structure and signal words',['struct']],
   ['6.RI.2.C','Author’s Purpose','Purpose and perspective',['purpose']]],
  write:[['6.W.2.A','Writing Process & Paragraphs','Organize claims and reasons',['para','revise']],['6.W.3.A','Precise Language','Revise word choice',['precise','revise']],['6.LU.1.A','Sentence Types','Simple, compound, complex',['types']],
   ['6.LU.1.B','Pronoun–Antecedent Agreement','Pronouns match their nouns',['pron']],['6.LU.1.C','Adverbs','Adverbs versus adjectives',['adverb']],['6.LU.1.D','Phrases & Clauses','Phrase, dependent, independent',['phrase','sv']],
   ['6.LU.1.E','Lie/Lay & Sit/Set','Confusing verb pairs',['lielay']],['6.LU.2.A','Fragments & Run-ons','Complete sentences, comma splices',['frag','sb']],['6.LU.2.B','Quotation Marks','Punctuate dialogue',['dlg']],
   ['6.LU.2.C','Spelling','Grade 6 spelling',['spell']],['6.W.1','Write an Argument','Plan and write with a word bank',['compose']]]},
 7:{read:[['7.RV.1.B','Context Clues','Figure out unfamiliar words',['ctx']],['7.RV.1.C','Greek & Latin Roots','Roots and affixes',['roots','affix']],['7.RV.1.D','Synonyms, Antonyms & Analogies','Word relationships',['syn','analog']],
   ['7.RV.1.E','Figurative Language','Figures of speech',['fig']],['7.RV.1.F','Connotation','Positive and negative word feelings',['shades']],['7.RL.1.A','Theme','Themes and lessons',['theme']],
   ['7.RL.1.B','Plot & Conflict','Plot stages and conflict',['plot']],['7.RL.1.C','Characters','Roles, change, and inference',['charRole','infer','traits']],['7.RL.2.B','Tone','Tone and mood',['tone','infer']],
   ['7.RL.2.C','Point of View','Narrator and perspective',['pov']],['7.RI.1.A','Main Idea','Main idea and summary',['main']],['7.RI.1.C','Relevant Evidence','Judge evidence for a claim',['claims','factop']],
   ['7.RI.2.A','Text Features','Features and graphics',['feat']],['7.RI.2.B','Organization','Text structure',['struct']],['7.RI.2.C','Author’s Purpose & Perspective','Why and how authors write',['purpose']]],
  write:[['7.W.2.A','Writing Process','Organize an argument',['para','revise']],['7.W.3.A','Precise Language','Revise word choice',['precise','revise']],['7.LU.1.A','Sentence Types','Including compound-complex',['types']],
   ['7.LU.1.B','Pronoun–Antecedent Agreement','Pronouns match their nouns',['pron']],['7.LU.1.C','Adjectives & Adverbs','Comparisons and modifiers',['comp','adverb']],['7.LU.1.D','Phrases, Clauses & Agreement','Clauses and tricky agreement',['phrase','sv']],
   ['7.LU.1.E','Consistent Verb Tense','Avoid tense shifts',['tense']],['7.LU.2.A','Comma Splices & Run-ons','Fix sentence errors',['frag','sb']],['7.LU.2.B','Quotations','Punctuate quotations',['dlg']],
   ['7.LU.2.C','Spelling','Grade 7 spelling',['spell']],['7.W.1','Write an Argument','Plan and write with a word bank',['compose']]]},
 8:{read:[['8.RV.1.B','Context Clues','Figure out unfamiliar words',['ctx']],['8.RV.1.C','Greek & Latin Roots','Roots and affixes',['roots','affix']],['8.RV.1.D','Analogies & Synonyms','Word relationships',['analog','syn']],
   ['8.RV.1.E','Figurative Language & Idioms','Figures of speech and idioms',['fig']],['8.RV.1.F','Connotation','Word feelings',['shades']],['8.RL.1.A','Theme','Themes and lessons',['theme']],
   ['8.RL.1.B','Plot & Conflict','Plot stages and conflict',['plot']],['8.RL.1.C','Characters','Roles, change, and inference',['charRole','infer','traits']],['8.RL.2.B','Tone & Voice','Tone and mood',['tone','infer']],
   ['8.RL.2.C','Point of View','Narrator and perspective',['pov']],['8.RL.2.D','Literary Devices','Foreshadowing, irony, symbolism…',['device','fig']],['8.RI.1.A','Main Idea','Main idea and development',['main']],
   ['8.RI.1.C','Evaluate Arguments','Claims, evidence, and opinions',['claims','factop']],['8.RI.2.A','Text Features','Features and graphics',['feat']],['8.RI.2.C','Perspective & Purpose','Author’s purpose and view',['purpose','struct']]],
  write:[['8.W.2.A','Writing Process','Organize an argument',['para','revise']],['8.W.3.A','Precise Language','Revise word choice',['precise','revise']],['8.LU.1.A','Sentence Types','Including compound-complex',['types']],
   ['8.LU.1.B','Pronoun–Antecedent Agreement','Pronouns match their nouns',['pron']],['8.LU.1.C','Adjectives & Adverbs','Comparisons and modifiers',['comp','adverb']],['8.LU.1.D','Phrases, Clauses & Agreement','Clauses and tricky agreement',['phrase','sv']],
   ['8.LU.1.E','Consistent Verb Tense','Avoid tense shifts',['tense']],['8.LU.2.A','Comma Splices & Run-ons','Fix sentence errors',['frag','sb']],['8.LU.2.B','Quotations','Punctuate quotations',['dlg']],
   ['8.LU.2.C','Spelling','Grade 8 spelling',['spell']],['8.W.1','Write an Argument','Plan and write with a word bank',['compose']]]}};

const ELA={};
const LEVEL_NAMES={1:'Warm-up',2:'Core',3:'★ Challenge'};
function elaFam(spec){const [id,mode]=spec.split(':');return {id,mode,F:EF[id]};}
function elaRaw(S,l,famSpec){const f=famSpec?elaFam(famSpec):elaFam(pick(S.fams));return f.F.gen(S.g,l,f.mode);}
function elaLevel(gen){const S=ELA[gen];let sc=0;try{const s=getSkill(S.subj,S.code);sc=s?s.score:0;}catch(e){}
  const share=typeof challengeShare==='function'?challengeShare(gen):.2;if(Math.random()<share)return 3;return sc<40&&Math.random()<.6?1:2;}
function elaSig(q){const s=[q.passage||'',q.question||'',q.correct||'',(q.items||[]).join('>'),q.answer===undefined?'':String(q.answer)].join('#');let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36);}
function elaSeen(gen){if(typeof ST==='undefined'||!ST||!ST.id)return null;ST.extras=ST.extras||{};const S=ST.extras.seenE=ST.extras.seenE||{};return S[gen]=S[gen]||[];}
function elaMake(gen,forceLevel){const S=ELA[gen];let l=forceLevel||elaLevel(gen);const seen=elaSeen(gen);let q,sig;
  // if every question at this level was seen recently, step to a neighbouring level before repeating
  const order=[l].concat([2,1,3].filter(x=>x!==l));
  let found=false;outer:for(const lv of forceLevel?[l]:order){for(let i=0;i<50;i++){q=elaRaw(S,lv);sig=elaSig(q);if(!seen||!seen.includes(sig)){l=lv;found=true;break outer;}}}
  // rare: still a repeat — keep looking across all levels before giving up
  if(!found&&seen&&!forceLevel)for(let i=0;i<400;i++){const lv=1+(i%3),x=elaRaw(S,lv),sx=elaSig(x);if(!seen.includes(sx)){q=x;sig=sx;l=lv;break;}}
  if(seen){seen.push(sig);while(seen.length>160)seen.shift();}
  q.sol=S.code;q.lvl=l;q.hard=l===3;q.badge=l===3?'★ Challenge':l===1?'Warm-up · '+S.name:S.name;return q;}
function elaAdd(g,subj,row){const [code,name,desc,fams]=row;const gen='e'+g+'_'+code.replace(/^\d+\./,'').replace(/\./g,'').toLowerCase();
  if(!STRANDS[g]||!STRANDS[g][subj]||STRANDS[g][subj].some(s=>s.code===code))return;
  STRANDS[g][subj].push({code,name,desc,gen,ela:1});ELA[gen]={g,subj,code,name,desc,fams};GEN[gen]=()=>elaMake(gen);
  LESSONS[gen]=fams.map(f=>EF[f.split(':')[0]].teach.p[0]).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);}
for(const g of Object.keys(ELA_SKILLS))for(const subj of ['read','write'])ELA_SKILLS[g][subj].forEach(r=>elaAdd(+g,subj,r));
const _mqELA=makeQ;
makeQ=function(gen){return ELA[gen]?elaMake(gen):_mqELA.apply(this,arguments);};

// ── study guide built from the skill's families ──
function elaMC(S,fid){const f=EF[fid];for(let i=0;i<60;i++){let q=f.gen(S.g,2,(S.fams.find(x=>x.startsWith(fid+':'))||'').split(':')[1]);if(q.type==='mc'&&q.opts.length>=3)return q;}
  if(f.check){const c=f.check(S.g);return eMC(c);}const alt=S.fams.map(x=>x.split(':')[0]).find(x=>x!==fid&&EF[x].gen);return alt?elaMC({...S,fams:[alt]},alt):null;}
function elaGuide(gen){const S=ELA[gen];const ids=eUniq(S.fams.map(x=>x.split(':')[0]));const fs=ids.map(i=>EF[i]);
  const pages=[];const mk=(fid,h,p,steps)=>{const q=elaMC(S,fid);const ex=elaMC(S,fid);if(!q||!ex)return;
    pages.push({h,p,ex:{q:(ex.passage?ex.passage+'<br>':'')+ex.question,steps:steps.concat([ex.explanation]),a:ex.answer},chk:{q:(q.passage?q.passage+'<br>':'')+q.question,a:q.answer,w:q.opts.filter(o=>String(o)!==String(q.answer)),why:q.explanation}});};
  fs.forEach((f,i)=>mk(ids[i],f.teach.h,f.teach.p,f.teach.steps));
  const f0=fs[0],id0=ids[0];
  if(pages.length<3)mk(id0,'Climb the ladder',[`Practice starts with Warm-up questions, then Core, then ★ Challenge questions as your SmartScore grows.`,`Read every choice before you answer. Tap 💡 Hint if you are stuck—the hint never gives the answer away.`],f0.teach.steps);
  for(let k=0;k<6&&pages.length<3;k++)mk(id0,pages.length<2?'Climb the ladder':'Check your thinking',pages.length<2?[`Practice starts with Warm-up questions, then Core, then ★ Challenge questions as your SmartScore grows.`,`Read every choice before you answer. Tap 💡 Hint if you are stuck—the hint never gives the answer away.`]:['Good readers and writers explain WHY. After you answer, read the explanation—even when you are right.','If you miss one, it goes to your review list so you can try it again later.'],f0.teach.steps);
  if(pages.length<3)mk(id0,'Check your thinking',['Good readers and writers explain WHY. After you answer, read the explanation—even when you are right.','If you miss one, it goes to your review list so you can try it again later.'],f0.teach.steps);
  const words=[];fs.forEach(f=>f.words.forEach(w=>{if(words.length<6&&!words.some(x=>x[0]===w[0]))words.push([w[0],w[1],w[2]||'']);}));
  const pads=[['evidence','words or details that support your answer','“The clue says…”'],['reread','read again slowly to check your thinking',''],['explain','tell why your answer is right','']];
  while(words.length<3)words.push(pads[words.length]);
  const goals=eUniq(fs.map(f=>f.goal).concat(['I can explain why my answer is correct.'])).slice(0,4);
  const watch=[];fs.forEach(f=>f.watch.forEach(w=>watch.push(w)));if(watch.length<2)watch.push(['Rushing to the first choice that looks right','Read every choice, then pick the best one']);
  const sum=eUniq(fs.map(f=>f.teach.p[0])).slice(0,3);while(sum.length<3)sum.push(['Use the hint if you are stuck—it never gives the answer away.','Read the explanation after every question.','Practice a little every day for the best results.'][sum.length-1]||'Practice a little every day.');
  return {title:S.name,goals,words,pages,watch,tips:['On the test, read every answer choice before choosing.','Use evidence from the text or the rule to check your answer.'],sum};}
for(const gen of Object.keys(ELA))if(!STUDY[gen])SG.add(gen,elaGuide(gen));

// ── "why not" for the choice a child picked ──
const _pickOptELA=pickOpt;
pickOpt=function(i){const q=SESSION.q;if(!SESSION.answered&&q&&q.ww){const o=q.opts[i];if(String(o)!==String(q.answer)&&q.ww[o]){const keep=q.explanation;
    q.explanation=`<b>“${String(o).replace(/<[^>]+>/g,'')}”</b> ${q.ww[o]}<br>${keep||''}`;try{return _pickOptELA.apply(this,arguments);}finally{q.explanation=keep;}}}
  return _pickOptELA.apply(this,arguments);};

// ── compose questions (short writing with a word bank) ──
function composeHTML(q){return `<div class="q-text">${esc(q.prompt)}</div><div class="sm-label">Word bank</div><div class="wbank cp-bank">${q.bank.map(b=>`<span class="cp-chip">${esc(b)}</span>`).join('')}</div>`;}
function composeRules(q){const R=q.rules;return `<ul class="cp-rules"><li>${R.minS}+ sentence${R.minS>1?'s':''} (at least ${R.minW} words each)</li><li>Capital letters: start of each sentence, and the word I</li><li>End with . ? or !</li><li>Use ${R.bank}+ word${R.bank>1?'s':''} from the bank</li>${R.trans?'<li>Use a transition word (first, because, also, however…)</li>':''}</ul>`;}
const _rqELA=renderQuestion;
renderQuestion=function(q,body){if(q.type!=='compose')return _rqELA.apply(this,arguments);
  const col=sessColor();const card=document.createElement('div');card.className='qc';
  card.innerHTML=`${qHeader(q,col)}${composeHTML(q)}<div class="sm-label">Your writing checklist</div>${composeRules(q)}
    <label class="sm-label" for="cpText">Your writing</label><textarea class="txt-in cp-text" id="cpText" rows="5" placeholder="Write here…" autocomplete="off" spellcheck="true"></textarea>
    <div class="cp-priv">Don’t write your full name, address, or school. Your writing stays on this device.</div>
    <div class="hintbox" id="hintBox">${ic('bulb')} ${esc(q.hint)}</div>`;
  body.appendChild(card);actionBar(body,`<button class="btn btn-sec" onclick="showHint()">${ic('bulb')} Hint</button><button class="btn btn-pri" style="background:${col}" onclick="checkCompose()">Check my writing</button>`);};
function checkCompose(){if(SESSION.answered)return;const q=SESSION.q;const ta=document.getElementById('cpText');const text=ta?ta.value:'';if(!text.trim())return showHint();
  const r=composeCheck(q,text);if(ta)ta.readOnly=true;
  const list=`<ul class="cp-res">${r.checks.map(c=>`<li class="${c[0]?'ok':'no'}"><span aria-hidden="true">${c[0]?'✓':'✗'}</span> <b>${c[1]}</b> — ${esc(c[2])}<span class="sr-only">${c[0]?' (done)':' (not yet)'}</span></li>`).join('')}</ul>
    <div class="cp-note">LearnSpark checks these writing rules. It can’t judge how good your ideas are—read it aloud or share it with a grown-up.</div>`;
  record(r.pass,null,list);}
const _exELA=exampleHTML;
exampleHTML=function(q,color){if(q.type!=='compose')return _exELA.apply(this,arguments);
  const R=q.rules;const bank=q.bank.slice(0,Math.max(R.bank,2));const sample=R.minS<=1?`The ${bank[0]} dog can ${bank[1]||'run'}.`:'';
  return `${composeHTML(q)}<div class="ex-why"><b>How to do it:</b><ol class="ex-order"><li>Pick ${R.bank} bank word${R.bank>1?'s':''}: <b>${bank.join(', ')}</b>.</li><li>Plan ${R.minS} sentence${R.minS>1?'s':''} about the prompt${R.trans?', joined with a transition like “first” or “because”':''}.</li><li>Start each sentence with a capital letter and end it with . ? or !</li><li>Reread and check the list.</li></ol>${sample?`Example: “${esc(sample)}”`:''}</div>${composeRules(q)}`;};
// worksheets: writing lines
if(typeof wsQ==='function'){const _wsQ=wsQ;wsQ=function(q,i){if(q.type!=='compose')return _wsQ.apply(this,arguments);
  return `<div class="ws-qt"><span class="ws-n">${i+1}.</span><span>${esc(q.prompt)}</span></div><div class="ws-bank">Word bank: ${q.bank.map(esc).join(' · ')}</div>${'<div class="ws-line wide"></div>'.repeat(Math.max(3,q.rules.minS+1))}`;};}
if(typeof wsKey==='function'){const _wsK=wsKey;wsKey=function(q){return q.type==='compose'?'Answers will vary. Check: capitals, end marks, complete sentences, word-bank words.':_wsK.apply(this,arguments);};}
