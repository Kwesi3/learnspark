// ── ENGLISH WORD BANKS (Phase 2: reading & writing depth) ──────────────
// Plain data used by the generator families in 499l-ela-skills.js.
// Bands: 0 = Grades 1–2, 1 = Grades 3–4, 2 = Grades 5–6, 3 = Grades 7–8.
// Rows are "a|b|c" strings so the file stays small; split('|') at use.
const EB={};
EB.girls=['Maya','Ava','Nia','Lily','Zoe','Rosa','Ella','Priya','Ana','Iris'];EB.boys=['Eli','Sam','Omar','Ben','Kofi','Jin','Max','Theo','Jamal','Noah'];
EB.names=['Maya','Eli','Ava','Sam','Nia','Omar','Lily','Ben','Zoe','Kofi','Rosa','Jin','Ella','Max','Priya','Theo','Ana','Jamal','Iris','Noah'];

// context clues: word|meaning|sentence with *word* and {clue}
EB.ctx=[
 ['tiny|very small|The kitten was so *tiny* that it {fit inside a teacup}.',
  'soggy|very wet|My socks were *soggy* after I {stepped in the deep puddle}.',
  'giggle|a small, silly laugh|The funny clown made the baby {laugh} and *giggle*.',
  'huge|very big|The elephant was *huge*, {bigger than our car}.',
  'chilly|a little cold|It was *chilly*, so I {put on my jacket}.',
  'grin|a big smile|Sam had a wide *grin* because he was {so happy}.',
  'sprint|run very fast|We had to *sprint* to {catch the bus before it left}.',
  'shout|yell loudly|Please do not *shout*; {the baby is sleeping}.',
  'damp|a little wet|The towel was still *damp* {from my bath}.',
  'nap|a short sleep|The puppy took a *nap* and {slept for one hour}.',
  'gloomy|dark and sad|The sky was *gloomy* with {gray clouds and no sun}.',
  'feast|a big meal|We had a *feast* with {turkey, corn, rolls, and pie}.',
  'stroll|a slow walk|Grandpa likes to *stroll* {slowly} around the park.',
  'sniff|smell with your nose|The dog will *sniff* the flowers {with its nose}.',
  'tidy|neat and clean|My room is *tidy* because I {put every toy away}.',
  'nibble|take small bites|The bunny will *nibble* the carrot {one small bite at a time}.',
  'weep|cry|Sad movies make my aunt *weep* and {wipe her tears}.',
  'toss|throw gently|*Toss* the ball {softly} to your little brother.',
  'grumpy|in a bad mood|Dad is *grumpy* when he {does not get enough sleep and frowns all day}.',
  'shiny|bright and gleaming|The new penny was *shiny* and {sparkled in the sun}.',
  'sturdy|strong and hard to break|We built a *sturdy* fort that {did not fall down in the wind}.',
  'drowsy|sleepy|After lunch I felt *drowsy* and {wanted to close my eyes}.',
  'swift|fast|The *swift* rabbit {raced} past the turtle.',
  'plump|round and full|The *plump* peach was {round and full of juice}.',
  'peek|look quickly|Do not *peek* {at your present} until your birthday!',
  'mend|fix|Mom will *mend* the hole in my shirt {with a needle and thread}.',
  'scurry|move quickly with small steps|The mice *scurry* {quickly} into their hole.',
  'enormous|very large|The whale was *enormous*, {as long as a school bus}.',
  'timid|shy and easily scared|The *timid* kitten {hid under the bed} when guests came.',
  'glisten|shine because it is wet|Morning dew made the grass *glisten* {in the sunlight}.',
  'bellow|shout in a deep voice|The giant would *bellow* {so loudly} that the ground shook.',
  'fragile|easy to break|Carry the eggs carefully because they are *fragile* and {can crack}.'],
 ['reluctant|not wanting to do something|Nia was *reluctant* to jump in the cold lake and {stood on the dock for ten minutes}.',
  'abundant|more than enough|Apples were *abundant* this fall; {every tree was full}.',
  'fatigued|very tired|After the long hike, the scouts were *fatigued* and {fell asleep right away}.',
  'fragrant|having a sweet smell|The *fragrant* roses {filled the room with a sweet smell}.',
  'cautious|careful to avoid danger|Be *cautious* on the icy sidewalk {so you do not slip}.',
  'vacant|empty|The house was *vacant*; {no one had lived there for years}.',
  'bewildered|very confused|Omar looked *bewildered* when {the directions made no sense}.',
  'sluggish|slow and without energy|The *sluggish* turtle {barely moved} on the cold morning.',
  'drenched|completely soaked|We were *drenched* after {the sudden storm poured on us}.',
  'feeble|weak|The *feeble* baby bird {could not fly yet}.',
  'ancient|very old|The *ancient* castle was {built more than a thousand years ago}.',
  'brittle|hard but easily broken|The old leaves were *brittle* and {crumbled when I touched them}.',
  'frigid|extremely cold|The *frigid* wind {froze the pond solid}.',
  'famished|very hungry|I was *famished* after skipping lunch and {ate three sandwiches}.',
  'boisterous|loud and full of energy|The *boisterous* crowd {cheered and stomped} at the game.',
  'scarce|hard to find; not enough|Water was *scarce* in the desert, {so every drop mattered}.',
  'nimble|quick and light in moving|The *nimble* gymnast {flipped easily} across the mat.',
  'conceal|hide|The squirrel tried to *conceal* the acorn {by burying it}.',
  'elated|very happy|Jin was *elated* when {he won first prize}.',
  'gigantic|extremely big|The *gigantic* pumpkin {weighed more than a car}.',
  'dreary|dull and gloomy|It was a *dreary* day, {gray and rainy from morning to night}.',
  'sensible|showing good sense|Wearing a helmet is a *sensible* choice {because it keeps you safe}.',
  'recede|move back|After the storm, the flood waters began to *recede* {and the streets dried}.',
  'hoist|lift up|The sailors used ropes to *hoist* {the heavy sail up the mast}.',
  'immense|huge|The canyon was *immense*, {stretching for miles}.',
  'meager|very small in amount|The stray cat ate its *meager* meal of {just a few crumbs}.',
  'prosper|grow and do well|The town began to *prosper* when {new shops opened and people found jobs}.',
  'courteous|polite|The *courteous* boy {held the door and said "please"}.',
  'flimsy|weak and easily damaged|The *flimsy* umbrella {broke in the first gust of wind}.',
  'persuade|convince someone|Lily tried to *persuade* her dad {to let her get a puppy by listing good reasons}.',
  'vivid|bright and clear|The painting had *vivid* colors, {like bright reds and deep blues}.',
  'hesitate|pause before acting|Do not *hesitate* to ask for help {if you are stuck}.'],
 ['meticulous|very careful about details|Priya is *meticulous*; she {checks every answer twice}.',
  'obsolete|no longer used|Floppy disks are *obsolete* because {no new computers can read them}.',
  'candid|honest and direct|Ben gave a *candid* answer, {telling exactly what he thought}.',
  'adversary|an enemy or opponent|The knight faced his *adversary* {on the battlefield}.',
  'diligent|hard-working|The *diligent* student {studied every night without being reminded}.',
  'lethargic|slow and lacking energy|The flu left me *lethargic*; {I stayed on the couch all day}.',
  'ominous|seeming to warn of something bad|*Ominous* black clouds {warned that a storm was coming}.',
  'jubilant|full of joy|The *jubilant* fans {danced in the streets} after the win.',
  'frugal|careful not to waste money|My *frugal* uncle {saves every coupon and never buys what he does not need}.',
  'tranquil|calm and peaceful|The lake was *tranquil*, {with no waves or noise}.',
  'arduous|very difficult and tiring|Climbing the steep mountain was an *arduous* task {that took all day}.',
  'conspicuous|easy to notice|Her bright orange hat was *conspicuous* {in the crowd of gray coats}.',
  'ample|more than enough|There was *ample* food, {so everyone had seconds}.',
  'benevolent|kind and generous|The *benevolent* king {gave food to every poor family}.',
  'deteriorate|become worse|Without repairs, the old bridge will *deteriorate* {and become unsafe}.',
  'elusive|hard to catch or find|The *elusive* fox {always slipped away before we could see it}.',
  'feasible|possible to do|The plan was *feasible* because {we had the time and money}.',
  'inevitable|certain to happen|If you drop a glass on concrete, breaking is *inevitable*; {it will happen}.',
  'novice|a beginner|As a *novice* skater, Theo {fell often while learning}.',
  'reprimand|scold|The coach had to *reprimand* the players {for arriving late}.',
  'resilient|able to recover quickly|The *resilient* plant {grew back after the frost}.',
  'skeptical|doubtful|Ava was *skeptical* of the ad {because it sounded too good to be true}.',
  'tedious|long and boring|Copying the list by hand was *tedious*, {taking hours of dull work}.',
  'vigilant|watchful|The *vigilant* guard {never took her eyes off the door}.',
  'wary|cautious and distrustful|The deer was *wary* of us and {kept its distance}.',
  'exuberant|full of energy and excitement|The *exuberant* puppy {jumped on everyone at the door}.',
  'coax|gently persuade|We had to *coax* the cat {with treats} to come down from the tree.',
  'dilapidated|falling apart|The *dilapidated* barn had {a sagging roof and broken boards}.',
  'prudent|wise and careful|It is *prudent* to save money {for emergencies}.',
  'scrutinize|examine closely|Scientists *scrutinize* the data {line by line to find mistakes}.',
  'unanimous|agreed on by everyone|The vote was *unanimous*; {every member said yes}.',
  'vindicate|prove right or innocent|The video would *vindicate* Max {by showing he did not break the window}.'],
 ['ambivalent|having mixed feelings|Rosa felt *ambivalent* about moving—{excited for a new city but sad to leave friends}.',
  'austere|plain and without decoration|The monk lived in an *austere* room {with only a bed and a chair}.',
  'cacophony|a harsh mix of loud sounds|The *cacophony* of {car horns, sirens, and drills} made it hard to think.',
  'disparage|speak badly of|It is unkind to *disparage* others {by mocking their work}.',
  'ephemeral|lasting a very short time|The rainbow was *ephemeral*, {gone within a minute}.',
  'gregarious|enjoying being with others|*Gregarious* Jamal {talked to everyone at the party}.',
  'impetuous|acting quickly without thinking|The *impetuous* boy {jumped in without checking how deep the water was}.',
  'lucid|clear and easy to understand|The teacher gave a *lucid* explanation {that everyone understood}.',
  'mitigate|make less severe|Planting trees can *mitigate* flooding {by soaking up rainwater}.',
  'nonchalant|calm and unconcerned|He seemed *nonchalant*, {shrugging as if the test did not worry him}.',
  'obstinate|stubborn|The *obstinate* mule {refused to move no matter how we pulled}.',
  'pragmatic|practical|Iris took a *pragmatic* approach, {choosing the plan that would actually work}.',
  'quell|put an end to|The principal tried to *quell* the rumor {by telling everyone the facts}.',
  'superfluous|more than needed|The extra decorations were *superfluous*; {the cake was already beautiful}.',
  'tenacious|not giving up|The *tenacious* runner {kept going despite the pain}.',
  'ubiquitous|found everywhere|Smartphones are *ubiquitous*; {nearly everyone carries one}.',
  'venerable|respected because of age or wisdom|The *venerable* judge {had served the court for fifty years}.',
  'zealous|very eager and devoted|The *zealous* volunteers {worked through the night}.',
  'lament|express sorrow|The villagers would *lament* {the loss of the old oak tree}.',
  'acquiesce|accept without protest|After a long debate, Noah decided to *acquiesce* {and go along with the group}.',
  'belligerent|hostile and eager to fight|The *belligerent* customer {yelled and threatened the clerk}.',
  'clandestine|done in secret|The spies held a *clandestine* meeting {hidden in a basement at midnight}.',
  'exacerbate|make worse|Scratching will only *exacerbate* the itch {and make it spread}.',
  'fastidious|very concerned with neatness|The *fastidious* chef {wiped the counter after every step}.',
  'indolent|lazy|The *indolent* cat {slept in the sun all day and never chased mice}.',
  'magnanimous|generous and forgiving|In a *magnanimous* gesture, the winner {shared the prize with her rival}.',
  'pensive|deep in thought|She looked *pensive*, {staring out the window and thinking}.',
  'reticent|not revealing thoughts easily|The *reticent* student {rarely spoke in class}.',
  'sporadic|happening now and then|The rain was *sporadic*, {starting and stopping all afternoon}.',
  'trepidation|fear about what may happen|With *trepidation*, Ella {stepped onto the shaky bridge}.',
  'verbose|using too many words|The *verbose* speaker {talked for an hour when five minutes would do}.',
  'wane|decrease slowly|Interest in the fad began to *wane* {as fewer people bought it}.']];

// synonyms & antonyms: word|synonym|antonym
EB.syn=[
 ['happy|glad|sad','big|large|small','fast|quick|slow','hot|warm|cold','start|begin|finish','shut|close|open','loud|noisy|quiet','easy|simple|hard',
  'little|tiny|huge','shout|yell|whisper','smile|grin|frown','below|under|above','sick|ill|healthy','pretty|lovely|ugly','rich|wealthy|poor','wet|damp|dry',
  'scared|afraid|brave','end|stop|begin','neat|tidy|messy','jump|hop|sit','kind|nice|mean','light|bright|dark','true|correct|false','laugh|giggle|cry'],
 ['brave|courageous|cowardly','calm|peaceful|nervous','ancient|old|modern','shy|timid|outgoing','gather|collect|scatter','enormous|gigantic|miniature','angry|furious|pleased',
  'victory|win|defeat','honest|truthful|dishonest','strong|powerful|weak','repair|fix|break','cheerful|joyful|gloomy','clever|smart|foolish','arrive|reach|depart',
  'difficult|challenging|effortless','generous|giving|selfish','polite|courteous|rude','rough|coarse|smooth','tired|weary|energetic','famous|well-known|unknown',
  'accept|receive|refuse','damp|moist|dry','increase|grow|decrease','permit|allow|forbid'],
 ['abundant|plentiful|scarce','diligent|hardworking|lazy','hostile|unfriendly|welcoming','conceal|hide|reveal','fragile|delicate|sturdy','novice|beginner|expert',
  'frequent|regular|rare','vacant|empty|occupied','brief|short|lengthy','expand|enlarge|shrink','artificial|fake|natural','optimistic|hopeful|pessimistic',
  'tranquil|calm|chaotic','ancient|antique|contemporary','humble|modest|arrogant','praise|compliment|criticize','reluctant|unwilling|eager','vivid|bright|dull',
  'flexible|bendable|rigid','include|contain|exclude','superior|better|inferior','cautious|careful|reckless','abandon|leave|keep','minor|small|major'],
 ['benevolent|kind|malevolent','candid|frank|deceptive','diminish|lessen|amplify','ephemeral|fleeting|permanent','gregarious|sociable|reclusive','lucid|clear|confusing',
  'meticulous|careful|careless','obstinate|stubborn|compliant','prudent|wise|rash','tenacious|persistent|yielding','verbose|wordy|concise','zealous|eager|apathetic',
  'affluent|wealthy|impoverished','belligerent|hostile|peaceful','concur|agree|dissent','elated|overjoyed|despondent','frugal|thrifty|wasteful','hinder|obstruct|assist',
  'impartial|fair|biased','lethargic|sluggish|energetic','novel|new|familiar','placid|calm|agitated','scarcity|shortage|abundance','transparent|clear|opaque']];

