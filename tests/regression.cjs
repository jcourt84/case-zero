// Developer-only regression harness. Node.js is not needed to play.
// Uses a small DOM stub to exercise actual handlers and storage without a browser.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scripts=['cases.js','expand.js','citycases.js','engine7.js','engine9.js','engine12.js','engine13.js','game.js','immersive.js','edition7.js','edition9.js','edition10.js','edition12.js','edition13.js','edition14.js'];
function session(initial={},fresh=false){
 const values=new Map(Object.entries(initial)),fields=new Map(),listeners=[];
 function element(){return {innerHTML:'',textContent:'',value:'',checked:false,style:{},remove(){},classList:{toggle(){},add(){}},appendChild(){},insertAdjacentHTML(_,html){this.innerHTML+=html},querySelector(){return element()},querySelectorAll(){return []},addEventListener(type,fn,capture){listeners.push({type,fn,capture})}}}
 const app=element(),status=element(),doc={querySelector(s){if(s==='#app')return app;if(s==='#status')return status;if(!fields.has(s))fields.set(s,element());return fields.get(s)},body:element(),addEventListener(){},createElement:element};
 const context=vm.createContext({document:doc,localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)},console,confirm:()=>true,alert:()=>{},setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask,Blob,URL,Math,Date,JSON});
 const run=s=>vm.runInContext(s,context);
 for(const f of scripts)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
 if(!fresh)run("exitWelcome14();render()");
 function click(action,five=false){let stopped=false;const b={dataset:five?{five:action}:{action}},ev={target:{closest:()=>b},stopImmediatePropagation:()=>{stopped=true}};for(const l of listeners.filter(l=>l.type==='click').sort((a,b)=>Number(!!b.capture)-Number(!!a.capture))){l.fn(ev);if(stopped)break}}
 return {run,click,fields,values,app,doc}
}
function check(x,label){assert.ok(x,label);console.log('PASS '+label)}
const s=session(),j=s.run;
j('cmd9("screen:cases")');
check((s.app.innerHTML.match(/class="casecard"/g)||[]).length===12,'case library contains eight original and four new cases');
check(!s.app.innerHTML.includes(j('CASES[0].explain')),'solution absent from menu');
check(j('CASES.length')===12,'twelve authored cases present');
j('render=function(){}');
for(let i=0;i<600;i++){
 const a=j(`CZ7.generate("seed-${i}",CZ7.levels[${i}%4],CZ7.templates[${i}%5].type)`);
 assert.equal(j(`CZ7.validateCase(${JSON.stringify(a)}).length`),0);
 assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(j(`CZ7.generate("seed-${i}",CZ7.levels[${i}%4],CZ7.templates[${i}%5].type)`))));
}
check(true,'600 deterministic generated cases pass structural validation');
check(j('CZ7.validateCase({...CZ7.generate("bad"),critical:["missing"]}).length')>0,'invalid critical references rejected');
check(j('CZ7.validateCase({...CZ7.generate("bad"),title:"<script>"}).length')>0,'markup in author data rejected');
j('start("midnight","career")');
for(const id of ['glass','receipt','log','print','inventory','receipt'])s.click('collect:'+id);
check(j('R().found.length')===5,'collection deduplicates');
for(const id of ['mercer','carter','reed','mitchell']){s.click('ask:'+id+':0');s.click('ask:'+id+':1')}
j('cmd7("branch:mercer:scope");cmd7("branch:mercer:reliability");cmd7("branch:mercer:corroborate")');
check(j('R().v7.branches.length')===3,'branch interview choices persist');
for(const id of ['glass','receipt','log','print','inventory'])s.click('lab:'+id);
s.click('wait',true);
check(j('R().labs.length')===5,'all queued reports return');
j('cmd7("lab-answer:glass:guilt");cmd7("lab-answer:glass:limited")');
check(j('R().v7.activities.length')===1,'incorrect lab answer rejected; correct interpretation recorded');
j('cmd7("lab-match:glass:receipt");cmd7("lab-match:glass:glass")');check(j('R().v7.activities.includes("glass:match")'),'lab source matching records correct answer');
s.doc.querySelector('#legal5').value='Scope limited to inventory';s.click('legal',true);s.click('authorize');s.click('digital');
check(j('R().authorized&&R().digital'),'records authorization and retrieval');
j('cmd7("bookmark");cmd7("frame-next");cmd7("bookmark")');
check(j('R().v7.bookmarks.length')===2,'surveillance frame bookmarks');
s.doc.querySelector('#a').value='Display glass';s.doc.querySelector('#b').value='Daniel Mercer';s.click('link');
check(j('R().links.length')===1,'board link persists');
s.doc.querySelector('#notes').value='Test notes';s.click('notes');
s.doc.querySelector('#theory5').value='Administrative discrepancy';s.click('theory',true);
j('cmd7("prosecutor")');check(j('R().v7.reviewed'),'prosecutor prerequisites');
j('cmd7("hearing:0:1");cmd7("hearing:1:2");cmd7("hearing:2:1")');
check(j('R().v7.hearing.length')===3,'mock courtroom exercise');
s.doc.querySelector('#conclusion').value='insufficient';s.click('submit');
check(j('R().result.score')===100&&j('state.xp')===100,'legacy scoring and career credit retained');
check(j('state.achievements7.includes("career")'),'achievement earned');
j('CZ7.addCase(CZ7.generate("persisted"));save();cmd7("slot-save:1");start(CZ7.catalog[0].id,"challenge")');
check(j('R().mode')==='challenge','challenge mode');
check(j('CZ7.stateErrors(state).length')===0,'new state validates');
const copy=session(Object.fromEntries(s.values));
check(copy.run('CZ7.catalog.length')===1&&copy.run('R().mode')==='challenge'&&copy.run('state.xp')===100,'generated case and career history migrate on reload');
copy.run('render=function(){};cmd7("slot-load:1")');
check(copy.run('state.xp')===100&&copy.run('R().result.score')===100,'slot restore');
copy.run('start("archive","training")');
check(copy.run('extra().difficulty')==='Casual','training mode overrides lab timing');
const legacy={profile:'Jamie',xp:80,completed:['archive'],run:{id:'midnight',mode:'career',found:['glass'],labs:[],interviews:[],authorized:false,digital:false,links:[],notes:'Legacy note',steps:0,result:null,extra:{clock:5,spent:0,queue:{},custody:[],presented:[],positions:{},legal:'',theory:'',location:'HQ',difficulty:'Realistic'}},settings:{difficulty:'Realistic',sound:false,large:false,motion:true}};
const old=session({'case-zero-v2':JSON.stringify(legacy)});
check(old.run('state.profile')==='Jamie'&&old.run('state.xp')===80&&old.run('R().notes')==='Legacy note','V5 profile, XP, active run and notes retained');
old.run('render=function(){}');old.click('collect:receipt');old.values.set('case-zero-v2','corrupt');const recovery=session(Object.fromEntries(old.values));
check(recovery.run('R().found.includes("glass")')&&recovery.run('warning.includes("Recovered")'),'corrupt primary falls back to previous valid autosave');
check(recovery.run('CZ7.stateErrors({...state,xp:-1}).length')>0,'malformed save rejected');
// V9 acceptance tests — actual state mutation handlers, no browser needed.
const city=session(),k=city.run;k('render=function(){}');
check(k('state.city9.dispatch.filter(d=>d.status==="offered").length')===2,'initial dispatch offers');
check(k('CZ9.clock(state).time')==='08:00','starting city clock');
k('cmd9("travel:waterfront")');check(k('state.city9.location==="waterfront"&&state.city9.visits.waterfront===1&&state.city9.time===495'),'district travel and persistent visit count');
k('cmd9("defer:harbor-art")');check(k('state.city9.dispatch.find(d=>d.id==="harbor-art").status')==='deferred','dispatch defer');
k('cmd9("wait:60")');check(k('state.city9.dispatch.find(d=>d.id==="harbor-art").status')==='offered','deferred dispatch returns');
k('cmd9("accept:harbor-art")');check(k('R().id==="harbor-art"&&state.city9.dispatch.find(d=>d.id==="harbor-art").status==="accepted"'),'accept dispatch');
city.click('collect:manifest');city.click('collect:receipt');city.click('lab:receipt');k('cmd9("partner:hayes");cmd9("delegate");cmd9("photo:overview");cmd9("photo:manifest")');
check(k('R().city9.photos.length')===2,'capture overview and collected item');
const first=k('R().city9.key');
k('cmd9("accept:harbor-grant")');city.click('collect:grant');city.click('collect:register');
check(k('CZ9.list(state).filter(r=>!r.result).length')===2,'multiple active investigations');
check(k('CZ9.find(state,"'+first+'").found.includes("manifest")'),'suspended investigation retains progress');
check(k('!CZ9.intelligence(state).some(row=>row.kind==="Authorized record")'),'restricted independent records absent');
check(k('CZ9.connections(state).length')===1,'documented shared organization detected in two cases');
k('const testPair=CZ9.connections(state)[0];CZ9.connect(state,testPair[0].file+":"+testPair[0].ref,testPair[1].file+":"+testPair[1].ref,"Compare sponsor records without assuming guilt.");save()');
check(k('state.city9.links.length')===1,'cross-case hypothesis stored');
k('cmd9("wait:30")');
check(k('CZ9.find(state,"'+first+'").labs.includes("receipt")'),'background case lab completes');
check(k('CZ9.find(state,"'+first+'").city9.task.status')==='ready','background partner review completes');
check(k('CZ9.find(state,"'+first+'").city9.task.report.includes("Evidence documentation")'),'partner report specific to documentation');
k('cmd9("resume:'+first+'")');check(k('R().id==="harbor-art"&&R().city9.photos.length===2'),'case switch restores dossier and photos');
city.doc.querySelector('#legal5').value='Scoped conservation register';city.click('legal',true);city.click('authorize');city.click('digital');
check(k('CZ9.intelligence(state).some(row=>row.kind==="Authorized record"&&row.file===R().city9.key)'),'authorized record indexed after retrieval');
city.click('collect:schedule');city.click('collect:trace');for(const id of ['curator','porter','visitor']){city.click('ask:'+id+':0');city.click('ask:'+id+':1')}
for(const id of ['manifest','schedule','trace'])city.click('lab:'+id);
k('cmd9("wait:30")');city.doc.querySelector('#conclusion').value='insufficient';city.click('submit');
check(k('R().result.parts[4]===30&&state.city9.reputation>50'),'supported sufficient-information disposition rewards professionalism');
check(k('state.city9.dispatch.find(d=>d.id==="harbor-art").status')==='resolved','dispatch resolved on closure');
const rep=k('state.city9.reputation');k('save();save()');check(k('state.city9.reputation')===rep,'reputation exactly once per closure');
k('cmd9("district-case:harbor-deed");cmd9("wait:1440")');
check(k('CZ9.clock(state).day===2'),'day transition persists');
check(k('CZ7.stateErrors(state).length')===0,'city state validates');
const reload=session(Object.fromEntries(city.values));reload.run('render=function(){}');
check(reload.run('CZ9.list(state).length')===3&&reload.run('state.city9.links.length')===1&&reload.run('state.city9.location')==='waterfront','reload retains multiple dossiers, links and district');
reload.run('cmd7("slot-save:2");cmd9("wait:60");cmd7("slot-load:2")');
check(reload.run('CZ9.list(state).length')===3,'slot restores all dossiers');
check(reload.run('CZ7.stateErrors({...state,city9:{...state.city9,files:[null]}}).length')>0,'invalid parked case rejected');
reload.run('CZ7.addCase(CZ7.generate("city-custom"));save();start(CZ7.catalog[0].id,"standalone");save()');
check(reload.run('CZ9.list(state).some(r=>r.id===CZ7.catalog[0].id)'),'custom case remains playable with city layer');
check(reload.run('CZ7.stateErrors(state).length')===0,'complete city/custom save valid');
// Explicit raw V7 save with generated case, achievement ledger and active V7 interactions.
const generated=k('CZ7.generate("real-v7-migration")');
const v7save={profile:'V7 Detective',xp:320,completed:['midnight','archive'],catalog7:[generated],settings:{difficulty:'Realistic',sound:false,large:false,motion:true,volume:35},achievements7:['career','creator','first-item'],run:{id:generated.id,mode:'career',found:['entry','form'],labs:['entry'],interviews:['p1:0'],authorized:false,digital:false,links:[],notes:'Retained V7 notebook',steps:0,result:null,extra:{clock:35,spent:10,queue:{},custody:['collected entry'],presented:[],positions:{},legal:'Scope note',theory:'Alternative',location:'HQ',difficulty:'Realistic'},v7:{branches:['p1:scope'],activities:['entry:match'],bookmarks:[],hearing:[],reviewed:false,frame:0}}};
const mig=session({'case-zero-v2':JSON.stringify(v7save),'case-zero-v2-slot-3':JSON.stringify(v7save)});
check(mig.run('state.profile==="V7 Detective"&&state.xp===320&&state.completed.length===2&&CZ7.catalog.length===1&&state.achievements7.includes("creator")'),'V7 profile, career, custom catalog and achievement preservation');
check(mig.run('R().notes==="Retained V7 notebook"&&R().v7.branches.length===1&&R().extra.clock===35&&!!R().city9.key'),'V7 active investigation adopted without progress reset');
mig.run('render=function(){};cmd7("slot-load:3")');
check(mig.run('R().notes==="Retained V7 notebook"&&state.city9.version===9'),'legacy V7 slot migrates');
const currentCity=mig.run('JSON.parse(JSON.stringify(state))');
mig.run('cmd9("wait:60")');
mig.run('replaceState('+JSON.stringify(currentCity)+',{1:'+JSON.stringify(currentCity)+',2:null,3:'+JSON.stringify(v7save)+'})');
check(mig.run('state.city9.time===480&&!!CZ7.readJSON(KEY+"-slot-1")&&!!CZ7.readJSON(KEY+"-slot-3")'),'complete backup restore preserves city and legacy slots');
const ui=session();
for(const screen of ['city','hq','dispatch','caseload','cases','intelligence','connections','units','partners','career','generate','creator','saves','tutorial']){
 ui.run('cmd9("screen:'+screen+'")');
 check(ui.app.innerHTML.length>400,'hub render '+screen);
}
check(!ui.app.innerHTML.includes(ui.run('CASES[8].explain')),'no normal hub solution text');
// V10 presentation regression checks: real handler/state logic with simulated DOM.
const design=session(),u=design.run;
check(design.app.innerHTML.includes('Welcome back')&&design.app.innerHTML.includes('Dashboard')&&design.app.innerHTML.includes('My investigations'),'V10 default dashboard and grouped navigation');
check(design.app.innerHTML.includes('New assignments')&&design.app.innerHTML.includes('Department activity'),'dashboard metrics and activity');
for(const p of ['overview','dispatch','caseload','cases','city','hq','units','intelligence','connections','partners','career','generate','creator','tutorial','saves']){
 u('cmd10("page:'+p+'")');check(design.app.innerHTML.includes('layout10')&&design.app.innerHTML.includes('aria-label="Main navigation"'),'V10 page renders '+p)
}
u('cmd10("page:cases")');check((design.app.innerHTML.match(/class="casecard"/g)||[]).length===12,'V10 library displays all authored cases');
u('search10="Empty Gallery";render()');check((design.app.innerHTML.match(/class="casecard"/g)||[]).length===1,'case library text search');
u('cmd10("clear-search")');check((design.app.innerHTML.match(/class="casecard"/g)||[]).length===12,'clear filters restores case list');
u('cmd10("theme:light")');check(u('theme10==="light"')&&design.values.get('case-zero-ui10')==='light','light appearance preference persists');
u('cmd10("theme:dark")');check(design.values.get('case-zero-ui10')==='dark','dark appearance preference persists');
u('start("midnight","career")');
check(u('task10(R()).tab==="Scene"'),'empty case recommended next action is scene examination');
check(design.app.innerHTML.includes('Case workflow')&&design.app.innerHTML.includes('Evidence inventory'),'active case has workflow navigation');
u('cmd10("go:Interviews")');check(u('tab==="Interviews"'),'workflow navigation goes to requested legacy section');
u('cmd10("page:overview")');check(design.app.innerHTML.includes('Continue your case')&&design.app.innerHTML.includes('Go to recommended step'),'dashboard resumes existing case');
u('cmd10("next:"+R().city9.key)');check(u('tab==="Scene"&&!hub'),'dashboard opens recommended case step');
check(!design.app.innerHTML.includes(u('CASES[0].explain')),'no answer on active V10 screen');

