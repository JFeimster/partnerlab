const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve('out');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.txt':'text/plain','.woff2':'font/woff2','.woff':'font/woff'};
const server=http.createServer((req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=path.resolve(root,'.'+pathname);
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
 }catch{res.writeHead(400).end();}
});
(async()=>{
 assert.ok(fs.existsSync(root),'Run npm run build first.');
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch({channel:process.env.PARTNERLAB_BROWSER_CHANNEL||'chrome',headless:true});
  const context=await browser.newContext({acceptDownloads:true,viewport:{width:940,height:1200}});
  const page=await context.newPage();const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const ids=['plugin-idea-validator','plugin-architecture-advisor','interactive-plugin-builder','skill-md-generator','plugin-testing-lab','plugin-readiness-assessment','plugin-roi-calculator'];
  for(const mode of ['tools','embed','widget'])for(const id of ids){
   const response=await page.goto(base+'/'+mode+'/'+id+'/');
   assert.equal(response.status(),200,mode+'/'+id);
   await page.locator('.workbench .preview').waitFor();
   assert.ok((await page.locator('.workbench .preview').innerText()).length>30);
   const downloadPromise=page.waitForEvent('download');
   await page.getByRole('button',{name:id==='interactive-plugin-builder'?'Download ZIP':'Download Markdown'}).click();
   const download=await downloadPromise;assert.ok(download.suggestedFilename());
   if(mode==='tools'){
    await page.getByText('Import or export JSON').click();
    const jsonPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Export JSON'}).click();
    const json=await jsonPromise;const jsonText=fs.readFileSync(await json.path(),'utf8');
    await page.getByLabel('JSON document').fill(jsonText);
    await page.getByRole('button',{name:'Import JSON text'}).click();
    await page.getByText('JSON imported.').waitFor();
    await page.getByLabel('JSON document').fill('{bad');
    await page.getByRole('button',{name:'Import JSON text'}).click();
    await page.getByText('Malformed JSON.').waitFor();
   }
  }
  await page.goto(base+'/tools/plugin-architecture-advisor/');
  await page.getByLabel('Requires external data').check();
  await page.getByLabel('Existing connection supports all required operations').selectOption('verified');
  assert.match(await page.locator('.preview').innerText(),/connected/);
  await page.goto(base+'/tools/skill-md-generator/');
  await page.getByLabel('Skill name (lowercase-hyphenated)').fill('Invalid Name');
  await page.getByText('Name must be 1–64 lowercase letters or digits separated by hyphens.').waitFor();
  await page.goto(base+'/tools/plugin-testing-lab/');
  const scenario=page.getByRole('group',{name:'Scenario 7'});
  await scenario.getByLabel('Manually observed actual result').fill('{"result":true}');
  await scenario.getByLabel('Required JSON keys (comma separated)').fill('result');
  await scenario.getByRole('button',{name:'Check JSON structure'}).click();
  await scenario.getByText('Required keys are present.').waitFor();
  await scenario.getByLabel('Manual result').selectOption('pass');
  assert.match(await page.locator('.preview').innerText(),/Status: pass/);
  await page.setViewportSize({width:375,height:812});
  await page.goto(base+'/widget/plugin-idea-validator/');
  await page.locator('.preview').waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Mobile page overflows horizontally');
  await page.getByLabel('Workflow purpose').fill('');
  assert.match(await page.locator('.preview').innerText(),/Purpose or audience is undefined/);
  await page.goto(base+'/tools/plugin-template-library/');
  await page.getByText('Planned preview. This tool is not operational yet.').waitFor();
  assert.equal(await page.locator('.workbench').count(),0);
  await page.goto(base+'/studio/');
  await page.getByRole('button',{name:'New project',exact:true}).click();
  await page.getByLabel('Project name').fill('Browser persistence test');
  await page.getByLabel('Workflow purpose').fill('Review invoices');
  await page.reload();
  await page.getByLabel('Project name').waitFor();
  assert.equal(await page.getByLabel('Project name').inputValue(),'Browser persistence test');
  assert.equal(await page.getByLabel('Workflow purpose').inputValue(),'Review invoices');
  const projectDownload=page.waitForEvent('download');await page.getByRole('button',{name:'Export project JSON'}).click();
  const saved=await projectDownload;const savedPath=await saved.path();
  await page.getByLabel('Import project JSON').setInputFiles({name:'project.json',mimeType:'application/json',buffer:fs.readFileSync(savedPath)});
  await page.getByText('Imported as a separate project.',{exact:false}).waitFor();
  await page.getByRole('button',{name:'Saved projects (2)',exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  console.log('Passed 21 active route checks, downloads, JSON round trips, decision and validation interactions, mobile layout, and planned preview.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});


