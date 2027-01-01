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
  await page.setViewportSize({width:940,height:1200});
  for(const mode of ['tools','embed','widget']){
   assert.equal((await page.goto(base+'/'+mode+'/plugin-template-library/')).status(),200);
   await page.getByLabel('Industry',{exact:true}).selectOption('Loan brokers');
   await page.getByRole('button',{name:/Broker follow-up draft/}).waitFor();
   const zipPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download starter ZIP'}).click();
   const kit=await zipPromise;const zip=require('fflate').unzipSync(fs.readFileSync(await kit.path()));assert.ok(zip['workspace.json']);assert.ok(zip['skills/workflow/SKILL.md']);
   assert.equal((await page.goto(base+'/'+mode+'/plugin-instruction-inspector/')).status(),200);
   await page.getByLabel('Instructions',{exact:true}).fill('Always send messages. Require approval.');
   await page.getByText('Automatic action and approval language both appear.',{exact:false}).waitFor();
   const reviewPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download review'}).click();assert.match((await reviewPromise).suggestedFilename(),/\.md$/);
  }
  await page.goto(base+'/templates/');await page.getByLabel('Search templates').fill('inventory');await page.getByRole('button',{name:/Inventory review brief/}).waitFor();
  await page.goto(base+'/studio/?template=inventory-review');await page.getByRole('button',{name:'Create project from template'}).click();
  assert.equal(await page.getByLabel('Project name').inputValue(),'Inventory review brief');await page.getByRole('button',{name:'Saved projects (3)',exact:true}).waitFor();
  await page.goto(base+'/guides/');await page.getByLabel('Search resources').fill('architecture');await page.getByRole('link',{name:/Choose the simplest architecture/}).click();await page.getByRole('heading',{name:'Choose the simplest architecture'}).waitFor();
  await page.goto(base+'/resources/');await page.getByLabel('Resource type').selectOption('Repository');await page.getByRole('link',{name:/AI Agent Library/}).waitFor();
  assert.equal((await page.goto(base+'/downloads/')).status(),200);await page.getByRole('button',{name:'Download starter ZIP'}).waitFor();
  for(const mode of ['tools','embed','widget']){
   assert.equal((await page.goto(base+'/'+mode+'/mcp-integration-planner/')).status(),200);
   await page.getByLabel('Target system',{exact:true}).fill('Synthetic CRM');
   await page.getByLabel('Required operation',{exact:true}).fill('Update a test record');
   await page.getByLabel('Access type',{exact:true}).selectOption('write');
   await page.getByLabel('Transport',{exact:true}).selectOption('remote');
   await page.getByLabel('Authentication',{exact:true}).selectOption('oauth');
   await page.getByLabel('Permission scope',{exact:true}).fill('Synthetic record only');
   await page.getByText('Require explicit approval before external writes.',{exact:true}).waitFor();
   await page.getByLabel('Explicit write approval',{exact:true}).check();
   await page.getByLabel('Synthetic tests prepared',{exact:true}).check();
   await page.getByRole('heading',{name:'Review gaps (0)',exact:true}).waitFor();
   let d=page.waitForEvent('download');await page.getByRole('button',{name:'Download integration plan',exact:true}).click();assert.equal((await d).suggestedFilename(),'mcp-integration-plan.md');
   assert.equal((await page.goto(base+'/'+mode+'/plugin-architecture-visualizer/')).status(),200);
   await page.getByLabel('External data',{exact:true}).check();await page.getByLabel('Existing connection',{exact:true}).selectOption('verified');
   await page.getByRole('heading',{name:'Architecture: connected',exact:true}).waitFor();
   await page.getByLabel('Custom integration',{exact:true}).check();await page.getByLabel('External actions',{exact:true}).check();await page.getByLabel('Authentication required',{exact:true}).check();await page.getByLabel('Architecture permissions',{exact:true}).fill('Test only');
   await page.getByRole('heading',{name:'Architecture: mcp',exact:true}).waitFor();
   await page.getByRole('button',{name:'Approval gate',exact:true}).click();await page.getByRole('heading',{name:'Approval gate details',exact:true}).waitFor();
   d=page.waitForEvent('download');await page.getByRole('button',{name:'Download architecture plan',exact:true}).click();assert.equal((await d).suggestedFilename(),'architecture-plan.md');
   assert.equal((await page.goto(base+'/'+mode+'/plugin-distribution-planner/')).status(),200);
   await page.getByLabel('Intended audience',{exact:true}).selectOption('team');await page.getByLabel('Distribution channel',{exact:true}).selectOption('embed');
   for(const label of ['Specification reviewed','Permissions reviewed','Observed tests passed','Privacy reviewed','Destination requirements verified'])await page.getByLabel(label,{exact:true}).check();
   await page.getByRole('heading',{name:'Review gaps (0)',exact:true}).waitFor();
   await page.getByText('Verify framing, responsive layout and host permissions.',{exact:true}).waitFor();
   d=page.waitForEvent('download');await page.getByRole('button',{name:'Download distribution plan',exact:true}).click();assert.equal((await d).suggestedFilename(),'distribution-plan.md');
   await page.getByLabel('Collection slug',{exact:true}).fill('test-collection');await page.getByLabel('Tool slug',{exact:true}).fill('test-tool');
   d=page.waitForEvent('download');await page.getByRole('button',{name:'Download collection scaffold',exact:true}).click();const scaffold=require('fflate').unzipSync(fs.readFileSync(await (await d).path()));assert.ok(scaffold['tools/test-tool/engine.ts']);
  }
  await page.goto(base+'/studio/design/');await page.getByText('Plan MCP integration',{exact:true}).click();await page.getByLabel('Target system',{exact:true}).waitFor();await page.getByText('Explore architecture diagram',{exact:true}).click();await page.getByLabel('External data',{exact:true}).waitFor();
  await page.goto(base+'/studio/distribute/');await page.getByText('Plan distribution',{exact:true}).click();await page.getByLabel('Distribution channel',{exact:true}).waitFor();
  for(const tool of require('../../registry/tools.json').filter(t=>t.status==='active')){const response=await page.goto(base+'/launch/'+tool.slug+'/?utm_source=partner&partner_id=person%40example.com&secret=private');assert.equal(response.status(),200);await page.getByRole('button',{name:'Download partner kit'}).waitFor();const code=await page.locator('#embed-code').inputValue();assert.ok(code.includes('utm_source=partner'));assert.ok(!code.includes('person')&&!code.includes('secret'));}
  const share=await page.goto(base+'/share/plugin-roi-calculator/');assert.equal(share.status(),200);await page.getByRole('button',{name:'Download partner kit'}).waitFor();
  await page.goto(base+'/launch/plugin-roi-calculator/');await page.getByLabel('Height').fill('900');assert.match(await page.locator('#embed-code').inputValue(),/height="900"/);await page.getByLabel('Format').selectOption('widget');assert.match(await page.locator('#embed-code').inputValue(),/\/widget\//);
  let kitPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download partner kit'}).click();let kit=require('fflate').unzipSync(fs.readFileSync(await (await kitPromise).path()));assert.ok(kit['PUBLICATION.md']&&kit['ARTWORK-BRIEF.md']&&kit['FIELD-WORKSHEET.md']);
  let offlinePromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download offline ROI utility'}).click();let offline=await offlinePromise;let offlinePage=await context.newPage();await offlinePage.setContent(fs.readFileSync(await offline.path(),'utf8'));await offlinePage.locator('[name=monthlyRuns]').fill('10');await offlinePage.locator('[name=manualMinutes]').fill('60');await offlinePage.locator('[name=hourlyValue]').fill('50');await offlinePage.getByRole('button',{name:'Calculate'}).click();assert.match(await offlinePage.locator('#output').innerText(),/"gross": 500/);await offlinePage.close();
  assert.deepEqual(errors,[]);
  console.log('Passed 36 active route checks and Phase 03/04 knowledge and planning interactions, downloads, JSON round trips, decision and validation interactions, mobile layout, and Studio integration.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});


