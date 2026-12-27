/* Case Zero 12: documentation, interview and learning systems. No access to answer keys. */
(function(g){
'use strict';
const views=['overview','alternate'], classes=['Supports','Conflicts','Unclear','Context only'], custody=['Documented and sealed','Documentation incomplete','Handling concern — review needed'], questionKinds=['account','clarify','scope','compare','record','pause','leading'];
const lessons=[
 {id:'scene',title:'Scene documentation',principle:'Record observations before drawing conclusions. A damaged object alone does not establish how or when damage occurred.',question:'An object appears damaged. What should you document?',options:['The identity of the person responsible','The observable condition and limitations','A definitive account of the incident'],correct:1,feedback:'Describe what is observable and distinguish it from inference.'},
 {id:'custody',title:'Evidence integrity',principle:'Custody and documentation support the reliability of an item. A gap should be disclosed and reviewed; it does not automatically decide guilt or admissibility.',question:'A transfer has an incomplete record. What is the best response?',options:['Hide the gap','Assume the item is worthless','Document the gap and request a review'],correct:2,feedback:'Preserve the record and flag the gap for appropriate review.'},
 {id:'interview',title:'Interviewing and rapport',principle:'Use non-leading, voluntary questions. Inconsistency, nervousness, silence and demeanor are not proof of dishonesty.',question:'A witness corrects their first account. What is reasonable?',options:['Record both versions and seek corroboration','Automatically treat the witness as guilty','Discard the original account'],correct:0,feedback:'Preserve both versions and assess their sources.'},
 {id:'lab',title:'Forensic limitations',principle:'A comparison may support an association but may not identify a person or establish an offense. Review the report’s stated scope.',question:'A partial impression is insufficient for identification. What can you conclude?',options:['The suspect is excluded','The report cannot establish an identification','The suspect made the impression'],correct:1,feedback:'An insufficient result is neither an identification nor necessarily an exclusion.'},
 {id:'records',title:'Independent corroboration',principle:'A record is useful only within its documented scope. The game uses fictional scoped approval; it does not teach actual legal procedure.',question:'A record documents a person’s association with a location. What follows?',options:['Association establishes responsibility','All other records are unnecessary','Check relevance, limitations and other sources'],correct:2,feedback:'Corroboration is about independent support, not assumptions.'},
 {id:'review',title:'Ethical case review',principle:'A responsible investigation considers competing explanations and information that weakens the initial allegation. Insufficient evidence is a valid result.',question:'The evidence does not establish the reported offense. What is appropriate?',options:['Document uncertainty and recommend further inquiry or insufficient evidence','Select the most suspicious person','Ignore records that weaken the allegation'],correct:0,feedback:'A defensible conclusion reflects the evidence and its limits.'}
];
const fresh=()=>({inspected:[],viewPhotos:[],exam:[],dialogue:[],comparisons:[],timeline:[],assessment:null});
const info=r=>r.v12??=fresh();
const text=(x,n)=>typeof x==='string'&&x.length<=n;
const time=x=>Number.isInteger(x)&&x>=0;
const uniq=a=>new Set(a).size===a.length;
const bool=x=>typeof x==='boolean';
const now=s=>s.city9.time;
const item=(c,id)=>c.evidence.find(e=>e.id===id);
const person=(c,id)=>c.people.find(p=>p[0]===id);
const seen=(r,id)=>r.found.includes(id)||info(r).inspected.includes(id);
const sourceList=(c,r)=>[
 ...c.evidence.filter(e=>r.found.includes(e.id)).map(e=>({id:'e/'+e.id,label:e.name,kind:'Observation',details:e.desc})),
 ...c.evidence.filter(e=>r.labs.includes(e.id)).map(e=>({id:'l/'+e.id,label:e.name+' — examination',kind:'Lab report',details:e.lab})),
 ...c.people.flatMap(p=>[0,1].filter(i=>r.interviews.includes(p[0]+':'+i)).map(i=>({id:'p/'+p[0]+'/'+i,label:p[1]+(i?' — clarification':' — initial account'),kind:'Statement',details:p[3+i]}))),
 ...(r.digital?[{id:'d/'+c.digital.id,label:c.digital.name,kind:'Independent record',details:c.digital.desc}]:[])
];
function mustOpen(r){if(!r||r.result)throw Error('Select an open investigation.')}
function inspect(s,r,id){mustOpen(r);const c=CZ9.caseFor(r);if(!item(c,id))throw Error('Unknown scene item.');const v=info(r);if(!seen(r,id)){v.inspected.push(id);CZ9.tick(s,2)}}
function documentView(s,r,view,zoom,tool){mustOpen(r);if(!views.includes(view)||![1,1.5,2].includes(zoom)||!['Normal','Flashlight','Magnifier'].includes(tool))throw Error('Invalid viewpoint.');const v=info(r);if(v.viewPhotos.some(p=>p.view===view))throw Error('Viewpoint already documented.');v.viewPhotos.push({view,zoom,tool,at:now(s)})}
function examination(s,r,id,note,condition,photo=false){mustOpen(r);const c=CZ9.caseFor(r);if(!item(c,id)||!seen(r,id)||!custody.includes(condition)||!text(note,600)||!bool(photo))throw Error('Inspect the item and provide valid documentation.');let v=info(r),old=v.exam.find(e=>e.id===id);if(old){old.note=note;old.condition=condition;old.photo=old.photo||photo;old.at=now(s)}else v.exam.push({id,note,condition,photo,at:now(s)});}
function collect(s,r,id){mustOpen(r);const c=CZ9.caseFor(r);if(!item(c,id)||!seen(r,id))throw Error('Examine the item first.');if(r.found.includes(id))return false;const v=info(r),d=v.exam.find(x=>x.id===id);if(!d)examination(s,r,id,'','Documentation incomplete');r.found.push(id);r.extra.custody.push(r.extra.clock+' min: collected and sealed '+id);CZ9.tick(s,5);return true}
function questions(c,r,pid){const p=person(c,pid);if(!p)return [];const opened=r.interviews.includes(pid+':0'),clarified=r.interviews.includes(pid+':1'),v=info(r);
 const done=(kind,ref='')=>v.dialogue.some(d=>d.person===pid&&d.kind===kind&&d.ref===ref);
 return [
 {kind:'account',label:'Tell me what you recall.',ok:!opened,ref:''},{kind:'clarify',label:'Could you clarify your earlier statement?',ok:opened&&!clarified,ref:''},
 {kind:'scope',label:'What is the limit of your personal knowledge?',ok:opened&&!done('scope'),ref:''},
 ...c.evidence.filter(e=>r.found.includes(e.id)).map(e=>({kind:'compare',label:'Discuss '+e.name,ok:opened&&!done('compare',e.id),ref:e.id})),
 {kind:'record',label:'Discuss the independent record.',ok:opened&&r.digital&&!done('record'),ref:''},
 {kind:'leading',label:'Practice: ask a leading question',ok:opened&&!done('leading'),ref:''},{kind:'pause',label:'Acknowledge uncertainty and reset the tone.',ok:opened&&done('leading')&&!done('pause'),ref:''}
 ]}
function rapport(r,pid){const logs=info(r).dialogue.filter(d=>d.person===pid);return Math.max(0,Math.min(100,50+logs.reduce((n,l)=>n+(l.kind==='leading'?-20:l.kind==='pause'?12:5),0)))}
function interview(s,r,pid,kind,ref=''){mustOpen(r);const c=CZ9.caseFor(r),p=person(c,pid);if(!p||!questions(c,r,pid).some(q=>q.kind===kind&&q.ref===ref&&q.ok))throw Error('That question is not available.');const v=info(r);let reply;
 if(kind==='account'){r.interviews.push(pid+':0');reply=p[3]}
 if(kind==='clarify'){r.interviews.push(pid+':1');reply=p[4]}
 if(kind==='scope')reply='My initial account is: '+p[3]+' I cannot independently verify another person’s actions.';
 if(kind==='compare')reply='I understand you have documented '+item(c,ref).name+'. My clarification is: '+(r.interviews.includes(pid+':1')?p[4]:p[3])+' I cannot authenticate the item from this interview alone.';
 if(kind==='record')reply='You have the independent record. Please compare its documented scope with my account rather than treating my statement as verification.';
 if(kind==='leading')reply='I do not want to agree with an assumption. Please ask me about what I personally recall.';
 if(kind==='pause')reply='Thank you. I can distinguish my recollection from what I do not know.';
 v.dialogue.push({person:pid,kind,ref,reply,at:now(s)});CZ9.tick(s,5);return reply;
}
function addComparison(s,r,a,b,relation,note){mustOpen(r);const c=CZ9.caseFor(r),ids=sourceList(c,r).map(x=>x.id),v=info(r);if(a===b||!ids.includes(a)||!ids.includes(b)||!classes.includes(relation)||!text(note,800)||!note.trim())throw Error('Choose two different documented sources and explain your assessment.');if(v.comparisons.length>=40)throw Error('Comparison limit reached.');if(v.comparisons.some(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a)))throw Error('These sources have already been compared. Remove the existing comparison to revise it.');v.comparisons.push({a,b,relation,note:note.trim(),at:now(s)})}
function addEvent(s,r,source,when,description,certainty){mustOpen(r);const c=CZ9.caseFor(r),v=info(r);if(v.timeline.length>=30||!sourceList(c,r).some(x=>x.id===source)||!text(when,80)||!when.trim()||!text(description,500)||!description.trim()||!['Reported','Corroborated','Uncertain'].includes(certainty))throw Error('Choose a documented source and enter a time, event and confidence label.');v.timeline.push({source,when:when.trim(),description:description.trim(),certainty,at:now(s)})}
function assess(s,r,hypothesis,alternative,limits){mustOpen(r);if(![hypothesis,alternative,limits].every(x=>text(x,1000)&&x.trim()))throw Error('Complete all three assessment fields.');info(r).assessment={hypothesis:hypothesis.trim(),alternative:alternative.trim(),limits:limits.trim(),at:now(s)};if(r.extra&&!r.extra.theory?.trim())r.extra.theory=alternative.trim()}
function metrics(c,r){const v=info(r);const items=r.found.filter(id=>v.exam.some(x=>x.id===id&&x.note.trim()&&x.photo&&x.condition==='Documented and sealed')).length;return {items,views:v.viewPhotos.length,accounts:c.people.filter(p=>r.interviews.includes(p[0]+':0')).length,comparisons:v.comparisons.length,events:v.timeline.length,assessment:!!v.assessment}}
function answerLesson(s,id,choice){const l=lessons.find(x=>x.id===id);if(!l||!Number.isInteger(choice)||choice<0||choice>=l.options.length)throw Error('Unknown lesson response.');const a=s.academy12??={completed:[]};if(choice===l.correct&&!a.completed.includes(id))a.completed.push(id);return {correct:choice===l.correct,feedback:l.feedback}}
function validateAcademy(s){if(s.academy12===undefined)return [];const a=s.academy12;return !a||!Array.isArray(a.completed)||!uniq(a.completed)||a.completed.some(id=>!lessons.some(l=>l.id===id))?['Invalid academy progress.']:[]}
function validateRun(c,r){if(r.v12===undefined)return [];const v=r.v12;try{
 if(!v||!Array.isArray(v.inspected)||!uniq(v.inspected)||v.inspected.some(id=>!item(c,id)))throw 0;
 if(!Array.isArray(v.viewPhotos)||v.viewPhotos.length>2||!uniq(v.viewPhotos.map(x=>x.view))||v.viewPhotos.some(p=>!views.includes(p.view)||![1,1.5,2].includes(p.zoom)||!['Normal','Flashlight','Magnifier'].includes(p.tool)||!time(p.at)))throw 0;
 if(!Array.isArray(v.exam)||v.exam.length>c.evidence.length||!uniq(v.exam.map(x=>x.id))||v.exam.some(x=>!item(c,x.id)||!(v.inspected.includes(x.id)||r.found.includes(x.id))||!text(x.note,600)||!custody.includes(x.condition)||!bool(x.photo)||!time(x.at)))throw 0;
 if(!Array.isArray(v.dialogue)||v.dialogue.length>c.people.length*(7+c.evidence.length)||!uniq(v.dialogue.map(x=>x.person+'/'+x.kind+'/'+x.ref))||v.dialogue.some(d=>!person(c,d.person)||!r.interviews.includes(d.person+':0')||!questionKinds.includes(d.kind)||!text(d.reply,2000)||!time(d.at)||(d.kind==='compare'?!r.found.includes(d.ref):d.ref!=='')||(d.kind==='clarify'&&!r.interviews.includes(d.person+':1'))||(d.kind==='record'&&!r.digital)))throw 0;
 const sources=sourceList(c,r).map(x=>x.id);
 if(!Array.isArray(v.comparisons)||v.comparisons.length>40||!uniq(v.comparisons.map(x=>[x.a,x.b].sort().join('|')))||v.comparisons.some(x=>x.a===x.b||!sources.includes(x.a)||!sources.includes(x.b)||!classes.includes(x.relation)||!text(x.note,800)||!x.note.trim()||!time(x.at)))throw 0;
 if(!Array.isArray(v.timeline)||v.timeline.length>30||v.timeline.some(x=>!sources.includes(x.source)||!text(x.when,80)||!x.when.trim()||!text(x.description,500)||!x.description.trim()||!['Reported','Corroborated','Uncertain'].includes(x.certainty)||!time(x.at)))throw 0;
 if(v.assessment!==null&&(!v.assessment||!['hypothesis','alternative','limits'].every(k=>text(v.assessment[k],1000)&&v.assessment[k].trim())||!time(v.assessment.at)))throw 0;
 return [];
 }catch{return ['Invalid advanced investigation documentation.']}}
g.CZ12={views,classes,custody,lessons,info,seen,sourceList,inspect,documentView,examination,collect,questions,rapport,interview,addComparison,addEvent,assess,metrics,answerLesson,validateAcademy,validateRun};
})(globalThis);
