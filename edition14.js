/* Case Zero Public Release — the presentation and release-management layer.
   The inherited case, score, city, and save engines remain compatible. */
'use strict';
const release14={
 version:'14.0',
 help:{
 Briefing:'Read the assignment and identify what remains unknown. No conclusion is expected yet.',
 Scene:'Inspect annotations before collecting items. Use the observation list if a hotspot is difficult to select.',
 Evidence:'Check your inventory and custody notes. Collecting an item does not establish its meaning.',
 Laboratory:'Submit relevant sealed items and review limits. Some reports require advancing simulated time.',
 Interviews:'Record initial accounts, then ask clarifying questions. Compare them with documented records.',
 Legal:'Explain the scope of the fictional request. Avoid treating vague suspicion as evidence.',
 Digital:'Retrieve only after the limited request is approved. The digital lab will then unlock.',
 RecordsLab:'Review each authorized extract, document its limits, and save your analysis.',
 Surveillance:'Review available simulated frames and bookmark observations you find relevant.',
 Board:'Connect known items and add a competing explanation. Connections are your hypotheses.',
 Synthesis:'Compare independent sources, build your timeline, and explicitly document uncertainty.',
 Partner:'Ask a partner for a review. The response is guidance, not proof.',
 Conference:'Review the completeness of your documentation, including potentially conflicting sources.',
 Prosecutor:'Check documentation and limitations before deciding your recommendation.',
 Review:'Choose the recommendation that the evidence supports. Insufficient evidence is a valid conclusion.',
 Map:'Use fictional locations to navigate the case.',
 Phone:'Check messages related to the investigation.'
 }
};
const render14Base=render, hub14Base=hubContent10, navigate14Base=navigate10, backup14Base=cmd7;
const support14=groups10.find(g=>g[0]==='Support')[1];
support14.push(['welcome','Welcome'],['about','About Case Zero']);
Object.assign(label10,{welcome:'Welcome',about:'About Case Zero',privacy:'Privacy & saves',credits:'Credits'});
Object.assign(descriptions10,{about:'Learn about the simulation and the public edition.',privacy:'Understand your local data and how to keep your progress safe.',credits:'The people, tools, and imagery behind the fictional city.'});
let welcome14=!restored7.state, crossTab14=false;
let initialRecovery14=restored7.warning||'', dismissedWarning14='';
const b14=(label,action,cls='',disabled=false)=>'<button type="button" class="'+esc(cls)+'" data-release14="'+esc(action)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
function storage14(){
 const key='case-zero-v14-storage-probe';let usable=false, data={};
 try{localStorage.setItem(key,'ok');usable=localStorage.getItem(key)==='ok';localStorage.removeItem(key)}catch{}
 for(const [n,k] of [['primary',KEY],['recovery',KEY+'-recovery'],['slot1',KEY+'-slot-1'],['slot2',KEY+'-slot-2'],['slot3',KEY+'-slot-3'],['damaged',KEY+'-damaged']]){
  try{const raw=localStorage.getItem(k);if(!raw){data[n]='Empty';continue}
   if(n==='damaged'){data[n]='Preserved';continue}
   const parsed=JSON.parse(raw);data[n]=CZ7.stateErrors(parsed).length?'Needs review':'Valid';
  }catch{data[n]='Unavailable or invalid'}
 }
 return {usable,...data};
}
function notices14(){
 const lines=[];
 if(crossTab14)lines.push('Progress changed in another tab. Export this tab’s progress if needed, then reload to continue with the newer save. Using multiple tabs may overwrite local data.');
 if(initialRecovery14)lines.push(initialRecovery14);
 if(warning&&warning!==initialRecovery14&&warning!==dismissedWarning14)lines.push(warning);
 return lines.length?'<div class="release-alert14" role="alert">'+lines.map(t=>'<p>'+esc(t)+'</p>').join('')+'<div class="row">'+t10('Save management','page:saves','quiet10')+b14('Dismiss notice','dismiss','quiet10')+'</div></div>':'';
}
function welcomeMarkup14(){
 const saved=!!restored7.state||!!state.run||state.completed.length>0||CZ9.list(state).length>0;
 const resume=focusFile10();
 return '<div class="welcome14"><section class="release-hero14" aria-labelledby="welcome-title14"><div class="hero-copy14"><div class="edition14">Public Release Edition · V14.0</div><h1 id="welcome-title14">Every clue.<br>Every question.<br><span>One investigation.</span></h1><p>Step into Westbridge as a detective. Examine scenes, interview witnesses, test your theories and build a defensible recommendation in an immersive fictional investigation simulator.</p><div class="hero-actions14">'+(saved?(resume?t10('Continue investigation','next:'+resume.city9.key,'primary'):t10('Open your dashboard','page:overview','primary')):b14('Start guided investigation','guided','primary'))+t10('Browse cases','page:cases','quiet10')+'</div><p class="hero-meta14">Free to play · No account required · Local saves</p></div></section>'+notices14()+
 '<section class="start-section14"><div class="section-head14"><h2>Choose your path</h2><p>New to Case Zero? Start with guided practice, or jump directly into a case.</p></div><div class="start-grid14">'+
 '<article class="start-card14"><div class="start-media14 start-academy14"></div><div class="start-copy14"><h3>Detective academy</h3><p>Six short lessons introduce evidence, interviews, corroboration and review. Practice without affecting career progress.</p>'+t10('Open academy','page:academy','primary')+'</div></article>'+
 '<article class="start-card14"><div class="start-media14 start-cases14"></div><div class="start-copy14"><h3>Case library</h3><p>Twelve authored cases, plus procedural and custom investigations. Learn at your own pace or take a career assignment.</p>'+t10('Explore investigations','page:cases','quiet10')+'</div></article>'+
 '<article class="start-card14"><div class="start-media14 start-career14"></div><div class="start-copy14"><h3>Your detective career</h3><p>Manage assignments, compare evidence across files and earn rank and simulation achievements.</p>'+t10('Enter headquarters','page:overview','quiet10')+'</div></article></div></section>'+
 '<section class="restore14"><div><h2>Returning to Westbridge?</h2><p>Continue in the same browser or import a previous complete backup. Progress is never uploaded by the game.</p></div>'+t10('Manage or restore saves','page:saves','primary')+'</section></div>';
}
function about14(){
 return '<section class="release-info14"><div class="info-cover14"></div><h2>Case Zero</h2><p>Explore the fictional city of Westbridge and practice structured detective reasoning through original investigations. Gather evidence, evaluate its limitations, develop competing explanations and submit a recommendation.</p><p>Play a career, standalone case, guided investigation or timed challenge. Advanced tools include the evidence board, digital records, case synthesis, post-case review and the investigation creator.</p><h3>Simulation boundaries</h3><p>All persons, locations, agencies and incidents are fictional. This game is entertainment and general educational practice, not official police training, legal guidance or forensic instruction. Its procedures and scoring are simplified.</p><p>Some investigations involve criminal incidents, conflict and references to injury; content is presented without graphic visuals. Case answers are intentionally concealed during normal play, but the local client code includes authored solutions.</p><h3>Public Release Edition</h3><p>Version 14.0 preserves the V13 gameplay and data format. No account, server-side database, paid API, or downloads are required beyond the browser’s normal website assets.</p><div class="row">'+t10('Read privacy information','page:privacy','quiet10')+t10('Credits','page:credits','quiet10')+t10('Open field guide','page:tutorial','primary')+'</div></section>';
}
function privacy14(){
 return '<section class="release-info14"><h2>Your data stays in your browser</h2><p>Case Zero does not use accounts, analytics scripts, advertising trackers, external investigation databases, microphones or cameras. Gameplay is processed locally. The hosting provider may record ordinary website access information, such as IP address, browser information and requested files.</p><h3>What is stored</h3><p>Your detective display name, career experience, active and closed case records, personal notes, user-created case definitions, game settings and save slots are kept in browser local storage. The game also stores the previous valid autosave when possible. No progress is intentionally transmitted by the game.</p><h3>Control your progress</h3><p>Export a complete backup before using a different browser, device or site address, clearing site data, or installing a new edition. Private browsing may discard progress on exit. Clearing site data in your browser removes local progress and preferences. Keep exported JSON private; author files and complete backups can include hidden solutions or your written notes.</p><h3>Reporting a problem</h3><p>Describe the issue and your browser/device when contacting the project owner. Do not send a full save or personal details unless you choose to share them knowingly.</p><div class="row">'+t10('Manage saves and backups','page:saves','primary')+t10('About Case Zero','page:about','quiet10')+'</div></section>';
}
function credits14(){
 return '<section class="release-info14"><h2>Created by NorthStar SiteCraft</h2><p>Case Zero is an original browser game developed through iterative design, testing and refinement by NorthStar SiteCraft, with AI-assisted development and fictional writing.</p><h3>Artwork and audio</h3><p>Illustrative environments and portraits are original AI-generated assets created for Case Zero. They do not depict real investigations or actual evidence. Sound effects and environmental audio are synthesized locally in the browser.</p><h3>Technology</h3><p>HTML, CSS and JavaScript. Browser local storage provides saved progress, with JSON export and recovery. The game uses no required external libraries or paid APIs at runtime.</p><h3>Project</h3><p>NorthStar SiteCraft designs websites and interactive web applications.</p><a class="credit-link14" href="https://northstarsitecraft.com/" target="_blank" rel="noopener noreferrer">Visit NorthStar SiteCraft (opens an external website)</a></section>';
}
function saveHealth14(){
 const d=storage14(),entries=[['Current autosave','primary'],['Previous autosave','recovery'],['Slot 1','slot1'],['Slot 2','slot2'],['Slot 3','slot3'],['Damaged copy','damaged']];
 return '<section class="section12 save-health14"><h2>Local save health</h2><p role="status">'+(d.usable?'Browser storage accepted a small diagnostic write.':'Browser storage is blocked or full. Export your progress before closing this page.')+'</p><dl class="save-status14">'+entries.map(([name,key])=>'<div><dt>'+name+'</dt><dd>'+esc(d[key])+'</dd></div>').join('')+'</dl><p>These checks validate stored snapshots, not narrative correctness. A backup is your best protection against browser data loss.</p><div class="row">'+B('Export complete backup','backup','primary')+b14('Recheck storage','check-storage','quiet10')+b14('Download unreadable save for recovery','export-damaged','quiet10',d.damaged!=='Preserved'&&d.primary!=='Unavailable or invalid'&&d.primary!=='Needs review')+'</div><p class="muted">The unreadable-copy download is for troubleshooting only, not a directly importable backup. It may include private notes and case answers.</p></section>';
}
hubContent10=function(){
 if(screen7==='about')return about14();
 if(screen7==='privacy')return privacy14();
 if(screen7==='credits')return credits14();
 const content=hub14Base();
 if(screen7==='saves')return saveHealth14()+content;
 return content;
};
function exitWelcome14(){welcome14=false;document.body.classList.remove?.('welcome-mode14')}
navigate10=function(page){
 if(page==='welcome'){welcome14=true;navOpen10=false;stopCamera();stopAmbient9();render();document.querySelector('#welcome-title14')?.focus?.({preventScroll:true});if(typeof window!=='undefined')window.scrollTo(0,0);return}
 exitWelcome14();return navigate14Base(page);
};
const resume14Base=resume10;
resume10=function(key,next=false){exitWelcome14();return resume14Base(key,next)};
cmd7=function(cmd){
 if(cmd==='backup'){
  const slots={};for(let i=1;i<=3;i++)slots[i]=CZ7.readJSON(KEY+'-slot-'+i);
  download5('case-zero-v14-backup.json',JSON.stringify({format:'case-zero-v9',state,slots},null,2));return
 }
 return backup14Base(cmd);
};
function command14(action){
 if(action==='guided'){exitWelcome14();new9('midnight','training');return}
 if(action==='dismiss'){crossTab14=false;initialRecovery14='';dismissedWarning14=warning;render();return}
 if(action==='check-storage'){render();return}
 if(action==='export-damaged'){
  let raw=null;try{raw=localStorage.getItem(KEY+'-damaged')||localStorage.getItem(KEY)}catch{}
  if(raw===null)throw Error('No readable raw save copy is available.');
  download5('case-zero-v14-unreadable-save.json',JSON.stringify({format:'case-zero-diagnostic-only',raw,notice:'Private diagnostic copy, not a directly importable game backup.'},null,2));return
 }
}
function focus14Snapshot(){
 const el=document.activeElement;if(!el||!app.contains?.(el))return null;
 const attrs=['data-ten','data-twelve','data-thirteen','data-seven','data-nine','data-five','data-action','data-release14'];
 const attr=attrs.find(a=>el.hasAttribute?.(a));
 return {id:el.id,attr,value:attr?el.getAttribute(attr):null};
}
function restoreFocus14(f,changed){
 if(!f||!document.querySelector||!app.querySelectorAll)return;
 let node=null;
 if(!changed){
  if(f.id)node=Array.from(app.querySelectorAll('[id]')).find(x=>x.id===f.id);
  if(!node&&f.attr)node=Array.from(app.querySelectorAll('['+f.attr+']')).find(x=>x.getAttribute(f.attr)===f.value&&!x.disabled)
 }
 if(node&&!node.disabled){node.focus?.({preventScroll:true});return}
 const heading=app.querySelector('.case-heading10 h1,.page-heading10 h1,#welcome-title14');
 if(heading?.setAttribute){heading.setAttribute('tabindex','-1');heading.focus?.({preventScroll:true})}
}
// On narrow screens, prevent keyboard focus from moving under the open navigation drawer.
const status14Base=styleStatus10, cmd14Base=cmd10;
function drawer14(){
 const narrow=typeof matchMedia==='function'&&matchMedia('(max-width:980px)').matches;
 const workspace=app.querySelector('.workspace10');
 if(workspace&&'inert' in workspace)workspace.inert=Boolean(narrow&&navOpen10);
}
styleStatus10=function(){status14Base();drawer14()};
cmd10=function(cmd){
 const menu=cmd==='menu';cmd14Base(cmd);
 if(menu&&typeof matchMedia==='function'&&matchMedia('(max-width:980px)').matches){
  if(navOpen10)(app.querySelector('.sidebar10 .selected10')||app.querySelector('.sidebar10 button'))?.focus?.();
  else document.querySelector('#menu-toggle10')?.focus?.();
 }
};
globalThis.addEventListener?.('resize',drawer14);
let viewKey14='';
render=function(){
 const prev=viewKey14,f=focus14Snapshot();
 document.body.classList.toggle('welcome-mode14',welcome14);
 if(welcome14){styleStatus10();app.innerHTML=welcomeMarkup14();document.querySelector('#welcome-title14')?.setAttribute?.('tabindex','-1');viewKey14='welcome';restoreFocus14(f,prev!==viewKey14);return}
 render14Base();drawer14();viewKey14=hub?'hub:'+screen7:'case:'+R()?.city9?.key+':'+tab;
 const n=notices14(),workspace=app.querySelector('.workspace10');
 if(n&&workspace)workspace.insertAdjacentHTML('afterbegin',n);
 if(!hub&&R()&&!R().result&&release14.help[tab]){
  const panel=app.querySelector('#case-body10 section.panel');
  if(panel)panel.insertAdjacentHTML('afterbegin','<details class="context14"><summary>Need help with this step?</summary><p>'+esc(release14.help[tab])+' Use Save buttons before changing steps. <span class="muted">Case answers are not provided by guidance.</span></p></details>');
 }
 // Apply accessible names to small inherited controls whose labels are not associated.
 for(const el of Array.from(app.querySelectorAll?.('input[placeholder],textarea[placeholder]')||[])){
  if(!el.getAttribute?.('aria-label')&&!el.labels?.length)el.setAttribute?.('aria-label',el.getAttribute('placeholder'));
 }
 restoreFocus14(f,prev!==viewKey14);
};
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('button[data-release14]');if(!b)return;
 ev.stopImmediatePropagation();try{command14(b.dataset.release14)}catch(e){toast7=e.message;exitWelcome14();navigate10(b.dataset.release14==='guided'?'overview':'saves');toast7=e.message;render()}
},true);
// This is an advisory: browsers do not provide an atomic cross-tab save transaction.
globalThis.addEventListener?.('storage',ev=>{
 if(ev.key===KEY&&ev.oldValue!==ev.newValue){crossTab14=true;const existing=app.querySelector('.release-alert14');if(!existing){(app.querySelector('.workspace10')||app.querySelector('.welcome14')||app).insertAdjacentHTML('afterbegin',notices14())}else{existing.outerHTML=notices14()}}
});
render();
