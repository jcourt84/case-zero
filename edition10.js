/* Case Zero V10 — presentation layer. V9 case/city/save engines remain intact. */
'use strict';
const render10Legacy=render, panel10Legacy=menuPanel;
let search10='', navOpen10=false;
let theme10='dark';try{theme10=localStorage.getItem('case-zero-ui10')==='light'?'light':'dark'}catch{}
const groups10=[
 ['Workspace',[['overview','Dashboard'],['dispatch','Dispatch'],['caseload','My investigations'],['cases','Case library']]],
 ['Westbridge',[['city','City districts'],['hq','Headquarters'],['units','Specialist units']]],
 ['Investigation tools',[['intelligence','Intelligence records'],['connections','Cross-case analysis'],['partners','Detective partners']]],
 ['Career & creation',[['career','Career & achievements'],['generate','Case generator'],['creator','Case creator']]],
 ['Support',[['tutorial','Field guide'],['saves','Saves & settings']]]
];
const pages10=Object.fromEntries(groups10.flatMap(([g,v])=>v));
const label10={'overview':'Your desk','dispatch':'Dispatch','caseload':'My investigations','cases':'Case library','city':'Westbridge','hq':'Headquarters','units':'Specialist units','intelligence':'Intelligence records','connections':'Cross-case analysis','partners':'Detective partners','career':'Career & achievements','generate':'Case generator','creator':'Case creator','tutorial':'Field guide','saves':'Saves & settings'};
const descriptions10={
 overview:'Review your caseload, upcoming assignments and department activity.',
 dispatch:'Accept a new assignment or defer it until you are ready.',
 caseload:'Resume any investigation without losing your other case files.',
 cases:'Browse authored and custom cases, then choose your preferred game mode.',
 city:'Explore the districts and travel between locations.',
 hq:'Visit a department to access its investigative tools.',
 units:'Browse assignments by specialist investigative unit.',
 intelligence:'Search the information you have documented in your cases.',
 connections:'Compare source records, record hypotheses, and review cross-case links.',
 partners:'Assign a partner and request a review of your active investigation.',
 career:'Track your career progress, reputation and achievements.',
 generate:'Generate a reproducible new investigation.',
 creator:'Build and validate a fictional case of your own.',
 tutorial:'Learn the investigation process step by step.',
 saves:'Manage your local progress, preferences and backups.'
};
const workflow10=[
 ['Start',['Briefing','Scene']],
 ['Document',['Evidence','Laboratory']],
 ['Establish facts',['Interviews','Legal','Digital','Surveillance']],
 ['Analyze',['Board','Partner']],
 ['Conclude',['Prosecutor','Review']],
 ['Resources',['Map','Phone']]
];
const tabLabels10={Briefing:'Case briefing',Scene:'Inspect scene',Evidence:'Evidence inventory',Laboratory:'Forensic laboratory',Interviews:'Interviews',Legal:'Legal authorization',Digital:'Independent records',Surveillance:'Surveillance review',Board:'Evidence board',Partner:'Partner review',Prosecutor:'Prosecutor review',Review:'Final recommendation',Map:'Case map',Phone:'Department messages'};
const t10=(label,cmd,cls='',disabled=false)=>`<button type="button" class="${cls}" data-ten="${esc(cmd)}" ${disabled?'disabled':''}>${esc(label)}</button>`;
function current10(){return hub||!R()?'hub':'case'}
function openFiles10(){return CZ9.list(state).filter(r=>!r.result)}
function focusFile10(){return R()&&!R().result?R():openFiles10()[0]}
function task10(r){
 if(!r||r.result)return {tab:'Briefing',title:'Review the case briefing',detail:'Read the context before beginning the investigation.'};
 const c=case9(r),e=r.extra||{},pending=Object.keys(e.queue||{}).length;
 if(r.found.length<c.evidence.length)return {tab:'Scene',title:r.found.length?'Continue examining the scene':'Inspect the scene',detail:`${r.found.length} of ${c.evidence.length} evidence items documented.`};
 if(c.people.some(p=>!r.interviews.includes(p[0]+':0')))return {tab:'Interviews',title:'Interview the people involved',detail:'Record firsthand accounts and compare their reliability.'};
 if(r.labs.length<c.evidence.length&&!pending&&(e.spent||0)<(e.difficulty==='Expert'?50:80))return {tab:'Laboratory',title:'Review laboratory evidence',detail:'Submit relevant items; review findings and their limitations.'};
 if(e.difficulty!=='Casual'&&!r.authorized&&!e.legal?.trim())return {tab:'Legal',title:'Document legal scope',detail:'Explain the relevance and scope of the independent record request.'};
 if(!r.digital)return {tab:'Digital',title:'Request independent records',detail:'Corroborate the scene material with an authorized record.'};
 if(pending)return {tab:'Laboratory',title:'Check queued laboratory reports',detail:`${pending} report${pending===1?' is':'s are'} pending. Advance simulated time if needed.`};
 if(!e.theory?.trim())return {tab:'Board',title:'Compare your hypotheses',detail:'Record a competing explanation and assess evidence limitations.'};
 if(!r.v7?.reviewed)return {tab:'Prosecutor',title:'Review the documentation',detail:'Consider the procedure checklist and limitations before submitting.'};
 return {tab:'Review',title:'Prepare your recommendation',detail:'Choose the conclusion supported by documented evidence. Insufficient evidence is valid.'};
}
function done10(r,t){if(!r||r.result)return false;const c=case9(r),e=r.extra||{};return ({
 Scene:r.found.length===c.evidence.length,Evidence:r.found.length>0,Laboratory:r.labs.length===c.evidence.length,
 Interviews:c.people.every(p=>r.interviews.includes(p[0]+':0')),Legal:e.difficulty==='Casual'||!!e.legal?.trim(),Digital:r.digital,
 Surveillance:(r.v7?.bookmarks?.length||0)>0,Board:!!e.theory?.trim(),Partner:r.city9.task?.status==='ready',Prosecutor:!!r.v7?.reviewed
 })[t]||false}
