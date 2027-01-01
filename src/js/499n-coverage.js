// ── COVERAGE PAGE (Phase 2) ─────────────────────────────────────────
// Exact skill counts per grade and subject, computed from the skill lists the app actually
// uses — so the page can never claim more than is there. Linked from About (#/coverage).
const COV_SUBJ=['math','read','write','sci','hist'];
function covName(g,s){const n={math:'Mathematics',read:'Reading',write:'Writing',sci:g===7?'Life Science':g===8?'Physical Science':'Science',
  hist:g===4?'Virginia Studies':g===5?'U.S. History to 1865':g===6?'U.S. History 1865–Present':g===7?'Civics & Economics':g===8?'World Geography':'History & Social Science'};return n[s];}
function covData(){const rows=[];for(let g=1;g<=8;g++){const st=STRANDS[g]||{};const r={g,cells:{},total:0,guides:0};
  COV_SUBJ.forEach(s=>{const list=st[s]||[];r.cells[s]={n:list.length,guides:list.filter(x=>typeof STUDY!=='undefined'&&STUDY[x.gen]).length,list};r.total+=list.length;r.guides+=r.cells[s].guides;});rows.push(r);}return rows;}
function renderCoverage(){const D=covData();const all=D.reduce((a,r)=>a+r.total,0),guides=D.reduce((a,r)=>a+r.guides,0);
  const head=`<tr><th scope="col">Grade</th>${COV_SUBJ.map(s=>`<th scope="col">${SUBJ[s]?SUBJ[s].short||SUBJ[s].name:s}</th>`).join('')}<th scope="col">Total</th></tr>`;
  const body=D.map(r=>`<tr><th scope="row"><span class="cov-gl">Grade </span>${r.g}</th>${COV_SUBJ.map(s=>`<td>${r.cells[s].n}</td>`).join('')}<td><b>${r.total}</b></td></tr>`).join('');
  const lists=D.map(r=>`<details class="cov-g"${r.g===ST.grade?' open':''}><summary>Grade ${r.g} — ${r.total} skills, ${r.guides} with a full study guide</summary>
    ${COV_SUBJ.map(s=>`<h3>${covName(r.g,s)} <span>${r.cells[s].n} skill${r.cells[s].n===1?'':'s'}</span></h3><ul class="cov-list">${r.cells[s].list.map(x=>`<li><code>${esc(x.code)}</code> ${esc(x.name)}${STUDY[x.gen]?' <span class="cov-sg" title="Has a study guide">study guide</span>':''}</li>`).join('')}</ul>`).join('')}</details>`).join('');
  setScreen(`<div class="screen active cl-about cov">${topBar('What’s covered','Exact skill counts for every grade and subject','#17324D','routeBack()')}
    <div class="ab-body">
      <section class="cl-panel"><h2>${ic('book')} Skills by grade and subject</h2>
        <p>LearnSpark has <b>${all} practice skills</b> across Grades 1–8. ${guides} of them have a full study guide; every skill has a short lesson, worked examples, hints, and an explanation after each answer. These numbers are counted from the app itself.</p>
        <div class="cov-wrap"><table class="cov-table"><caption class="sr-only">Number of skills per grade and subject</caption><thead>${head}</thead><tbody>${body}</tbody></table></div>
        <p class="ab-small">Skills follow the Virginia Standards of Learning (2023 Mathematics and History & Social Science, 2024 English, 2018 Science). Each skill is labeled with its standard code. LearnSpark practices many standards, but it does not include every part of every standard, and it is not affiliated with or endorsed by the Virginia Department of Education.</p>
      </section>
      <section class="cl-panel"><h2>${ic('target')} How a skill is built</h2>
        <ul class="ab-list">
          <li><b>Three levels.</b> Warm-up, Core, and ★ Challenge questions. Harder questions appear as a child’s SmartScore grows.</li>
          <li><b>Hint first, then the why.</b> Every question has a hint that does not give the answer away, and an explanation afterward. Reading and Writing questions also explain why the choice a child picked is not right.</li>
          <li><b>Fresh questions.</b> Reading and Writing skills are checked to give at least 70 different questions in a row—a week of daily practice—without repeating.</li>
          <li><b>Writing is more than multiple choice.</b> Children build sentences, put paragraphs in order, and write short responses with a word bank. LearnSpark checks writing rules (capitals, end marks, complete sentences, word-bank words), not the quality of ideas.</li>
        </ul></section>
      <section class="cl-panel"><h2>${ic('clipboard')} Every skill</h2>${lists}</section>
    </div></div>`);}
RT_PAGES.coverage=()=>renderCoverage();
{const orig=renderCoverage;renderCoverage=function(){const from=RT.cur;const r=orig.apply(this,arguments);
  if(!RT.silent&&from!=='coverage'){if(RT_TABS.includes(from))RT.last=from;rtSet('coverage',false);}else RT.cur='coverage';return r;};}
// About: exact counts instead of a subject list, and a link to the full page
const _abCov=renderAbout;
renderAbout=function(){const r=_abCov.apply(this,arguments);const D=covData();const lv=document.querySelector('.cl-about .ab-levels');
  if(lv){lv.innerHTML=D.map(x=>`<li><b>Grade ${x.g}</b> ${x.total} skills: ${COV_SUBJ.filter(s=>x.cells[s].n).map(s=>`${covName(x.g,s)} ${x.cells[s].n}`).join(', ')}<small>${x.g<=5?'Elementary':'Middle school'}</small></li>`).join('');
    lv.insertAdjacentHTML('afterend',`<p><button class="btn btn-sec cov-link" onclick="renderCoverage()">See every skill and code →</button></p>`);}
  return r;};