// V12 functional and persistence checks for the advanced workflows.
const advanced=session(),a=advanced.run;
a('cmd10("page:academy")');
check(advanced.app.innerHTML.includes('Detective academy')&&advanced.app.innerHTML.includes('Scene documentation'),'academy navigation and lesson content');
a('command12("lesson:scene:0")');check(a('state.academy12.completed.length')===0,'incorrect answer does not complete lesson');
a('command12("lesson:scene:1");command12("lesson:scene:1")');check(a('state.academy12.completed.length')===1,'correct answer completes lesson once');
a('render=function(){};command12("training")');check(a('R().mode==="training"&&state.xp===0'),'guided training opens without XP');
check(a('CZ12.sourceList(C(),R()).length')===0,'source ledger hides unknown information');
check(a('scene12(C(),R()).includes("Alternate viewpoint")&&!scene12(C(),R()).includes(C().explain)'),'scene has alternate viewpoint and hides solution');
assert.throws(()=>a('CZ12.collect(state,R(),"glass")'),/Examine/);check(true,'collection blocked prior to examination');
a('command12("inspect:glass");command12("inspect:glass")');check(a('R().v12.inspected.length===1&&R().extra.clock===2'),'inspection deduplicates time and documentation');
advanced.doc.querySelector('#item-note12').value='Panel observed; timing uncertain.';
advanced.doc.querySelector('#item-condition12').value='Documented and sealed';
a('command12("item-photo");command12("collect");command12("collect")');
check(a('R().found.length===1&&R().v12.exam[0].photo&&R().v12.exam[0].note.includes("timing")&&R().extra.clock===7'),'examination, photo and collection persist without repeat time');
check(a('CZ12.metrics(C(),R()).items')===1,'documented item quality indicator');
a('command12("photo-view");command12("view:alternate");command12("tool:Magnifier");command12("photo-view")');
check(a('R().v12.viewPhotos.length===2&&R().v12.viewPhotos[1].zoom===2'),'both viewpoints and magnification recorded');
assert.throws(()=>a('command12("photo-view")'),/already/);check(true,'duplicate view photo blocked');
check(a('sceneItems12(C()).length+Math.ceil(C().evidence.length/2)===C().evidence.length'),'both viewpoints cover all scene items');
assert.throws(()=>a('CZ12.interview(state,R(),"mercer","clarify")'),/not available/);check(true,'clarification requires initial account');
a('command12("ask:mercer:account:");command12("ask:mercer:clarify:");command12("ask:mercer:compare:glass")');
check(a('R().interviews.length===2&&R().v12.dialogue.length===3'),'advanced interview updates original interview progress');
check(a('R().v12.dialogue[2].reply.includes("Display glass")'),'evidence-specific discussion uses documented item');
assert.throws(()=>a('CZ12.interview(state,R(),"mercer","compare","receipt")'),/not available/);check(true,'unknown evidence cannot be presented');
assert.throws(()=>a('CZ12.interview(state,R(),"mercer","record")'),/not available/);check(true,'unauthorized records cannot be discussed');
const beforeRapport=a('CZ12.rapport(R(),"mercer")');
a('command12("ask:mercer:leading:")');check(a('CZ12.rapport(R(),"mercer")')<beforeRapport,'leading question reduces conversation rapport');
a('command12("ask:mercer:pause:")');check(a('CZ12.rapport(R(),"mercer")')>beforeRapport-20,'acknowledging uncertainty improves rapport');
check(a('interview12(C(),R()).includes("Conversation rapport")&&!interview12(C(),R()).includes(C().explain)'),'interview transcript and no solution');
check(a('CZ12.sourceList(C(),R()).length')===3,'ledger includes only collected item and two recorded accounts');
assert.throws(()=>a('CZ12.addComparison(state,R(),"e/glass","e/receipt","Unclear","Test")'),/different documented/);check(true,'unknown source comparison rejected');
a('CZ12.addComparison(state,R(),"e/glass","p/mercer/0","Unclear","Timing is not confirmed.")');
assert.throws(()=>a('CZ12.addComparison(state,R(),"p/mercer/0","e/glass","Conflicts","Test")'),/already/);check(true,'reversed duplicate comparison blocked');
a('CZ12.addEvent(state,R(),"p/mercer/0","18:00","Reported leaving","Reported");CZ12.addEvent(state,R(),"e/glass","Unknown","Damaged panel observed","Uncertain");command12("event-up:1")');
check(a('R().v12.timeline[0].when==="Unknown"'),'timeline entries reorder');
a('CZ12.assess(state,R(),"Reported discrepancy","Alternative explanation","No independent authentication yet");save()');
check(a('CZ7.stateErrors(state).length')===0,'advanced documentation validates in saved state');
check(a('summary12(C(),R()).includes("Timing is not confirmed.")&&!summary12(C(),R()).includes(C().explain)'),'synthesis shows saved comparison without answer');
const advancedKey=a('R().city9.key');
a('start("archive","standalone");save()');
check(a('!R().v12||R().v12.dialogue.length===0'),'other dossier has independent documentation');
a('resume9("'+advancedKey+'","Synthesis");save()');
check(a('R().v12.timeline.length===2&&R().v12.assessment.alternative==="Alternative explanation"'),'case switch retains synthesis and timeline');
const updated=session(Object.fromEntries(advanced.values));
check(updated.run('R().v12.dialogue.length===5&&state.academy12.completed.includes("scene")&&R().v12.viewPhotos.length===2'),'V12 reload retains documentation and academy');
updated.run('render=function(){};cmd7("slot-save:1");command12("remove-event:0");cmd7("slot-load:1")');
check(updated.run('R().v12.timeline.length===2'),'V12 slot restores timeline');
check(updated.run('CZ7.stateErrors({...state,run:{...R(),v12:{...R().v12,inspected:["bad"]}}}).length>0'),'invalid advanced reference rejected');
check(updated.run('CZ7.stateErrors({...state,academy12:{completed:["bogus"]}}).length>0'),'invalid academy progress rejected');
updated.run('command12("remove-comparison:0");command12("remove-event:0")');check(updated.run('R().v12.comparisons.length===0&&R().v12.timeline.length===1'),'remove comparison and timeline entry');
check(updated.run('state.xp===0&&state.completed.length===0'),'advanced training and academy do not grant career credit');
const oldV10=session(Object.fromEntries(s.values));check(oldV10.run('state.xp===100&&CZ7.catalog.length===1'),'V10 save with career credit and custom catalog preserved');