function sidebar10(active){const c=city9(),offered=c.dispatch.filter(d=>d.status==='offered').length,open=openFiles10().length;return `<aside class="sidebar10" id="sidebar10" aria-label="Main navigation"><div class="side-profile10"><div class="profile-mark10" aria-hidden="true">${esc((state.profile.trim()[0]||'D').toUpperCase())}</div><div><strong>${esc(state.profile)}</strong><small>${esc(CZ9.rank(state))}</small></div></div>${groups10.map(([title,items])=>`<section class="nav-group10"><h2>${title}</h2>${items.map(([id,text])=>`<button type="button" data-ten="page:${id}" class="nav-link10 ${active===id?'selected10':''}" ${active===id?'aria-current="page"':''}><span>${text}</span>${id==='dispatch'&&offered?`<span class="nav-count10">${offered}</span>`:id==='caseload'&&open?`<span class="nav-count10">${open}</span>`:''}</button>`).join('')}</section>`).join('')}<div class="side-foot10">Progress saved locally<br><span>Case Zero V14.0</span></div></aside>`}
function top10(title,crumb='Workspace'){const c=city9(),t=CZ9.clock(state);return `<div class="page-top10"><div><div class="crumb10">${esc(crumb)} / ${esc(title)}</div></div><div class="top-controls10"><span class="clock10" title="Simulated city time">${t.night?'Night':'Day'} ${t.day} · ${t.time} · ${esc(t.weather)}</span>${t10(theme10==='dark'?'Light theme':'Dark theme','theme','quiet10')}${B('Full screen','full','quiet10')}</div></div>`}
function shell10(active,title,body,crumb='Workspace'){return `<div class="layout10">${sidebar10(active)}<button type="button" class="nav-backdrop10" aria-label="Close navigation" data-ten="menu"></button><div class="workspace10" tabindex="-1">${top10(title,crumb)}${body}</div></div>`}
function notice10(){return (toast7?`<div class="notice toast10" role="status">${esc(toast7)}</div>`:'')+(warning?`<div class="notice danger toast10" role="alert">${esc(warning)}</div>`:'')}
function metric10(label,value,sub){return `<div class="metric10"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(sub)}</small></div>`}
function dashboard10(){
 const c=city9(),r=focusFile10(),open=openFiles10(),offers=c.dispatch.filter(d=>d.status==='offered'),task=r?task10(r):null;
 const next=offers[0],def=next?case9(next):null;
 return `<section class="dashboard-hero10"><div class="hero10-copy"><span class="hero10-context">WESTBRIDGE INVESTIGATIONS</span><h2>Welcome back, ${esc(state.profile)}.</h2><p>${r?'Continue your investigation, review new assignments, or explore the city.':'Your desk is ready. Pick an assignment and start gathering evidence.'}</p><div class="row">${r?t10('Continue investigation','next:'+r.city9.key,'primary'):t10('View available assignments','page:dispatch','primary')}${t10('Browse case library','page:cases','hero-secondary10')}</div></div></section>
 <div class="metrics10">${metric10('Open investigations',open.length+'/'+CZ9.capacity(state),'Concurrent case files')}${metric10('New assignments',offers.length,'Waiting in dispatch')}${metric10('Career experience',state.xp+' XP',CZ9.rank(state))}${metric10('Reputation',c.reputation+'/100','Professional standing')}</div>
 <div class="dashboard-grid10"><section class="surface10"><div class="section-head10"><div><h2>${r?'Continue your case':'Start an investigation'}</h2><p>${r?'Your recommended next step':'Choose an assignment from dispatch.'}</p></div>${t10(r?'All investigations':'All assignments','page:'+(r?'caseload':'dispatch'),'quiet10')}</div>
 ${r?`<div class="featuredfile10">${tile(sceneTile(case9(r)),'featurephoto10')}<div><span class="status-pill10">Open · ${esc(r.city9.key.toUpperCase())}</span><h3>${esc(title9(r))}</h3><progress max="100" value="${progress9(r)}" aria-label="Case documentation progress"></progress><p class="sub10">${progress9(r)}% documentation progress</p><div class="next10"><strong>${esc(task.title)}</strong><p>${esc(task.detail)}</p></div>${t10('Go to recommended step','next:'+r.city9.key,'primary')}${t10('Open briefing','resume:'+r.city9.key,'quiet10')}</div></div>`:def?`<div class="featuredfile10">${tile(sceneTile(def),'featurephoto10')}<div><span class="status-pill10">${esc(next.priority)} assignment</span><h3>${esc(def.title)}</h3><p>${esc(def.brief)}</p>${D('Accept assignment','accept:'+def.id,'primary')}${t10('Review dispatch','page:dispatch','quiet10')}</div></div>`:`<div class="empty10"><p>No new assignments are currently waiting. Browse the library or advance simulated time.</p>${t10('Case library','page:cases','primary')}${D('Advance 60 min','wait:60')}</div>`}</section>
 <section class="surface10"><div class="section-head10"><div><h2>Department activity</h2><p>Latest simulated updates</p></div>${t10('Dispatch','page:dispatch','quiet10')}</div><div class="activity10">${c.events.slice(-5).reverse().map(e=>`<div><small>${timeLabel(e.at)}</small><p>${esc(e.text)}</p></div>`).join('')||'<p>No activity yet.</p>'}</div></section></div>
 <section class="quick-section10"><div class="section-head10"><div><h2>Explore your workspace</h2><p>Go directly to an investigative resource.</p></div></div><div class="quick-grid10">${[['city','Explore Westbridge','Travel between districts and find assignments.',4],['hq','Police headquarters','Access the eight department workspaces.',8],['intelligence','Intelligence records','Search collected evidence and authorized records.',10],['career','Career development','Track rank, reputation and achievements.',9]].map(([id,n,desc,i])=>`<article class="quick-card10"><div class="quick-media10">${cityTile(i,'')}</div><div><h3>${n}</h3><p>${desc}</p>${t10('Open '+(id==='city'?'city':id==='hq'?'headquarters':id==='intelligence'?'records':'career'),'page:'+id,'quiet10')}</div></article>`).join('')}</div></section>
 ${!open.length?`<section class="helper10"><div><h2>New to Case Zero?</h2><p>The field guide walks through evidence, interviews, corroboration and your final recommendation.</p></div>${t10('Open field guide','page:tutorial','primary')}</section>`:''}`;
}
function library10(){
 const c=city9(),q=search10.trim().toLowerCase();
 const matches=CASES.filter(x=>(c.unit==='all'||CZ9.unit(x)===c.unit)&&(!q||[x.title,x.type,x.level,names9(CZ9.districts,CZ9.locate(x)),names9(CZ9.units,CZ9.unit(x))].some(v=>v.toLowerCase().includes(q))));
 return `<section class="filter10"><form id="case-search10" class="case-search10"><label>Search cases<input id="case-query10" name="q" type="search" placeholder="Title, category or district" value="${esc(search10)}"></label><button type="submit" class="primary">Search</button></form><label>Game mode<select id="mode7">${[['career','Career'],['standalone','Standalone'],['training','Guided training'],['challenge','Timed challenge']].map(([k,n])=>`<option value="${k}" ${k===pickMode?'selected':''}>${n}</option>`).join('')}</select></label><label>Specialist unit<select id="unit9"><option value="all" ${c.unit==='all'?'selected':''}>All units</option>${CZ9.units.map(([k,n])=>`<option value="${k}" ${c.unit===k?'selected':''}>${n}</option>`).join('')}</select></label>${t10('Clear filters','clear-search','quiet10')}</section>
 <div class="library-info10"><span>${matches.length} of ${CASES.length} investigations</span><span>${({career:'Earn XP for supported conclusions.',standalone:'Play without affecting career progress.',training:'Practice with immediate lab reports.',challenge:'Complete within 150 simulated minutes.'})[pickMode]}</span></div>
 <div class="library-grid10">${matches.map(x=>{const existing=CZ9.list(state).find(r=>r.id===x.id&&r.mode===pickMode&&!r.result),credited=state.completed.includes(x.id)&&pickMode==='career';return `<article class="casecard"><div class="case-cover10">${tile(sceneTile(x),'casephoto')}<span class="case-level10">${esc(x.level)}</span></div><div class="casecontent"><div class="meta10">${esc(x.type)} · ${esc(names9(CZ9.districts,CZ9.locate(x)))}</div><h3>${esc(x.title)}</h3><p>${esc(x.brief)}</p><div class="case-actions10">${existing?t10('Resume investigation','resume:'+existing.city9.key,'primary'):D(credited?'Career credited':'Open investigation','open:'+x.id,'primary',credited)}${!CZ7.builtins.includes(x)?`<details><summary>Manage custom case</summary>${B('Export author file','exportcase:'+x.id)}${B('Remove','removecase:'+x.id,'danger')}</details>`:''}</div></div></article>`}).join('')||'<div class="empty10">No cases match your filters. Clear the search or choose another unit.</div>'}</div>`;
}
function settings10(){return `<section class="appearance10"><h3>Appearance</h3><p>Choose the workspace color scheme. This preference is saved in this browser.</p><div class="theme-options10">${t10('Night workspace','theme:dark',theme10==='dark'?'primary':'')}${t10('Light workspace','theme:light',theme10==='light'?'primary':'')}</div></section>`}
function hubContent10(){if(screen7==='overview')return dashboard10();if(screen7==='cases')return library10();if(screen7==='saves')return settings10()+panel10Legacy();return ['dispatch','caseload','city','hq','units','intelligence','connections','partners','generate','creator','tutorial'].includes(screen7)?panel10Legacy().replace(/<h2>[^<]*<\/h2>/,''):panel10Legacy()}
function hub10(){const title=label10[screen7]||'Your desk',desc=descriptions10[screen7]||'';const section=groups10.find(([g,items])=>items.some(([id])=>id===screen7))?.[0]||'Workspace';
 return `<div class="page-heading10"><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>${notice10()}<div class="hub-content10">${hubContent10()}</div>`}
