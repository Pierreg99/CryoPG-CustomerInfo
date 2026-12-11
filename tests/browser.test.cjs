"use strict";
const assert=require("node:assert/strict");
const { chromium }=require("playwright");
const {spawn}=require("node:child_process");
const base="http://127.0.0.1:8765";
(async()=>{
 const server=spawn("python3",["-m","http.server","8765","--bind","127.0.0.1"],{stdio:"ignore"});
 let browser;
 try{
  for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,200));}
  browser=await chromium.launch({headless:true});
  for(const width of [320,768,1440]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
   const errors=[],external=[];
   page.on("pageerror",e=>errors.push(String(e)));
   await page.route("**/*",route=>{if(route.request().url().startsWith(base+"/"))return route.continue();external.push(route.request().url());return route.abort();});
   await page.goto(base);
   await page.locator("#advisor-ui").waitFor({state:"visible"});
   assert.equal(await page.locator(".project-card:visible").count(),12);
   await page.locator('[data-language="en"]').click();
   assert.equal(await page.locator("html").getAttribute("lang"),"en");
   await page.locator('[data-filter="AI"]').click();
   assert.equal(await page.locator(".project-card:visible").count(),2);
   await page.locator("#project-search").fill("no matching concept 123");
   assert.equal(await page.locator(".project-card:visible").count(),0);
   await page.locator("#project-search").fill("");
   await page.locator(".project-card:visible .choose-project").first().click();
   assert.ok(await page.locator("#project").inputValue());
   await page.locator("#advisor-goal").selectOption("build");
   await page.locator("#advisor-domain").selectOption("ai");
   await page.locator("#advisor-apply").click();
   assert.equal(await page.locator("#stage").inputValue(),"BUILD");
   assert.equal(await page.locator("#service").inputValue(),"AI & LLM systems");
   await page.locator("#message").fill("Example test requirements");
   assert.equal(await page.locator("#brief-progress").getAttribute("value"),"2");
   await page.locator("#builder-tools summary").click();
   assert.match(await page.locator("#brief-preview").textContent(),/Example test requirements/);
   const downloadPromise=page.waitForEvent("download");
   await page.locator("#download-brief").click();
   assert.equal((await downloadPromise).suggestedFilename(),"cryopg-project-brief-en.txt");
   await page.locator("#theme-toggle").click();
   assert.equal(await page.locator("html").getAttribute("data-theme"),"light");
   assert.equal(await page.locator("#theme-toggle").getAttribute("aria-pressed"),"true");
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,"horizontal overflow at "+width);
   await page.locator("#clear-brief").click();
   assert.equal(await page.locator("#message").inputValue(),"");
   assert.equal(await page.locator("#brief-progress").getAttribute("value"),"0");
   assert.deepEqual(errors,[]);
   assert.deepEqual(external,[]);
   await page.close();
  }
  const offline=await browser.newPage({javaScriptEnabled:false});
  await offline.goto(base);
  assert.equal(await offline.locator(".project-card:visible").count(),12);
  assert.equal(await offline.locator('button[type="submit"]').isDisabled(),true);
  assert.ok(await offline.locator('a[href="mailto:pierregnauk14@gmail.com"]').count());
  await offline.close();
  console.log("PASS: browser workflows, 3 viewports, no-script fallback, no external requests");
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