// prefixes/suffixes: affix|meaning|word|word meaning
EB.affix=[
 ['un-|not|unhappy|not happy','un-|not|unkind|not kind','re-|again|redo|do again','re-|again|reread|read again','un-|not|unsafe|not safe','re-|again|refill|fill again',
  '-ful|full of|helpful|full of help','-ful|full of|joyful|full of joy','-less|without|hopeless|without hope','-less|without|fearless|without fear','-er|one who|teacher|one who teaches',
  '-er|one who|painter|one who paints','-ly|in a way that is|slowly|in a slow way','-ly|in a way that is|quietly|in a quiet way','re-|again|retell|tell again','un-|opposite of|unlock|the opposite of lock',
  '-ful|full of|careful|full of care','-less|without|sleepless|without sleep','pre-|before|preschool|school before kindergarten','dis-|not|dislike|not like'],
 ['pre-|before|preheat|heat before','pre-|before|preview|see before','dis-|not|disagree|not agree','dis-|opposite of|disappear|the opposite of appear','mis-|wrongly|misspell|spell wrongly',
  'mis-|wrongly|misplace|put in the wrong place','non-|not|nonstop|without stopping','over-|too much|overeat|eat too much','sub-|under|submarine|a ship that goes under the sea',
  '-able|can be|washable|can be washed','-able|can be|breakable|can be broken','-ness|state of being|kindness|the state of being kind','-ness|state of being|darkness|the state of being dark',
  '-ment|act or result of|enjoyment|the act of enjoying','-ous|full of|joyous|full of joy','un-|not|unusual|not usual','re-|again|rebuild|build again','dis-|not|dishonest|not honest',
  '-less|without|careless|without care','mis-|wrongly|misread|read wrongly'],
 ['in-|not|incorrect|not correct','im-|not|impossible|not possible','inter-|between|international|between nations','trans-|across|transport|carry across','anti-|against|antibacterial|against bacteria',
  'semi-|half|semicircle|half a circle','-ist|person who|artist|a person who makes art','-ion|act or process|construction|the act of building','-ive|tending to|creative|tending to create',
  'super-|above, beyond|superhuman|beyond human','under-|below, too little|underpaid|paid too little','ir-|not|irregular|not regular','-ity|state of|humidity|the state of being humid',
  'co-|together|cooperate|work together','mid-|middle|midnight|the middle of the night','-ward|in the direction of|westward|toward the west','fore-|before|forecast|predict before',
  'post-|after|postwar|after a war','-ify|to make|simplify|to make simple','il-|not|illegal|not legal'],
 ['circum-|around|circumference|the distance around a circle','contra-|against|contradict|speak against','mal-|bad|malfunction|fail to work properly','bene-|good|benefit|something good',
  'omni-|all|omnivore|an animal that eats all kinds of food','pseudo-|false|pseudonym|a false name','hyper-|over, excessive|hyperactive|overly active','ante-|before|antebellum|before the war',
  'multi-|many|multicultural|having many cultures','-cide|kill|pesticide|something that kills pests','-logy|study of|biology|the study of life','-phobia|fear of|claustrophobia|fear of small spaces',
  '-ocracy|rule by|democracy|rule by the people','-ize|to make|modernize|to make modern','retro-|backward|retroactive|taking effect from an earlier date','poly-|many|polygon|a shape with many sides',
  'inter-|between|interrupt|break in between','dis-|apart, not|disconnect|break apart a connection','sub-|under|subterranean|under the ground','un-|not|unprecedented|never done before']];

// Greek & Latin roots: root|meaning|example words (comma list)
EB.roots=['bio|life|biology,biography,antibiotic','geo|earth|geography,geology,geometry','graph|write|autograph,paragraph,photograph','tele|far|telephone,telescope,television',
 'port|carry|transport,portable,export','dict|say|dictionary,predict,contradict','spect|see, look|inspect,spectator,spectacles','scrib|write|describe,scribble,inscription',
 'rupt|break|erupt,interrupt,rupture','struct|build|construct,structure,instruct','aud|hear|audience,audio,audible','vis|see|vision,visible,invisible','photo|light|photograph,photosynthesis,photon',
 'micro|small|microscope,microphone,microwave','therm|heat|thermometer,thermal,thermos','chron|time|chronological,chronic,synchronize','hydr|water|hydrant,hydrate,dehydrated',
 'aqua|water|aquarium,aquatic,aqueduct','terr|land, earth|territory,terrain,terrarium','scope|look at|telescope,microscope,periscope','phon|sound|telephone,symphony,phonics',
 'mit|send|transmit,submit,emit','ject|throw|eject,project,reject','cred|believe|credible,incredible,credit','duc|lead|conduct,produce,educate','tract|pull|tractor,subtract,attract',
 'ped|foot|pedal,pedestrian,centipede','manu|hand|manual,manufacture,manuscript','astro|star|astronaut,astronomy,asterisk','auto|self|automatic,autobiography,autograph',
 'meter|measure|thermometer,perimeter,speedometer','cent|hundred|century,percent,centimeter','path|feeling|sympathy,empathy,pathetic','mot|move|motion,motor,promote','voc|voice, call|vocal,vocabulary,advocate'];

// homophones: sentence with ___ | answer | other choices (comma)
EB.homo=[
 ['I can ___ the ocean from my window.|see|sea','The ___ is blue and full of fish.|sea|see','We ate ___ pancakes for breakfast.|eight|ate','My dog ___ all of his food.|ate|eight',
  'The wind ___ the leaves off the tree.|blew|blue','My favorite color is ___.|blue|blew','Please ___ the note I left you.|read|red','Stop signs are ___.|red|read',
  'I want ___ go to the park.|to|too,two','I have ___ cats and one dog.|two|to,too','Can I come ___?|too|to,two','The ___ is shining brightly.|sun|son',
  'Mr. Lee’s ___ plays soccer.|son|sun','A bee ___ make honey.|can|(none)','Put the book over ___.|there|their,they’re','The kids put on ___ coats.|their|there,they’re',
  '___ going to the zoo today.|They’re|Their,There','I ___ the answer!|know|no','___, thank you. I am full.|No|Know','The ___ was bright and full tonight.|moon|(none)',
  'We saw a ___ in the forest.|bear|bare','The tree was ___ after all its leaves fell.|bare|bear','I ___ a new shirt at the store.|need|knead','Did you ___ the doorbell?|hear|here',
  'Come over ___ and sit with me.|here|hear','The ___ has a soft tail.|hare|hair','I brushed my ___.|hair|hare','We won ___ game!|one|won','Our team ___ the game!|won|one'],
 ['___ a nice day today!|It’s|Its','The dog wagged ___ tail.|its|it’s','___ backpack is on the bus.|Your|You’re','___ going to love this book.|You’re|Your',
  'Who’s ___ teacher this year?|your|you’re','The ___ of the pie was still warm.|piece|peace','The two countries signed a ___ treaty.|peace|piece','The wind ___ the door shut.|blew|blue',
  'We walked ___ the long tunnel.|through|threw','She ___ the ball to first base.|threw|through','The ___ of the ship waved.|crew|(none)','I could not ___ the heavy box.|lift|(none)',
  'The ___ of the story was a brave girl.|main character|(none)','We need ___ eggs for the cake.|four|for,fore','This gift is ___ you.|for|four,fore','The ___ was so strong the boat tipped.|wind|(none)',
  'Turn ___ at the corner.|right|write,rite','Please ___ your name on the paper.|write|right,rite','The horse ate its ___.|hay|hey','I ___ to be on time.|need|knead',
  'The baker will ___ the dough.|knead|need','The ___ of the rose was sweet.|scent|cent,sent','I ___ a letter to my grandma.|sent|cent,scent','One penny is worth one ___.|cent|scent,sent',
  'The class will ___ the museum.|visit|(none)','I ___ my bike to school.|rode|road,rowed','The ___ was icy and slippery.|road|rode,rowed','We ___ the boat across the lake.|rowed|road,rode',
  '___ house is the blue one?|Whose|Who’s','___ coming to the party?|Who’s|Whose','I ___ the bell ring.|heard|herd'],
 ['The cold weather did not ___ our plans.|affect|effect','The medicine had a calming ___.|effect|affect','Everyone ___ Ben came to the party.|except|accept',
  'I will ___ your invitation.|accept|except','The ___ of the school met with parents.|principal|principle','Honesty is an important ___.|principle|principal',
  'Stand still and do not ___ a word.|say|(none)','Please be ___ in the library.|quiet|quite,quit','The test was ___ difficult.|quite|quiet,quit','She will ___ her job next month.|quit|quiet,quite',
  'We had cake for ___.|dessert|desert','Camels can live in the ___.|desert|dessert','This shirt is ___ than that one.|looser|loser','The team that scores fewer points is the ___.|loser|looser',
  'I ran farther ___ my brother.|than|then','First we ate, and ___ we played.|then|than','Tie the boat so it doesn’t come ___.|loose|lose','Try not to ___ your keys.|lose|loose',
  'The ___ of the story was hopeful.|moral|morale','Winning the game raised the team’s ___.|morale|moral','We walked ___ the park.|past|passed','She ___ the test easily.|passed|past',
  'The soldiers marched in the ___.|parade|(none)','The ___ of the mountain was covered in snow.|peak|peek,pique','Take a quick ___ at the surprise.|peek|peak,pique',
  'The mystery will ___ your interest.|pique|peak,peek','The ___ was full of writing paper.|stationery|stationary','The bike stayed ___ on its stand.|stationary|stationery',
  'The ___ rules say no running.|pool|(none)','Leave the ___ on the table.|plate|(none)','The ___ of cows crossed the road.|herd|heard'],
 ['The storm will ___ the harvest.|affect|effect','The new law will ___ change.|effect|affect','Her ___ was to help others.|aim|(none)',
  'The ___ building is the tallest in the city.|capitol|capital','Richmond is the ___ of Virginia.|capital|capitol','Lawmakers met at the state ___.|capitol|capital',
  'The judge would not ___ from the law.|deviate|(none)','Good study habits ___ success.|complement|compliment','Maya gave Ben a kind ___ on his speech.|compliment|complement',
  'The red scarf will ___ your coat nicely.|complement|compliment','Do you need any ___ on the project?|advice|advise','I ___ you to study early.|advise|advice',
  'The ___ of the debate was clear.|outcome|(none)','The crowd began to ___ after the show.|disperse|disburse','The bank will ___ the funds next week.|disburse|disperse',
  'The hikers could not ___ the trail in the fog.|discern|(none)','The speaker made an ___ to history.|allusion|illusion','The magician created an ___ of floating.|illusion|allusion',
  'Please ___ the rules of the game.|cite|site,sight','The ___ of the new school is on Main Street.|site|cite,sight','The sunset was a beautiful ___.|sight|site,cite',
  'The police tried to ___ the crowd.|calm|(none)','Be careful not to ___ the criminal.|elicit|illicit','The question will ___ a strong response.|elicit|illicit',
  'The smugglers ran an ___ business.|illicit|elicit','The ___ of the court is final.|decision|(none)','She felt ___ after the long race.|fatigued|(none)','The family is ___ about the move.|anxious|(none)',
  'We ___ the new rules without complaint.|accepted|excepted','The bridge will ___ heavy trucks.|bear|bare']];

// figurative language: type|sentence|meaning(for idioms)
EB.fig=['simile|The pond was as smooth as glass.','simile|Her smile was as bright as the sun.','simile|He ran like a cheetah.','simile|The baby slept like a log.',
 'simile|The snow was as white as cotton.','simile|My brother eats like a hungry bear.','simile|The pillow felt as soft as a cloud.','simile|She was as quiet as a mouse.',
 'metaphor|The classroom was a zoo during the party.','metaphor|Dad is a bear in the morning.','metaphor|The stars were diamonds in the sky.','metaphor|Time is a thief.',
 'metaphor|The snow was a white blanket on the town.','metaphor|Her voice was music to my ears.','metaphor|The world is a stage.','metaphor|My backpack was a brick on my shoulders.',
 'personification|The wind whispered through the trees.','personification|The sun smiled down on the picnic.','personification|The old car groaned up the hill.',
 'personification|The leaves danced in the breeze.','personification|My alarm clock yelled at me to wake up.','personification|The thunder grumbled in the distance.',
 'personification|The flowers begged for water.','personification|The stairs complained under our feet.',
 'hyperbole|I have a million things to do today.','hyperbole|This backpack weighs a ton.','hyperbole|I’m so hungry I could eat a horse.','hyperbole|I told you a thousand times!',
 'hyperbole|The line was a mile long.','hyperbole|It was so cold that my breath froze in the air.','hyperbole|My feet are killing me.',
 'onomatopoeia|The bacon sizzled in the pan.','onomatopoeia|The bee buzzed past my ear.','onomatopoeia|Crash! The plate hit the floor.','onomatopoeia|The dog went woof at the mail carrier.',
 'alliteration|Silly Sally sang songs on Sunday.','alliteration|Peter picked purple plums.','alliteration|Big brown bears bounce balls.','alliteration|Wild wind whipped the willows.'];
EB.idioms=['It’s raining cats and dogs.|It is raining very hard.','Break a leg in the play tonight!|Good luck.','That test was a piece of cake.|It was very easy.',
 'I’m feeling under the weather.|I feel sick.','Let’s call it a day.|Let’s stop working for now.','Don’t spill the beans about the party!|Don’t tell the secret.',
 'He let the cat out of the bag.|He told a secret.','She has cold feet about the race.|She is nervous and wants to back out.','Hold your horses!|Wait and be patient.',
 'We are in the same boat.|We have the same problem.','That costs an arm and a leg.|It is very expensive.','You hit the nail on the head.|You said exactly the right thing.',
 'Keep an eye on your brother.|Watch your brother carefully.','I’m all ears.|I am listening closely.','It’s time to hit the books.|It is time to study.',
 'Don’t cry over spilled milk.|Don’t be upset about something that already happened.','He is on cloud nine.|He is very happy.','The ball is in your court.|It is your turn to decide.',
 'She bit off more than she could chew.|She took on more than she could handle.','Once in a blue moon we eat out.|We eat out very rarely.'];

// shades of meaning (weakest → strongest)
EB.shades=['cool|cold|freezing','warm|hot|scorching','glad|happy|thrilled','nibble|eat|devour','whisper|talk|shout','walk|jog|sprint','damp|wet|soaked','small|tiny|microscopic',
 'big|huge|gigantic','dislike|hate|despise','like|love|adore','tired|sleepy|exhausted','upset|angry|furious','good|great|excellent','bad|awful|horrible','sip|drink|gulp',
 'look|stare|glare','afraid|scared|terrified','breeze|wind|gale','drizzle|rain|downpour','toss|throw|hurl','pleased|delighted|ecstatic','smart|brilliant|genius','hungry|starving|famished'];
