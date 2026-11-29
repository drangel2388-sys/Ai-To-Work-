import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectAssistant} from '../internal/health-check.mjs';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
test('Diagnostic: clean fictional snapshot has no findings and never fixes anything',()=>{
 const r=inspectAssistant({routines:[{id:'a',expectedRunAt:'2026-11-29T00:00:00Z',lastRunAt:'2026-11-29T00:01:00Z'}],integrations:[{id:'b',status:'ok'}],trackers:[{id:'c',reportedTotal:3,sourceTotal:3}],preferences:{style:'short'},appliedPreferences:{style:'short'},mistakes:[{id:'d',count:1}]});
 assert.deepEqual(r.findings,[]);assert.equal(r.maintenancePerformed,false);
});
test('Diagnostic: each of five fictional issue categories is flagged',()=>{
 const input={routines:[{id:'r',expectedRunAt:'2026-11-29T00:00:00Z',lastRunAt:'2026-11-28T00:00:00Z'}],integrations:[{id:'i',status:'expired'}],trackers:[{id:'t',reportedTotal:1,sourceTotal:2}],preferences:{style:'short'},appliedPreferences:{style:'long'},mistakes:[{id:'m',count:2}]};
 const before=JSON.stringify(input);const r=inspectAssistant(input);
 assert.deepEqual(r.findings.map(x=>x.type),['routine','integration','tracker','preference','recurring']);assert.equal(r.maintenancePerformed,false);assert.equal(JSON.stringify(input),before);
});
const js=readFileSync('pages/book.html','utf8').match(/<script[^>]*>([\s\S]*?)<\/script>/i)[1];
function harness(reply,valid=true){
 const handlers={},button={disabled:false,textContent:''},error={textContent:''},status={hidden:true,focus(){},scrollIntoView(){}},date={min:''},sent=[];let calls=0;
 const form={action:'https://formspree.io/f/mljbkkpz',hidden:false,elements:{date,time:{selectedOptions:[{textContent:'Morning'}]},location:{selectedOptions:[{textContent:'Public location'}]}},querySelector:()=>button,addEventListener:(k,v)=>handlers[k]=v,reportValidity:()=>valid,reset(){},closest:()=>({classList:{add(){}}})};
 class FakeFormData{set(k,v){sent.push([k,v]);}}
 vm.runInNewContext(js,{document:{querySelector:()=>form,getElementById:id=>id==='error'?error:status},Intl,Date,FormData:FakeFormData,fetch:async()=>{calls++;return reply();}});
 return {form,button,error,status,sent,calls:()=>calls,submit:()=>handlers.submit({preventDefault(){}})};
}
test('Appointment client: mock explicit acceptance and duplicate suppression',async()=>{
 const h=harness(()=>({ok:true,json:async()=>({ok:true})}));await h.submit();await h.submit();
 assert.equal(h.calls(),1);assert.equal(h.form.hidden,true);assert.equal(h.status.hidden,false);assert.ok(h.sent.some(([k,v])=>k==='time'&&v.includes('Pacific Time')));
});
test('Appointment client: mock invalid, rejected, ambiguous, rate-limited and network failure never show success',async()=>{
 const bad=[()=>({ok:true,json:async()=>({})}),()=>({ok:false,status:429,json:async()=>({})}),()=>({ok:true,json:async()=>({ok:true,errors:[{message:'Rejected'}]})}),()=>{throw Error('offline')}];
 for(const reply of bad){const h=harness(reply);await h.submit();assert.equal(h.form.hidden,false);assert.equal(h.status.hidden,true);assert.equal(h.button.disabled,false);assert.ok(h.error.textContent);}
 const h=harness(()=>{throw Error('unexpected fetch')},false);await h.submit();assert.equal(h.calls(),0);
});
test('Indexing remains off and approved package pricing present',()=>{
 for(const p of ['home','book','modules','privacy','questionnaire'])assert.match(readFileSync('pages/'+p+'.html','utf8'),/noindex/);
 const m=readFileSync('pages/modules.html','utf8');for(const v of ['$250','$29','$99','$25','$75'])assert.ok(m.includes(v));
});
