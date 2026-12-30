/* Run after npm run build. All HTTP traffic is restricted to the isolated local server.
   BROWSER=webkit with BROWSER_EXECUTABLE runs the same checks in Safari's engine. */
import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import sharp from "sharp";

const loadInstalled = createRequire(import.meta.url);
const root = process.cwd();
const output = process.env.QA_OUTPUT || path.join(root, "docs/frontend-verification");
const widths = [320,360,375,390,393,412,414,430,480,540,600,768,820,1024,1280,1366,1440,1536,1920,2560];
const homeShots = [320,360,390,430,768,1024,1440,1920];
const featured = ["/","/rides/","/rides/water-slide/","/tickets/","/offers/","/book/","/resort/","/packages/","/food-and-shop/","/nearby/","/account/"];
const recheck = process.argv.includes("--recheck");
const probe = process.argv.includes("--probe");
const result = { widths, layouts:0, routes:[], layoutIssues:[], accessibility:{}, links:[], broken:[], runtime:[], screenshots:[], performance:[], checks:[] };
const built = path.join(root,".next/server/app");
const html = fs.readdirSync(built,{recursive:true}).filter(f=>f.endsWith(".html"));
// What a visitor gets when the server fails (pages/500.tsx). It has no address of its own, so it gets a made-up one here.
const errorPage = "/server-error/";
const routes = [...html.map(f=>f === "index.html" ? "/" : "/"+f.slice(0,-5).split(path.sep).join("/")+"/"),errorPage];
function driver() {
  const npmCache = path.join(process.env.USERPROFILE || "", "AppData/Local/npm-cache/_npx");
  const candidates = [process.env.PLAYWRIGHT_MODULE,"playwright","playwright-core"];
  if(fs.existsSync(npmCache)) for(const dir of fs.readdirSync(npmCache)) candidates.push(path.join(npmCache,dir,"node_modules/playwright-core"));
  for(const candidate of candidates.filter(Boolean)) {try {return loadInstalled(candidate);}catch(e){if(e.code!=="MODULE_NOT_FOUND")throw e;}}
  throw Error("Set PLAYWRIGHT_MODULE to an installed Playwright package.");
}
function height(w){return w<=430 ? Math.round(w*2.1) : w<=820 ? Math.round(w*1.36) : w<=1366 ? 768 : w<=1536 ? 900 : 1080;}
function assetExists(url) {
  const u=new URL(url); const src=u.pathname.replace(/\/$/,"")==="/_next/image" ? u.searchParams.get("url") : u.pathname;
  return !src?.startsWith("/") || fs.existsSync(path.join(src.startsWith("/_next/static/")?".next/static":"public",decodeURIComponent(src.replace(/^\/_next\/static\//,""))));
}
let origin, server, blocked = new Set();
async function start() {
  const socket=net.createServer();
  await new Promise((ok,fail)=>socket.once("error",fail).listen(0,"127.0.0.1",ok));
  const port=socket.address().port;
  await new Promise(ok=>socket.close(ok));
  origin="http://127.0.0.1:"+port;
  server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],{stdio:"ignore",windowsHide:true,env:{...process.env,NEXT_TELEMETRY_DISABLED:"1"}});
  for(let i=0;i<100;i++){try{if((await fetch(origin+"/robots.txt")).ok)return;}catch{}await new Promise(r=>setTimeout(r,100));}
  throw Error("Local production server did not start");
}
async function context(browser, options = {}) {
  const c=await browser.newContext({reducedMotion:"reduce",serviceWorkers:"block",locale:"en-IN",timezoneId:"Asia/Kolkata", ...options});
  await c.route("**/*",r=>{
    const url=new URL(r.request().url());
    if(url.origin!==origin){blocked.add(url.host);return r.abort();}
    if(url.pathname===errorPage)return r.fulfill({path:path.join(root,".next/server/pages/500.html"),contentType:"text/html"});
    return r.continue();
  });
  await c.addInitScript(()=>{
    window.qaMetrics={lcp:null,cls:0,events:[]};
    for(const [type,callback] of [
      ["largest-contentful-paint",e=>window.qaMetrics.lcp=Math.round(e.startTime)],
      ["layout-shift",e=>{if(!e.hadRecentInput)window.qaMetrics.cls+=e.value;}],
      ["event",e=>{if(e.interactionId)window.qaMetrics.events.push(e.duration);}],
    ]) if(PerformanceObserver.supportedEntryTypes.includes(type))new PerformanceObserver(l=>l.getEntries().forEach(callback)).observe({type,buffered:true,durationThreshold:16});
    window.open=(url)=>{window.qaHandoff=String(url);return null;};
  });
  return c;
}
const settledRoute=new WeakMap();
// Resizing lays the page out again over several frames. Wait until its size has held still for a moment, then measure.
// The first size after a page load gets longer. If it never holds still, measure anyway so the problem is reported.
async function settle(p,w,quiet){
  await p.evaluate(async({w,quiet})=>{
    const size=()=>[innerWidth,document.documentElement.scrollWidth,document.documentElement.scrollHeight].join();
    let last=size(),since=performance.now();const end=since+3000;
    while(performance.now()<end&&(innerWidth!==w||performance.now()-since<quiet)){
      await new Promise(requestAnimationFrame);const now=size();if(now!==last){last=now;since=performance.now();}
    }
  },{w,quiet});
}
async function layout(p,route,w,h) {
  await p.setViewportSize({width:w,height:h});
  await settle(p,w,route!==settledRoute.get(p)?300:100);settledRoute.set(p,route);
  const issues=await p.evaluate(async()=>{
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const out=[],width=document.documentElement.clientWidth;
    if(document.documentElement.scrollWidth>width+1)out.push("document wider than viewport");
    const candidates=document.querySelectorAll("h1,h2,h3,button,input,select,summary,a");
    for(const e of candidates){
      const r=e.getBoundingClientRect(), css=getComputedStyle(e);
      if(!r.width||!r.height||css.visibility==="hidden"||e.closest(".sr-only")||r.width<3)continue;
      let a=e.parentElement,clipped=false;
      while(a && a!==document.body){if(/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)){clipped=true;break;}a=a.parentElement;}
      if(e.matches("nav a,button,summary,input:not([type=radio]):not([type=checkbox]),a.park-button") && (r.height<43.9 || r.width<43.9) && !e.closest("details:not([open])") && !e.matches("[disabled]"))out.push("target below 44px: "+(e.getAttribute("aria-label")||e.textContent).trim().slice(0,45));
      if(!clipped&&(r.left < -2 || r.right>width+2))out.push("outside: "+e.textContent.trim().slice(0,45));
      if(e.matches("button,h1,h2,h3") && e.scrollWidth>e.clientWidth+3 && css.overflowX!=="auto")out.push("text width: "+e.textContent.trim().slice(0,45));
    }
    const chat=document.querySelector('a[aria-label^="Chat on WhatsApp"]'),bar=document.querySelector(".booking-steps .fixed button");
    if(chat&&bar){const a=chat.getBoundingClientRect(),b=bar.getBoundingClientRect();if(a.width&&b.width&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)out.push("chat overlaps booking action");}
    return [...new Set(out)];
  });
  result.layouts++; if(issues.length)result.layoutIssues.push({route,w,h,issues});
}
async function axe(p,route,w){
  await p.addScriptTag({path:loadInstalled.resolve("axe-core/axe.min.js")});
  const violations=await p.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]}})).violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length,examples:v.nodes.slice(0,4).map(n=>({html:n.html.slice(0,180),reason:n.failureSummary?.slice(-230)}))})));
  result.accessibility[route+" "+w]=violations;
}
async function shot(p,name,full=true){
  if(probe || recheck)return;
  await p.evaluate(async()=>{
    await document.fonts.ready;
    const height=document.documentElement.scrollHeight;
    for(let y=0;y<height;y+=innerHeight){scrollTo({top:y,behavior:"instant"});await new Promise(requestAnimationFrame);}
    scrollTo({top:0,behavior:"instant"});
    await Promise.race([Promise.all([...document.images].filter(i=>i.getClientRects().length).map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,3500))]);
  });
  const file=name+".webp"; await sharp(await p.screenshot({fullPage:full,animations:"disabled",timeout:30000})).webp({quality:82}).toFile(path.join(output,file));result.screenshots.push(file);
}
async function inspect(p,route){
  await p.goto(origin+route,{waitUntil:"load"});await p.evaluate(()=>document.fonts.ready);
  const meta=await p.evaluate(()=>({path:location.pathname,title:document.title,description:document.querySelector('meta[name="description"]')?.content,robots:document.querySelector('meta[name="robots"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,og:document.querySelector('meta[property="og:title"]')?.content,share:document.querySelector('meta[property="og:image"]')?.content,jsonld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>JSON.parse(e.textContent)["@type"]),h1:document.querySelectorAll("h1").length,ids:[...document.querySelectorAll("[id]")].map(e=>e.id),links:[...document.links].map(a=>a.href),images:[...document.images].map(i=>i.src)}));
  for(const src of meta.images)if(!assetExists(src))result.broken.push({route,src});
  const {links,images,ids,...detail}=meta;
  result.routes.push({route,images:images.length,...detail});result.links.push({route,ids,links:links.filter(l=>l.startsWith(origin+"/")).map(l=>l.slice(origin.length).split("?")[0])});
  for(const w of (probe?[320,390,768,1024,1440]:widths))await layout(p,route,w,height(w));
  if(featured.includes(route)){
    await layout(p,route,844,390);
    for(const w of (probe?[390]:[390,1440])){
      await p.setViewportSize({width:w,height:height(w)});
      await axe(p,route,w);
      if(route!=="/")await shot(p,route.slice(1,-1).replaceAll("/","-")+"-"+w);
    }
    if(route==="/")for(const w of homeShots){await p.setViewportSize({width:w,height:height(w)});await shot(p,"home-"+w);}
  }
}
async function exercise(p,w){
  await p.setViewportSize({width:w,height:height(w)});
  await p.goto(origin+"/");
  // Safari's Tab key skips links unless the visitor turns that on, so go to this one directly there.
  if(process.env.BROWSER==="webkit")await p.locator(".park-skip").focus();else await p.keyboard.press("Tab");
  assert(await p.locator('.park-skip').evaluate(e=>e===document.activeElement && getComputedStyle(e).outlineStyle!=="none"));
  const menu=p.getByRole("button",{name:"Open menu"});
  if(await menu.isVisible()){
    await menu.click();const dialog=p.getByRole("dialog");assert(await dialog.isVisible());
    for(let i=0;i<24;i++){await p.keyboard.press("Tab");assert(await dialog.evaluate(e=>e.contains(document.activeElement)||document.activeElement===document.body));}
    await p.keyboard.press("Escape");assert(!(await dialog.isVisible()));assert(await menu.evaluate(e=>e===document.activeElement));
  }
  await p.getByRole("button",{name:"Next park photograph"}).click();
  await p.getByRole("button",{name:"Previous park photograph"}).click();
  const group=p.getByRole("group",{name:"Filter attractions"});
  await group.getByRole("button",{name:"Little Ones"}).click();assert.equal(await p.locator("#ride-track li").count(),1);
  await group.getByRole("button",{name:"All rides"}).click();assert.deepEqual(await p.locator("#ride-track li h3").allInnerTexts().then(a=>a.map(t=>t.trim())),["Water Slide","Wave Pool","Lazy Crazy River","Rain Dance","Children's Play Area","Family Rides","Thrill Rides"]);
  await p.goto(origin+"/book/?adults=0&children=0");const action=()=>p.getByRole("button",{name:"Continue",exact:true});
  assert(await action().isDisabled());await p.getByLabel("Visit date",{exact:true}).fill("2020-01-01");assert(await action().isDisabled());
  await p.getByRole("button",{name:"Tomorrow",exact:true}).click();await action().click();assert(await action().isDisabled());
  await p.getByRole("button",{name:"One more adult ticket"}).click();await p.getByRole("button",{name:"One more child ticket"}).click();
  await shot(p,"book-quantities-"+w);
  await action().click();await p.getByRole("switch",{name:"Add Swim cap"}).click();await action().click();
  const submit=p.getByRole("button",{name:"Request booking",exact:true}).filter({visible:true}).last();
  await submit.click();assert(await p.getByText("Please enter the name for the booking.").isVisible());
  await p.getByLabel(/Name for the booking/).fill("Local QA visitor");
  await p.getByLabel(/Mobile number/).fill("123");await submit.click();assert(await p.getByText(/Enter a 10-digit Indian/).isVisible());
  await p.getByLabel(/Mobile number/).fill("9876500000");await p.getByLabel(/Email \(optional\)/).fill("invalid");await submit.click();
  await p.getByLabel(/Email \(optional\)/).fill("qa@example.invalid");
  await shot(p,"book-review-"+w);
  await p.evaluate(()=>{window.open=url=>{sessionStorage.setItem("qa-handoff",url);return null;};});
  await submit.click();await p.waitForURL("**/book/confirmed/");
  const url=new URL(await p.evaluate(()=>sessionStorage.getItem("qa-handoff")));assert.equal(url.host,"wa.me");assert.match(url.searchParams.get("text"),/Total: .1,525/);
  await p.goto(origin+"/account/");await p.locator("label").filter({hasText:"Cancel my booking"}).click();await p.getByRole("button",{name:"Send booking request"}).click();
  assert(await p.getByText("Enter the 10-digit mobile number you booked with.").isVisible());
  await p.goto(origin+"/food-and-shop/#shop");await p.getByRole("heading",{name:"Swim & souvenir shop"}).waitFor();
  await shot(p,"shopping-"+w);
  await p.goto(origin+"/packages/#corporate");await p.getByRole("heading",{name:"Corporate Splash",exact:true}).waitFor();
  await shot(p,"corporate-"+w);
  result.checks.push("Keyboard, drawer (where shown), gallery, ride filters, booking validation and synthetic handoff, and account enquiry at "+w);
}
async function touchCheck(browser) {
  const mobile = await context(browser,{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  const page = await mobile.newPage();
  try {
    await page.goto(origin+"/");
    await page.getByRole("button",{name:"Open menu"}).tap();
    assert(await page.getByRole("dialog").isVisible());
    await page.getByRole("button",{name:"Close menu"}).tap();
    await page.getByRole("button",{name:"Next park photograph"}).tap();
    await page.setViewportSize({width:844,height:390});
    await layout(page,"/ (touch landscape)",844,390);
    await page.goto(origin+"/book/");
    await page.getByRole("button",{name:"Tomorrow",exact:true}).tap();
    await page.getByRole("button",{name:"Continue",exact:true}).tap();
    assert(await page.getByRole("heading",{name:"How many are coming?"}).isVisible());
    result.checks.push("Chromium touch emulation at 390x844 and 844x390: drawer, gallery, date selection and booking progression.");
  } finally {await mobile.close();}
}

/** A date picked before the page's code arrives, as on a slow phone, must stay and reach the WhatsApp message. */
async function slowPhone(browser) {
  const c=await context(browser,{viewport:{width:390,height:844}});let arrive;const code=new Promise(r=>{arrive=r;});
  await c.route(/\/_next\/static\/.*\.js/,async r=>{await code;await r.continue();});
  await c.addInitScript(()=>{window.open=link=>{sessionStorage.setItem("qa-opened",String(link));return window;};});
  const p=await c.newPage(),press=name=>p.getByRole("button",{name,exact:true}).filter({visible:true}).last().click();
  try {
    const day=new Intl.DateTimeFormat("en-CA").format(new Date(Date.now()+9*86_400_000));
    await p.goto(origin+"/book/",{waitUntil:"commit"});await p.getByLabel("Visit date",{exact:true}).fill(day);arrive();
    await p.getByText(/: open 10:30 AM/).filter({visible:true}).waitFor({timeout:8000}).catch(()=>assert.fail("a date picked before the page is ready is lost"));
    assert.equal(await p.getByLabel("Visit date",{exact:true}).inputValue(),day);
    for(let i=0;i<3;i++){await press("Continue");await p.waitForFunction(()=>document.activeElement?.tagName==="H2");}
    await p.getByLabel(/Name for the booking/).fill("Local QA visitor");await p.getByLabel(/Mobile number/).fill("9876543210");
    await press("Request booking");await p.waitForURL("**/book/confirmed/");
    const sent=decodeURIComponent((await p.evaluate(()=>sessionStorage.getItem("qa-opened"))).replace(/\+/g," "));
    const [y,m,d]=day.split("-").map(Number);assert(sent.includes(new Date(y,m-1,d).toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})),"the early date is in the message");
    result.checks.push("A date picked before the booking page is ready is kept, up to the WhatsApp message.");
  } finally {await c.close();}
}

/** How many Book buttons a visitor sees now. Those in the page and footer count as one, because they scroll past together. */
const booksShown=()=>{
  const seen=e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).visibility!=="hidden"&&r.width>0&&r.bottom>0&&r.top<innerHeight;};
  const header=document.querySelector(".park-header")?.getBoundingClientRect().bottom??0;
  const inPage=[...document.querySelectorAll('main a[href^="/book"],footer a[href^="/book"]')].some(a=>/book/i.test(a.textContent)&&seen(a)&&a.getBoundingClientRect().bottom>header+1);
  return Number(inPage)+[...document.querySelectorAll('.park-nav-actions .park-button,nav[aria-label="Park shortcuts"] a[href^="/book"]')].filter(seen).length;
};

/** The same from the very first picture of a page, while its code is still on the way or never comes. */
/** The height limits at their edges, in the table and on a ride's own page: "120 cm maximum" allows exactly 120 cm. */
async function heightEdges(browser) {
  const c=await context(browser,{viewport:{width:390,height:844}}),p=await c.newPage();
  // Which button a visitor picks for a height, read from the buttons' own words.
  const pick=async(box,cm)=>{
    const all=await box.getByRole("button").allInnerTexts();
    const fits=all.filter(t=>{const [a,b]=t.match(/\d+/g).map(Number);return /^Under/.test(t)?cm<a:/taller/.test(t)?cm>=a:b?cm>=a&&cm<=b:cm===a;});
    assert.equal(fits.length,1,`${cm} cm fits one button: ${fits}`);
    const chip=box.getByRole("button",{name:fits[0],exact:true});if(await chip.getAttribute("aria-pressed")!=="true")await chip.click();
  };
  const slide={119:"Not yet",120:"Can ride",121:"Can ride"},play={119:"Can ride (kids only)",120:"Can ride (kids only)",121:"Too tall"};
  try {
    await p.goto(origin+"/plan-your-visit/",{waitUntil:"networkidle"});
    const table=p.getByRole("region",{name:"Height limits by ride"}),row=async name=>(await table.locator("tr",{has:p.getByRole("rowheader",{name,exact:true})}).locator("td").allInnerTexts()).map(t=>t.trim());
    for(const cm of [119,120,121]){
      await pick(p.getByRole("group",{name:"Child's height"}),cm);
      assert.deepEqual(await row("Water Slide"),["120 cm (4 ft) minimum",slide[cm]],`Water Slide at ${cm} cm`);
      assert.deepEqual(await row("Children's Play Area"),["120 cm maximum",play[cm]],`play area at ${cm} cm`);
      for(const name of ["Family Rides","Thrill Rides"])assert.deepEqual(await row(name),["Ask our team","Ask our team before you ride"],`${name} at ${cm} cm`);
    }
    await p.goto(origin+"/rides/childrens-play-area/",{waitUntil:"networkidle"});
    const group=p.getByRole("group",{name:"Child's height"});
    for(const cm of [119,120,121]){await pick(group,cm);const said=await group.locator("xpath=following-sibling::*[@aria-live]").innerText();assert(said.trim().startsWith(play[cm]),`the play area's page at ${cm} cm: ${said}`);}
    await p.goto(origin+"/rides/",{waitUntil:"networkidle"});await p.getByRole("button",{name:/^Height & safety/}).click();
    for(const cm of [119,120,121]){await pick(p.getByRole("group",{name:"Child's height"}),cm);assert.equal(await p.locator("#ride-grid h3",{hasText:"Children's Play Area"}).count(),cm>120?0:1,`the play area among the rides for ${cm} cm`);}
    result.checks.push("119, 120 and 121 cm get the right answer in the height table, on the play area's page and in the ride filter.");
  } finally {await c.close();}
}

/** While online booking is off, the Shop page and the booking form name the same shop prices. */
async function shopPrices(browser) {
  const c=await context(browser,{viewport:{width:390,height:844}}),p=await c.newPage();
  try {
    await p.goto(origin+"/food-and-shop/#shop");await p.getByText("Rash guards").waitFor();
    const list=await p.locator("dl > div").evaluateAll(all=>all.map(e=>[e.closest("dl").parentElement.querySelector("h3,h4")?.textContent??"",e.querySelector("dt").firstChild.textContent,e.querySelector("dd").textContent]));
    const price=(group,item)=>list.find(([g,i])=>g===group&&i===item)?.[2];
    await p.goto(origin+"/book/");await p.waitForLoadState("networkidle");await p.locator("#visit-date").fill("2030-01-07");
    for(const heading of ["How many are coming?","Add extras"]){await p.getByRole("button",{name:"Continue",exact:true}).filter({visible:true}).first().click();await p.getByRole("heading",{name:heading}).waitFor();}
    const form=(await p.locator("main").innerText()).replace(/\s+/g," ");
    for(const [label,group,item] of [["Swim cap","Swim essentials","Caps"],["Swimsuit","Swimwear","Swimsuits"],["T-shirt (S – XXL)","T-shirts","S – XXL"],["Quick-dry towel","Swim essentials","Quick-dry towel"],["Goggles","Swim essentials","Goggles"]])
      assert(price(group,item)&&form.includes(`${label} · ${price(group,item)} `),`the form's price for ${label} is not the Shop page's ${price(group,item)}: ${form.slice(0,900)}`);
  } finally {await c.close();}
  result.checks.push("The Shop page and the booking form name the same shop prices.");
}
async function firstPicture(browser) {
  const routes=["/tickets/","/rides/","/offers/","/about/","/faq/","/packages/","/payment-check/","/no-such-page/"],frame="new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))";
  for(const [width,height] of [[320,568],[390,844],[844,390]]){
    for(const comes of [true,false]){
      const c=await context(browser,{viewport:{width,height}});let arrive;const code=new Promise(r=>{arrive=r;});
      await c.route(/\/_next\/static\/.*\.js/,async r=>{if(!comes)return r.abort();await code;await r.continue().catch(()=>{});});
      await c.addInitScript(`window.booksShown=${booksShown};window.qaBooks=[];(function look(){if(document.querySelector("footer"))qaBooks.push(booksShown());requestAnimationFrame(look);})()`);
      const p=await c.newPage();
      try {
        for(const route of comes?routes.slice(0,2):routes){
          const name=`${route} at ${width}px, ${comes?"while its code is on the way":"without its code"}`;
          await p.goto(origin+route,{waitUntil:"commit"});await p.locator("footer").waitFor({state:"attached"});await p.evaluate(frame);
          const top=await p.evaluate("booksShown()");assert.equal(top,1,`${top} Book buttons when it opens: ${name}`);
          for(const part of [.3,.6,1,0]){await p.evaluate(y=>scrollTo({top:y*document.documentElement.scrollHeight,behavior:"instant"}),part);await p.evaluate(frame);}
          if(comes){arrive();await p.waitForLoadState("networkidle");await p.evaluate(frame);}
          const most=await p.evaluate("Math.max(...qaBooks)");assert.equal(most,1,`${most} Book buttons at some moment: ${name}`);
        }
      } finally {arrive();await c.close();}
    }
  }
  const plain=await context(browser,{viewport:{width:390,height:844},javaScriptEnabled:false}),p=await plain.newPage();
  try {
    for(const route of routes){await p.goto(origin+route);assert(await p.locator(".park-nav-actions .park-button").isVisible(),`no Book button in the header of ${route} in a browser without scripts`);}
  } finally {await plain.close();}
  result.checks.push("One Book button from the first picture of a page, before its code arrives, without it and in a browser without scripts.");
}

/** Phones show one Book button at a time, also in the first picture that is drawn after a sudden jump down or up the page. */
async function suddenJumps(browser) {
  for(const [width,height] of [[360,740],[320,568],[844,390]]){
    const c=await context(browser,{viewport:{width,height}}),p=await c.newPage();
    try {
      for(const route of ["/","/tickets/","/rides/","/offers/","/about/"]){
        await p.goto(origin+route,{waitUntil:"load"});await p.waitForFunction(()=>["true","false"].includes(document.documentElement.dataset.homeBook)||document.documentElement.dataset.pageBook);
        const wrong=await p.evaluate(async()=>{
          const seen=e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).visibility!=="hidden"&&r.width>0&&r.bottom>0&&r.top<innerHeight;};
          const header=document.querySelector(".park-header").getBoundingClientRect().bottom,out=[];
          const inPage=[...document.querySelectorAll('main a[href^="/book"],footer a[href^="/book"]')].filter(a=>/book/i.test(a.textContent));
          const fixed=[...document.querySelectorAll('.park-nav-actions .park-button,nav[aria-label="Park shortcuts"] a[href^="/book"]')];
          const end=document.documentElement.scrollHeight-innerHeight,step=Math.round(innerHeight/4);
          for(let y=0;y<=end;y+=step)for(const to of [y,(y+Math.round(end/2))%end]){
            scrollTo({top:to,behavior:"instant"});await new Promise(requestAnimationFrame);
            const n=inPage.filter(a=>seen(a)&&a.getBoundingClientRect().bottom>header+1).length?1+fixed.filter(seen).length:fixed.filter(seen).length;
            if(n>1)out.push(to);
          }
          return out;
        });
        assert.deepEqual(wrong,[],`two Book buttons after a jump on ${route} at ${width}px, at these positions`);
      }
    } finally {await c.close();}
  }
  result.checks.push("One Book button at a time in the first frame after a sudden jump, on five pages at 320, 360 and 844px.");
}

