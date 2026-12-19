/* Persistent city layer. No network or real-world records. */
(function(g){
'use strict';
const districts=[
 ['downtown','Downtown','Civic offices and municipal archive','Civic archive','office',0],
 ['residential','Residential','Neighborhoods and community facilities','Community center','office',1],
 ['industrial','Industrial','Warehouses and fleet facilities','Fleet service garage','garage',2],
 ['university','University','Learning and research campus','Campus records office','office',3],
 ['waterfront','Waterfront','Arts venues and public riverfront','Harbor gallery','shop',4],
 ['commercial','Commercial','Retail and transit corridors','Commercial plaza','shop',5],
 ['rural','Rural outskirts','Outer villages and travel routes','Transit liaison office','station',6],
 ['hq','Police headquarters','Municipal investigations division','Headquarters','office',7]
];
const units=[['major','Major Crimes'],['financial','Financial Crimes'],['digital','Digital Investigations'],['missing','Missing Persons'],['cold','Cold Cases'],['integrity','Internal Affairs'],['network','Interconnected Investigations']];
const partners=[['morgan','Elena Morgan','Interview coverage and source reliability',9],['hayes','Marcus Hayes','Evidence documentation and lab readiness',10],['chen','Adrian Chen','Record scope and cross-case associations',12]];
const ranks=[[0,'Junior Investigator'],[80,'Detective'],[320,'Senior Detective'],[600,'Lead Investigator'],[900,'Detective Sergeant'],[1300,'Detective Lieutenant'],[1800,'Captain of Investigations']];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k), int=(v,min=0,max=1e9)=>Number.isInteger(v)&&v>=min&&v<=max;
const locate=c=>({midnight:'commercial',archive:'downtown',vanished:'residential',silent:'industrial',numbers:'university',connection:'downtown',fatal:'rural',echoes:'downtown','harbor-art':'waterfront','harbor-grant':'university','harbor-deed':'waterfront','integrity-register':'hq'}[c.id]||({shop:'commercial',office:'downtown',station:'rural',garage:'industrial'}[c.scene])||'downtown');
function unit(c){if(c.id.startsWith('harbor-'))return 'network';if(/financial|fraud/i.test(c.type))return 'financial';if(/cyber|digital/i.test(c.type))return 'digital';if(/missing person/i.test(c.type))return 'missing';if(/cold/i.test(c.type))return 'cold';if(/internal|misconduct/i.test(c.type))return 'integrity';return 'major'}
const label=(list,id)=>list.find(x=>x[0]===id)?.[1]||id;
function rank(s){return ranks.filter(([x])=>s.xp>=x).at(-1)[1]}
function capacity(s){return s.xp>=900?10:s.xp>=320?8:6}
function list(s){return [...s.city9.files,...(s.run?[s.run]:[])]}
function find(s,key){return list(s).find(r=>r.city9.key===key)}
function caseFor(r){return CASES.find(c=>c.id===r.id)}
function log(s,text){const c=s.city9;c.events.push({at:c.time,text:String(text).slice(0,350)});if(c.events.length>90)c.events.shift()}
function attach(s,r){if(!r.city9){const c=caseFor(r);r.city9={key:'f'+s.city9.next++,opened:s.city9.time,deadline:s.city9.time+360,partner:'morgan',unit:unit(c),district:locate(c),deferred:false,task:null,photos:[],zoom:1,closedLogged:!!r.result,overdue:false}}return r.city9}
function init(s){
 if(!s.city9){s.city9={version:9,time:480,next:1,location:'hq',visits:{hq:1},files:[],dispatch:[],nextDispatch:480,events:[],links:[],reputation:50,ambient:false,ambientVolume:15,unit:'all'};log(s,'Westbridge case desk opened. Existing investigation data retained.')}
 if(s.run)attach(s,s.run);
 offer(s);return s.city9
}
function offer(s){const c=s.city9;if(c.time<c.nextDispatch)return;const ids=['harbor-art','harbor-grant','harbor-deed',...CASES.map(c=>c.id)];const seen=new Set(c.dispatch.map(d=>d.id));const occupied=new Set(list(s).filter(r=>r.mode==='career').map(r=>r.id));const candidates=[...new Set(ids)].filter(id=>!seen.has(id)&&!occupied.has(id)&&!s.completed.includes(id)&&CASES.some(x=>x.id===id));
 const count=c.dispatch.length===0?2:1;for(const id of candidates.slice(0,count)){const high=c.dispatch.length%3===2;c.dispatch.push({id,status:'offered',at:c.time,priority:high?'Priority':'Routine',available:c.time});log(s,'Dispatch: '+caseFor({id}).title+' is available.')}
 c.nextDispatch=c.time+60
}
function archive(s){if(s.run){attach(s,s.run);s.city9.files.push(s.run);s.run=null}}
function activate(s,key){init(s);if(s.run?.city9.key===key)return s.run;const i=s.city9.files.findIndex(r=>r.city9.key===key);if(i<0)throw Error('Investigation not found.');const r=s.city9.files.splice(i,1)[0];archive(s);s.run=r;r.city9.deferred=false;return r}
function open(s,id,mode,difficulty){init(s);const c=CASES.find(x=>x.id===id);if(!c||!CZ7.modes.includes(mode))throw Error('Unknown investigation or mode.');
 const previous=list(s).find(r=>r.id===id&&r.mode===mode&&!r.result);if(previous)return activate(s,previous.city9.key);
 if(mode==='career'&&s.completed.includes(id))throw Error('Career credit already recorded. Use another game mode.');
 if(list(s).filter(r=>!r.result).length>=capacity(s))throw Error('Active caseload capacity reached. Complete a case before accepting another.');
 if(list(s).length>=60)throw Error('Case history limit reached. Export a backup, then remove an unneeded closed file.');
 archive(s);s.run={id,mode,found:[],labs:[],interviews:[],authorized:false,digital:false,links:[],notes:'',steps:0,result:null,extra:{clock:0,spent:0,queue:{},custody:[],presented:[],positions:{},legal:'',theory:'',location:'HQ',difficulty:mode==='training'?'Casual':difficulty},v7:{branches:[],activities:[],bookmarks:[],hearing:[],reviewed:false,frame:0}};
 attach(s,s.run);if(mode==='career'){const d=s.city9.dispatch.find(d=>d.id===id);if(d)d.status='accepted'}log(s,'Assigned: '+c.title+' ('+mode+').');return s.run
}
function taskReport(r){const c=caseFor(r),p=r.city9.partner;
 if(p==='morgan')return 'Interview coverage: '+c.people.filter(p=>r.interviews.includes(p[0]+':0')).length+'/'+c.people.length+' initial accounts. Record inconsistencies and compare independent evidence.';
 if(p==='hayes')return 'Evidence documentation: '+r.found.length+'/'+c.evidence.length+' items collected; '+r.labs.length+' completed lab reports. Maintain custody and note limitations.';
 return 'Records review: '+(r.digital?'Independent record retrieved. Compare its scope with other documented sources.':r.authorized?'Authorization recorded; retrieve only the scoped record.':'No independent record retrieved. Document at least two items and explain relevance before requesting access.');
}
function delegate(s,r){if(!r||r.result)throw Error('Choose an open investigation.');const m=r.city9;if(m.task?.status==='pending')throw Error('Partner already reviewing this file.');m.task={status:'pending',due:s.city9.time+20,report:''};log(s,label(partners,m.partner)+' reviewing '+caseFor(r).title+'.')}
function tick(s,n){if(!int(n,0,1440))throw Error('Invalid time increment.');const c=init(s);c.time+=n;
 for(const r of list(s)){if(r.result)continue;const e=r.extra??={clock:0,spent:0,queue:{},custody:[],presented:[],positions:{},legal:'',theory:'',location:'HQ',difficulty:'Realistic'};e.clock+=n;
 for(const [id,due] of Object.entries(e.queue)){if(due<=e.clock){if(!r.labs.includes(id))r.labs.push(id);delete e.queue[id];e.custody.push(e.clock+' min: report returned for '+id);log(s,'Lab report ready: '+caseFor(r).title+' / '+id)}}
 const m=r.city9;if(m.task?.status==='pending'&&m.task.due<=c.time){m.task.status='ready';m.task.report=taskReport(r);log(s,'Partner review ready: '+caseFor(r).title)}
 if(r.mode==='career'&&!m.overdue&&c.time>m.deadline){m.overdue=true;log(s,'Follow-up target exceeded: '+caseFor(r).title+'. Careful review still takes priority.')}
 }
 for(const d of c.dispatch)if(d.status==='deferred'&&d.available<=c.time){d.status='offered';log(s,'Deferred assignment returned: '+caseFor(d).title)}
 offer(s)
}
function travel(s,id){if(!districts.some(x=>x[0]===id))throw Error('Unknown district.');const c=init(s),changed=c.location!==id;c.location=id;c.visits[id]=(c.visits[id]||0)+1;if(changed)tick(s,15);log(s,'Visited '+label(districts,id)+'.')}
function close(s){const r=s.run;if(!r?.result)return;const m=attach(s,r);if(m.closedLogged)return;m.closedLogged=true;
 if(r.mode==='career'){const supported=r.result.parts[4]===30, documented=CZ7.review(caseFor(r),r).requirements.filter(x=>x[1]).length;
 const delta=supported?Math.min(8,2+Math.floor(documented/2)):r.result.parts[4]===0?-6:-2;
 s.city9.reputation=Math.max(0,Math.min(100,s.city9.reputation+delta));m.consequence='Professional review: '+(delta>=0?'+':'')+delta+' reputation. '+(supported?'Supported conclusion.':'Review evidentiary limitations and avoid unsupported recommendations.');const d=s.city9.dispatch.find(d=>d.id===r.id);if(d)d.status='resolved';log(s,caseFor(r).title+' closed. '+m.consequence)
 }else m.consequence='Practice mode: no reputation or career XP change.';
}
function beforeSave(s){init(s);close(s)}
function weather(s){const d=Math.floor(s.city9.time/1440);return ['Clear','Overcast','Rain','Fog','Clear','Light rain'][CZ7.seedHash('westbridge-'+d)%6]}
function clock(s){const t=s.city9.time%1440,h=Math.floor(t/60),m=t%60;return {day:Math.floor(s.city9.time/1440)+1,time:String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'),night:h<6||h>=19,weather:weather(s)}}
function intelligence(s){const rows=[];for(const r of list(s)){const c=caseFor(r);if(!c)continue;const file=r.city9.key,add=(kind,name,details,ref)=>rows.push({file,case:c.title,kind,name,details,ref});
 add('Incident report',c.title,c.brief,'brief');
 if(r.found.length)add('Location',label(districts,r.city9.district),'Declared investigation location; scene items documented.','location');
 for(const p of c.people)if(r.interviews.includes(p[0]+':0'))add('Person',p[1],p[2]+' — '+p[3]+(r.interviews.includes(p[0]+':1')?' '+p[4]:''),'person-'+p[0]);
 for(const e of c.evidence)if(r.found.includes(e.id)){add('Evidence',e.name,e.desc,'evidence-'+e.id);if(r.labs.includes(e.id))add('Lab report',e.name,e.lab,'lab-'+e.id);
 if(e.desc.includes('Harborline Community Trust'))add('Organization','Harborline Community Trust','Documented association: '+e.name+'. Association is not evidence of guilt.','org-'+e.id)}
 if(r.authorized&&r.digital){add('Authorized record',c.digital.name,c.digital.desc,'record-'+c.digital.id);if(/vehicle/i.test(c.type))add('Vehicle record',c.digital.name,c.digital.desc,'vehicle-'+c.digital.id);if(/property|studio/i.test(c.type))add('Property record',c.digital.name,c.digital.desc,'property-'+c.digital.id)}
 if(r.result)add('Case disposition',c.title,r.result.feedback,'disposition');
 }return rows}
function connections(s){const orgs=intelligence(s).filter(r=>r.kind==='Organization'),pairs=[];for(let i=0;i<orgs.length;i++)for(let j=i+1;j<orgs.length;j++)if(orgs[i].file!==orgs[j].file&&orgs[i].case!==orgs[j].case&&orgs[i].name===orgs[j].name)pairs.push([orgs[i],orgs[j]]);return pairs}
function connect(s,a,b,note){const rows=intelligence(s);const x=rows.find(r=>r.file+':'+r.ref===a),y=rows.find(r=>r.file+':'+r.ref===b);if(!x||!y||x.file===y.file)throw Error('Choose documented entries from two different files.');if(!note.trim())throw Error('Document why the entries may be related.');if(s.city9.links.some(l=>l.a===a&&l.b===b||l.a===b&&l.b===a))throw Error('Association already recorded.');if(s.city9.links.length>=100)throw Error('Association limit reached.');s.city9.links.push({a,b,note:note.trim().slice(0,500),at:s.city9.time});log(s,'Cross-case hypothesis recorded.')}
function photo(s,r,item){const c=caseFor(r);if(item!=='overview'&&!r.found.includes(item))throw Error('Inspect the item before documenting it.');if(r.city9.photos.some(p=>p.item===item))throw Error('This scene view is already documented.');r.city9.photos.push({item,at:s.city9.time,zoom:r.city9.zoom});log(s,'Scene documentation saved: '+c.title)}
function remove(s,key){const r=find(s,key);if(!r?.result)throw Error('Only a closed file may be removed.');if(s.run===r)s.run=null;else s.city9.files=s.city9.files.filter(x=>x!==r);s.city9.links=s.city9.links.filter(l=>!l.a.startsWith(key+':')&&!l.b.startsWith(key+':'))}
function validate(s){
 const c=s.city9;if(!c||c.version!==9||!int(c.time,0)||!int(c.next,1)||!int(c.nextDispatch,0)||!districts.some(d=>d[0]===c.location)||!c.visits||typeof c.visits!=='object'||Array.isArray(c.visits)||Object.entries(c.visits).some(([k,v])=>!districts.some(d=>d[0]===k)||!int(v))||!Array.isArray(c.files)||c.files.length>60||!Array.isArray(c.dispatch)||c.dispatch.length>162||!Array.isArray(c.events)||c.events.length>90||!Array.isArray(c.links)||c.links.length>100||!int(c.reputation,0,100)||typeof c.ambient!=='boolean'||!int(c.ambientVolume,0,100)||!['all',...units.map(u=>u[0])].includes(c.unit))return ['Invalid living-city data.'];
 const all=[...CZ7.builtins,...(s.catalog7??CZ7.catalog)];const ids=new Set(all.map(c=>c.id)),keys=new Set();
 for(const r of [...c.files,...(s.run?[s.run]:[])]){if(!r||CZ7.stateErrors({...s,city9:undefined,run:r},true,true).length)return ['Invalid saved investigation in city.'];const m=r.city9;if(!m||!/^f[1-9][0-9]*$/.test(m.key)||keys.has(m.key)||Number(m.key.slice(1))>=c.next||!int(m.opened)||!int(m.deadline)||m.deadline<m.opened||!partners.some(p=>p[0]===m.partner)||!units.some(u=>u[0]===m.unit)||!districts.some(d=>d[0]===m.district)||typeof m.deferred!=='boolean'||typeof m.closedLogged!=='boolean'||typeof m.overdue!=='boolean'||![1,1.5,2].includes(m.zoom)||!Array.isArray(m.photos)||m.photos.length>9||m.photos.some(p=>!p||!int(p.at)||![1,1.5,2].includes(p.zoom)||!(p.item==='overview'||r.found.includes(p.item))))return ['Invalid dossier metadata.'];keys.add(m.key);if(m.task&&(!['pending','ready'].includes(m.task.status)||!int(m.task.due)||typeof m.task.report!=='string'||m.task.report.length>700))return ['Invalid partner task.'];if(m.consequence!==undefined&&(typeof m.consequence!=='string'||m.consequence.length>500))return ['Invalid outcome note.']}
 if(new Set(c.dispatch.map(d=>d?.id)).size!==c.dispatch.length||c.dispatch.some(d=>!d||!ids.has(d.id)||!['offered','accepted','deferred','resolved'].includes(d.status)||!['Priority','Routine'].includes(d.priority)||!int(d.at)||!int(d.available)))return ['Invalid dispatch log.'];
 if(c.events.some(e=>!e||!int(e.at)||typeof e.text!=='string'||e.text.length>350)||c.links.some(l=>!l||typeof l.a!=='string'||typeof l.b!=='string'||!keys.has(l.a.split(':')[0])||!keys.has(l.b.split(':')[0])||typeof l.note!=='string'||l.note.length>500||!int(l.at)))return ['Invalid city activity log.'];
 return [];
}
g.CZ9={districts,units,partners,ranks,rank,capacity,locate,unit,label,init,list,find,caseFor,open,activate,archive,log,tick,travel,delegate,beforeSave,clock,intelligence,connections,connect,photo,remove,validate};
})(globalThis);
