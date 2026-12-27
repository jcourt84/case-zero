/* Surface startup/runtime failures without collecting or sending diagnostics. */
'use strict';
globalThis.addEventListener('error',event=>{
 if(event.target!==globalThis&&event.target?.tagName!=='SCRIPT')return;
 const banner=document.getElementById('runtime-error14');
 if(banner)banner.hidden=false;
},true);
