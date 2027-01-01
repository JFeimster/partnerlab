const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve('out');
const output=process.env.PARTNERLAB_PREVIEW_DIR || path.resolve('.cache/marketing-previews');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'};
const server=http.createServer((req,res)=>{
  try {
    let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
    if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
    if(!fs.existsSync(file)){res.writeHead(404).end();return}
    res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  } catch {res.writeHead(400).end()}
});
(async()=>{
  fs.mkdirSync(output,{recursive:true});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port;
  let browser;
  try {
    browser=await chromium.launch({channel:'chrome',headless:true});
    for(const [name,width,height,columns] of [['desktop',1440,900,20],['tablet',820,1100,2],['mobile',390,844,1]]) {
      const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base+'/');await page.locator('.marketing-card').first().waitFor();
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('.marketing-card').count(),12);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow');
      const count=await page.locator('.marketing-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
      assert.equal(count,columns,name+' columns');
      await page.screenshot({path:path.join(output,name+'.png'),fullPage:true});
      if(name==='desktop') {
        await page.getByRole('link',{name:'Explore tools'}).click();
        assert.equal(new URL(page.url()).hash,'#tool-grid');
        const links=await page.locator('.marketing-card').evaluateAll(els=>els.map(e=>e.getAttribute('href')));
        for(const href of links) {
          assert.equal((await page.goto(base+href)).status(),200,href);
          await page.locator('h1').waitFor();
        }
        await page.goto(base+'/');
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');
        await page.locator('[data-theme-toggle]').click();
        assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
        await page.locator('[data-theme-toggle]').click();
        await page.getByRole('link',{name:'Open Studio'}).first().click();
        await page.getByRole('heading',{name:'PARTNER STUDIO.'}).waitFor();
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
    console.log('PASS: desktop, tablet, mobile, 12 routes, keyboard, theme, Studio and screenshots: '+output);
  } finally {if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
