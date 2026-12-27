// Optional developer tool; gameplay does not require this or any packages.
// Run: node tests/browser-smoke.cjs (Playwright + Chromium needed).
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png'};
let server,browser;
(async()=>{
 server=http.createServer((req,res)=>{
  let url=new URL(req.url,'http://localhost').pathname;
  if(url==='/case-zero/')url='/case-zero/index.html';
  if(!url.startsWith('/case-zero/')){res.writeHead(404).end();return}
  const file=path.resolve(root,url.slice('/case-zero/'.length));
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return}
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
 }).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
 const url='http://127.0.0.1:'+server.address().port+'/case-zero/';
 browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errs=[];
 page.on('pageerror',e=>errs.push(e.message));page.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
 await page.goto(url);
 await page.getByRole('heading',{name:/Every clue/}).waitFor();
 await page.getByRole('button',{name:'Start guided investigation',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('.case-heading10 h1')?.textContent?.length>1);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('case-zero-v2')).run.mode),'training');
 await page.locator('button[data-ten="go:Scene"]').click();
 await page.getByText('Need help with this step?',{exact:true}).waitFor();
 await page.reload();
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('case-zero-v2')).run.mode),'training');
 await page.locator('.header-button10').click();
 await page.getByText('Local save health',{exact:true}).waitFor();
 const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export complete backup',exact:true}).first().click()]);
 assert.equal(dl.suggestedFilename(),'case-zero-v14-backup.json');
 await page.getByRole('button',{name:'Privacy',exact:true}).click();
 await page.getByText('Your data stays in your browser',{exact:true}).waitFor();
 await page.locator('.brand10').click();await page.getByText('Continue investigation',{exact:true}).waitFor();
 assert.equal(errs.length,0,errs.join('\n'));
 console.log('PASS desktop welcome, training, help, refresh, backup, footer navigation, no browser errors');
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await mobile.goto(url);
 await mobile.getByRole('heading',{name:/Every clue/}).waitFor();
 assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile welcome horizontal overflow');
 await mobile.getByRole('button',{name:'Browse cases',exact:true}).click();
 await mobile.locator('.casecard').first().waitFor();
 assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile library horizontal overflow');
 await mobile.locator('#menu-toggle10').click();
 await mobile.locator('.sidebar10').waitFor({state:'visible'});
 await mobile.locator('[data-ten="page:overview"]').first().click();
 await mobile.locator('.page-heading10 h1').waitFor();
 console.log('PASS mobile welcome, library and navigation');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();if(server)server.close()});
