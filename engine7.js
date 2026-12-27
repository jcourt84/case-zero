/* Case Zero V7 — deterministic fictional case construction and storage. */
(function(g){
'use strict';
const KEY='case-zero-v2', REC=KEY+'-recovery', CATALOG=KEY+'-catalog7';
const builtins=CASES.slice(), baseIds=new Set(builtins.map(c=>c.id));
const modes=['career','standalone','challenge','training'];
const scenes=['shop','office','station','garage'];
const levels=['Beginner','Intermediate','Advanced','Expert'];
const str=(v,n=2000)=>typeof v==='string'&&v.trim().length>0&&v.length<=n&&!/[<>&\u0000-\u001f]/.test(v);
const id=v=>typeof v==='string'&&/^[a-z][a-z0-9_-]{0,55}$/.test(v)&&!['constructor','prototype','__proto__','tostring','valueof'].includes(v);
const uniq=a=>new Set(a).size===a.length;
function validateCase(c){
 const errors=[];
 if(!c||typeof c!=='object')return ['Case must be an object.'];
 if(!id(c.id)||!/^custom-|^generated-/.test(c.id)||baseIds.has(c.id))errors.push('Use a unique custom- or generated- case ID.');
 for(const k of ['title','type','brief','explain'])if(!str(c[k],k==='title'?100:2000))errors.push('Invalid '+k+' (plain text only).');
 if(!scenes.includes(c.scene)||!levels.includes(c.level))errors.push('Choose a supported scene and level.');
 if(!Array.isArray(c.people)||c.people.length<2||c.people.length>5||!c.people.every(p=>Array.isArray(p)&&p.length===5&&id(p[0])&&p.slice(1).every(x=>str(x,500)))||!uniq(c.people?.map(p=>p?.[0])||[])||!uniq(c.people?.map(p=>p?.[1])||[]))errors.push('Provide 2–5 distinct people with IDs, names, roles, accounts and clarification.');
 if(!Array.isArray(c.evidence)||c.evidence.length<2||c.evidence.length>8||!c.evidence.every(e=>e&&id(e.id)&&str(e.name,100)&&str(e.desc,600)&&str(e.lab,600)&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&e.x>=5&&e.x<=95&&e.y>=5&&e.y<=95)||!uniq(c.evidence?.map(e=>e?.id)||[])||!uniq(c.evidence?.map(e=>e?.name)||[]))errors.push('Provide 2–8 distinct evidence items with complete descriptions, lab findings and positions from 5 to 95.');
 if(!c.digital||!id(c.digital.id)||!str(c.digital.name,100)||!str(c.digital.desc,800))errors.push('Independent record is required.');
 if(errors.length)return errors;
 const ids=c.evidence.map(e=>e.id).concat(c.digital.id), names=c.evidence.map(e=>e.name).concat(c.digital.name,c.people.map(p=>p[1]));
 if(!uniq(ids)||!uniq(names)||names.some(n=>['__proto__','constructor','prototype','toString','valueOf'].includes(n)))errors.push('Evidence, records and person labels must be distinct.');
 if(!Array.isArray(c.critical)||!uniq(c.critical)||c.critical.length<2||!c.critical.includes(c.digital.id)||!c.critical.every(x=>ids.includes(x)))errors.push('Select at least two valid critical items including the independent record.');
 if(c.answer!=='insufficient'&&!c.people.some(p=>p[0]===c.answer))errors.push('Answer must reference a person or insufficient evidence.');
 if(!Array.isArray(c.timeline)||c.timeline.length<1||c.timeline.length>12||!c.timeline.every(t=>Array.isArray(t)&&t.length===2&&t.every(v=>str(v,400))))errors.push('Provide 1–12 valid timeline entries.');
 return errors;
}
function seedHash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let h=seedHash(seed);return ()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296}}
const templates=[
 {type:'Missing property',scene:'shop',place:'a neighborhood gallery',object:'a boxed sculpture',record:'Gallery register'},
 {type:'Inventory discrepancy',scene:'office',place:'a community center',object:'a set of donated tablets',record:'Donation register'},
 {type:'Vehicle custody',scene:'garage',place:'a fleet service garage',object:'a company vehicle',record:'Fleet custody register'},
 {type:'Document discrepancy',scene:'office',place:'a public archive',object:'a cataloged collection',record:'Archive register'},
 {type:'Property handover',scene:'station',place:'a transit lost-property office',object:'a sealed property parcel',record:'Property register'}
];
const first=['Avery','Jordan','Riley','Morgan','Reese','Emery','Cameron','Kai','Sasha','Robin','Nora','Drew'];
const last=['Bennett','Hayes','Brooks','Patel','Chen','Rivera','Foster','Morris','Kim','Garcia','Stone','Ellis'];
function generate(seed,level='Intermediate',kind='Any'){
 seed=String(seed).trim().slice(0,80);if(!seed)throw Error('A seed is required.');
 const random=rng(seed),pick=a=>a[Math.floor(random()*a.length)],t=templates.find(t=>t.type===kind)||pick(templates);
 let people=[],used=new Set();for(let i=0;i<3;i++){let name;do{name=pick(first)+' '+pick(last)}while(used.has(name));used.add(name);people.push(['p'+(i+1),name,['Reporting party','Custodian','Witness'][i],['I reported the discrepancy after reviewing the register.','I handled the records that afternoon.','I observed a handover but could not establish authorization.'][i],['The original entry may not reflect the final disposition.','Please compare the signed form with the outside register.','I cannot verify the contents or destination independently.'][i]])}
 const charge=random()<.5, who=pick(people), suffix=seedHash(seed+'|'+level+'|'+t.type).toString(36), object=t.object;
 const c={id:'generated-'+suffix,title:'Case '+suffix.toUpperCase()+' · '+t.type,type:t.type,level:levels.includes(level)?level:'Intermediate',scene:t.scene,
 brief:'A report at '+t.place+' identifies a discrepancy involving '+object+'. Establish the disposition using independent corroboration. Do not assume that a report establishes a criminal act.',people,
 evidence:[
 {id:'entry',name:'Original register entry',x:17,y:39,desc:'The original entry records '+object+' before the disputed handover.',lab:'Document comparison confirms the original entry; it cannot establish later possession.'},
 {id:'form',name:'Handover form',x:28,y:67,desc:charge?'A handover form contains a disputed recipient designation.':'A signed handover form records an authorized transfer.',lab:charge?'The copy is consistent with the retained form, but authorization is disputed.':'The form agrees with the retained authorized copy.'},
 {id:'note',name:'Shift memorandum',x:84,y:35,desc:'A memorandum asks for a reconciliation of the register.',lab:'The memorandum is contemporaneous but does not independently establish responsibility.'},
 {id:'trace',name:'Shared surface trace',x:48,y:48,desc:'A partial mark on a shared surface.',lab:'Insufficient detail for individual identification.'},
 {id:'check',name:'Reconciliation worksheet',x:67,y:61,desc:'A discrepancy between initial and final register entries is documented.',lab:'The discrepancy is confirmed; its significance depends on the independent register.'}],
 digital:{id:'record',name:t.record,desc:charge?'Authenticated independent documentation establishes that '+who[1]+' knowingly retained the property without authorization. The original register and disputed handover corroborate the finding.':'Authenticated independent documentation confirms an approved transfer and accounts for the property. No individual criminal responsibility is established.'},
 timeline:[['Initial entry','Property entered into register'],['Handover','Responsibility transferred or disputed'],['Report','Discrepancy referred for review']],
 answer:charge?who[0]:'insufficient',critical:['entry','form','record'],explain:charge?'The independent record and corroborating documents support a referral concerning '+who[1]+'. A referral is not a finding of guilt.':'The independent register accounts for the property through authorized transfer. The evidence does not support a charging recommendation.'};
 const errors=validateCase(c);if(errors.length)throw Error(errors.join(' '));return c;
}
let catalog=[];
function syncCatalog(list){if(!Array.isArray(list)||list.length>150)throw Error('Invalid case library.');const seen=new Set();for(const c of list){const errors=validateCase(c);if(errors.length||seen.has(c.id))throw Error(errors.join(' ')||'Duplicate case ID.');seen.add(c.id)}catalog=list.slice();CASES.splice(builtins.length,CASES.length-builtins.length,...catalog)}
function readJSON(key){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
function stateErrors(s,includeCatalog=true,skipCity=false){
 if(!s||typeof s!=='object'||typeof s.profile!=='string'||s.profile.length>80||!Number.isFinite(s.xp)||s.xp<0||!Array.isArray(s.completed)||!uniq(s.completed))return ['Invalid profile or career history.'];
 let list=includeCatalog?(s.catalog7??catalog):catalog;if(!Array.isArray(list)||list.length>150||(!skipCity&&(list.some(c=>validateCase(c).length)||!uniq(list.map(c=>c.id)))))return ['Invalid custom case library.'];
 const all=[...builtins,...list];if(s.completed.some(i=>!all.some(c=>c.id===i)))return ['Unknown completed case.'];
 if(s.settings&&(!['Casual','Realistic','Expert'].includes(s.settings.difficulty)||s.settings.volume!==undefined&&(!Number.isFinite(s.settings.volume)||s.settings.volume<0||s.settings.volume>100)))return ['Invalid difficulty.'];
 if(s.achievements7&&(!Array.isArray(s.achievements7)||s.achievements7.some(x=>typeof x!=='string')))return ['Invalid achievements.'];
 if(s.city9&&!skipCity&&typeof globalThis.CZ9!=='undefined'){const err=globalThis.CZ9.validate(s);if(err.length)return err;}
 if(typeof globalThis.CZ12!=='undefined'&&!skipCity){const err=CZ12.validateAcademy(s);if(err.length)return err;}
 if(typeof globalThis.CZ13!=='undefined'&&!skipCity){const err=CZ13.validateCareer(s);if(err.length)return err;}
 const r=s.run;if(!r)return [];
 const c=all.find(c=>c.id===r.id);if(!c||!modes.includes(r.mode)||!['found','labs','interviews','links'].every(k=>Array.isArray(r[k]))||typeof r.notes!=='string'||r.notes.length>20000)return ['Invalid active investigation.'];
 const found=c.evidence.map(e=>e.id);if(!uniq(r.found)||!uniq(r.labs)||!uniq(r.interviews)||r.found.some(i=>!found.includes(i))||r.labs.some(i=>!r.found.includes(i))||r.interviews.some(i=>!c.people.some(p=>i===p[0]+':0'||i===p[0]+':1'))||typeof r.authorized!=='boolean'||typeof r.digital!=='boolean'||(r.digital&&!r.authorized))return ['Invalid evidence or interview progress.'];
 if(r.links.some(l=>!Array.isArray(l)||l.length!==2||l.some(v=>typeof v!=='string'||v.length>150)))return ['Invalid board links.'];
 if(r.result&&(!Number.isFinite(r.result.score)||r.result.score<0||r.result.score>100||!Array.isArray(r.result.parts)||r.result.parts.length!==5||r.result.parts.some(v=>!Number.isFinite(v))||typeof r.result.feedback!=='string'))return ['Invalid case result.'];
 const e=r.extra;if(e&&(!Number.isFinite(e.clock)||e.clock<0||!Number.isFinite(e.spent)||e.spent<0||!e.queue||typeof e.queue!=='object'||Array.isArray(e.queue)||Object.entries(e.queue).some(([k,v])=>!r.found.includes(k)||!Number.isFinite(v))||!Array.isArray(e.custody)||e.custody.some(x=>typeof x!=='string')||!Array.isArray(e.presented)||e.presented.some(x=>!x||typeof x.person!=='string'||typeof x.id!=='string'||typeof x.text!=='string')||!e.positions||typeof e.positions!=='object'||Array.isArray(e.positions)||Object.values(e.positions).some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v)||v<0||v>100))||typeof e.legal!=='string'||typeof e.theory!=='string'))return ['Invalid investigation activity.'];
 if(r.v7&&(!Array.isArray(r.v7.branches)||!Array.isArray(r.v7.activities)||!Array.isArray(r.v7.bookmarks)||!Array.isArray(r.v7.hearing)||r.v7.branches.some(x=>typeof x!=='string')||r.v7.activities.some(x=>typeof x!=='string')||r.v7.bookmarks.some(x=>!Number.isInteger(x)||x<0||x>2)||r.v7.hearing.some(x=>typeof x!=='string')||r.v7.frame!==undefined&&(!Number.isInteger(r.v7.frame)||r.v7.frame<0||r.v7.frame>2)))return ['Invalid V7 activity.'];
 if(s.achievements7&&(!Array.isArray(s.achievements7)||s.achievements7.some(x=>typeof x!=='string')))return ['Invalid achievements.'];
 if(typeof globalThis.CZ12!=='undefined'){const err=CZ12.validateRun(c,r);if(err.length)return err;}
 if(r.result?.recommendation!==undefined&&r.result.recommendation!=='insufficient'&&!c.people.some(p=>p[0]===r.result.recommendation))return ['Invalid recommendation.'];
 if(typeof globalThis.CZ13!=='undefined'){const err=CZ13.validateRun(c,r);if(err.length)return err;}
 return [];
}
function adopt(s){const errors=stateErrors(s);if(errors.length)throw Error(errors.join(' '));syncCatalog(s.catalog7??catalog);s.catalog7=catalog.slice();return s}
function loadState(){
 try{const old=readJSON(CATALOG);if(Array.isArray(old))syncCatalog(old)}catch{}
 const primary=readJSON(KEY), recovery=readJSON(REC);
 if(primary&&!stateErrors(primary).length)return {state:adopt(primary),warning:''};
 if(recovery&&!stateErrors(recovery).length)return {state:adopt(recovery),warning:'Recovered the last valid autosave. Export a backup.'};
 let raw=false;try{raw=!!localStorage.getItem(KEY)}catch{}
 return {state:null,warning:raw?'Saved progress could not be read. Use a slot or import a backup; damaged data is retained under a recovery key on the next save.':''};
}
function saveState(s){
 s.catalog7=catalog.slice();const errors=stateErrors(s);if(errors.length)throw Error(errors.join(' '));
 const old=readJSON(KEY),raw=localStorage.getItem(KEY);
 if(old&&!stateErrors(old).length)localStorage.setItem(REC,JSON.stringify(old));
 else if(raw&&!localStorage.getItem(KEY+'-damaged'))localStorage.setItem(KEY+'-damaged',raw);
 localStorage.setItem(KEY,JSON.stringify(s));
}
function addCase(c){const errors=validateCase(c);if(errors.length)throw Error(errors.join(' '));if(CASES.some(x=>x.id===c.id))throw Error('A case with this ID already exists.');if(catalog.length>=150)throw Error('Custom library limit reached (150). Export a case before removing it.');syncCatalog([...catalog,c])}
function removeCase(cid,s){if(s.run?.id===cid||s.completed.includes(cid)||s.city9?.files.some(r=>r.id===cid)||s.city9?.dispatch.some(d=>d.id===cid))throw Error('This case is active or in career history and cannot be removed.');syncCatalog(catalog.filter(c=>c.id!==cid))}
function evidenceKnown(c,r){return c.evidence.filter(e=>r.found.includes(e.id)).concat(r.digital?[c.digital]:[])}
function review(c,r){const known=evidenceKnown(c,r),e=r.extra||{},requirements=[
 ['Scene documentation',r.found.length>=2,'Document at least two items.'],
 ['Independent corroboration',r.authorized&&r.digital,'Obtain scoped authorization and the independent record.'],
 ['Interview coverage',c.people.every(p=>r.interviews.includes(p[0]+':0')),'Obtain an initial account from every person.'],
 ['Forensic review',r.labs.length>=Math.min(2,c.evidence.length),'Review at least two lab reports.'],
 ['Alternative explanation',!!e.theory?.trim(),'Record a competing explanation on the board.'],
 ['Legal scope',!!e.legal?.trim()||e.difficulty==='Casual','Record the justification or use Casual mode.']
 ];return {known,requirements,ready:requirements.every(x=>x[1])}}
g.CZ7={KEY,REC,builtins,templates,modes,scenes,levels,validateCase,generate,stateErrors,loadState,saveState,adopt,syncCatalog,addCase,removeCase,review,readJSON,seedHash,get catalog(){return catalog.slice()}};
})(globalThis);