// connotation: positive|negative (similar meaning)
EB.conno=['thrifty|cheap','curious|nosy','confident|arrogant','slender|skinny','determined|stubborn','relaxed|lazy','youthful|childish','assertive|pushy','unique|weird',
 'inexpensive|cheap','fragrance|odor','chat|gossip','cautious|cowardly','talkative|chatty','interested|nosy','gathering|mob','home|shack','lively|rowdy','aroma|stench','persistent|pushy'];

// main idea topics: topic|main idea|detail1|detail2|detail3|off-topic sentence|best title
EB.main=[
 ['bees|Bees are busy workers that help plants.|Bees carry pollen from flower to flower.|Pollen helps plants make seeds and fruit.|Bees also make honey in their hives.|My cousin likes to ride her bike.|Busy, Helpful Bees',
  'recess|Recess gives kids a healthy break.|Running and playing make muscles strong.|Fresh air helps kids feel calm.|After recess, it is easier to focus in class.|Pizza is a popular lunch.|Why We Need Recess',
  'frogs|Frogs change as they grow.|A frog starts as a tiny egg in the water.|The egg hatches into a tadpole with a tail.|The tadpole grows legs and becomes a frog.|Kites fly high on windy days.|From Egg to Frog',
  'seasons|Each season brings different weather.|Winter is cold and can bring snow.|Spring is warm and rainy.|Summer is hot, and fall is cool and windy.|Some dogs are very fluffy.|Weather All Year',
  'dogs|Dogs make great pets.|Dogs are loyal to their families.|They like to play and go on walks.|Some dogs even help people who cannot see.|The moon looks different each night.|Our Furry Friends',
  'teeth|Taking care of your teeth keeps them healthy.|Brush your teeth two times a day.|Floss to clean between your teeth.|Visit the dentist for checkups.|Giraffes have long necks.|Caring for Your Smile',
  'library|The library is a great place to visit.|You can borrow books for free.|There are computers to use.|Many libraries have story time for kids.|Tigers have stripes.|Fun at the Library',
  'plants|Plants need a few things to grow.|Plants need sunlight.|They need water and air.|Plants also need soil with nutrients.|We went to the beach last summer.|What Plants Need',
  'penguins|Penguins are birds that cannot fly.|Penguins use their wings like flippers to swim.|They waddle on land.|Their thick feathers keep them warm in icy water.|My sister plays the violin.|Swimming Birds',
  'fire safety|Everyone should know how to stay safe in a fire.|Know two ways out of every room.|Stay low under the smoke.|Once you are out, stay out and call 911.|Apples can be red, green, or yellow.|Be Fire Smart',
  'butterflies|Butterflies go through big changes.|They start as eggs on a leaf.|A caterpillar hatches and eats and eats.|It makes a chrysalis and comes out as a butterfly.|Soccer is played with a ball.|A Butterfly’s Life',
  'rain|Rain is important for living things.|Plants drink rainwater through their roots.|Animals drink from streams and ponds.|Rain fills lakes that give us water.|My favorite game is checkers.|Why Rain Matters',
  'exercise|Exercise helps your body in many ways.|It makes your heart stronger.|It builds strong muscles and bones.|It can help you sleep better.|Owls hunt at night.|Move Your Body',
  'owls|Owls are skilled night hunters.|Owls can see well in the dark.|Their soft feathers let them fly silently.|They can hear a mouse moving under the snow.|Cupcakes are fun to bake.|Hunters of the Night',
  'recycling|Recycling helps the Earth.|It keeps trash out of landfills.|Old cans can be made into new cans.|Recycling paper saves trees.|Lions live in groups called prides.|Reduce, Reuse, Recycle',
  'sleep|Kids need plenty of sleep.|Sleep helps your body grow.|It helps your brain remember what you learned.|Without enough sleep, you may feel grumpy.|Maple trees turn red in the fall.|Good Night, Good Day'],
 ['volcanoes|Volcanoes can both destroy and create land.|When a volcano erupts, lava can bury towns and forests.|Over time, cooled lava becomes new rock.|The Hawaiian Islands were formed by volcanoes.|Many people enjoy hiking on weekends.|Fire and New Land',
  'honeybee decline|Scientists are worried because honeybee numbers are dropping.|Pesticides can harm bees.|Loss of wildflower fields leaves bees with less food.|Without bees, many crops would not be pollinated.|Some farmers grow pumpkins.|Where Have the Bees Gone?',
  'Jamestown|Life in early Jamestown was very difficult.|The colonists arrived in 1607 and faced disease.|Many struggled to find enough food.|Conflicts with the Powhatan added to the hardships.|Richmond is the capital of Virginia today.|Hard Times at Jamestown',
  'Chesapeake Bay|The Chesapeake Bay is an important natural resource.|It provides homes for crabs, oysters, and fish.|Watermen earn a living from its seafood.|Many birds stop there during migration.|Some people prefer mountains to beaches.|Virginia’s Treasure',
  'screen time|Too much screen time can affect kids’ health.|Sitting for hours means less exercise.|Bright screens at night can make it hard to sleep.|Long hours staring can strain eyes.|Some video games are set in space.|Screens and Your Health',
  'rainforests|Rainforests are home to more kinds of life than any other land habitat.|Millions of insect species live in rainforests.|Colorful birds and monkeys live in the treetops.|Many plants there are used to make medicines.|Deserts get very little rain.|Life in the Rainforest',
  'the moon|The Moon affects life on Earth.|Its gravity causes ocean tides.|Moonlight helps some animals hunt at night.|Sea turtles use moonlight to find the ocean.|The Sun is a star.|Our Powerful Neighbor',
  'recycling|Recycling helps save natural resources.|Recycled aluminum cans use less energy than new ones.|Recycling paper means fewer trees are cut.|Plastic bottles can become clothing.|Dolphins are very smart.|Give Trash a Second Life',
  'Pocahontas|Pocahontas was an important figure in early Virginia history.|She was the daughter of the powerful Powhatan leader.|She helped connect the Powhatan and the English colonists.|She later traveled to England.|Tobacco became a major crop.|A Bridge Between Peoples',
  'tornadoes|Tornadoes are powerful and dangerous storms.|Their winds can spin faster than 200 miles per hour.|They can destroy buildings in seconds.|People should go to a basement or inner room for safety.|Rainbows appear after rain.|Twisting Winds',
  'sharks|Sharks are important to ocean ecosystems.|As top predators, they keep fish populations balanced.|They often eat sick or weak animals.|Healthy shark numbers mean a healthy ocean.|Seashells come in many shapes.|Guardians of the Sea',
  'electric cars|Electric cars are becoming more popular.|They do not burn gasoline.|Charging stations are appearing in more places.|Many car companies now make electric models.|Bicycles have two wheels.|Plugging In',
  'Mount Vernon|Mount Vernon shows what life was like in George Washington’s time.|Visitors can tour his home and farm.|Exhibits describe the people enslaved there.|Gardens show crops grown in the 1700s.|Washington, D.C., has many museums.|A Window to the Past',
  'sleep and learning|Sleep helps students learn.|During sleep, the brain stores new memories.|Well-rested students pay better attention.|Students who sleep enough often score higher on tests.|Some students walk to school.|Rest to Learn',
  'wetlands|Wetlands protect the land around them.|They soak up floodwater like sponges.|Their plants filter pollution from water.|They give birds and fish safe places to live.|Mountains can be very tall.|Nature’s Sponges',
  'school gardens|School gardens teach students in many ways.|Students learn science by watching plants grow.|They practice math by measuring garden beds.|They learn about healthy eating by tasting vegetables.|Buses take students home.|Learning in the Garden']];

// text structure: structure|passage
EB.struct=[
 'cause and effect|Heavy rain fell for three days. As a result, the river rose and flooded the roads.','cause and effect|Because the power went out, our freezer stopped working, and the ice cream melted.',
 'cause and effect|The farmers did not get enough rain. Consequently, their crops dried up.','cause and effect|Since Maya practiced every day, her piano playing improved quickly.',
 'cause and effect|Too many deer lived in the forest, so young trees were eaten before they could grow.','cause and effect|The road was icy. Therefore, several cars slid off into the ditch.',
 'compare and contrast|Frogs and toads are both amphibians. However, frogs have smooth, wet skin, while toads have dry, bumpy skin.','compare and contrast|Like a lake, a pond holds still water. Unlike a lake, a pond is small and shallow.',
 'compare and contrast|Both alligators and crocodiles are reptiles. Alligators have wide, rounded snouts, but crocodiles have pointed ones.','compare and contrast|Cats and dogs are both popular pets. Cats are often independent, whereas dogs usually want more attention.',
 'compare and contrast|Summer and winter are opposite seasons. In summer the days are long, but in winter they are short.','compare and contrast|Both bikes and scooters have wheels. On the other hand, only bikes have pedals.',
 'sequence|First, crack two eggs into a bowl. Next, whisk them. Then pour them into a hot pan. Finally, stir until they are cooked.','sequence|In 1607, colonists landed at Jamestown. Later, they built a fort. By 1619, the first representative government met.',
 'sequence|To plant a seed, first dig a small hole. After that, drop in the seed. Last, cover it with soil and water it.','sequence|The butterfly begins as an egg. Then it hatches into a caterpillar. After that it forms a chrysalis. Finally, an adult butterfly emerges.',
 'sequence|Before the game, the team stretched. During the game, they passed the ball well. After the game, they shook hands with the other team.','sequence|First, the water in the ocean evaporates. Next, the vapor cools and forms clouds. Then rain falls back to Earth.',
 'problem and solution|Our school had too much food waste. To solve this, students started a compost bin for leftovers.','problem and solution|The town’s only bridge was old and unsafe. The solution was to build a new steel bridge.',
 'problem and solution|Many students forgot their homework. One answer was a planner that they check every afternoon.','problem and solution|The park was covered in litter. Volunteers fixed the problem by holding a clean-up day and adding trash cans.',
 'problem and solution|Kofi’s plants kept wilting. He solved the problem by moving them to a sunny window and watering them regularly.','problem and solution|The library was too noisy for studying. The librarian created a quiet room to solve the problem.',
 'description|The desert is a dry place with sandy ground. Cactuses grow there, and lizards rest on warm rocks. The sun is very hot during the day.','description|The blue whale is the largest animal on Earth. It can grow as long as three school buses and weigh as much as 30 elephants.',
 'description|Our classroom has bright yellow walls, a reading corner with bean bags, and a big window that looks out on the playground.','description|A monarch butterfly has orange wings with black lines and white dots along the edges.'];
EB.signal={'cause and effect':['as a result','because','consequently','since','so','therefore'],'compare and contrast':['however','like','unlike','both','whereas','on the other hand','but'],
 'sequence':['first','next','then','finally','after that','later','before'],'problem and solution':['to solve this','the solution','one answer','fixed the problem'],'description':['for example','such as','has','looks like']};

// fact / opinion
EB.facts=['Virginia is one of the 50 states.','A week has seven days.','Water freezes at 32 degrees Fahrenheit.','Spiders have eight legs.','The Sun is a star.',
 'George Washington was the first president of the United States.','Plants need sunlight to make food.','There are 12 months in a year.','Richmond is the capital of Virginia.',
 'Whales are mammals.','The Pacific is the largest ocean on Earth.','Bats are the only mammals that can truly fly.','A triangle has three sides.','The Moon orbits Earth.',
 'Honeybees make honey.','The James River flows into the Chesapeake Bay.','Penguins cannot fly.','A baseball team has nine players on the field.','Frogs are amphibians.',
 'Earth has one moon.','The heart pumps blood through the body.','Jamestown was founded in 1607.','Magnets attract iron.','Sound travels slower than light.','A hexagon has six sides.'];
EB.ops=['Summer is the best season.','Pizza is the most delicious food.','Dogs are better pets than cats.','Math is the most fun subject.','Rainy days are boring.',
 'Everyone should learn to play the piano.','That movie was too long.','Blue is the prettiest color.','Soccer is more exciting than basketball.','The beach is a better vacation spot than the mountains.',
 'Homework should be banned.','Recess should be longer.','Science fiction books are the best kind.','Broccoli tastes terrible.','Virginia has the most beautiful mountains.',
 'Our school’s playground is the nicest in town.','Cats are cuter than rabbits.','Winter is the worst time of year.','Reading is more fun than watching TV.','Spiders are scary.',
 'Everyone should wear a uniform to school.','The old library is ugly.','Skateboarding is the coolest sport.','Chocolate ice cream is better than vanilla.','Saturday is the best day of the week.'];

// author's purpose: purpose|passage
EB.purpose=['persuade|You should join the recycling club! It is fun, it helps the Earth, and you will make new friends. Sign up today!',
 'persuade|Every family needs a smoke alarm. It costs little and can save lives. Buy one this weekend.','persuade|Our town should build a skate park. Kids need a safe place to play, and it would bring families together.',
 'persuade|Try Crunchy Oats, the breakfast that gives you energy all morning! Kids everywhere love it.','persuade|Students should be allowed to bring water bottles to class because staying hydrated helps them learn.',
 'persuade|Please vote for Maya for class president. She listens, she works hard, and she will make our school better.',
 'inform|Octopuses have three hearts and blue blood. They can change color to hide from predators.','inform|The Blue Ridge Mountains stretch across western Virginia. They are part of the Appalachian Mountains.',
 'inform|A tornado is a spinning column of air that reaches from a storm cloud to the ground.','inform|Thomas Jefferson wrote the Declaration of Independence in 1776. He later became the third president.',
 'inform|Sea turtles lay their eggs on sandy beaches. When the babies hatch, they crawl to the ocean.','inform|The human skeleton has 206 bones. The smallest bones are in the ear.',
 'entertain|Sir Reginald the cat put on his tiny crown and marched to the fish market. “Make way for the king!” he meowed.','entertain|The pancake jumped off the plate and rolled out the door, laughing all the way down the street.',
 'entertain|Once upon a time, a clumsy dragon tried to bake a cake but kept burning it with his sneezes.','entertain|When Grandpa tried to skateboard, he ended up in the neighbor’s pool—wearing his best suit!',
 'entertain|The robot wanted to dance, but every time it spun, its arms flew off and landed in the soup.','entertain|Milo found a door in the back of his closet that led straight to a candy forest.',
 'explain how|To make a paper airplane, fold a sheet in half the long way. Then fold the top corners to the middle crease.','explain how|To wash your hands, wet them, add soap, and scrub for 20 seconds before rinsing.',
 'explain how|To plant a tree, dig a hole twice as wide as the roots, set the tree in, fill with soil, and water well.','explain how|To care for a goldfish, feed it a pinch of food once a day and clean its tank every week.'];

