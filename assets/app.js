'use strict';
// Original roadmap content. Add your own licensed learning resources here.
const topics = {
  dsa: [
    ['Complexity and arrays', 'Analyze basic time and space complexity; implement array traversal and two-pointer techniques.', 'Practice: find a target pair in a sorted array.'],
    ['Strings, hashing and stacks', 'Use frequency maps, stack operations and string manipulation.', 'Practice: validate balanced parentheses.'],
    ['Trees and graphs', 'Implement traversals, BFS, DFS and basic graph representations.', 'Practice: count connected components.'],
    ['Dynamic programming', 'Recognize overlapping subproblems and build recurrence relations.', 'Practice: solve a simple coin change problem.']
  ],
  web: [
    ['HTML and accessibility', 'Build semantic pages using headings, links, forms and accessible labels.', 'Practice: create a personal profile page.'],
    ['Responsive CSS', 'Use Grid, Flexbox, media queries and design tokens.', 'Practice: make a responsive card layout.'],
    ['JavaScript and the DOM', 'Work with events, arrays, state and browser storage.', 'Practice: create a searchable task list.'],
    ['APIs and deployment', 'Request data, handle errors and publish a static website.', 'Practice: deploy an original project.']
  ],
  aptitude: [
    ['Arithmetic and percentages', 'Practice ratios, averages, percentages and profit calculations.', 'Practice: compare two successive price changes.'],
    ['Time, work and speed', 'Translate rate problems into equations and check units.', 'Practice: solve a combined work-rate problem.'],
    ['Logical reasoning', 'Explore patterns, arrangements and structured deductions.', 'Practice: solve a five-person arrangement.'],
    ['Data interpretation', 'Read tables and charts; compare quantities and proportions.', 'Practice: calculate growth rates from a table.']
  ],
  ai: [
    ['Python and data fundamentals', 'Practice functions, lists, tables and basic data cleaning.', 'Practice: summarize a small CSV dataset.'],
    ['Statistics for ML', 'Explore means, variation, probability and train/test splits.', 'Practice: calculate basic descriptive statistics.'],
    ['Machine learning basics', 'Understand regression, classification and evaluation metrics.', 'Practice: compare two simple baseline models.'],
    ['AI project workflow', 'Define a problem, document assumptions and evaluate results.', 'Practice: write a model evaluation report.']
  ],
  other: [
    ['Set your goal', 'Choose a skill and identify a measurable outcome.', 'Practice: write a one-week learning goal.'],
    ['Plan practice', 'Break your goal into small activities and review sessions.', 'Practice: schedule three focused sessions.'],
    ['Build and reflect', 'Create a small deliverable and assess what you learned.', 'Practice: document an original mini-project.']
  ]
};
const courses = [
  {id:'dsa',name:'DSA essentials',desc:'Data structures, algorithms and problem solving.',tags:['dsa'],icon:'{ }',color:'#d5edcb'},
  {id:'web',name:'Web development',desc:'Build responsive, interactive websites from scratch.',tags:['web'],icon:'</>',color:'#dfdef5'},
  {id:'dsa-aptitude',name:'DSA + aptitude',desc:'Combine coding practice with placement reasoning.',tags:['dsa','aptitude'],icon:'Σ',color:'#f8e0b8'},
  {id:'full-stack',name:'Developer + placement',desc:'Study DSA, web development and aptitude together.',tags:['dsa','web','aptitude'],icon:'↗',color:'#cce8e9'},
  {id:'ai',name:'AI / ML foundations',desc:'Explore data, machine learning and applied AI.',tags:['ai'],icon:'AI',color:'#e8d9f1'},
  {id:'complete',name:'Complete tech roadmap',desc:'A broad path covering DSA, web, aptitude and AI/ML.',tags:['dsa','web','aptitude','ai'],icon:'✦',color:'#f4d9cc'},
  {id:'aptitude',name:'Aptitude practice',desc:'Strengthen quantitative and logical reasoning.',tags:['aptitude'],icon:'%',color:'#f5e7b6'},
  {id:'other',name:'Other learning goals',desc:'Make a flexible plan for your next independent project.',tags:['other'],icon:'+',color:'#d9e2f0'}
].map(c=>({...c,modules:c.tags.flatMap(tag=>topics[tag].map((t,i)=>({key:tag+'-'+i,title:t[0],desc:t[1],practice:t[2]})))}));
const categories = [['all','All paths'],['dsa','DSA'],['web','Web development'],['aptitude','Aptitude'],['ai','AI / ML'],['other','Other']];
const el = id => document.getElementById(id);
const read = (key,fallback) => {try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch{return fallback;}};
const write = (key,value) => {try{localStorage.setItem(key,JSON.stringify(value));}catch{/* Storage may be disabled. */}};
let saved = read('studypath-progress-v1', {});
if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
let activeFilter = 'all';
const complete = c => Array.isArray(saved[c.id]) ? saved[c.id].filter(k=>c.modules.some(m=>m.key===k)) : [];
const pct = c => Math.round(complete(c).length/c.modules.length*100);
const escape = s => String(s).replace(/[&<>"']/g, x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const markNav = page => ['home','saved'].forEach(k=>{if(k===page)el('nav-'+k).setAttribute('aria-current','page');else el('nav-'+k).removeAttribute('aria-current');});
function renderCatalog(){
  const isSaved = location.hash === '#saved';
  el('catalog').hidden=false;el('detail').hidden=true;
  document.querySelector('.hero').hidden=isSaved;
  document.querySelector('.section-heading h2').textContent=isSaved?'My learning':'Find your learning path';
  markNav(isSaved?'saved':'home');
  const query=el('search').value.trim().toLowerCase();
  const shown=courses.filter(c=>(!isSaved || Object.hasOwn(saved,c.id))&&(activeFilter==='all'||c.tags.includes(activeFilter))&&[c.name,c.desc,...c.tags].join(' ').toLowerCase().includes(query));
  el('results').textContent=shown.length+' learning '+(shown.length===1?'path':'paths');
  el('grid').innerHTML=shown.length?shown.map(c=>`<article class="course"><div class="course-icon" style="--tile:${c.color}" aria-hidden="true">${escape(c.icon)}</div><h3>${escape(c.name)}</h3><p>${escape(c.desc)}</p><div class="course-meta"><span>${c.modules.length} topics</span><span>${Object.hasOwn(saved,c.id)?pct(c)+'% complete':'Self-paced'}</span></div><a class="course-link" href="#course/${c.id}" aria-label="Open ${escape(c.name)}">${Object.hasOwn(saved,c.id)?'Continue learning':'Start learning'} <span aria-hidden="true">→</span></a></article>`).join(''):`<div class="empty">${isSaved?'No matching started paths. Explore the library to begin.':'No paths found. Try another search or filter.'} <a class="back" href="#home">Explore all paths</a></div>`;
}
function renderFilters(){
  el('filters').innerHTML=categories.map(([id,name])=>`<button type="button" class="filter" aria-pressed="${id===activeFilter}" data-filter="${id}">${name}</button>`).join('');
}
function renderDetail(c){
  el('catalog').hidden=true;el('detail').hidden=false;markNav('home');
  if(!Object.hasOwn(saved,c.id)){saved[c.id]=[];write('studypath-progress-v1',saved);}
  el('detail').innerHTML=`<a class="back" href="#home">← All learning paths</a><div class="detail-head"><div class="course-icon" style="--tile:${c.color}">${escape(c.icon)}</div><h1>${escape(c.name)}</h1><p>${escape(c.desc)}</p><div class="progress-wrap"><div class="progress-label"><span id="progress-label"></span><span id="progress-pct"></span></div><progress id="progress" max="${c.modules.length}" value="0" aria-label="Learning progress"></progress></div></div><h2>Study checklist</h2><p>Work through these original practice prompts using your own learning resources. Tick a topic when you finish.</p>${c.modules.map((m,i)=>`<article class="module"><h3><label><input type="checkbox" data-module="${m.key}" ${complete(c).includes(m.key)?'checked':''}> <span>${i+1}. ${escape(m.title)}</span></label></h3><p>${escape(m.desc)}</p><small>${escape(m.practice)}</small></article>`).join('')}`;
  updateProgress(c);
  el('detail').querySelectorAll('input[data-module]').forEach(input=>input.addEventListener('change',()=>{
    const next=new Set(complete(c));if(input.checked)next.add(input.dataset.module);else next.delete(input.dataset.module);saved[c.id]=[...next];write('studypath-progress-v1',saved);updateProgress(c);
  }));
  window.scrollTo(0,0);
}
function updateProgress(c){
  const count=complete(c).length;el('progress').value=count;el('progress-label').textContent=count+' of '+c.modules.length+' topics complete';el('progress-pct').textContent=pct(c)+'%';
  el('detail').querySelectorAll('.module').forEach(m=>m.classList.toggle('done',m.querySelector('input').checked));
}
function route(){
  const hash=location.hash;
  if(hash.startsWith('#course/')){
    const c=courses.find(item=>item.id===hash.slice(8));
    if(c){renderDetail(c);return;}
  }
  if(hash!=='#tracks'){activeFilter='all';el('search').value='';renderFilters();}
  renderCatalog();
  if(hash==='#tracks')requestAnimationFrame(()=>el('tracks').scrollIntoView());else window.scrollTo(0,0);
}
el('filters').addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;activeFilter=btn.dataset.filter;renderFilters();renderCatalog();el('filters').querySelector('[aria-pressed=true]').focus();});
el('search').addEventListener('input',renderCatalog);
el('theme').addEventListener('click',()=>{document.body.classList.toggle('dark');write('studypath-dark-v1',document.body.classList.contains('dark'));});
document.body.classList.toggle('dark',read('studypath-dark-v1',false)===true);
window.addEventListener('hashchange',route);
renderFilters();route();
