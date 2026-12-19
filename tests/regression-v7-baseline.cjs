// Developer-only regression harness. Node.js is not needed to play.
// Uses a small DOM stub to exercise actual handlers and storage without a browser.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const scripts=['cases.js','expand.js','engine7.js','game.js','immersive.js','edition7.js'];
function session(initial={}){
 const values=new Map(Object.entries(initial)),fields=new Map(),listeners=[];
 function element(){return {innerHTML:'',textContent:'',value:'',checked:false,classList:{toggle(){},add(){}},appendChild(){},insertAdjacentHTML(_,html){this.innerHTML+=html},querySelector(){return element()},querySelectorAll(){return []},addEventListener(type,fn,capture){listeners.push({type,fn,capture})}}}
 const app=element(),status=element(),doc={querySelector(s){if(s==='#app')return app;if(s==='#status')return status;if(!fields.has(s))fields.set(s,element());return fields.get(s)},body:element(),addEventListener(){},createElement:element};
 const context=vm.createContext({document:doc,localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)},console,confirm:()=>true,alert:()=>{},setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask,Blob,URL,Math,Date,JSON});
 const run=s=>vm.runInContext(s,context);
 for(const f of scripts)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
 function click(action,five=false){let stopped=false;const b={dataset:five?{five:action}:{action}},ev={target:{closest:()=>b},stopImmediatePropagation:()=>{stopped=true}};for(const l of listeners.filter(l=>l.type==='click').sort((a,b)=>Number(!!b.capture)-Number(!!a.capture))){l.fn(ev);if(stopped)break}}
 return {run,click,fields,values,app,doc}
}
function check(x,label){assert.ok(x,label);console.log('PASS '+label)}
const s=session(),j=s.run;
check((s.app.innerHTML.match(/class="casecard"/g)||[]).length===8,'initial menu contains all eight original cases');
check(!s.app.innerHTML.includes(j('CASES[0].explain')),'solution absent from menu');
check(j('CASES.length')===8,'eight authored cases present');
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
console.log('All logic regressions passed. Real DOM, visual layout, browser audio and download/import interactions require manual checklist.');