// inference: passage|question|answer|wrong1|wrong2|wrong3|clue
EB.infer=[
 ['Tia grabbed her umbrella and her rain boots before she left.|What can you tell about the weather?|It is rainy.|It is sunny and hot.|It is snowing hard.|It is very windy and dry.|umbrella and rain boots',
  'Ben yawned, rubbed his eyes, and put on his pajamas.|How does Ben feel?|sleepy|excited|hungry|angry|yawned and pajamas',
  'The crowd cheered as Nia crossed the finish line first.|What happened?|Nia won the race.|Nia fell down.|Nia was late.|Nia lost her shoes.|crossed the finish line first',
  'Sam’s lip trembled, and a tear rolled down his cheek.|How does Sam feel?|sad|proud|silly|brave|tear and trembling lip',
  'Mom put candles on the cake and wrapped a big box.|What is happening?|Someone is having a birthday.|It is a school day.|They are moving.|It is bedtime.|candles and a wrapped box',
  'The dog ran to the door and wagged its tail when the car pulled up.|Who is probably in the car?|someone the dog knows and likes|a stranger the dog is afraid of|nobody|the dog’s food|wagged its tail',
  'Leaves crunched under our feet, and the trees were red and orange.|What season is it?|fall|spring|summer|winter|red and orange leaves',
  'Omar put on his coat, hat, mittens, and boots and grabbed his sled.|What is the weather like?|snowy and cold|hot and sunny|rainy and warm|foggy and mild|sled and mittens',
  'The plant on the windowsill was brown and droopy.|What probably happened?|No one watered it.|It got too much love.|It grew too fast.|It was just planted.|brown and droopy',
  'Ava smelled smoke and saw black clouds coming from the toaster.|What happened?|The toast burned.|The toast was perfect.|The toaster was new.|Ava made a smoothie.|smoke from the toaster',
  'The class got very quiet and sat up straight when Mrs. Diaz walked in.|Who is Mrs. Diaz?|the teacher|a new student|a cook|the bus driver|class got quiet and sat up',
  'Eli looked at the empty cookie jar and saw crumbs on his sister’s shirt.|Who probably ate the cookies?|Eli’s sister|Eli|the dog|Mom|crumbs on her shirt',
  'Zoe held her nose and pointed at the trash can.|Why did Zoe hold her nose?|The trash smelled bad.|She had a cold.|She was swimming.|She smelled flowers.|held her nose at the trash',
  'Kofi jumped up and down and hugged the new puppy.|How does Kofi feel?|happy and excited|scared|bored|sleepy|jumped and hugged',
  'The sky turned dark, and we heard a loud rumble.|What will probably happen next?|A storm will start.|The sun will come out.|It will snow right away.|The stars will shine.|dark sky and rumble',
  'Lily put on goggles, a swimsuit, and sunscreen.|Where is Lily going?|swimming|to school|to bed|skiing|goggles and swimsuit'],
 ['As the bell rang, Jamal shoved his books into his bag and sprinted toward the door without saying goodbye.|Why did Jamal most likely hurry?|He was in a rush to get somewhere.|He was angry at his books.|He wanted to stay longer.|He forgot where the door was.|sprinted without saying goodbye',
  'Rosa practiced her speech in front of the mirror every night for two weeks.|What does this tell you about Rosa?|She wanted to do well on her speech.|She did not care about her speech.|She liked mirrors more than people.|She had already given the speech.|practiced every night',
  'The farmer looked at the cloudless sky and the cracked ground and sighed.|What is the farmer worried about?|There has not been enough rain.|There is too much rain.|The crops grew too tall.|His tractor is broken.|cloudless sky and cracked ground',
  'When Priya’s little brother knocked over her block tower, she took a deep breath and said, “That’s okay. Let’s build it together.”|What kind of person is Priya?|patient|selfish|lazy|forgetful|took a deep breath and offered to build together',
  'The museum guard frowned and pointed to the sign that said DO NOT TOUCH.|What did the visitor probably do?|touched an exhibit|bought a ticket|asked for directions|took a nap|pointed to DO NOT TOUCH',
  'Max stared at the math problem, erased his work again, and tapped his pencil on the desk.|How is Max feeling?|frustrated|relaxed|sleepy|thrilled|erased again and tapped his pencil',
  'Grandma’s kitchen smelled of cinnamon, and a warm pie sat cooling on the counter.|What was Grandma doing?|baking|gardening|shopping|reading|smell of cinnamon and a warm pie',
  'The stadium lights came on, and fans in red jerseys filled the seats.|What is about to happen?|a game|a school day|a storm|a library visit|stadium lights and fans',
  'The town’s streets were empty, the shops had “Closed” signs, and the snow was two feet deep.|Why were the shops closed?|A big snowstorm kept people home.|It was a summer holiday.|Everyone was at the beach.|The stores sold out of snow.|two feet of snow',
  'Theo’s hands shook as he stepped onto the stage and looked at the huge audience.|How does Theo feel?|nervous|bored|angry|sleepy|hands shook',
  'After the colonists’ crops failed, many of them traded with the Powhatan for corn.|Why did the colonists trade for corn?|They needed food.|They wanted to sell corn in England.|They had too much food.|They wanted to plant flowers.|crops failed',
  'Iris kept checking the clock and tapping her foot as she waited for the bus.|How does Iris feel?|impatient|calm|sleepy|proud|checking the clock and tapping',
  'Noah came home with mud on his knees and a grass stain on his shirt, holding a trophy.|What did Noah probably do?|played and won a game outside|went to a birthday party|stayed inside reading|went swimming|mud, grass stain, trophy',
  'The cat crouched low, flicked its tail, and stared at the bird feeder.|What is the cat about to do?|pounce on a bird|take a nap|eat its food|run away scared|crouched and stared',
  'The water in the glass had turned to ice, and the glass had cracked.|What happened?|The water froze and expanded.|Someone poured hot water.|The glass was empty.|The ice melted.|turned to ice and cracked',
  'Ella tiptoed past her parents’ room, carrying her shoes in her hand.|Why did Ella carry her shoes?|to stay quiet|because they were too big|to show her parents|because it was raining|tiptoed'],
 ['Despite the rain, the volunteers kept filling sandbags long after dark, refusing to stop until the wall along the river was finished.|What can you infer about the volunteers?|They were determined to protect the town.|They enjoyed being wet.|They were paid by the hour.|They did not know it was raining.|refusing to stop',
  'Ms. Carter glanced at the empty seats, checked her watch, and finally began the meeting with only three people present.|What can you infer?|Fewer people came than she expected.|The meeting was very popular.|She was early for her own meeting.|The meeting was canceled.|empty seats and waited',
  'The old photographs showed the same street lined with horses and carts instead of cars.|What can you infer about the photographs?|They were taken long ago.|They were taken last week.|They show a different town.|They are paintings.|horses and carts',
  'Every time the coach praised another player, Diego crossed his arms and looked away.|How does Diego probably feel?|jealous|proud|grateful|relieved|crossed arms and looked away',
  'The hikers’ water bottles were empty, and they kept looking at the map and the sinking sun.|What is the hikers’ problem?|They may be lost and running out of time and water.|They are bored with the view.|They finished the hike early.|They have too much water.|empty bottles and sinking sun',
  'The scientist repeated the experiment five times, each time changing only the amount of water.|What can you infer about the scientist?|She was testing how water affects the results.|She was confused about what to do.|She was trying to finish quickly.|She did not trust her equipment at all.|changing only the amount of water',
  'When the new student sat alone at lunch, Ana picked up her tray and moved to his table.|What does this suggest about Ana?|She is kind and welcoming.|She did not like her friends.|She wanted his food.|She was told to move.|moved to his table',
  'The shelves of the store were bare, and a sign read “Back in stock next month.”|What can you infer?|The item was in high demand and sold out.|Nobody wanted the item.|The store is closing forever.|The item is free.|bare shelves',
  'Kwame’s grades rose steadily after he began meeting with a tutor twice a week.|What can you infer?|The tutoring helped him.|He stopped studying.|The tests got easier.|He changed schools.|grades rose after tutoring',
  'The letter’s paper was yellowed and fragile, and the ink had faded to brown.|What can you infer about the letter?|It is very old.|It was written yesterday.|It was written in pencil.|It was never opened.|yellowed and faded',
  'Though the team lost, the players smiled and hugged as they left the field.|What can you infer?|They were proud of how they played.|They were happy to lose.|They did not know the score.|They were angry at each other.|smiled and hugged',
  'The fox circled the chicken coop several nights in a row, testing the fence.|What is the fox likely trying to do?|find a way in to catch a chicken|protect the chickens|build a den|find water|testing the fence'],
 ['Her reply was polite but brief, and she did not look up from her book once during the conversation.|What can you infer about the character?|She is not interested in talking.|She is eager to become friends.|She is confused by the question.|She is excited to share her book.|brief reply, never looked up',
  'The mayor promised new parks in every speech, yet the city budget set aside no money for them.|What can you infer?|The mayor’s promise may not be kept.|The parks are already built.|The budget is too large.|The city does not need parks.|no money in the budget',
  'After reading the reviews, Jin returned the tablet the next day and asked for a refund.|What can you infer?|The reviews convinced him the tablet was a poor choice.|The tablet was a gift he loved.|He wanted to buy two more.|The store was closing.|returned after reading reviews',
  'The soldiers’ letters home grew shorter and less hopeful as the winter went on.|What can you infer?|Conditions were getting harder for the soldiers.|The soldiers were going home soon.|They had run out of ink.|The war had ended.|shorter, less hopeful letters',
  'Though he claimed he was not nervous, Theo rehearsed his lines in the hallway until the curtain rose.|What can you infer?|Theo was more nervous than he admitted.|Theo did not know his lines at all.|Theo had no part in the play.|Theo was bored.|claimed not nervous but rehearsed',
  'The company’s ads showed happy families, but the small print listed several health warnings.|What can you infer?|The ads may not tell the whole story.|The product is completely safe.|The company has no customers.|Families made the ads.|small print warnings',
  'The town had once been full of factory workers; now the factory windows were boarded up and many houses were for sale.|What can you infer?|The town lost jobs when the factory closed.|The town is growing quickly.|The factory just opened.|Everyone moved into the factory.|boarded windows, houses for sale',
  'Whenever someone mentioned the old lighthouse, Grandpa changed the subject.|What can you infer?|Something about the lighthouse is hard for Grandpa to talk about.|Grandpa never heard of the lighthouse.|Grandpa built the lighthouse last year.|Grandpa loves talking about it.|changed the subject',
  'The river’s fish had disappeared the same year the new factory began draining water into it.|What can you infer?|The factory’s water may have harmed the fish.|The fish moved to the factory.|The river became cleaner.|Fish do not live in rivers.|same year as the factory',
  'Despite winning the award, Maya thanked her teammates first and said she could not have done it alone.|What can you infer about Maya?|She is humble and values her team.|She is arrogant.|She did not want the award.|She did all the work alone.|thanked teammates first',
  'The explorer’s journal entries became shaky and hard to read as the food supply ran out.|What can you infer?|The explorer was growing weak.|The explorer found more food.|The journal got wet.|The explorer was writing faster for fun.|shaky writing as food ran out',
  'The crowd fell silent when the referee raised the yellow card.|What can you infer?|The crowd was waiting to see the consequence of a foul.|The game had ended.|The crowd left the stadium.|The referee was cheering.|fell silent at the card']];

// character traits: action sentence (NAME)|trait|wrong traits
EB.traits=['NAME shared {poss} lunch with a classmate who forgot one.|generous|selfish,lazy,shy','NAME told the teacher {sub} broke the vase, even though no one saw.|honest|sneaky,careless,rude',
 'NAME kept practicing the hard song until {sub} could play it perfectly.|determined|lazy,impatient,silly','NAME jumped into the cold lake to save a puppy.|brave|timid,careless,bored',
 'NAME always says please and thank you.|polite|rude,bossy,grumpy','NAME helped an older neighbor carry her groceries.|helpful|selfish,lazy,jealous',
 'NAME hid behind {poss} mom when he met new people.|shy|bold,rude,bossy','NAME told everyone what to do and never listened to ideas.|bossy|kind,patient,shy',
 'NAME waited calmly in the long line without complaining.|patient|impatient,rude,nervous','NAME forgot {poss} homework, {poss} lunch, and {poss} coat all in one day.|forgetful|organized,careful,brave',
 'NAME made everyone laugh with silly jokes at lunch.|funny|serious,mean,shy','NAME asked question after question about how rockets work.|curious|bored,lazy,rude',
 'NAME was upset when {poss} friend got a new bike and {sub} did not.|jealous|proud,generous,calm','NAME left {poss} toys all over the floor and never cleaned up.|messy|tidy,helpful,careful',
 'NAME checked {poss} work three times before turning it in.|careful|careless,lazy,silly','NAME cheered for the other team when they played well.|kind|jealous,mean,bored',
 'NAME finished the long project even when it got boring.|hardworking|lazy,careless,rude','NAME took the last cookie without asking anyone else.|selfish|generous,polite,kind',
 'NAME sat with the new student who was eating alone.|friendly|unkind,shy,bossy','NAME made a plan, labeled {poss} folders, and kept a neat planner.|organized|messy,forgetful,lazy'];
// themes: story|theme
EB.themes=['A slow turtle kept going and beat a fast rabbit who stopped to nap.|Slow and steady wins the race.','A boy cried “Wolf!” as a joke so many times that no one believed him when a real wolf came.|If you lie, people may not believe you even when you tell the truth.',
 'A tiny mouse freed a lion caught in a net by chewing the ropes.|Even small friends can be a big help.','An ant worked all summer storing food while a grasshopper played. In winter, the grasshopper was hungry.|It is wise to prepare for the future.',
 'Two friends argued over a toy until it broke. Then neither could play with it.|Sharing is better than fighting.','A girl was afraid to try out for the team, but she practiced and made it.|Hard work can help you overcome fears.',
 'A dog saw its reflection holding a bone in the water, snapped at it, and dropped its own bone.|Being greedy can make you lose what you have.','A new student was teased for being different, but her classmates learned her talent for drawing made the class mural great.|Everyone has something special to offer.',
 'A boy kept his friend’s secret even when others begged him to tell.|A true friend can be trusted.','A crow dropped pebbles into a pitcher until the water rose high enough to drink.|Thinking carefully can solve problems.',
 'A king wished everything he touched turned to gold, then could not eat or hug his daughter.|Some things are worth more than riches.','Two teams who always argued had to work together to save their town’s park, and they became friends.|Working together can bring people closer.'];

// conflict types (grades 5–8): sentence|type
EB.conflict=['Maya and her brother argued over who would get the last seat on the bus.|character vs. character','The hikers struggled through a blizzard to reach the cabin.|character vs. nature',
 'Theo could not decide whether to tell the truth and risk losing his friend.|character vs. self','The villagers fought against an unfair law that took their land.|character vs. society',
 'A sailor battled huge waves to keep his boat from sinking.|character vs. nature','Priya worried that she was not good enough to join the orchestra.|character vs. self',
 'The two chess champions faced off for the title.|character vs. character','Students protested a rule that banned them from the town’s library.|character vs. society',
 'A wildfire forced the family to flee their home.|character vs. nature','Jamal struggled with his fear of heights before the climb.|character vs. self',
 'The detective tried to outsmart the clever thief.|character vs. character','A girl refused to follow a custom that said girls could not attend school.|character vs. society'];

// text features: feature|what you find there
EB.feat=['glossary|the meaning of an important word from the book','index|the page where a topic is mentioned','table of contents|the page where a chapter begins',
 'caption|an explanation of a picture or photo','heading|what a section is mostly about','bold print|an important word to notice','diagram|a labeled drawing that shows parts',
 'timeline|events shown in time order','map|where places are located','chart|information organized in rows and columns','title|what the whole book or article is about','sidebar|extra facts in a box beside the main text'];