check(updated.run('R().extra.theory==="Alternative explanation"'),'synthesis fills blank legacy alternative theory');
updated.run('R().extra.theory="Existing board theory";CZ12.assess(state,R(),"Updated working explanation","Different competing theory","Limits");save()');
check(updated.run('R().extra.theory==="Existing board theory"'),'synthesis preserves existing board theory');
const full=session(),f=full.run;f('render=function(){};start("midnight","career");for(const e of C().evidence){CZ12.inspect(state,R(),e.id);CZ12.examination(state,R(),e.id,"Observation and limits","Documented and sealed",true);CZ12.collect(state,R(),e.id)}');
f('for(const p of C().people){CZ12.interview(state,R(),p[0],"account");CZ12.interview(state,R(),p[0],"clarify")}');
for(const id of ['glass','receipt','log','print','inventory'])full.click('lab:'+id);
full.click('wait',true);full.doc.querySelector('#legal5').value='Scope limited to authorized warehouse records';full.click('legal',true);full.click('authorize');full.click('digital');
check(f('CZ12.sourceList(C(),R()).some(x=>x.kind==="Independent record")&&CZ12.sourceList(C(),R()).filter(x=>x.kind==="Lab report").length===5'),'authorized record and returned lab reports populate ledger');
f('CZ12.interview(state,R(),"mercer","record");CZ12.assess(state,R(),"Reported discrepancy","Transfer explanation","Scope limits");cmd7("prosecutor")');
check(f('R().v7.reviewed'),'advanced workflow integrates with original prosecutor review');
full.doc.querySelector('#conclusion').value='insufficient';full.click('submit');
check(f('R().result.score===100&&state.xp===100'),'complete advanced case retains original scoring and career credit');
check(f('CZ7.stateErrors(state).length===0'),'closed advanced case validates');
const variety=session(),vv=variety.run;vv('render=function(){}');
for(let i=0;i<12;i++){vv(`start(CASES[${i}].id,"standalone");CZ12.inspect(state,R(),C().evidence[0].id);CZ12.collect(state,R(),C().evidence[0].id);CZ12.interview(state,R(),C().people[0][0],"account");save();if(CZ7.stateErrors(state).length)throw Error("Invalid state");R().result={score:0,parts:[0,0,0,0,0],feedback:"Test closure"};save()`)}
check(vv('CZ9.list(state).length===12&&CZ9.list(state).every(r=>r.v12.dialogue.length===1)'),'advanced workflows valid across all twelve authored cases');
vv('CZ7.addCase(CZ7.generate("advanced-compatibility"));start(CZ7.catalog[0].id,"training");CZ12.inspect(state,R(),C().evidence[0].id);CZ12.collect(state,R(),C().evidence[0].id);CZ12.interview(state,R(),C().people[0][0],"account");save()');
check(vv('CZ7.stateErrors(state).length===0&&R().v12.dialogue.length===1'),'advanced workflow supports procedurally generated case');

