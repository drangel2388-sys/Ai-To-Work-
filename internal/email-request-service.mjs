import {requestEmails} from '../worker/request-validation.mjs';
export async function fingerprint(v){const {id,...details}=v;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(details))))].map(n=>n.toString(16).padStart(2,'0')).join('')}
// Not wired into the preview. Only enable after durable DB, retention, rate limiter
// and an authorized provider with idempotent sending are configured and verified.
export async function acceptEmailRequest(v,{repository,limiter,deliveryReady=false,privacyApproved=false},clientKey){
 if(!deliveryReady||!privacyApproved||!repository||!limiter)throw Error('Appointment requests are not yet available. Please email hello.aitowork@gmail.com.');
 if(!await limiter.allow(clientKey))throw Error('Too many requests. Please wait and try again.');
 const hash=await fingerprint(v),result=await repository.accept(v,hash,requestEmails(v));
 if(!result?.committed)throw Error('We could not verify receipt of your request. Please try again.');
 return {accepted:true,duplicate:result.duplicate,message:'Your request has been received. We’ll be in touch to confirm your appointment details and answer any questions. Submitting a request does not confirm an appointment or require payment.'};
}
// D1's batch is atomic. The outbox is committed in the same transaction as the
// request. Concurrent repeats use the same hash-derived request id, never new mail.
export class D1RequestRepository{
 constructor(db){this.db=db}
 async accept(v,hash,messages){
  const existing=await this.db.prepare('SELECT payload_hash FROM email_request_tokens WHERE token = ?').bind(v.id).first();
  if(existing&&existing.payload_hash!==hash)throw Error('This request changed after submission. Please reload before sending a different request.');
  const statements=[
   this.db.prepare('INSERT INTO email_requests(id,payload) VALUES (?,?) ON CONFLICT(id) DO NOTHING').bind(hash,JSON.stringify(v)),
   // A conflicting token/hash violates CHECK, rolling back the entire batch.
   this.db.prepare('INSERT INTO email_request_tokens(token,payload_hash,valid) VALUES (?,?,1) ON CONFLICT(token) DO UPDATE SET valid = CASE WHEN payload_hash=excluded.payload_hash THEN 1 ELSE 0 END').bind(v.id,hash),
   ...messages.map(m=>this.db.prepare('INSERT INTO email_outbox(id,request_id,kind,message) VALUES (?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(`${hash}:${m.kind}`,hash,m.kind,JSON.stringify(m)))
  ];
  const result=await this.db.batch(statements);
  if(!result.every(r=>r.success))throw Error('Request could not be saved.');
  return {committed:true,duplicate:result[0].meta.changes===0};
 }
}
// Provider must honor idempotencyKey across retries, including timeout-after-send.
// Never equate a network attempt with delivery. Recipient mailbox delivery remains
// subject to bounces; configure monitoring and owner alerts before enabling.
export async function dispatchMessage(row,{provider,repository}){
 const result=await provider.send({...JSON.parse(row.message),idempotencyKey:row.id});
 if(!result?.accepted||!result.messageId)throw Error('Email delivery not verified; keep queued for retry.');
 await repository.markSent(row.id,result.messageId);
}