EB.featTopics=[['volcanoes','magma','eruptions'],['sharks','gills','teeth'],['the solar system','orbit','Mars'],['Virginia history','colony','Jamestown'],['plants','photosynthesis','roots'],
 ['weather','humidity','hurricanes'],['the human body','skeleton','the heart'],['rocks','sediment','fossils'],['oceans','currents','coral reefs'],['insects','thorax','ants']];

// plot stages for a story: exposition|rising|climax|falling|resolution
EB.plot=['Mia lived on a farm and loved her old horse, Pepper.|One night, a storm blew the barn door open and Pepper ran away.|Mia searched the woods and finally found Pepper stuck in a muddy creek.|She calmed Pepper and led her carefully out of the mud.|Back home, Mia fixed the barn door so Pepper would stay safe.',
 'Leo the robot worked in a busy bakery.|The ovens started to overheat the morning of the big festival.|Leo rewired the ovens just seconds before they would have burned the cakes.|The bakers finished the cakes in time.|The town cheered, and Leo became the bakery’s hero.',
 'Sam was the smallest player on the basketball team.|He practiced every day, but the coach rarely let him play.|In the final game, Sam was sent in and made the winning shot at the buzzer.|His teammates lifted him onto their shoulders.|Sam earned a starting spot for the next season.',
 'A young owl named Pip was afraid of the dark.|Pip’s family planned a night flight to a new forest, and Pip had to go.|Halfway there, Pip got separated and had to fly alone through the darkness.|Pip followed the moonlight and found the family’s hoots.|From then on, Pip loved flying at night.',
 'Ana moved to a new town where she knew no one.|At school, she ate lunch alone and felt invisible.|At the science fair, a boy asked for help when his volcano would not erupt, and Ana fixed it.|They laughed and cleaned up the mess together.|Ana and the boy became best friends.'];

// genres: clue|genre
EB.genre=['A story with talking animals that teaches a lesson at the end|fable','A story that begins “Once upon a time” with a princess, magic, and a happy ending|fairy tale',
 'A story about a cowboy who lassoed a tornado and dug the Grand Canyon with his boot|tall tale','A true story of someone’s life written by another person|biography',
 'A true story of someone’s life written by that person|autobiography','A story that could really happen, about a girl who learns to ride a bike|realistic fiction',
 'A story set in the future with robots and space travel|science fiction','A story with dragons, wizards, and magic spells|fantasy','An ancient story that explains why the seasons change, with gods and goddesses|myth',
 'Writing in lines and stanzas that may rhyme|poetry','Text with facts, headings, and diagrams about sharks|informational text','A story set during the American Revolution with made-up characters|historical fiction',
 'A story written as a script with characters’ lines and stage directions|drama'];

// poems: lines (/) | rhyme scheme
EB.poems=['The sun climbs up the morning sky,/The birds begin to sing and fly,/The flowers open, one by one,/To drink the light of the rising sun.|AABB',
 'My cat sleeps on the windowsill,/She twitches when she dreams,/She never moves, she lies so still,/Except to chase moonbeams.|ABAB',
 'The wind is loud tonight,/It rattles every door,/The trees bend left and right,/And leaves fall to the floor.|ABAB',
 'I found a shell upon the shore,/I held it to my ear,/I heard the ocean’s gentle roar,/As if the sea were near.|ABAB',
 'The snow came down in silent flakes,/It covered fields and frozen lakes,/The children ran outside to play,/And built a snowman by the way.|AABB',
 'A frog sat on a lily pad,/And croaked a happy tune,/He was the finest frog I had,/He sang beneath the moon.|ABAB',
 'Autumn leaves of red and gold,/Drift down as days turn cold,/They crunch beneath my feet,/A crispy autumn treat.|AABB',
 'The river runs from hill to sea,/It hums a song for you and me,/It never stops, it never sleeps,/It carries secrets dark and deep.|AABB'];

// analogies (grades 7–8): a|b|c|answer|wrongs|relationship
EB.analog=['hot|cold|tall|short|high,big,warm|antonyms','puppy|dog|kitten|cat|mouse,milk,purr|young animal to adult','pen|write|knife|cut|fork,sharp,kitchen|tool to its use',
 'finger|hand|toe|foot|nail,shoe,leg|part to whole','teacher|school|doctor|hospital|nurse,medicine,patient|worker to workplace','happy|joyful|sad|gloomy|angry,glad,smile|synonyms',
 'bird|nest|bee|hive|honey,flower,buzz|animal to home','rain|flood|fire|ash|water,smoke alarm,cold|cause to effect','author|book|composer|symphony|piano,singer,stage|creator to creation',
 'wheel|car|page|book|paper,read,library|part to whole','hungry|eat|tired|sleep|yawn,bed,awake|need to action','seed|tree|egg|bird|shell,nest,yolk|beginning to result',
 'scissors|cut|broom|sweep|dust,handle,floor|tool to its use','brave|cowardly|generous|selfish|kind,giving,rich|antonyms','chef|kitchen|pilot|cockpit|plane,sky,captain|worker to workplace',
 'gill|fish|lung|human|air,breathe,whale|body part to animal','minute|hour|day|week|night,sun,clock|smaller unit to larger unit','freeze|ice|boil|steam|water,cold,pot|process to result'];

// claim & evidence: claim|support|irrelevant|opinion|weak
EB.claims=['Schools should start later in the morning.|Studies show teens who start school after 8:30 get more sleep and earn better grades.|Many schools have yellow buses.|I think mornings are annoying.|Some students like breakfast.',
 'Recycling helps the environment.|Recycling one aluminum can saves enough energy to run a TV for three hours.|Cans come in many colors.|Recycling is the coolest thing ever.|My neighbor has a blue bin.',
 'Students should have recess every day.|Research shows that short breaks help students focus better in class afterward.|Playgrounds often have slides.|Recess is my favorite time.|Some schools have big fields.',
 'Reading every day improves vocabulary.|Students who read 20 minutes a day see about 1.8 million words a year.|Libraries are usually quiet.|Reading is more fun than sports.|Books can be heavy.',
 'Our town needs more bike lanes.|Last year, 14 cyclists were injured on roads without bike lanes.|Bikes come in many sizes.|Biking is awesome.|My uncle owns a red bike.',
 'Wearing helmets keeps bike riders safer.|Helmets reduce the risk of serious head injury by about 70 percent.|Helmets come in many colors.|Helmets look cool.|Some people ride to work.',
 'Planting trees helps cities stay cooler.|Shaded streets can be up to 20 degrees cooler than unshaded ones.|Oak trees grow acorns.|Trees are beautiful.|Parks have benches.',
 'Students should learn to code.|Many of the fastest-growing jobs require computer programming skills.|Computers have keyboards.|Coding is the best subject.|Some computers are laptops.'];

// tone / mood: passage|tone
EB.tone=['The abandoned house creaked in the wind, and a single light flickered in the attic window.|eerie','Balloons bobbed everywhere, music played, and everyone laughed as the cake arrived.|joyful',
 'The rain tapped softly on the roof as the cat curled up beside the warm fire.|peaceful','How dare they cancel the game after we practiced all month!|angry',
 'She stared at the empty chair where her grandfather used to sit and wiped a tear away.|sad','Hurry! The train leaves in two minutes, and we still can’t find the tickets!|tense',
 'Oh, wonderful. Another rainy Saturday stuck inside doing chores.|sarcastic','Every great scientist once failed. Keep trying, and you will discover something amazing.|encouraging',
 'The waves crashed against the rocks as the tiny boat disappeared into the dark storm.|threatening','Grandma’s kitchen smelled of cinnamon, and her stories made us laugh until our sides hurt.|warm'];

// literary devices (grade 8): passage|device
EB.device=['As Mia left the house, she ignored the dark clouds gathering in the distance.|foreshadowing','The fire station burned down.|irony','Years ago, when Grandpa was a boy, he had lived in this very house, he remembered.|flashback',
 'The white dove in the story stood for peace.|symbolism','The smell of fresh bread and the sound of crackling logs filled the cozy cabin.|imagery','Slippery snakes slithered silently.|alliteration',
 'The bees buzzed and the brook babbled.|onomatopoeia','Before the trip, the captain mentioned the ship had never been tested in rough seas.|foreshadowing',
 'The broken clock on the wall stood for the time the family had lost.|symbolism'];

// firsthand / secondhand accounts
EB.accounts=['I stood on the dock and watched the ships sail into the harbor.|firsthand','Historians believe the ships arrived in the spring of 1607.|secondhand','My heart pounded as I crossed the finish line.|firsthand',
 'According to the newspaper, the race was won by a local runner.|secondhand','I saw the volcano erupt from our hotel balcony; the sky turned orange.|firsthand','Scientists report that the volcano erupted at dawn.|secondhand',
 'We huddled in the basement as the tornado roared overhead.|firsthand','The encyclopedia says the tornado had winds of 150 miles per hour.|secondhand','I shook the president’s hand when he visited our school.|firsthand',
 'The textbook explains that the president visited many schools that year.|secondhand','Our family planted the first seeds in the garden this morning.|firsthand','Records show that the farm was started in 1850.|secondhand'];

// multiple-meaning words: word|sentence|answer meaning|other meaning
EB.multi=['bat|Maya swung the bat and hit the ball.|a wooden stick used in baseball|a flying animal','bat|A bat flew out of the cave at night.|a flying animal|a wooden stick used in baseball',
 'bark|The dog’s bark woke the baby.|the sound a dog makes|the outside of a tree','bark|The tree’s bark was rough.|the outside of a tree|the sound a dog makes',
 'park|Please park the car in the garage.|to leave a car in a place|a place with grass and playgrounds','park|We had a picnic in the park.|a place with grass and playgrounds|to leave a car in a place',
 'ring|She wore a gold ring on her finger.|jewelry worn on a finger|to make a bell sound','ring|Did you hear the phone ring?|to make a bell sound|jewelry worn on a finger',
 'fair|It is not fair that he got two turns.|just and equal|a carnival with rides','fair|We rode the Ferris wheel at the fair.|a carnival with rides|just and equal',
 'light|This box is light enough to carry.|not heavy|brightness from the sun or a lamp','light|Turn on the light, please.|brightness from the sun or a lamp|not heavy',
 'wave|The surfer rode a huge wave.|moving water in the ocean|to move your hand hello','wave|Wave goodbye to Grandma.|to move your hand hello|moving water in the ocean',
 'rock|Rock the baby gently.|to move back and forth|a hard stone','rock|I tripped over a rock.|a hard stone|to move back and forth',
 'trunk|The elephant lifted its trunk.|an elephant’s long nose|the back storage space of a car','trunk|Put the suitcases in the trunk.|the back storage space of a car|an elephant’s long nose',
 'pitcher|The pitcher threw a fastball.|the baseball player who throws to the batter|a container for pouring','pitcher|Pour the lemonade from the pitcher.|a container for pouring|the baseball player who throws to the batter'];

// phonics (grades 1–3)
EB.families={at:['cat','hat','bat','mat','sat','rat'],an:['can','fan','man','pan','ran','van'],ig:['big','dig','pig','wig','fig','jig'],op:['hop','mop','top','pop','stop','shop'],
 ug:['bug','hug','mug','rug','jug','dug'],et:['wet','pet','net','jet','get','vet'],ake:['cake','lake','make','rake','bake','snake'],ight:['light','night','right','bright','might','sight'],
 ell:['bell','fell','sell','well','shell','tell'],ing:['king','ring','sing','wing','thing','swing'],ock:['sock','rock','lock','clock','block','dock'],ump:['jump','bump','pump','dump','lump','stump']};
EB.syll=['cat|1','dog|1','jump|1','tree|1','fish|1','sun|1','school|1','apple|2','tiger|2','rabbit|2','pencil|2','window|2','garden|2','basket|2','happy|2','monkey|2','water|2','purple|2',
 'butterfly|3','elephant|3','banana|3','dinosaur|3','computer|3','tomato|3','kangaroo|3','umbrella|3','octopus|3','alligator|4','watermelon|4','caterpillar|4','helicopter|4','macaroni|4'];
EB.onset={sh:['ship','shoe','shell','sheep','shop'],ch:['chair','cheese','chick','chin','chop'],th:['thumb','think','thin','three','thorn'],wh:['whale','wheel','whisk','whip','white'],
 bl:['block','blue','blow','blink','blanket'],st:['star','stop','stick','step','stamp'],tr:['tree','truck','train','trip','tray'],fr:['frog','fruit','free','fry','fresh'],
 gr:['grass','grape','green','grin','grow'],cl:['clap','clock','cloud','clam','clip'],sp:['spoon','spin','spot','spider','spill'],sn:['snake','snow','snail','sniff','snack']};
EB.vowels={'long a':['rain','play','cake','snail','tray','gate'],'long e':['feet','tree','leaf','seal','bee','team'],'long i':['kite','bike','night','pie','light','five'],
 'long o':['boat','road','home','snow','toe','rope'],'long u':['cube','mule','flute','tube','June','cute'],'short a':['cat','bag','hat','map','van','jam'],'short e':['bed','pet','hen','web','leg','ten'],
 'short i':['pig','sit','fish','lip','pin','milk'],'short o':['dog','hot','fox','mop','pot','sock'],'short u':['sun','cup','bug','rug','duck','bus']};
EB.rctrl={ar:['car','star','farm','park','jar'],or:['fork','corn','horse','storm','short'],er:['her','fern','tiger','sister','perch'],ir:['bird','girl','shirt','first','dirt'],ur:['turn','burn','nurse','purse','fur']};
EB.compound=['sun|flower|sunflower','rain|bow|rainbow','cup|cake|cupcake','butter|fly|butterfly','foot|ball|football','snow|man|snowman','star|fish|starfish','back|pack|backpack',
 'gold|fish|goldfish','tooth|brush|toothbrush','bed|room|bedroom','air|plane|airplane','pop|corn|popcorn','fire|truck|firetruck','sand|box|sandbox','hand|shake|handshake'];
EB.abc=['apple','ball','cat','dog','egg','fish','goat','hat','igloo','jam','kite','lamp','moon','nest','owl','pig','queen','rose','sun','tree','up','van','web','yarn','zoo',
 'bear','bird','boat','cake','cow','cup','desk','door','duck','farm','fox','game','girl','horse','house','lake','leaf','map','milk','nut','pan','park','rain','ring','sand','seed','sock','tent','toy','wagon','wind'];

