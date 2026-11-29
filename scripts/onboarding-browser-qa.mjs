import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const profile=await mkdtemp(join(tmpdir(),'atw-onboarding-browser-'));
const chrome=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,serial=0;
const queue=new Map();
try{
 let port;
 for(let attempt=0;attempt<90;attempt++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break;}catch{await sleep(100)}}
 if(!port)throw Error('Headless Chrome unavailable');
 const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
 ws.onmessage=e=>{const msg=JSON.parse(e.data);if(!msg.id||!queue.has(msg.id))return;const entry=queue.get(msg.id);queue.delete(msg.id);clearTimeout(entry.timeout);msg.error?entry.reject(Error(msg.error.message)):entry.resolve(msg.result);};
 function c(method,params={}){return new Promise((resolve,reject)=>{const id=++serial;const timeout=setTimeout(()=>{queue.delete(id);reject(Error('CDP timeout'))},16000);queue.set(id,{resolve,reject,timeout});ws.send(JSON.stringify({id,method,params}));});}
 async function js(code){const r=await c('Runtime.evaluate',{expression:code,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error('Browser JavaScript error: '+JSON.stringify(r.exceptionDetails).slice(0,350));return r.result.value;}
 const url='https://aitowork.co/questionnaire.html';
 await c('Page.enable');
 await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 await c('Page.navigate',{url});
 let ready=false;
 for(let i=0;i<80;i++){try{if(await js('document.readyState==="complete" && location.href==='+JSON.stringify(url))){ready=true;break;}}catch{}await sleep(150);}
 if(!ready)throw Error('Live questionnaire did not load');
 const preflight=await js(`(()=>{const f=document.getElementById('questionnaire'),button=f?.querySelector('button[type=submit]');return {action:f?.action,button:!!button&&!button.disabled,sections:document.querySelectorAll('.section').length,scroll:document.documentElement.scrollWidth,width:innerWidth,sourceCorrect:!document.body.textContent.includes('Preview only')}})()`);
 if(preflight.action!=='https://formspree.io/f/mkjradzq'||!preflight.button||preflight.sections!==3||preflight.scroll>preflight.width+2||!preflight.sourceCorrect)throw Error('Live page preflight failed: '+JSON.stringify(preflight));
 console.log('PASS: live questionnaire renders at 390px and exposes only new endpoint');
 await js(`(()=>{const f=document.getElementById('questionnaire');f.elements.email.value='hello.aitowork@gmail.com';f.elements.perfect_outcome.value='FICTIONAL UI TEST ATW-ONBOARD-BROWSER-20261129-C. Not a customer.';f.querySelector('input[name=interests]').click();if(!f.reportValidity())throw Error('Invalid fictional test fields');f.requestSubmit();return true})()`);
 let success=false;
 for(let i=0;i<80;i++){await sleep(450);const v=await js(`(()=>({ok:document.getElementById('received')?.hidden===false&&document.getElementById('questionnaire')?.hidden===true,error:document.getElementById('error')?.textContent||''}))()`);if(v.ok){success=true;break;}if(v.error)throw Error('Form returned error: '+v.error);}
 if(!success)throw Error('Form never displayed verified acceptance. Do NOT retry automatically.');
 console.log('PASS: live browser AJAX submission accepted and confirmation displayed; inbox verification required separately');
}finally{ws?.close();chrome.kill();await sleep(150);await rm(profile,{recursive:true,force:true,maxRetries:2}).catch(()=>{});}
