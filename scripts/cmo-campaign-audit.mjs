import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
const root=resolve(process.argv[2]||'release-source');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pages=['index.html','modules.html','book.html','privacy.html','questionnaire.html'];
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';if(!pages.includes(path)){res.writeHead(404);return res.end();}const data=await readFile(join(root,path));res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(data);}catch{res.writeHead(500);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const profile=await mkdtemp(join(tmpdir(),'atw-browser-'));
const chrome=spawn(process.env.CHROME_BIN||'google-chrome',['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0;const pending=new Map();let failed=0;
try{
 let port;
 for(let i=0;i<100;i++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break;}catch{await sleep(100);}}
 if(!port)throw Error('Chrome did not start');
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 ws.onmessage=e=>{const v=JSON.parse(e.data);if(v.id&&pending.has(v.id)){const {r,j,t}=pending.get(v.id);clearTimeout(t);pending.delete(v.id);v.error?j(Error(v.error.message)):r(v.result);}};
 function c(method,params={}){return new Promise((r,j)=>{const id=++seq;const t=setTimeout(()=>{pending.delete(id);j(Error('CDP timeout: '+method));},15000);pending.set(id,{r,j,t});ws.send(JSON.stringify({id,method,params}));});}
 async function evaluate(expression){const r=await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error('Browser JavaScript evaluation failed');return r.result.value;}
 async function navigate(url){const r=await c('Page.navigate',{url});if(r.errorText)throw Error(r.errorText);for(let i=0;i<80;i++){try{if(await evaluate('document.readyState==="complete" && location.href==='+JSON.stringify(url)))return;}catch{}await sleep(150);}throw Error('Page load timeout: '+url);}
 await c('Page.enable');
 for(const width of [320,390,768,1024,1440]){
   await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
   for(const page of pages){
    try{
     await navigate(origin+'/'+page);
     const m=await evaluate(`(()=>{const d=document.documentElement;const b=document.body;return {width:innerWidth,scroll:Math.max(d.scrollWidth,b.scrollWidth),title:document.title,viewport:!!document.querySelector('meta[name=viewport]'),brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length,brokenAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.getAttribute('href').length>1&&!document.getElementById(a.getAttribute('href').slice(1))).length}})()`);
     if(m.scroll>width+2||!m.title||!m.viewport||m.brokenImages||m.brokenAnchors)throw Error(JSON.stringify(m));
     if((page==='index.html'||page==='modules.html')&&width<=768){
      const menu=await evaluate(`(()=>{const b=document.querySelector('#menu');if(!b)return false;b.click();const ok=b.getAttribute('aria-expanded')==='true';b.click();return ok&&b.getAttribute('aria-expanded')==='false'})()`);
      if(!menu)throw Error('Mobile menu did not toggle');
     }
     console.log('PASS browser '+page+' @ '+width+'px');
    }catch(e){failed++;console.log('FAIL browser '+page+' @ '+width+'px: '+e.message);}
   }
 }
 // Independent network check with no customer data. Never bypass TLS verification.
 try{
  const {resolve4}=await import('node:dns/promises');
  const addresses=await resolve4('aitowork.co');console.log('DNS A: '+addresses.join(', '));
  const res=await fetch('https://aitowork.co/',{signal:AbortSignal.timeout(12000),redirect:'follow'});
  const html=await res.text();if(!res.ok||new URL(res.url).protocol!=='https:'||!html.includes('AI TO WORK'))throw Error('Unexpected live homepage response '+res.status);
  console.log('PASS live DNS and HTTPS homepage: '+res.status);
 }catch(e){failed++;console.log('FAIL live DNS/HTTPS: '+e.message);}

// Check campaign links, same-origin navigation, exact CTA and the actual request body.
// Stub fetch before clicking submit. No real request, emails or tracking.
for(const base of [origin, ...(process.env.ATW_LIVE_VERIFY==='yes'?['https://aitowork.co']:[])]){
 const query='?utm_source=facebook&utm_medium=paid_social&utm_campaign=prelaunch%20test&utm_content=creative-a&utm_term=personal-ai&utm_id=qa123&utm_source_platform=meta&utm_creative_format=video&utm_marketing_tactic=prospecting&unrelated=do-not-forward';
 const keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','utm_source_platform','utm_creative_format','utm_marketing_tactic'];
 for(const width of [390,1440]){
  await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  await navigate(base+'/index.html'+query);
  const links=await evaluate(`(()=>{const btn=document.querySelector('#appointment a.btn');const list=[...document.querySelectorAll('a[href]')].filter(a=>new URL(a.href).pathname.endsWith('/book.html'));return {cta:btn.textContent,href:btn.href,book:list.map(a=>a.href),module:[...document.querySelectorAll('a[href]')].find(a=>new URL(a.href).pathname.endsWith('/modules.html')).href,privacy:[...document.querySelectorAll('a[href]')].find(a=>new URL(a.href).pathname.endsWith('/privacy.html')).href,external:[...document.querySelectorAll('a[href]')].filter(a=>new URL(a.href).origin!==location.origin).map(a=>a.href),text:document.body.textContent}})()`);
  if(links.cta!=='Request your first appointment'||links.text.includes('Reserve your first session')||!links.text.includes('Square invoicing is not active yet.'))throw Error('Homepage copy not verified '+base);
  const checkURL=s=>{const p=new URL(s).searchParams,original=new URLSearchParams(query);for(const k of keys)if(p.get(k)!==original.get(k))throw Error('Missing '+k+' at '+s);if(p.has('unrelated'))throw Error('Unexpected query forwarded');};
  for(const l of [...links.book,links.module,links.privacy])checkURL(l);
  for(const l of links.external)if(l.includes('utm_source='))throw Error('External link tagged');
  await navigate(links.module);
  const moduleBooking=await evaluate(`[...document.querySelectorAll('a[href]')].find(a=>new URL(a.href).pathname.endsWith('/book.html')).href`);checkURL(moduleBooking);
  await navigate(moduleBooking);
  const state=await evaluate(`(()=>{const f=document.querySelector('form');const txt=document.body.textContent;window.__qaPayload=null;window.fetch=async(url,opts)=>{window.__qaPayload={url,method:opts.method,body:Object.fromEntries(opts.body)};return {ok:true,json:async()=>({ok:true})}};const d=new Date(Date.now()+86400000*14).toISOString().slice(0,10);for(const [key,value] of Object.entries({name:'Fictional Browser QA',email:'qa@example.com',city:'Palm Desert',date:d,time:'morning',location:'public',device:'Test device',use:'Both',goals:'Mock only'}))f.elements[key].value=value;if(!f.reportValidity())throw Error('Invalid fixture');f.querySelector('button[type=submit]').click();return {text:txt,action:f.action}})()`);
  if(!state.text.includes('Submitting a request does not confirm an appointment or collect payment.')||!state.text.includes('Square invoicing is not active yet.')||state.action!=='https://formspree.io/f/mljbkkpz')throw Error('Booking copy or endpoint changed');
  const result=await evaluate(`(()=>({payload:window.__qaPayload,success:!document.querySelector('#status').hidden}))()`);
  if(!result.success||result.payload.url!==state.action||result.payload.method!=='POST')throw Error('Mock submit did not confirm');
  const original=new URLSearchParams(query);for(const k of keys)if(result.payload.body[k]!==original.get(k))throw Error('Missing FormData '+k);
  if('unrelated' in result.payload.body||result.payload.body.name!=='Fictional Browser QA')throw Error('Unexpected payload');
  await navigate(base+'/book.html');
  const noTags=await evaluate(`(()=>{const f=document.querySelector('form');window.__qaPayload=null;window.fetch=async(url,opts)=>{window.__qaPayload=Object.fromEntries(opts.body);return {ok:true,json:async()=>({ok:true})}};const d=new Date(Date.now()+86400000*14).toISOString().slice(0,10);for(const [key,value] of Object.entries({name:'Fictional Browser QA',email:'qa@example.com',city:'Palm Desert',date:d,time:'morning',location:'public',device:'Test device',use:'Both'}))f.elements[key].value=value;f.querySelector('button[type=submit]').click();return window.__qaPayload})()`);if(!noTags||keys.some(k=>k in noTags))throw Error('Untagged visit polluted');
  console.log('PASS campaign and booking wording '+base+' @ '+width+'px; all nine UTM values present in mocked request, untagged clean');
 }
}

 if(process.env.ATW_ONE_TIME_FORM_TEST==='yes'){
  // Only the owner-authorized synthetic submission. Do not retry or submit via alternate endpoints.
  try{
   await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
   await navigate('https://aitowork.co/book.html');
   const verified=await evaluate(`(()=>{const f=document.querySelector('form');return !!f&&f.action==='https://formspree.io/f/mljbkkpz'&&!f.hidden})()`);
   if(!verified)throw Error('Unexpected live form; no submission made');
   await evaluate(`(()=>{const f=document.querySelector('form');const values={name:'WEBSITE QA TEST - NOT A CUSTOMER',email:'hello.aitowork@gmail.com',city:'Palm Desert',date:'2026-12-07',time:'morning',location:'public',device:'Fictional test device',use:'Both',goals:'CONTROLLED WEBSITE QA TEST 2026-11-29. DO NOT BOOK OR ACKNOWLEDGE.'};for(const [key,value] of Object.entries(values))f.elements[key].value=value;if(!f.reportValidity())throw Error('Test fields invalid');f.querySelector('button[type=submit]').click();return true})()`);
   let accepted=false;
   for(let i=0;i<60;i++){await sleep(500);const result=await evaluate(`(()=>({ok:!document.getElementById('status')?.hidden&&document.querySelector('form')?.hidden,error:document.getElementById('error')?.textContent||''}))()`);if(result.ok){accepted=true;break;}if(result.error)throw Error(result.error);}
   if(!accepted)throw Error('No verified confirmation; do not retry');
   console.log('PASS live synthetic submission: browser displayed verified acceptance; inbox receipt still requires separate check.');
  }catch(e){failed++;console.log('FAIL or unverified live synthetic submission: '+e.message+'; no retry performed.');}
 }
}finally{ws?.close();chrome.kill();server.close();await sleep(200);await rm(profile,{recursive:true,force:true,maxRetries:3}).catch(()=>{});}
if(failed)process.exitCode=1;