// WRITING
// sentence building: who|did|what|where (subject must stay first)
EB.sb=[
 ['The dog|ran|to the park','My sister|ate|an apple','The bird|sang|a song','We|played|in the snow','The cat|sat|on the mat','Dad|made|pancakes','I|saw|a big frog',
  'The baby|drank|her milk','My friend|rode|his bike','The kids|jumped|in the pool','Mom|read|me a book','The fish|swam|in the tank','A bee|landed|on a flower','The sun|shines|in the sky'],
 ['The hungry bear|searched|for honey in the forest','Our class|planted|tomatoes in the garden','My grandmother|knitted|a warm scarf','The students|visited|the science museum',
  'A strong wind|knocked|over the trash cans','The team|celebrated|after the big game','Dad|fixed|the squeaky door','The explorers|crossed|the wide river','My brother|built|a fort with blankets',
  'The farmer|harvested|corn in the fall','A small turtle|crawled|across the road','Our teacher|explained|the new rules'],
 ['The curious scientist|examined|the strange rock under a microscope','During the storm, the ship|tossed|on the enormous waves','The colonists|traded|tools with the Powhatan',
  'After practice, the exhausted players|rested|on the bench','The museum guide|described|the ancient pottery','A flock of geese|flew|south for the winter','The volunteers|cleaned|the littered beach',
  'Our principal|announced|the winners of the contest','The determined climber|reached|the top of the mountain','The mayor|opened|the new library downtown'],
 ['Although it was raining, the runners|finished|the marathon','The delegates|debated|the new law for several hours','Because the bridge was closed, the commuters|took|a longer route',
  'The archaeologists|uncovered|pottery from an ancient village','Despite the noise, the student|concentrated|on her essay','The committee|approved|the plan for a community garden',
  'When the alarm sounded, the workers|evacuated|the building calmly','The author|revised|her novel three times before publishing it','The engineers|designed|a bridge that could withstand earthquakes']];

// paragraphs for ordering: topic|s1|s2|s3|conclusion (s1–s3 in time order)
EB.para=[
 'Making a sandwich is easy.|First, put two slices of bread on a plate.|Next, spread peanut butter on one slice.|Then, put the other slice on top.|Now your sandwich is ready to eat!',
 'Planting a seed takes just a few steps.|First, fill a cup with soil.|Next, push a seed into the soil.|Then, water it and set it in the sun.|Soon, a tiny sprout will appear.',
 'Brushing your teeth keeps them clean.|First, put toothpaste on your toothbrush.|Next, brush every tooth for two minutes.|Then, rinse your mouth with water.|Your smile will be sparkling clean!',
 'Getting ready for school is a busy routine.|First, I wake up and get dressed.|Next, I eat breakfast.|Then, I pack my backpack and catch the bus.|Now I am ready to learn!',
 'Building a snowman is winter fun.|First, roll a big snowball for the bottom.|Next, roll a smaller ball for the middle.|Then, add a small head with a carrot nose.|Our snowman is finished!',
 'Washing a dog can be messy.|First, fill the tub with warm water.|Next, scrub the dog with dog shampoo.|Then, rinse off all the soap.|Finally, dry the dog with a big towel.',
 'Making lemonade is a refreshing treat.|First, squeeze the juice from four lemons.|Next, stir the juice into a pitcher of water.|Then, add sugar and ice.|Pour a glass and enjoy!',
 'Caring for a goldfish is simple.|First, feed it a small pinch of food each day.|Next, check that the water is clean.|Then, change some of the water every week.|Your goldfish will stay healthy.',
 'Our class trip to the zoo was exciting.|First, we rode the bus to the zoo.|Next, we watched the seals splash in their pool.|Then, we ate lunch near the giraffes.|It was a day we will never forget.',
 'Making a paper airplane is fun.|First, fold a sheet of paper in half the long way.|Next, fold the top corners down to the center.|Then, fold the sides down to make wings.|Now it is ready to fly!',
 'Baking cookies takes patience.|First, mix the butter, sugar, and eggs.|Next, stir in the flour and chocolate chips.|Then, bake the dough for ten minutes.|Let them cool, and then enjoy!',
 'Setting up a tent is easier with a plan.|First, lay the tent flat on the ground.|Next, slide the poles through the loops.|Then, stake down each corner.|Now the tent is ready for camping.'];
EB.argue=['Students should have a longer recess.|First, exercise helps kids stay healthy.|In addition, breaks help students focus in class.|Finally, playing together builds friendships.|For these reasons, our school should lengthen recess.',
 'Our town should build a community garden.|To begin with, a garden would give families fresh vegetables.|Also, it would be a place for neighbors to meet.|Most importantly, students could learn science outdoors.|A community garden would make our town healthier and closer.',
 'Every student should learn to swim.|First of all, swimming is an important safety skill.|Second, it is great exercise for the whole body.|Last, it opens up fun activities like boating and snorkeling.|Clearly, swimming lessons are worth it for every student.',
 'Schools should plant more trees on their grounds.|For one thing, trees give shade on hot days.|In addition, they clean the air.|Moreover, they make the campus more beautiful.|In conclusion, more trees would benefit every school.',
 'Libraries are still important today.|First, they give free access to books and computers.|Next, they offer programs for kids and adults.|Finally, they are safe, quiet places to study.|Therefore, communities should keep supporting libraries.',
 'Students should help choose school lunch menus.|To start, students know which foods they will actually eat.|Also, less food would be thrown away.|Finally, students would learn about healthy choices.|For these reasons, students deserve a voice in lunch planning.'];

// subject–verb: noun(sing)|noun(plural)|verb(base)|verb(s)|rest
EB.sv=['dog|dogs|bark|barks|at the mail carrier','bird|birds|sing|sings|in the morning','girl|girls|run|runs|to the bus','cat|cats|sleep|sleeps|on the couch','boy|boys|play|plays|soccer after school',
 'baby|babies|cry|cries|when hungry','teacher|teachers|read|reads|to the class','horse|horses|eat|eats|hay','frog|frogs|jump|jumps|into the pond','student|students|write|writes|in a journal',
 'farmer|farmers|grow|grows|corn','chef|chefs|cook|cooks|dinner','bee|bees|buzz|buzzes|near the flowers','player|players|kick|kicks|the ball','rabbit|rabbits|hop|hops|across the yard',
 'kid|kids|watch|watches|the parade','fox|foxes|hide|hides|in the woods','bus|buses|stop|stops|at the corner'];
// irregular verbs: base|past|wrong1|wrong2
EB.irr=['go|went|goed|gone','see|saw|seed|seen','eat|ate|eated|eaten','run|ran|runned|runs','write|wrote|writed|written','take|took|taked|taken','sing|sang|singed|sung',
 'swim|swam|swimmed|swum','bring|brought|bringed|brung','think|thought|thinked|thunk','catch|caught|catched|catches','teach|taught|teached|teaches','buy|bought|buyed|buys',
 'fly|flew|flied|flown','draw|drew|drawed|drawn','grow|grew|growed|grown','know|knew|knowed|known','throw|threw|throwed|thrown','begin|began|beginned|begun','drink|drank|drinked|drunk',
 'break|broke|breaked|broken','choose|chose|choosed|chosen','freeze|froze|freezed|frozen','ride|rode|rided|ridden','give|gave|gived|given','tell|told|telled|tells','sleep|slept|sleeped|sleeps',
 'feel|felt|feeled|feels','leave|left|leaved|leaves','build|built|builded|builds','find|found|finded|finds','hold|held|holded|holds','make|made|maked|makes','stand|stood|standed|stands','speak|spoke|speaked|spoken'];
EB.irrObj={go:'to the store',see:'a rainbow',eat:'a big salad',run:'around the track',write:'a letter',take:'a photo',sing:'a song',swim:'across the pool',bring:'cookies',think:'about the puzzle',
 catch:'the ball',teach:'the class',buy:'new shoes',fly:'a kite',draw:'a map',grow:'sunflowers',know:'the answer',throw:'the ball',begin:'the test',drink:'some water',break:'a plate',choose:'a book',
 freeze:'the juice',ride:'a horse',give:'me a gift',tell:'a story',sleep:'late',feel:'happy',leave:'early',build:'a birdhouse',find:'a shell',hold:'the baby',make:'a card',stand:'in line',speak:'to the class'};
// plurals: singular|plural|wrong1|wrong2
EB.plural=['box|boxes|boxs|boxies','dish|dishes|dishs|dishies','bus|buses|buss|busies','fox|foxes|foxs|foxen','baby|babies|babys|babyes','city|cities|citys|cityes','puppy|puppies|puppys|puppyes',
 'leaf|leaves|leafs|leafes','knife|knives|knifes|knifs','wolf|wolves|wolfs|wolfes','child|children|childs|childrens','mouse|mice|mouses|mices','foot|feet|foots|feets','tooth|teeth|tooths|teeths',
 'man|men|mans|mens','woman|women|womans|womens','goose|geese|gooses|geeses','sheep|sheep|sheeps|sheepes','fish|fish|fishs|fishies','deer|deer|deers|deeres','cat|cats|cates|caties',
 'lunch|lunches|lunchs|lunchies','class|classes|classs|classies','toy|toys|toies|toyes','key|keys|kies|keyes','half|halves|halfs|halfes','person|people|persons|peoples','ox|oxen|oxes|oxs'];
// conjunction pairs: s1|s2|conj
EB.conj=['It was raining|we stayed inside|so','I wanted to play outside|it was too cold|but','Maya likes apples|she likes pears too|and','We can go to the park|we can go to the pool|or',
 'Ben was hungry|he ate a sandwich|so','The test was hard|Nia still got an A|but','The dog barked|the cat ran away|and','Do you want milk|would you like juice|or',
 'Sam studied hard|he passed the test|so','The store was open|it had no bread|but','The bell rang|the students went to lunch|and','You can walk|you can ride the bus|or',
 'The road was icy|Dad drove slowly|so','I like soccer|my brother likes baseball|but','Priya sang|Omar played the piano|and','Should we paint the fence white|should we paint it blue|or',
 'The baby was tired|she took a nap|so','The movie was long|it was very funny|but'];
EB.because=['We stayed inside|it was raining','Ben ate a sandwich|he was hungry','The plant died|no one watered it','Maya wore a coat|it was cold outside','The class cheered|they won the contest',
 'Dad drove slowly|the road was icy','The kids laughed|the clown was funny','I brought an umbrella|the forecast called for rain','The store closed early|a storm was coming','Nia got a medal|she won the race'];
// complete sentences for fragment/run-on items: subject|predicate
EB.cs=['The tall girl|kicked the ball into the net','My little brother|spilled his juice on the floor','The old oak tree|fell during the storm','Our class|wrote letters to the mayor',
 'The hungry puppy|chewed my shoe','A bright rainbow|appeared after the rain','The museum|opened a new dinosaur exhibit','Grandpa|tells stories about his childhood',
 'The students|planted flowers by the fence','The pilot|landed the plane safely','The frogs|croaked all night long','Every morning, the baker|makes fresh bread','The firefighters|rescued the cat from the tree',
 'A loud crash|woke everyone up','The river|flooded the low fields','My best friend|moved to Richmond'];
// capitalization: template pieces
EB.days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
EB.months=['January','February','March','April','May','June','July','August','September','October','November','December'];
EB.places=['Lake Anna|lake','Shenandoah National Park|national park','the James River|river','Busch Gardens|amusement park','the Blue Ridge Mountains|mountains','Colonial Williamsburg|town','the Science Museum of Virginia|museum','Mount Vernon|home'];
EB.cities=['Richmond','Norfolk','Roanoke','Blacksburg','Alexandria','Charlottesville','Virginia Beach','Lynchburg'];
// commas in series: items
EB.series=[['apples','grapes','crackers'],['pencils','erasers','glue'],['red','blue','yellow'],['a hat','a scarf','mittens'],['dogs','cats','hamsters'],['soccer','tennis','swimming'],
 ['milk','eggs','bread'],['a map','a compass','a flashlight'],['Maya','Omar','Lily'],['the park','the library','the pool']];
EB.seriesFrame=['NAME packed X for the trip.','We bought X at the store.','The art box had X.','NAME’s favorite things are X.','For the hike, bring X.'];
// precise words: sentence with ___|vague|precise|other precise (wrong fit)
EB.precise=['“Shh,” Maya ___, “the baby is sleeping.”|said|whispered|shouted,giggled','The hungry lion ___ its food in three bites.|ate|gobbled|nibbled,sipped',
 'The tired hikers ___ up the steep hill.|went|trudged|skipped,raced','“Help! The boat is sinking!” Ben ___.|said|screamed|murmured,mumbled','The mouse ___ across the floor and into its hole.|went|scurried|stomped,strolled',
 'The campfire was ___ and kept us toasty.|nice|warm|icy,soggy','The elephant was ___.|big|enormous|tiny,narrow','We ___ at the fireworks with open mouths.|looked|gazed|glanced,peeked',
 'The baby bird ___ the tiny seed.|ate|pecked|gulped,devoured','After winning, the team ___ around the field.|went|danced|crept,tiptoed','The sky was ___ with stars.|good|sparkling|muddy,dull',
 'The old door ___ as it opened.|made a sound|creaked|whistled,giggled','The pizza was ___.|good|delicious|bitter,stale','Theo ___ at the funny cartoon.|laughed|chuckled|sobbed,scowled',
 'The angry bull ___ toward the fence.|went|charged|tiptoed,wandered','Nia ___ her name on the card.|put|signed|erased,hid'];
// compose prompts: prompt|word bank (comma list)
EB.compose=[
 ['Write about your favorite animal.|furry,fast,eats,likes,big,cute','Write about what you do at recess.|run,play,friends,swing,slide,fun','Write about a rainy day.|rain,puddle,boots,umbrella,wet,splash',
  'Write about your favorite food.|yummy,eat,sweet,hot,likes,lunch','Write about a day at the park.|slide,swing,sun,friends,play,grass','Write about a pet you would like.|dog,cat,feed,walk,soft,play',
  'Write about the snow.|cold,snowman,sled,white,mittens,fun','Write about your family.|mom,dad,love,help,play,home','Write about a bug you saw.|tiny,legs,crawl,wings,green,ant',
  'Write about the beach.|sand,waves,shells,swim,sun,hot'],
 ['Tell how to make your favorite snack.|first,next,then,finally,bowl,mix','Describe your favorite place to read.|quiet,cozy,chair,window,books,light','Write about a time you helped someone.|helped,because,felt,friend,carry,thank',
  'Explain why you like your favorite season.|because,warm,leaves,snow,favorite,outside','Tell about an exciting trip.|first,then,saw,visited,exciting,finally','Describe a storm.|thunder,lightning,loud,dark,rain,wind',
  'Write about a new skill you learned.|practice,first,hard,then,finally,proud','Tell why your town is a good place to live.|because,park,library,friendly,also,neighbors','Describe an animal in the Chesapeake Bay.|crab,shell,water,claws,swim,bay',
  'Write about your best day of school.|first,then,teacher,friends,learned,finally'],
 ['Should students have homework on weekends? Give your opinion and reasons.|because,also,however,believe,first,finally','Describe a place in Virginia you would like to visit and why.|mountains,history,because,visit,explore,also',
  'Explain how to care for a plant.|first,water,sunlight,next,soil,finally','Write about a character who solves a problem.|problem,decided,first,then,finally,solved','Should your school have a garden? Explain your opinion.|because,students,learn,also,believe,vegetables',
  'Describe what makes a good friend.|trust,kind,because,listen,also,example','Explain how recycling helps the Earth.|reduce,reuse,recycle,because,resources,also','Tell about a time you did something brave.|nervous,decided,first,then,finally,proud',
  'Would you rather explore space or the ocean? Explain why.|explore,because,discover,also,however,prefer','Explain why sleep is important for students.|rest,brain,because,focus,also,healthy'],
 ['Should schools require students to learn a second language? Take a position and support it.|believe,because,evidence,furthermore,however,conclusion','Explain how technology has changed the way people communicate.|technology,instantly,however,furthermore,example,communicate',
  'Argue whether cell phones should be allowed in middle school classrooms.|claim,because,evidence,although,furthermore,therefore','Describe a person who has influenced you and explain how.|influenced,because,example,furthermore,taught,admire',
  'Should communities build more parks or more parking lots? Defend your choice.|claim,because,health,however,furthermore,therefore','Explain the causes and effects of pollution in the Chesapeake Bay.|runoff,causes,effects,therefore,furthermore,habitat',
  'Argue whether students should have a say in school rules.|believe,because,responsibility,however,evidence,therefore','Explain why it is important to learn history.|past,because,mistakes,furthermore,example,understand',
  'Should the school day start later? Take a position and support it with reasons.|claim,because,sleep,evidence,however,therefore','Describe a challenge you overcame and what you learned.|challenge,however,determined,eventually,learned,because']];