function caseHeading10(r){const c=case9(r),task=task10(r),pending=Object.keys(r.extra?.queue||{}).length;return `<div class="case-heading10"><div class="case-head-text10"><div class="meta10">${esc(r.city9.key.toUpperCase())} · ${esc(c.type)} · ${esc(c.level)} · ${esc(r.mode)}</div><h1>${esc(c.title)}</h1><p>${r.result?'Investigation closed':esc(names9(CZ9.districts,r.city9.district))+' · '+esc(names9(CZ9.units,r.city9.unit))}</p></div><div class="case-head-actions10">${t10('All investigations','page:caseload','quiet10')}${!r.result?t10('Recommended next step','go:'+task.tab,'primary'):''}</div></div>${!r.result?`<div class="case-metrics10"><div><span>Evidence</span><strong>${r.found.length}/${c.evidence.length}</strong></div><div><span>Accounts</span><strong>${c.people.filter(p=>r.interviews.includes(p[0]+':0')).length}/${c.people.length}</strong></div><div><span>Lab reports</span><strong>${r.labs.length}/${c.evidence.length}</strong></div><div><span>Pending reports</span><strong>${pending}</strong></div><div class="case-progress10"><span>Documented progress</span><progress max="100" value="${progress9(r)}" aria-label="Investigation documentation progress"></progress><strong>${progress9(r)}%</strong></div></div>`:''}`}
function workflowNav10(r){if(r.result)return '';const task=task10(r);const compact=typeof matchMedia==='function'&&matchMedia('(max-width:700px)').matches;return `<aside class="workflow10" aria-label="Investigation workflow"><details class="workflow-details10" ${compact?'':'open'}><summary>Case workflow <span>${esc(tabLabels10[tab]||tab)}</span></summary><div class="workflow-grid10"><div class="workflow-intro10"><p>Move between steps at any time.</p></div><div class="workflow-recommend10"><small>RECOMMENDED</small><strong>${esc(task.title)}</strong><p>${esc(task.detail)}</p>${t10('Open step','go:'+task.tab,'primary')}</div>${workflow10.map(([g,tabs])=>`<div class="workflow-group10"><h3>${g}</h3>${tabs.map(t=>`<button type="button" data-ten="go:${t}" class="workflow-link10 ${tab===t?'current10':''}" ${tab===t?'aria-current="step"':''}><span class="step-dot10 ${done10(r,t)?'step-done10':''}" aria-hidden="true">${done10(r,t)?'✓':''}</span><span>${tabLabels10[t]}</span></button>`).join('')}</div>`).join('')}</div></details></aside>`}
function styleStatus10(){const c=city9(),t=CZ9.clock(state);document.body.classList.toggle('theme-light10',theme10==='light');document.body.classList.toggle('large',!!settings().large);document.body.classList.toggle('still',!settings().motion);document.body.classList.toggle('night-city9',t.night&&theme10==='dark');document.body.classList.toggle('wet-city9',/rain/i.test(t.weather));document.body.classList.toggle('fog-city9',t.weather==='Fog');document.body.classList.toggle('nav-open10',navOpen10);const status=document.querySelector('#status');if(status)status.textContent='';const togg=document.querySelector('#menu-toggle10');if(togg?.setAttribute)togg.setAttribute('aria-expanded',String(navOpen10))}
function focusWorkspace10(){const main=document.querySelector('.workspace10');if(main?.focus)main.focus({preventScroll:true})}
function applyTheme10(next){theme10=next==='light'?'light':'dark';try{localStorage.setItem('case-zero-ui10',theme10)}catch{};styleStatus10();render()}
function navigate10(page){if(!Object.hasOwn(label10,page))return;navOpen10=false;hub=true;screen7=page;toast7='';stopCamera();render();focusWorkspace10();if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'auto'})}
function jump10(t){if(!R()||R().result||!Object.hasOwn(tabLabels10,t))return;navOpen10=false;hub=false;tab=t;notice='';toast7='';stopCamera();render();if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'auto'})}
function resume10(key,next=false){const r=CZ9.find(state,key);if(!r)return;navOpen10=false;resume9(key,r.result?'Review':next?task10(r).tab:'Briefing');if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'auto'})}
function cmd10(cmd){const [a,x]=cmd.split(':');switch(a){
 case 'page':navigate10(x);break;
 case 'menu':navOpen10=!navOpen10;styleStatus10();break;
 case 'theme':applyTheme10(x|| (theme10==='dark'?'light':'dark'));break;
 case 'next':resume10(x,true);break;
 case 'resume':resume10(x);break;
 case 'go':jump10(x);break;
 case 'clear-search':search10='';city9().unit='all';save();render();break;
 }}
