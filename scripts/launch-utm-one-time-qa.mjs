// One-time owner-authorized fictional booking attribution QA. One form POST maximum.
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const url='https://aitowork.co/?utm_source=facebook&utm_medium=paid_social&utm_campaign=launch_001';
const marker='ATW-UTM-LAUNCH-QA-20261130-D-NOT-A-CUSTOMER';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const profile=await mkdtemp(join(tmpdir(),'atw-utm-qa-'));
const chrome=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0;const pending=new Map();
try{
 let port;
 for(let i=0;i<120;i++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break;}catch{await sleep(100);}}
 if(!port)throw Error('Chrome unavailable');
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
 ws.onmessage=e=>{const v=JSON.parse(e.data);if(v.id&&pending.has(v.id)){const q=pending.get(v.id);clearTimeout(q.t);pending.delete(v.id);v.error?q.reject(Error(v.error.message)):q.resolve(v.result);}};
 const cmd=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq,t=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout '+method));},20000);pending.set(id,{resolve,reject,t});ws.send(JSON.stringify({id,method,params}));});
 const evalJs=async expr=>{const v=await cmd('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});if(v.exceptionDetails)throw Error('Browser JavaScript exception');return v.result.value;};
 const nav=async dest=>{const v=await cmd('Page.navigate',{url:dest});if(v.errorText)throw Error(v.errorText);for(let i=0;i<100;i++){try{if(await evalJs('document.readyState==="complete"'))return;}catch{}await sleep(150);}throw Error('Document never loaded');};
 await cmd('Page.enable');
 await cmd('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 await nav(url);
 const target=await evalJs('(()=>[...document.querySelectorAll("a[href]")].map(a=>a.href).find(h=>{try{const u=new URL(h);return u.pathname.endsWith("/book.html")&&u.searchParams.get("utm_source")==="facebook"&&u.searchParams.get("utm_medium")==="paid_social"&&u.searchParams.get("utm_campaign")==="launch_001";}catch{return false;}}))()');
 if(!target)throw Error('Homepage lost UTM on booking link');
 console.log('PASS homepage carried UTM to booking navigation');
 await nav(target);
 const page=await evalJs('(()=>({path:location.pathname,params:Object.fromEntries(new URLSearchParams(location.search)),action:document.querySelector("form")?.action}))()');
 if(page.path!=='/book.html'||page.params.utm_source!=='facebook'||page.params.utm_medium!=='paid_social'||page.params.utm_campaign!=='launch_001'||page.action!=='https://formspree.io/f/mljbkkpz')throw Error('Booking page tags/endpoint failed');
 console.log('PASS booking page retained exact UTM and target endpoint');
 const values={name:marker,email:'hello.aitowork@gmail.com',city:'Palm Desert QA',date:'2026-12-15',time:'morning',location:'public',device:'Fictional device',use:'Personal life',goals:marker+' TEST ONLY. DO NOT BOOK, ACKNOWLEDGE, INVOICE OR COUNT AS CUSTOMER.'};
 const fill='(()=>{const f=document.querySelector("form");const values='+JSON.stringify(values)+';for(const [key,v] of Object.entries(values))f.elements[key].value=v;if(!f.reportValidity())throw Error("Invalid test");f.querySelector("button[type=submit]").click();return true})()';
 if(!await evalJs(fill))throw Error('Submission did not begin');
 let ok=false;
 for(let i=0;i<80;i++){await sleep(500);const res=await evalJs('(()=>({accepted:!document.getElementById("status")?.hidden&&!!document.querySelector("form")?.hidden,error:document.getElementById("error")?.textContent||""}))()');if(res.error)throw Error('Request rejected: '+res.error);if(res.accepted){ok=true;break;}}
 if(!ok)throw Error('No Formspree acknowledgment; do NOT retry');
 console.log('PASS one fictional browser submission acknowledged; verify Gmail notification for '+marker);
}finally{ws?.close();chrome.kill();await sleep(180);await rm(profile,{recursive:true,force:true}).catch(()=>{});}
