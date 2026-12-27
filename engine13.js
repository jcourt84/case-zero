/* Case Zero 13 — simulated record review, case hearing, and career development. */
(function(g){
'use strict';
const statuses=['Reviewed — relevant','Reviewed — context only','Review needed'];
// Additional fictional extracts of the authorized packet; never real records.
// They deliberately provide provenance/context rather than a new answer key.
const authored={
 midnight:[['Transfer register','Warehouse intake','Before incident report','Receipt of transferred stock recorded by the receiving department.','The record covers stock receipt, not the condition of the display.'],['Administrative note','Inventory reconciliation','Review phase','The draft inventory and retained receipt are separate records.','A draft cannot by itself establish a loss.']],
 archive:[['Catalog record','Conservation desk','Catalog update','The collection register uses a replacement catalog identifier.','A changed identifier is not a change of possession.'],['Records message','Archive liaison','Review phase','Check both the transfer paperwork and the receiving department register.','The liaison message is a request, not independent confirmation.']],
 vanished:[['Welfare liaison','Authorized welfare office','Follow-up','The liaison is limiting disclosure to welfare status and the adult’s privacy request.','No private destination or device data is supplied.'],['Event scheduling record','Community office','Report phase','The scheduled-event record is limited to attendance status.','Absence alone does not establish an offense.']],
 silent:[['Fleet register','Fleet administration','Transfer review','The register covers an authorized vehicle transfer.','The entry does not establish who physically handled every item.'],['Service desk note','Garage records office','Review phase','Reconcile release paperwork with fleet records.','A disputed entry requires corroboration.']],
 numbers:[['Ledger extract','Independent audit desk','Reconciliation','Review the duplicate-payment reference and linked approval records.','A ledger entry alone does not establish intent.'],['Review correspondence','Independent auditor','Audit phase','The authorized audit packet includes authenticated correspondence used in its review.','Read the audit conclusion and scope together.']],
 connection:[['Change audit','Independent system review','Review phase','The scoped review addresses the reported record changes.','A shared terminal or account cannot identify a particular user by itself.'],['Support record','System custodian','Correction review','The review covers whether the correction was approved.','This is a fictional record extract, not a system access log from a real device.']],
 fatal:[['Review status','Independent medical office','Follow-up','The review remains undetermined and supplies no additional cause determination.','Uncertainty is not evidence of a particular cause or person.'],['Referral cover note','Records liaison','Review phase','The file was referred for independent review of the documented information.','A referral is not a finding.']],
 echoes:[['Archive receipt','Independent archive review','Reconciliation','The review considered authenticated correspondence and receipt records.','The material must be assessed in the scope of the historical collection transfer.'],['Catalog context','Archive liaison','Review phase','Historical and current catalog references may describe the same collection.','A label alone cannot establish possession or intent.']],
 'harbor-art':[['Facility register','Conservation desk','Rotation period','The authorized register covers receipt in the scheduled exhibit transfer.','Sponsorship is not custody.'],['Scheduling note','Gallery administration','Review phase','A rotation schedule and a facility receipt serve different purposes.','A planned move does not by itself confirm delivery.']],
 'harbor-grant':[['Audit cross-reference','Grant review unit','Reconciliation','The independent audit considers duplicate payments and related approval correspondence.','Sponsor identification alone does not establish an individual’s intent.'],['Grant context','Program administration','Review phase','The reconciliation request records an administrative concern.','The request itself is not proof of misconduct.']],
 'harbor-deed':[['Identifier register','Property records office','Correction review','The authorized register records an administrative identifier correction.','An identifier is distinct from an ownership determination.'],['Lease context','Studio records office','Review phase','A tenancy entry concerns use of the premises.','Tenancy association does not establish ownership.']],
 'integrity-register':[['Quality review','Independent quality office','Amendment review','The audit distinguishes the clerical correction from the missing review mark.','A process deficiency does not establish intent.'],['Review notice','Inventory desk','Follow-up','The omission was referred to quality review.','Referral does not identify who caused the omission.']]
};
const text=(x,n)=>typeof x==='string'&&x.length<=n, nonempty=(x,n)=>text(x,n)&&!!x.trim(), int=x=>Number.isInteger(x)&&x>=0;
const uniq=a=>new Set(a).size===a.length;
const fresh=()=>({records:[],analysis:'',disclosure:[],conference:null,hearing:{answers:[],source:'',reflection:'',completed:false,at:null}});
const info=r=>r.v13||fresh(), edit=r=>r.v13??=fresh();
const known=(c,r)=>CZ12.sourceList(c,r);
function packet(c,r){
 if(!r.authorized||!r.digital)return [];
 const out=[{id:'root',kind:'Authorized finding',source:c.digital.name,when:'Independent review',body:c.digital.desc,limit:'Use this finding only within the scope of the fictional authorized record.'}];
 for(const [i,row] of (authored[c.id]||[
  ['Packet cover','Independent records liaison','Review phase','The authorized packet is limited to the independent record identified in this case.','The cover entry adds no facts about the alleged offense.'],
  ['Scope note','Records review desk','Follow-up','Compare the authorized record with independently documented scene and interview sources.','This contextual note does not authenticate other sources.']
 ]).entries())out.push({id:'extract-'+(i+1),kind:row[0],source:row[1],when:row[2],body:row[3],limit:row[4]});
 return out;
}
function requireOpen(r){if(!r||r.result)throw Error('Select an open investigation.')}
function reviewRecord(s,r,id,status,note,source=''){
 requireOpen(r);const c=CZ9.caseFor(r),rows=packet(c,r);
 if(!rows.some(x=>x.id===id)||!statuses.includes(status)||!nonempty(note,800)||source!==''&&!known(c,r).some(x=>x.id===source))throw Error('Retrieve the authorized packet, choose a valid status and write a review note.');
 const v=edit(r);const record={id,status,note:note.trim(),source,at:s.city9.time};const i=v.records.findIndex(x=>x.id===id);if(i<0)v.records.push(record);else v.records[i]=record;
}
function analysis(s,r,note){requireOpen(r);if(!packet(CZ9.caseFor(r),r).length||!nonempty(note,1800))throw Error('Retrieve the authorized packet and write an analysis.');edit(r).analysis=note.trim()}
const disclosureStatuses=['Included in review','Limitations flagged','Further review needed'];
function disclose(s,r,source,status,note){requireOpen(r);const c=CZ9.caseFor(r);if(!known(c,r).some(x=>x.id===source)||!disclosureStatuses.includes(status)||!text(note,600)||status!=='Included in review'&&!note.trim())throw Error('Choose a documented source and explain any concern.');const v=edit(r);const record={source,status,note:note.trim(),at:s.city9.time};const i=v.disclosure.findIndex(x=>x.source===source);if(i<0)v.disclosure.push(record);else v.disclosure[i]=record}
function checklist(c,r){
 const v=info(r),src=known(c,r),req=CZ7.review(c,r).requirements;
 return [
 {name:'Original review requirements',ok:req.every(x=>x[1]),detail:'Record evidence, accounts, legal scope, lab findings and a competing explanation.'},
 {name:'Authorized digital packet reviewed',ok:packet(c,r).length>0&&packet(c,r).every(x=>v.records.some(y=>y.id===x.id&&y.status!=='Review needed'))&&!!v.analysis.trim(),detail:'Review all packet extracts and write a limited analysis.'},
 {name:'Documented-source disclosure review',ok:src.length>0&&src.every(x=>v.disclosure.some(y=>y.source===x.id&&y.status!=='Further review needed')),detail:'Review all documented sources, including those that may weaken your theory.'},
 {name:'Competing explanation and limitations',ok:!!r.v12?.assessment,detail:'Save the three-field case synthesis assessment.'}
 ];
}
function conference(s,r,note){requireOpen(r);if(!nonempty(note,1000))throw Error('Write a short conference note.');const review=checklist(CZ9.caseFor(r),r);const v=edit(r);v.conference={ready:review.every(x=>x.ok),passed:review.filter(x=>x.ok).length,note:note.trim(),at:s.city9.time};return v.conference}
const hearingQuestions=[
 {id:'scope',role:'Review chair',q:'How should you present the selected source?',opts:['As proof of guilt on its own','With its origin, scope and limitations','As an opinion without identifying its source'],correct:1,feedback:'A source should be described accurately, including what it cannot establish.'},
 {id:'disclosure',role:'Defense reviewer',q:'A documented item weakens your working theory. What should happen?',opts:['Include it and explain its relevance','Remove it from the review packet','Treat the item as automatically inadmissible'],correct:0,feedback:'A fair review includes contrary material. Actual disclosure rules depend on jurisdiction; this is a fictional exercise.'},
 {id:'uncertainty',role:'Review chair',q:'If the documentation does not support the recommendation, what is appropriate?',opts:['Recommend a finding anyway','Select the most suspicious person','Report the limitations and request further review if needed'],correct:2,feedback:'A review should not overstate the evidence or force a charging decision.'},
 {id:'testimony',role:'Defense reviewer',q:'You cannot independently confirm a detail in a statement. How do you answer?',opts:['State that you cannot verify it and distinguish the source’s statement from your own knowledge','Guess from the statement','Claim that the person must be lying'],correct:0,feedback:'Accurately distinguish what you personally know from what was reported.'}
];
function hearingAnswer(r,qid,option){if(!r?.result)throw Error('Submit the original case recommendation before the mock hearing.');const q=hearingQuestions.find(x=>x.id===qid);if(!q||!Number.isInteger(option)||option<0||option>=q.opts.length)throw Error('Invalid hearing response.');if(q.correct===option&&!info(r).hearing.answers.includes(qid)){edit(r).hearing.answers.push(qid)}return {correct:q.correct===option,feedback:q.feedback}}
function finishHearing(s,r,source,reflection){if(!r?.result||info(r).hearing.completed)throw Error('Select a closed file with an unfinished hearing.');const c=CZ9.caseFor(r),src=known(c,r);if(info(r).hearing.answers.length!==hearingQuestions.length||!nonempty(reflection,1000)||!(src.length?src.some(x=>x.id===source):source==='none'))throw Error('Complete all four responses, select a documented source (or no source if none available) and write a reflection.');Object.assign(edit(r).hearing,{source,reflection:reflection.trim(),completed:true,at:s.city9.time})}
function outcome(c,r){if(!r.result)return null;const v=info(r),review=checklist(c,r);return {label:r.result.parts[4]===30?(r.result.recommendation==='insufficient'?'Supported insufficient-evidence closure':'Supported recommendation'):'Further review needed',detail:r.result.parts[4]===30?'The original case evaluation found support for the submitted recommendation. This does not determine a conviction.':'The original case evaluation found incomplete support or an incorrect conclusion; review the debrief.',packet:review.filter(x=>x.ok).length,hearing:v.hearing.completed}}
const tracks=[['records','Digital records specialist','Review and analyze one authorized packet in a career file.'],['documentation','Evidence documentation','Fully document at least three collected scene items in career files.'],['review','Professional review','Complete a post-case hearing on a career investigation.'],['academy','Academy graduate','Complete all six detective academy lessons.']];
function career(s){const rs=CZ9.list(s).filter(r=>r.mode==='career'),closed=rs.filter(r=>r.result),out={open:rs.length-closed.length,closed:closed.length,supported:closed.filter(r=>r.result.parts[4]===30).length,mean:closed.length?Math.round(closed.reduce((n,r)=>n+r.result.score,0)/closed.length):null,records:rs.filter(r=>{const v=info(r),p=packet(CZ9.caseFor(r),r);return p.length&&p.every(x=>v.records.some(y=>y.id===x.id&&y.status!=='Review needed'))&&v.analysis.trim()}).length,documented:rs.reduce((n,r)=>n+r.found.filter(id=>r.v12?.exam?.some(x=>x.id===id&&x.note.trim()&&x.photo&&x.condition==='Documented and sealed')).length,0),hearings:closed.filter(r=>info(r).hearing.completed).length,academy:(s.academy12?.completed||[]).length};return out}
function qualifications(s){const m=career(s);return {records:m.records>=1,documentation:m.documented>=3,review:m.hearings>=1,academy:m.academy===6}}
const careerInfo=s=>s.career13??={focus:'records',certificates:[]};
function setFocus(s,id){if(!tracks.some(t=>t[0]===id))throw Error('Unknown development track.');careerInfo(s).focus=id}
function claim(s,id){if(!tracks.some(t=>t[0]===id)||!qualifications(s)[id])throw Error('Complete the development goal first.');const c=careerInfo(s);if(!c.certificates.includes(id))c.certificates.push(id)}
function validateCareer(s){if(s.career13===undefined)return [];const v=s.career13;return v&&tracks.some(t=>t[0]===v.focus)&&Array.isArray(v.certificates)&&uniq(v.certificates)&&v.certificates.every(id=>tracks.some(t=>t[0]===id))?[]:['Invalid development record.']}
function validateRun(c,r){
 if(r.v13===undefined)return [];
 const v=r.v13;try{
 const ids=packet(c,r).map(x=>x.id),src=known(c,r).map(x=>x.id);
 if(!v||!Array.isArray(v.records)||!uniq(v.records.map(x=>x.id))||v.records.some(x=>!ids.includes(x.id)||!statuses.includes(x.status)||!nonempty(x.note,800)||x.source!==''&&!src.includes(x.source)||!int(x.at))||!text(v.analysis,1800)||v.analysis&&!ids.length)throw 0;
 if(!Array.isArray(v.disclosure)||!uniq(v.disclosure.map(x=>x.source))||v.disclosure.some(x=>!src.includes(x.source)||!disclosureStatuses.includes(x.status)||!text(x.note,600)||x.status!=='Included in review'&&!x.note.trim()||!int(x.at)))throw 0;
 if(v.conference!==null&&(!v.conference||typeof v.conference.ready!=='boolean'||!int(v.conference.passed)||v.conference.passed>4||v.conference.ready!==(v.conference.passed===4)||!nonempty(v.conference.note,1000)||!int(v.conference.at)))throw 0;
 const h=v.hearing;if(!h||!Array.isArray(h.answers)||!uniq(h.answers)||h.answers.some(x=>!hearingQuestions.some(q=>q.id===x))||typeof h.completed!=='boolean'||!text(h.reflection,1000)||!text(h.source,150)||(!r.result&&(h.answers.length||h.completed)))throw 0;
 if(h.completed){if(h.answers.length!==hearingQuestions.length||!h.reflection.trim()||!(src.length?src.includes(h.source):h.source==='none')||!int(h.at))throw 0}else if(h.source!==''||h.reflection!==''||h.at!==null)throw 0;
 return [];
 }catch{return ['Invalid digital, disclosure or hearing documentation.']}
}
g.CZ13={statuses,disclosureStatuses,tracks,hearingQuestions,info,known,packet,reviewRecord,analysis,disclose,checklist,conference,hearingAnswer,finishHearing,outcome,career,qualifications,careerInfo,setFocus,claim,validateCareer,validateRun};
})(globalThis);