// Re-use the actual legacy case panel and every delegated handler. Move nodes,
// rather than cloning them, to retain the evidence-board canvas and controls.
function wrapCase10(r){
 const oldChildren=Array.from(app.children||[]),shell=document.createElement('div');
 if(!app.replaceChildren||!shell.querySelector){app.innerHTML=shell10('caseload',title9(r),caseHeading10(r)+workflowNav10(r)+app.innerHTML,'My investigations');return}
 shell.innerHTML=shell10('caseload',title9(r),caseHeading10(r)+`<div class="case-layout10 ${r.result?'closed10':''}"><div class="case-body10" id="case-body10"></div>${workflowNav10(r)}</div>`,'My investigations');
 const slot=shell.querySelector('#case-body10');if(!slot)return;
 for(const node of oldChildren){
  if(node.matches('nav,.toolbar,.eyebrow,h1')||(node.matches('.row')&&node.querySelector('[data-action="home"]')))continue;
  if(node.matches('.hud'))node.classList.add('case-tools10');
  if(node.matches('section.panel'))node.classList.add('investigation-panel10');
  slot.appendChild(node);
 }
 app.replaceChildren(...shell.childNodes);
}
render=function(){
 city9();styleStatus10();
 if(hub||!R()||!C()){stopCamera();award();app.innerHTML=shell10(screen7,label10[screen7]||'Your desk',hub10(),groups10.find(([g,v])=>v.some(([k])=>k===screen7))?.[0]||'Workspace');return}
 render10Legacy();wrapCase10(R());styleStatus10();
};
document.addEventListener('click',ev=>{const b=ev.target.closest?.('button[data-ten]');if(!b)return;ev.stopImmediatePropagation();try{cmd10(b.dataset.ten)}catch(e){toast7=e.message;render()}},true);
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&navOpen10){navOpen10=false;styleStatus10();document.querySelector('#menu-toggle10')?.focus?.()}});
document.addEventListener('submit',ev=>{if(ev.target.id==='case-search10'){ev.preventDefault();search10=document.querySelector('#case-query10').value;render()}});
if(!R()){screen7='overview';hub=true}render();