async function lab(browser,w){
  const c=await context(browser),p=await c.newPage();await p.setViewportSize({width:w,height:height(w)});await p.goto(origin+"/",{waitUntil:"networkidle"});
  const initial=await p.evaluate(()=>({...window.qaMetrics,jsTransfer:[...performance.getEntriesByType("resource")].filter(e=>e.name.includes(".js")).reduce((s,e)=>s+e.transferSize,0),navigation:performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd}));
  await p.getByRole("button",{name:"Next park photograph"}).click();await p.waitForTimeout(200);
  const events=await p.evaluate(()=>window.qaMetrics.events);result.performance.push({width:w,...initial,maxObservedInteractionMs:events.length?Math.max(...events):null});await c.close();
}
(async()=>{
 fs.mkdirSync(output,{recursive:true});await start();const engine=process.env.BROWSER||"chromium";
 const cached="C:/workspace/amani-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe";
 const executablePath=process.env.BROWSER_EXECUTABLE || process.env.CHROMIUM_EXECUTABLE || (fs.existsSync(cached)?cached:undefined);
 const browser=await driver()[engine].launch({headless:true,executablePath});result[engine]=browser.version();
 try{
  const c=await context(browser);let cursor=0;
  const robots=await (await fetch(origin+"/robots.txt")).text();
  // SEARCH_ENGINES=on must be set here too when the build had it.
  const open=process.env.SEARCH_ENGINES==="on";
  assert.equal(/^Disallow: \/$/m.test(robots),!open);assert.equal(/^Sitemap: https:\/\/joynjoyy\.com\/sitemap\.xml$/m.test(robots),open);assert(/^Disallow: \/admin\/$/m.test(robots));
  for(const address of ["/","/images/photos/14-wave-pool.jpg","/no-such-page/"]){
    const {headers}=await fetch(origin+address);
    assert(/default-src 'self'.*frame-src https:\/\/www\.google\.com .*frame-ancestors 'none'/.test(headers.get("content-security-policy")),"security policy of "+address);
    assert.equal(headers.get("x-content-type-options"),"nosniff");assert.equal(headers.get("x-powered-by"),null);
  }
  // PRIVACY_EFFECTIVE_DATE must be set here too when the build had it.
  const day=(await (await fetch(origin+"/policies/privacy/")).text()).match(/Effective date: (?:<!-- -->)?<time dateTime="([^"]*)"/)?.[1];
  assert.equal(day,process.env.PRIVACY_EFFECTIVE_DATE||undefined,"date of the privacy text");
  const sitemap=await (await fetch(origin+"/sitemap.xml")).text();
  result.sitemapEntries=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  for(const entry of result.sitemapEntries){const u=new URL(entry);assert.equal(u.origin,"https://joynjoyy.com");assert(routes.includes(u.pathname));}
  await Promise.all(Array.from({length:3},async()=>{const p=await c.newPage();p.on("pageerror",e=>result.runtime.push({url:p.url(),error:e.message}));p.on("console",m=>{if(/Content Security Policy/i.test(m.text()))result.runtime.push({url:p.url(),error:m.text()});});while(cursor<routes.length)await inspect(p,routes[cursor++]);await p.close();}));
  const ids=new Map(result.links.map(r=>[r.route,new Set(r.ids)]));const unique=new Set();
  for(const page of result.links)for(const l of page.links){unique.add(l);const [to,hash]=l.split("#");const target=ids.get(to)||ids.get(to+"/");if(!target || (hash&&!target.has(hash)&&![...target].some(id=>id.endsWith("-tab-"+hash))))result.broken.push({from:page.route,link:l});}
  const listed=new Set(result.sitemapEntries.map(e=>new URL(e).pathname));
  for(const {route,robots:tag,canonical,share} of result.routes){
    if(route===errorPage)continue;
    assert.equal(/noindex/.test(tag??""),!open||!listed.has(route),"search tag on "+route);
    if(listed.has(route)){assert.equal(canonical,"https://joynjoyy.com"+route);assert(fs.existsSync("public"+new URL(share).pathname),"sharing picture of "+route);}
  }
  assert.deepEqual(result.runtime,[],"page errors");
  result.uniqueLocalDestinations=unique.size;delete result.links;
  if(!probe){console.log("Route matrix complete. Testing booking and customer interactions.");const p=await c.newPage();for(const w of [390,1440])await exercise(p,w);await p.close();await c.close();await touchCheck(browser);await slowPhone(browser);await heightEdges(browser);await firstPicture(browser);await shopPrices(browser);await suddenJumps(browser);for(const w of [390,1440])await lab(browser,w);}
 }finally{result.blockedExternalHosts=[...blocked];fs.writeFileSync(path.join(output,probe?"probe.json":recheck?"recheck.json":"results.json"),JSON.stringify(result,null,2));await browser.close();}
 console.log(JSON.stringify({routes:result.routes.length,layouts:result.layouts,issues:result.layoutIssues.length,broken:result.broken.length,screenshots:result.screenshots.length,performance:result.performance}));
})().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>server?.kill());