// V13 records, review, hearing and professional development.
const release=session(),z=release.run;z('render=function(){};start("midnight","career")');
check(z('CZ13.packet(C(),R()).length===0&&recordsLab13(C(),R()).includes("Awaiting authorized record")'),'V13 digital lab locked before authorization');
assert.throws(()=>z('CZ13.reviewRecord(state,R(),"root","Reviewed — relevant","Note")'),/Retrieve/);check(true,'unretrieved record review rejected');
assert.throws(()=>z('CZ13.hearingAnswer(R(),"scope",1)'),/Submit/);check(true,'post-case hearing unavailable on open case');
z('for(const e of C().evidence){CZ12.inspect(state,R(),e.id);CZ12.examination(state,R(),e.id,"Observed condition","Documented and sealed",true);CZ12.collect(state,R(),e.id)}');
z('for(const p of C().people){CZ12.interview(state,R(),p[0],"account");CZ12.interview(state,R(),p[0],"clarify")}');
for(const id of ['glass','receipt','log','print','inventory'])release.click('lab:'+id);
release.click('wait',true);release.doc.querySelector('#legal5').value='Scope limited to warehouse records';release.click('legal',true);release.click('authorize');
check(z('R().authorized&&!R().digital&&CZ13.packet(C(),R()).length===0'),'authorization alone does not reveal packet');
release.click('digital');
check(z('CZ13.packet(C(),R()).length===3&&recordsLab13(C(),R()).includes("Transfer register")'),'retrieval opens case-specific packet');
check(z('!recordsLab13(C(),R()).includes(C().explain)'),'digital lab does not display authored debrief');
assert.throws(()=>z('CZ13.reviewRecord(state,R(),"root","Reviewed — relevant","Note","e/not-known")'),/valid status/);check(true,'invalid comparison source rejected');
release.doc.querySelector('#record-status13').value='Reviewed — relevant';release.doc.querySelector('#record-note13').value='Warehouse receipt reconciles reported stock.';release.doc.querySelector('#record-link13').value='e/receipt';
z('command13("save-record:root")');check(z('R().v13.records[0].source==="e/receipt"'),'digital note and source link stored');
z('CZ13.reviewRecord(state,R(),"root","Review needed","Check time","e/log")');check(z('R().v13.records.length===1&&R().v13.records[0].status==="Review needed"'),'review updates without duplicate');
z('filter13="no match"');check(z('recordsLab13(C(),R()).includes("No matching packet records")'),'packet search filters records');z('command13("filter-clear")');
z('for(const x of CZ13.packet(C(),R()))CZ13.reviewRecord(state,R(),x.id,"Reviewed — relevant","Review with limits","e/receipt");CZ13.analysis(state,R(),"Packet confirms stock receipt but not damage timing.");save()');
check(z('done10(R(),"RecordsLab")'),'digital checklist marks complete');
check(z('CZ13.qualifications(state).records&&CZ13.qualifications(state).documentation'),'career file meets digital and documentation goals');
z('command13("claim:records");command13("claim:records");command13("focus:review")');check(z('state.career13.certificates.length===1&&state.career13.focus==="review"'),'certificate awarded once and focus persisted');
assert.throws(()=>z('CZ13.claim(state,"review")'),/Complete/);check(true,'unearned certificate rejected');
z('CZ12.assess(state,R(),"Reported discrepancy","Authorized transfer","Timing of damage unresolved.")');
check(z('CZ13.conference(state,R(),"Review source coverage").ready===false'),'conference flags incomplete disclosure');
assert.throws(()=>z('CZ13.disclose(state,R(),"e/receipt","Limitations flagged","")'),/explain/);check(true,'limitation requires note');
z('for(const x of CZ13.known(C(),R()))CZ13.disclose(state,R(),x.id,"Included in review","");CZ13.disclose(state,R(),"e/glass","Further review needed","Timing unknown");save()');
check(z('!CZ13.checklist(C(),R())[2].ok'),'unresolved disclosure blocks documentation readiness');
z('CZ13.disclose(state,R(),"e/glass","Limitations flagged","Timing not established");CZ13.conference(state,R(),"All documented sources reviewed.");save()');
check(z('R().v13.conference.ready&&R().v13.conference.passed===4'),'complete conference assessment recorded');
check(z('conference13(C(),R()).includes("Disclosure review")&&!conference13(C(),R()).includes(C().explain)'),'conference displays source review without answer leakage');
check(z('CZ7.stateErrors(state).length===0'),'V13 open case save valid');
release.doc.querySelector('#conclusion').value='insufficient';release.click('submit');
check(z('R().result.score===100&&R().result.recommendation==="insufficient"&&state.xp===100'),'original scoring and recommendation preserved');
const xpBefore=z('state.xp'),repBefore=z('state.city9.reputation');
check(z('CZ13.outcome(C(),R()).label==="Supported insufficient-evidence closure"'),'post-case supported closure label reflects choice');
z('command13("hearing:scope:0")');check(z('R().v13.hearing.answers.length===0'),'incorrect hearing response does not complete prompt');
z('command13("hearing:scope:1");command13("hearing:scope:1");command13("hearing:disclosure:0");command13("hearing:uncertainty:2");command13("hearing:testimony:0")');
check(z('R().v13.hearing.answers.length===4'),'hearing accepts correct responses only once');
assert.throws(()=>z('CZ13.finishHearing(state,R(),"e/missing","Reflection")'),/documented source/);check(true,'invalid testimony source rejected');
release.doc.querySelector('#hearing-source13').value='e/receipt';release.doc.querySelector('#hearing-reflection13').value='The receipt addresses transfer, not damage timing.';
z('command13("finish-hearing");command13("claim:review")');
check(z('R().v13.hearing.completed&&state.career13.certificates.includes("review")'),'completed hearing and professional review certificate');
check(z('state.xp')===xpBefore&&z('state.city9.reputation')===repBefore,'hearing and certificates do not alter original score or reputation');
check(z('hearing13(C(),R()).includes("Hearing completed")&&careerPanel13().includes("Professional development")'),'post-case review and career dashboard render');
z('cmd7("slot-save:2");save()');
const releaseReload=session(Object.fromEntries(release.values));const zr=releaseReload.run;
check(zr('R().v13.hearing.completed&&R().v13.records.length===3&&R().v13.disclosure.length>0&&state.career13.focus==="review"'),'V13 reload retains digital, disclosure, hearing and focus');
zr('render=function(){};start("archive","standalone")');check(zr('CZ13.info(R()).records.length===0'),'new case has independent digital state');zr('cmd7("slot-load:2")');
check(zr('R().v13.hearing.completed&&state.career13.certificates.length===2'),'backup slot restores certificates and hearing');
check(zr('CZ7.stateErrors({...state,run:{...R(),v13:{...R().v13,records:[{id:"unknown"}]}}}).length>0'),'malformed digital review rejected by save validator');
check(zr('CZ7.stateErrors({...state,career13:{focus:"unknown",certificates:[]}}).length>0'),'invalid career focus rejected');
const legacy13=session(Object.fromEntries(advanced.values));check(legacy13.run('R().v12.dialogue.length===5&&state.academy12.completed.includes("scene")'),'V12 data survives V13 migration');
const packetCases=session(),pc=packetCases.run;pc('render=function(){}');
for(let i=0;i<12;i++){pc(`start(CASES[${i}].id,"training");R().found.push(...C().evidence.slice(0,2).map(e=>e.id));R().authorized=true;R().digital=true;for(const x of CZ13.packet(C(),R()))CZ13.reviewRecord(state,R(),x.id,"Reviewed — relevant","Simulated review");CZ13.analysis(state,R(),"Scope documented");if(CZ7.stateErrors(state).length)throw Error("Invalid packet");R().result={score:0,parts:[0,0,0,0,0],feedback:"Test closure"};save()`)}
check(pc('CZ9.list(state).length===12&&CZ9.list(state).every(r=>r.v13.records.length===3)'),'all twelve authored cases support reviewed digital packets');
pc('CZ7.addCase(CZ7.generate("release-records"));start(CZ7.catalog[0].id,"training");R().found.push(...C().evidence.slice(0,2).map(e=>e.id));R().authorized=true;R().digital=true;for(const x of CZ13.packet(C(),R()))CZ13.reviewRecord(state,R(),x.id,"Reviewed — context only","Scope");save()');
check(pc('CZ7.stateErrors(state).length===0&&R().v13.records.length===3&&CZ13.packet(C(),R())[1].kind==="Packet cover"'),'generated investigation uses valid generic packet');
check(pc('CZ13.career(state).records===0'),'practice files excluded from career digital milestones');