EB.transitions=['first','next','then','finally','also','because','however','last','after','before','second','later','furthermore','therefore','moreover','although','in addition','for example','as a result','in conclusion','to begin'];

// lie/lay, sit/set (grade 6): sentence|answer|wrong
EB.lielay=['Please ___ the book on the table.|lay|lie','I need to ___ down and rest.|lie|lay','Yesterday the dog ___ in the sun for hours.|lay|laid','She ___ the baby in the crib an hour ago.|laid|lay',
 'Don’t let the clothes ___ on the floor.|lie|lay','The hens ___ eggs every morning.|lay|lie','Please ___ in the front row.|sit|set','___ the vase on the shelf carefully.|Set|Sit',
 'The cat likes to ___ on the windowsill.|sit|set','He ___ the groceries on the counter.|set|sat','We ___ on the bench and waited.|sat|set','Will you ___ the table for dinner?|set|sit',
 'Last night I ___ awake thinking.|lay|laid','The workers have ___ the new carpet.|laid|lain','The old map has ___ in the attic for years.|lain|laid','___ your backpack by the door.|Set|Sit'];
// modals (grade 4): sentence|answer|wrongs|why
EB.modal=['You ___ wear a seat belt in the car; it is the law.|must|might,could|“Must” shows something required.','It ___ rain later, so bring an umbrella just in case.|might|must,will|“Might” shows something possible but not certain.',
 '___ I please borrow your pencil?|May|Must,Should|“May” asks permission politely.','You ___ brush your teeth before bed to keep them healthy.|should|might,may|“Should” gives advice.',
 'When I was three, I ___ already swim.|could|must,should|“Could” shows ability in the past.','I ___ help you carry that box—I am strong!|can|might,must|“Can” shows ability now.',
 'If I had wings, I ___ fly to school.|would|must,can|“Would” shows an imagined result.','Students ___ raise their hands before speaking; it is the class rule.|must|might,could|“Must” shows a rule.',
 'We ___ go to the beach tomorrow if it is sunny.|might|must,should have|“Might” shows a possibility.','You ___ try the soup; it is delicious!|should|must not,might not|“Should” gives a suggestion.',
 'My brother ___ read when he was four.|could|can,must|“Could” shows past ability.','___ you please pass the salt?|Could|Must,Should|“Could” makes a polite request.'];
// dependent clause starters / independent clauses for sentence types
EB.ind=['the game was canceled','we ate lunch outside','the puppy fell asleep','Maya finished her homework','the river flooded the road','the crowd cheered loudly','Omar planted tomatoes','the lights went out','the class took a field trip','the bakery sold out of bread'];
EB.dep=['because it rained all day','when the bell rang','although it was cold','after the storm passed','if we hurry','before the sun set','while Dad cooked dinner','since the store was closed'];
EB.phrases=['in the morning','under the old bridge','after the long game','with a red backpack','across the street','during the storm','to the library','behind the tall fence'];
EB.clauses=['because the bus was late','when the sun rose','after we finished dinner','the dog barked','although she was tired','we went home','if you need help','the bell rang'];
// spelling: correct|misspell1|misspell2|misspell3
EB.spell=[
 ['because|becuz|becaus|beacause','friend|freind|frend|frined','said|sed|siad|sayed','they|thay|tey|theigh','where|wher|whear|whare','there|thare|ther|theer','would|wuold|whould|woud',
  'people|peple|poeple|peeple','pretty|prity|pritty|prety','again|agen|agian|agin','before|befor|beefore|bifore','every|evry|everey|evary','school|skool|scool|shcool','little|littel|litle|lettle'],
 ['beautiful|beutiful|beautifull|butiful','different|diffrent|diferent|differant','favorite|favrite|faverite|favorit','library|libary|librery|liberry','tomorrow|tommorow|tomorow|tommorrow',
  'believe|beleive|belive|beleeve','remember|rember|remembur|remeber','probably|probly|probaly|probbably','surprise|suprise|surprize|serprise','piece|peice|pece|peise',
  'caught|cought|caugt|cawt','weird|wierd|weerd|wiered','answer|anser|answr|ansewr','February|Febuary|Februery|Febrary'],
 ['necessary|neccessary|necesary|nessesary','separate|seperate|separete|seperete','definitely|definately|definitly|defenitely','occasion|occassion|ocasion|ocassion','restaurant|restaraunt|resturant|restrant',
  'government|goverment|govermint|governmant','environment|enviroment|enviornment|environmint','knowledge|knowlege|knoledge|nowledge','achieve|acheive|acheeve|achive','especially|especialy|expecially|especally',
  'calendar|calender|calandar|calander','disappear|dissapear|disapear|dissappear','immediately|immediatly|imediately|immedately','opinion|opinon|oppinion|opinyon'],
 ['accommodate|accomodate|acommodate|accommadate','conscientious|consciencious|conscientous|concientious','embarrass|embarass|embarras|embaress','occurrence|occurence|occurrance|ocurrence',
  'recommend|reccomend|recomend|reccommend','rhythm|rythm|rhythym|rhytm','privilege|priviledge|privelege|privilige','maintenance|maintainance|maintenence|maintanance',
  'conscience|concience|consience|conscince','acquire|aquire|accquire|acquier','perseverance|perseverence|perserverance|persevereance','miniature|miniture|minature|minaiture',
  'mischievous|mischievious|mischevous|mischeivous','questionnaire|questionaire|questionnare|questionnair']];
// references: need|resource|wrongs
EB.refs=['find a synonym for “happy”|thesaurus|atlas,almanac','check how to spell “necessary”|dictionary|atlas,thesaurus','find a map of Virginia’s rivers|atlas|dictionary,thesaurus',
 'learn what a word in your science book means|glossary|index,table of contents','find out how to pronounce “quinoa”|dictionary|atlas,encyclopedia','find facts about the life of Pocahontas|encyclopedia|thesaurus,dictionary',
 'find a more exciting word than “said”|thesaurus|atlas,glossary','find which page mentions “tadpoles” in a book|index|glossary,title page','find today’s weather forecast|weather website|atlas,thesaurus',
 'find how many syllables “dinosaur” has|dictionary|atlas,index'];
// writing purpose (W.1): sentence|mode
EB.modes=['Once upon a time, a brave mouse set off to find the lost cheese.|narrative','I believe every school should have a garden, and here is why.|opinion','Sea turtles are reptiles that live in warm oceans around the world.|informative',
 'Last summer, my family and I camped by the river, and something surprising happened.|narrative','Dogs make better pets than cats for three reasons.|opinion','The water cycle has four main stages: evaporation, condensation, precipitation, and collection.|informative',
 'The dragon yawned, stretched its wings, and realized it had overslept by one hundred years.|narrative','Our town should add more bike lanes to keep riders safe.|opinion','Volcanoes form where hot magma pushes up through cracks in Earth’s crust.|informative',
 'To make slime, you will need glue, water, and baking soda.|how-to (procedural)','First, preheat the oven. Next, mix the ingredients in a bowl.|how-to (procedural)','Dear Mayor Lee, I am writing to ask for a crosswalk near our school.|letter'];
// colons/hyphens (grade 5): correct|wrong1|wrong2
EB.colon=['Bring these supplies: a pencil, a ruler, and glue.|Bring these supplies, a pencil, a ruler, and glue.|Bring: these supplies a pencil, a ruler, and glue.',
 'The bus leaves at 3:15 every afternoon.|The bus leaves at 3;15 every afternoon.|The bus leaves at 3.15: every afternoon.','We saw three animals: a deer, a fox, and an owl.|We saw: three animals a deer, a fox, and an owl.|We saw three animals; a deer, a fox, and an owl.',
 'Dear Sir or Madam: I am writing about the library hours.|Dear Sir or Madam; I am writing about the library hours.|Dear: Sir or Madam I am writing about the library hours.',
 'My uncle is twenty-one years old.|My uncle is twenty one years old.|My uncle is twenty–one-years old.','She is a well-known author.|She is a well known author.|She is a well-known-author.',
 'We need forty-five chairs for the show.|We need forty five chairs for the show.|We need forty-five-chairs for the show.','The class made a long-term plan.|The class made a long term plan.|The class made a long-term-plan.',
 'Pack only what you need: water, snacks, and a map.|Pack only what you need, water, snacks, and a map.|Pack only: what you need water, snacks, and a map.','My sister-in-law visited us.|My sister in law visited us.|My sister-in law visited us.'];
// interjections / prepositions / conjunctions
EB.pos5=[['Wow! That rocket flew so high.','Wow','interjection'],['Oops, I dropped my pencil.','Oops','interjection'],['Hooray! We won the game.','Hooray','interjection'],['Ouch! That stove is hot.','Ouch','interjection'],
 ['Well, I think we should wait.','Well','interjection'],['The cat hid under the bed.','under','preposition'],['We walked across the bridge.','across','preposition'],['The book is on the shelf.','on','preposition'],
 ['She sat between her two friends.','between','preposition'],['The dog ran through the tunnel.','through','preposition'],['We played until dark.','until','preposition'],['I wanted to go, but it rained.','but','conjunction'],
 ['Maya and Omar built a robot.','and','conjunction'],['Do you want pizza or pasta?','or','conjunction'],['We stayed home because it snowed.','because','conjunction'],['The bird flew over the fence.','over','preposition']];
// adverbs: sentence|adverb|wrongs
EB.adverb=['The turtle moved slowly across the road.|slowly|turtle,road,across','Maya sang loudly in the shower.|loudly|sang,shower,Maya','The kids played outside all afternoon.|outside|kids,played,afternoon',
 'He carefully carried the eggs.|carefully|carried,eggs,He','We will leave soon.|soon|will,leave,We','The puppy barked happily at the door.|happily|puppy,barked,door','She rarely eats candy.|rarely|eats,candy,She',
 'The train arrived early.|early|train,arrived,The','Omar quickly finished his lunch.|quickly|finished,lunch,Omar','The wind blew fiercely all night.|fiercely|wind,blew,night','They searched everywhere for the keys.|everywhere|searched,keys,They',
 'The baby slept peacefully.|peacefully|baby,slept,The'];
// comparatives: adj|er|est|wrongs
EB.comp=['tall|taller|tallest','big|bigger|biggest','happy|happier|happiest','fast|faster|fastest','small|smaller|smallest','funny|funnier|funniest','hot|hotter|hottest','cold|colder|coldest',
 'beautiful|more beautiful|most beautiful','interesting|more interesting|most interesting','good|better|best','bad|worse|worst','careful|more careful|most careful','heavy|heavier|heaviest'];
EB.compNoun={tall:['tree','building'],big:['dog','box'],happy:['puppy','kid'],fast:['car','runner'],small:['mouse','seed'],funny:['joke','movie'],hot:['day','soup'],cold:['night','drink'],
 beautiful:['painting','sunset'],interesting:['book','story'],good:['pie','idea'],bad:['storm','cold'],careful:['driver','painter'],heavy:['rock','backpack']};
// dialogue pieces: words|verb
EB.dlg=['Let’s go to the park|said','I found a frog|shouted','Can we have pizza tonight|asked','Watch out for the puddle|yelled','I love this song|said','Where are my shoes|asked','It’s time for bed|whispered','We won the game|cheered'];

// ── more variety (so a week of daily practice never repeats) ──
EB.plural=EB.plural.concat(['bench|benches|benchs|benchies','glass|glasses|glasss|glassies','wish|wishes|wishs|wishies','watch|watches|watchs|watchies','beach|beaches|beachs|beachies',
 'story|stories|storys|storyes','party|parties|partys|partyes','family|families|familys|familyes','berry|berries|berrys|berryes','boy|boys|boies|boyes','day|days|daies|dayes','monkey|monkeys|monkies|monkeyes',
 'shelf|shelves|shelfs|shelfes','loaf|loaves|loafs|loafes','life|lives|lifes|lifs','calf|calves|calfs|calfes','moose|moose|mooses|meese','tomato|tomatoes|tomatos|tomatoies','potato|potatoes|potatos|potatoies',
 'dress|dresses|dresss|dressies','brush|brushes|brushs|brushies','fly|flies|flys|flyes','pony|ponies|ponys|ponyes','penny|pennies|pennys|pennyes','lady|ladies|ladys|ladyes','wife|wives|wifes|wifs','elf|elves|elfs|elfes',
 'dog|dogs|doges|dogies','tree|trees|treees|treies','girl|girls|girles|girlies','book|books|bookes|bookies','fox|foxes|foxs|foxies','peach|peaches|peachs|peachies','kiss|kisses|kisss|kissies']);
EB.syll=EB.syll.concat(['bird|1','rain|1','shoe|1','cake|1','boat|1','sleep|1','green|1','spoon|1','cookie|2','pizza|2','turtle|2','carrot|2','pumpkin|2','zipper|2','muffin|2','rocket|2','candle|2','button|2',
 'bicycle|3','pineapple|3','hamburger|3','volcano|3','broccoli|3','tornado|3','gorilla|3','library|3','buffalo|3','piano|3','calculator|4','television|4','avocado|4','salamander|4','escalator|4','thermometer|4','January|4','hippopotamus|5','refrigerator|5']);
EB.spell=EB.spell.map((b,i)=>b.concat([
 ['could|cuold|coud|culd','many|meny|manny|mney','want|whant|wont|wnat','were|wer|whre|wher','come|cum|kome|comm','know|kno|noe|knoe','who|hoo|whoo|wo','through|throgh|throo|thruogh','once|wunce|onse|onc','buy|biy|bai|buey'],
 ['island|iland|islend|eyeland','neighbor|nieghbor|nabor|neihbor','minute|minit|minnute|minnit','enough|enuf|enogh|inough','thought|thougt|thot|thougth','busy|bizzy|bisy|buzy','though|thoug|thogh|thoe','special|speshal|specal|speical','address|adress|addres|adrress','breathe|breath (verb)|breth|breeth'],
 ['rhythm|rythem|ryhthm|rithm','guarantee|garantee|guarentee|gaurantee','temperature|temprature|temperture|tempurature','vacuum|vaccum|vacume|vacum','exaggerate|exagerate|exxagerate|exaggarate','argument|arguement|argumint|arguemant','foreign|foriegn|forein|foreing','library|libary|libray|liberry','license|lisence|licence (US)|lisense','parallel|paralel|parrallel|paralell'],
 ['bureaucracy|beaurocracy|burocracy|bureaucrasy','liaison|liason|laison|liasion','millennium|millenium|milennium|millenniem','pastime|pasttime|pastyme|passtime','supersede|supercede|superseed|suppersede','threshold|threshhold|treshold|thresold','inoculate|innoculate|inocculate|inoculat','unnecessary|unneccessary|unecessary|unnecesary','entrepreneur|entrepeneur|enterpreneur|entreprenur','hierarchy|heirarchy|hierachy|hierarcy']][i].map(x=>x.replace(/ \((verb|US)\)/,''))));
EB.spell[1]=EB.spell[1].filter(x=>!x.startsWith('breathe'));EB.spell[2]=EB.spell[2].filter(x=>!x.startsWith('license')&&!x.startsWith('library'));
EB.precise=EB.precise.concat(['The kitten ___ into my lap and fell asleep.|got|curled|stomped,marched','The rain ___ against the window all night.|hit|pounded|tickled,whispered','Maya ___ the last piece of cake with a huge smile.|took|grabbed|rejected,ignored',
 'The crowd ___ when the team scored the winning goal.|yelled|roared|whimpered,sighed','The hikers ___ the steep, rocky trail.|went up|climbed|slid down,skipped','Dad ___ at the broken vase and frowned.|looked|stared|winked,peeked','The puppy ___ happily when we got home.|moved|wiggled|froze,slumped',
 'The old bridge ___ under the heavy truck.|moved|groaned|giggled,danced','The cold lemonade was ___ on the hot day.|good|refreshing|scalding,stale','The spy ___ through the dark hallway.|went|crept|stomped,galloped','The baby ___ when she saw the bright balloon.|was happy|giggled|screamed,sulked',
 'The chef ___ the onions into tiny pieces.|cut|chopped|tore,smashed','The wind ___ the flag on the pole.|moved|whipped|painted,folded','The runner ___ across the finish line.|went|dashed|crawled,strolled']);
EB.dbln=['milk','pencils','homework','money','time','cookies','glue','paper','crayons','snacks','juice','tape','markers','stickers','apples','books'];
EB.conj=EB.conj.concat(['NAME wanted to swim|the pool was closed|but','NAME finished the homework|NAME went outside to play|so','NAME plays the drums|NAME2 plays the guitar|and','We can bake cookies|we can make a pie|or',
 'NAME forgot an umbrella|NAME got soaked|so','NAME practiced every day|NAME still felt nervous|but','NAME fed the cat|NAME2 walked the dog|and','Would you like to draw|would you rather paint|or',
 'The bus was late|NAME missed the first bell|so','NAME likes spicy food|NAME2 does not|but','NAME read a book|NAME2 built a robot|and','We could walk to school|Mom could drive us|or',
 'NAME studied for the quiz|NAME got every answer right|so','The park was crowded|NAME found a quiet spot|but']);
EB.because=EB.because.concat(['NAME put on sunscreen|the sun was very strong','NAME was late|the bus broke down','NAME smiled|NAME got a letter from Grandma','The team practiced extra|the big game was on Saturday','NAME went to bed early|the trip started at dawn','The plants grew tall|they got lots of sun and water']);
EB.sv=EB.sv.concat(['duck|ducks|swim|swims|in the pond','puppy|puppies|chew|chews|on the toy','robot|robots|beep|beeps|loudly','owl|owls|hoot|hoots|at night','truck|trucks|rumble|rumbles|down the road','clown|clowns|juggle|juggles|at the fair',
 'girl|girls|draw|draws|pictures','monkey|monkeys|climb|climbs|the tree','drum|drums|boom|booms|in the parade','artist|artists|paint|paints|murals','baker|bakers|bake|bakes|bread','kitten|kittens|nap|naps|in the sun']);
EB.comp=EB.comp.concat(['loud|louder|loudest','short|shorter|shortest','bright|brighter|brightest','busy|busier|busiest','strong|stronger|strongest','wide|wider|widest','famous|more famous|most famous','delicious|more delicious|most delicious',
 'sad|sadder|saddest','noisy|noisier|noisiest','exciting|more exciting|most exciting','old|older|oldest']);
Object.assign(EB.compNoun,{loud:['drum','truck'],short:['pencil','path'],bright:['star','lamp'],busy:['street','store'],strong:['rope','wind'],wide:['river','road'],famous:['singer','painting'],delicious:['cake','soup'],
 sad:['song','movie'],noisy:['room','bird'],exciting:['ride','game'],old:['castle','tree']});
EB.lielay=EB.lielay.concat(['NAME, please ___ down on the couch if you feel tired.|lie|lay','NAME will ___ the map on the desk.|lay|lie','The keys ___ on the counter all morning yesterday.|lay|laid','NAME ___ the blanket over the sleeping puppy.|laid|lay',
 'Every afternoon, the dog likes to ___ in the shade.|lie|lay','NAME, ___ your coat on the bed.|lay|lie','NAME ___ next to Grandma at dinner last night.|sat|set','NAME ___ the glass down very slowly.|set|sat',
 'Please ___ still while I take the picture.|sit|set','NAME has ___ the plants by the sunny window.|set|sat','NAME ___ down for a nap after lunch yesterday.|lay|laid','The newspaper is ___ on the porch.|lying|laying',
 'NAME is ___ the forks and spoons on the table.|laying|lying','NAME is ___ in a hammock reading.|lying|laying','Will you ___ here and wait for me, NAME?|sit|set','NAME ___ the trophy on the highest shelf.|set|sat']);
EB.plot=EB.plot.concat(['Nia dreamed of winning the town’s kite festival.|Her kite tore the night before the contest, and she had no money for a new one.|At the festival, she flew a kite she had rebuilt from newspaper and string, and it soared highest.|The judges gathered around to see her homemade kite.|Nia won a blue ribbon and taught other kids to build kites.',
 'Kofi was nervous about his first day at a new school.|He got lost on the way to class and dropped all his books in the hallway.|A girl named Zoe helped him pick them up and walked him to class just as the bell rang.|They found out they sat at the same table.|By the end of the week, Kofi felt at home.',
 'The village well had supplied water for a hundred years.|One dry summer, the well began to run low, and the crops started to wilt.|Ana discovered an underground stream and convinced the village to dig a new well there.|Fresh water gushed up, and everyone cheered.|The crops recovered, and the village named the new well after Ana.',
 'Jin loved to paint but never showed anyone his work.|His teacher entered one of his paintings in a contest without telling him.|At the ceremony, his name was called for first place.|Jin walked to the stage with shaking hands and accepted the award.|After that, Jin shared his art proudly.',
 'A fox and a crow lived near the same tall oak tree.|The crow found a piece of cheese, and the fox wanted it badly.|The fox flattered the crow until she opened her beak to sing, and the cheese fell.|The fox grabbed the cheese and ran off laughing.|The crow learned not to trust flattery.']);
EB.contr2=['we are|we’re|were,we’are','he is|he’s|hes,h’es','they will|they’ll|theyll,the’yll','could not|couldn’t|could’nt,couldnt','should not|shouldn’t|should’nt,shouldnt','are not|aren’t|are’nt,arent','was not|wasn’t|was’nt,wasnt','have not|haven’t|have’nt,havent','I have|I’ve|Ive,I’have','you will|you’ll|youll,yo’ull'];
EB.acts=[['walked to the library','walk to the library'],['found a lost kitten','find a lost kitten'],['baked cookies','bake cookies'],['won the spelling bee','win the spelling bee'],['missed the bus','miss the bus'],['planted a garden','plant a garden'],
 ['built a sandcastle','build a sandcastle'],['finished the puzzle','finish the puzzle'],['saw a shooting star','see a shooting star'],['caught a huge fish','catch a huge fish'],['scored a goal','score a goal'],['painted the fence','paint the fence']];
EB.featTopics=EB.featTopics.concat([['dinosaurs','fossil','T. rex'],['birds','migration','eagles'],['the Chesapeake Bay','estuary','blue crabs'],['electricity','circuit','batteries'],['the American Revolution','independence','George Washington'],
 ['deserts','drought','camels'],['the moon','crater','moon phases'],['farming','harvest','tractors'],['rivers','tributary','the James River'],['frogs','tadpole','tree frogs']]);
EB.conno=EB.conno.concat(['economical|stingy','famous|notorious','firm|rigid','energetic|hyper','sensitive|touchy','reserved|cold','bold|reckless','easygoing|careless','petite|scrawny','modest|timid',
 'leader|boss','scent|smell','clever|sly','plump|fat','frank|blunt']);
EB.genre=EB.genre.concat(['A short story passed down orally that teaches why the spider has eight legs|myth','A diary-style book written by a girl about her own summer at camp|autobiography','A story about a boy in 1861 Richmond who meets real soldiers, with invented conversations|historical fiction',
 'A book of facts about volcanoes with photos, captions, and a glossary|informational text','A story where a girl discovers a portal to a kingdom of talking cats|fantasy','A story about two friends who argue and make up at school|realistic fiction',
 'A tale of Paul Bunyan and his blue ox carving out lakes with their footsteps|tall tale','A book telling the life story of Maggie Walker, written by a historian|biography','A story set on Mars in the year 2300 where kids ride rovers to school|science fiction','A short story where a fox learns not to trick others, ending with a moral|fable']);
EB.affix[0]=EB.affix[0].concat(['un-|not|unfair|not fair','re-|again|replay|play again','-er|one who|baker|one who bakes','-ful|full of|colorful|full of color','-less|without|harmless|without harm','-ly|in a way that is|loudly|in a loud way',
 're-|again|rewrite|write again','un-|not|untied|not tied','-er|one who|farmer|one who farms','dis-|not|disobey|not obey']);
EB.cs=EB.cs.concat(['My cousin|rode a horse at the fair','The little bird|built a nest in the gutter','Our neighbor|fixed the broken gate','The art teacher|hung our paintings in the hall','The noisy crowd|cheered for the runners',
 'A big truck|blocked the narrow road','The brave lifeguard|pulled the boy from the waves','The baby goat|jumped onto the hay bale','My grandmother|knitted a purple sweater','The school band|played at the parade']);
EB.para=EB.para.concat(['Packing for a sleepover takes planning.|First, pack your pajamas and a toothbrush.|Next, add a pillow and a sleeping bag.|Then, tuck in a flashlight and a book.|Now you are ready for a fun night!',
 'Making a fruit salad is simple.|First, wash the fruit.|Next, cut the apples, melons, and grapes into small pieces.|Then, stir everything together in a bowl.|Serve it cold for a healthy snack.',
 'Feeding the birds helps them in winter.|First, fill a feeder with seeds.|Next, hang it from a sturdy branch.|Then, refill it whenever it gets low.|Soon, birds will visit every day.',
 'Cleaning your room can be quick.|First, put dirty clothes in the hamper.|Next, return toys to their bins.|Then, make your bed.|Your room will look great in no time!',
 'Wrapping a present is fun.|First, place the gift in the middle of the paper.|Next, fold the paper around it and tape it.|Then, add a bow and a name tag.|The present is ready to give!',
 'Carving a pumpkin takes care.|First, have an adult cut off the top.|Next, scoop out the seeds.|Then, draw a face and carefully carve it.|Put a light inside to make it glow.']);
EB.homo[0]=EB.homo[0].concat(['NAME can ___ the airplane in the sky.|see|sea','NAME swam in the salty ___.|sea|see','NAME ___ two slices of pizza.|ate|eight','NAME is ___ years old.|eight|ate','NAME ___ out all the candles.|blew|blue',
 'NAME painted the sky ___.|blue|blew','NAME gave ___ cookies to each friend.|two|to,too','NAME wants to come ___.|too|to,two','NAME walked ___ the store.|to|too,two','NAME and Sam left ___ bikes outside.|their|there,they’re',
 'NAME put the box over ___.|there|their,they’re','NAME said, “___ late for the bus!”|They’re|Their,There','NAME can ___ the birds singing.|hear|here','NAME, please sit ___ by me.|here|hear']);
EB.homo[1]=EB.homo[1].concat(['NAME said ___ going to rain today.|it’s|its','The cat licked ___ paw while NAME watched.|its|it’s','NAME asked, “Is this ___ jacket?”|your|you’re','NAME told me, “___ the best!”|You’re|Your',
 'NAME ___ the ball over the fence.|threw|through','NAME ran ___ the sprinkler.|through|threw','NAME bought ___ apples at the market.|four|for,fore','NAME made a card ___ Grandma.|for|four,fore','NAME turned ___ at the stop sign.|right|write,rite',
 'NAME will ___ a poem for class.|write|right,rite','NAME ___ a postcard from the beach.|sent|cent,scent','NAME found one ___ on the sidewalk.|cent|scent,sent','NAME ___ a horse at the farm.|rode|road,rowed','___ turn is it, NAME?|Whose|Who’s']);
EB.homo[2]=EB.homo[2].concat(['Cold weather can ___ NAME’s mood.|affect|effect','The new rule had a big ___ on NAME’s class.|effect|affect','Everyone ___ NAME finished early.|except|accept','NAME will gladly ___ the award.|accept|except',
 'NAME is taller ___ her brother.|than|then','NAME ate lunch and ___ went outside.|then|than','NAME does not want to ___ the game.|lose|loose','NAME’s shoelace came ___.|loose|lose','NAME ___ the library on the way home.|passed|past',
 'NAME walked ___ the library.|past|passed','NAME was ___ sure of the answer.|quite|quiet,quit','NAME asked everyone to be ___.|quiet|quite,quit','NAME ate ice cream for ___.|dessert|desert','NAME saw a camel in the ___.|desert|dessert']);
EB.homo[3]=EB.homo[3].concat(['The new coach will ___ NAME’s confidence.|affect|effect','NAME gave a kind ___ to the speaker.|compliment|complement','The blue tie will ___ NAME’s suit.|complement|compliment','NAME asked for ___ on the essay.|advice|advise',
 'I ___ NAME to start early.|advise|advice','NAME visited the state ___ in Richmond.|capitol|capital','NAME’s report named Richmond as the ___ of Virginia.|capital|capitol','NAME will ___ three sources in the paper.|cite|site,sight',
 'NAME visited the building ___ downtown.|site|cite,sight','The view was a beautiful ___ for NAME.|sight|site,cite','The magician’s trick was an ___ that fooled NAME.|illusion|allusion','NAME’s poem made an ___ to a famous myth.|allusion|illusion']);
EB.claims=EB.claims.concat(['Students should eat breakfast every morning.|Studies show students who eat breakfast pay attention better in class.|Cereal boxes come in many sizes.|Breakfast is the yummiest meal.|Some families eat together.',
 'Our school should start a recycling program.|Our school throws away about 200 pounds of paper every week.|Paper can be white or colored.|Recycling is super fun.|Some paper is shiny.',
 'Kids should spend more time outdoors.|Children who play outside regularly are more physically fit.|Parks have trees.|Outside is better than inside.|Some kids like video games.']);