// V14 includes the full V13 runtime plus an independent public-release presentation.
const pub=session({},true),p14=pub.run;
check(p14('welcome14')&&pub.app.innerHTML.includes('Start guided investigation'),'V14 first-time welcome and guided action');
check(pub.app.innerHTML.includes('Public Release Edition')&&pub.app.innerHTML.includes('Local saves'),'V14 welcome identity and storage information');
check(p14('CASES.length')===12&&!pub.app.innerHTML.includes(p14('CASES[0].explain')),'V14 welcome preserves catalog and conceals solutions');
check(pub.values.get('case-zero-v2')===undefined,'V14 first visit does not write a new save');
p14('navigate10("cases")');
check(!p14('welcome14')&&(pub.app.innerHTML.match(/class="casecard"/g)||[]).length===12,'V14 welcome library navigation');
p14('navigate10("academy")');
check(pub.app.innerHTML.includes('Six short lessons'),'V14 onboarding routes to academy');
p14('navigate10("welcome");command14("guided")');
check(!p14('welcome14')&&p14('R().mode')==='training'&&p14('state.xp')===0,'V14 guided case opens in training mode without XP');
p14('jump10("Scene")');
check(p14('release14.help.Scene.includes("annotations")'),'V14 contextual scene guidance contains no answer');
p14('navigate10("welcome")');
check(pub.app.innerHTML.includes('Continue investigation')&&p14('R().mode')==='training','V14 return welcome offers resume without replacing run');
p14('resume10(R().city9.key,true)');
check(!p14('welcome14')&&!p14('hub')&&p14('R().mode')==='training','V14 resume preserves file');
for(const [page,phrase] of [['about','Simulation boundaries'],['privacy','Your data stays in your browser'],['credits','NorthStar SiteCraft']]){
 p14('navigate10('+JSON.stringify(page)+')');check(pub.app.innerHTML.includes(phrase),'V14 information route '+page)
}
p14('navigate10("saves")');
check(pub.app.innerHTML.includes('Local save health')&&p14('storage14().usable')&&p14('storage14().primary')==='Valid','V14 storage health checks valid local autosave');
check(!pub.values.has('case-zero-v14-storage-probe'),'V14 storage diagnostic leaves no probe key');
p14('cmd7("slot-save:1")');check(p14('storage14().slot1')==='Valid','V14 storage health recognizes valid slot');
pub.values.set('case-zero-v2-slot-2','broken');check(p14('storage14().slot2')==='Unavailable or invalid','V14 malformed slot diagnosed');
pub.values.set('case-zero-v2-damaged','bad input');check(p14('storage14().damaged')==='Preserved','V14 damaged save copy detected');
p14('let backupCapture14;download5=(name,data)=>backupCapture14={name,data};cmd7("backup")');
check(p14('backupCapture14.name==="case-zero-v14-backup.json"&&JSON.parse(backupCapture14.data).format==="case-zero-v9"&&JSON.parse(backupCapture14.data).slots[1].run.mode==="training"'),'V14 export retains compatible envelope and slots');
p14('command14("export-damaged")');
check(p14('JSON.parse(backupCapture14.data).raw==="bad input"&&JSON.parse(backupCapture14.data).format==="case-zero-diagnostic-only"'),'V14 diagnostic export separates raw data from importable saves');
p14('crossTab14=true');
check(p14('notices14().includes("another tab")'),'V14 cross-tab advisory rendered');
p14('command14("dismiss")');check(!p14('crossTab14'),'V14 advisory can be dismissed');
const returning14=session(Object.fromEntries(pub.values),true);
check(!returning14.run('welcome14')&&returning14.run('R().mode')==='training','V14 returning players bypass first-time welcome and preserve active file');
const corrupt14=session({'case-zero-v2':'bad'},true);
check(corrupt14.run('welcome14')&&corrupt14.app.innerHTML.includes('Saved progress could not be read'),'V14 damaged startup offers recovery notice');
check(corrupt14.values.get('case-zero-v2')==='bad','V14 welcome does not overwrite unreadable local save');
const existing14=session(Object.fromEntries(advanced.values),true);
check(existing14.run('state.academy12.completed.includes("scene")&&R().v12.dialogue.length===5'),'V14 migration retains V12 checks and dialogue from V13');
const saved13=session(Object.fromEntries(release.values),true);
check(saved13.run('state.xp===100&&R().v13.hearing.completed&&R().v13.records.length===3&&state.career13.certificates.length===2'),'V14 returning V13 closed file, records, XP and certificates preserved');
check(saved13.run('storage14().slot2==="Valid"'),'V14 recognizes V13 backup slot');
console.log('All V14, V13 and legacy regression checks passed. Real browser layout and interaction testing still required.');
