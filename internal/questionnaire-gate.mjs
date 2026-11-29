// Server-side integration contract only. Not connected to a live booking store,
// mail provider or public route. Never put tokens, private records or secrets in GitHub.
import {randomBytes,createHash} from 'node:crypto';
const digest=token=>createHash('sha256').update(token).digest('hex');
const validToken=token=>typeof token==='string'&&/^[a-f0-9]{64}$/.test(token);
const eligible=r=>r?.status==='Appointment confirmed'&&r.paymentStatus==='Paid'&&!!r.paymentVerifiedAt&&!!r.agreementVersion&&!!r.agreementAcceptedAt;
const fields=new Set(['perfect_outcome','life_context','weekly_note','usual_start_time','first_daily_task','busiest_time','daily_summary_preference','summary_mode','time_drain_1','time_drain_2','time_drain_3','interests','other_idea','devices','existing_apps','interaction','answer_style','accessibility_language']);
function assertReady(deps){
 if(!deps?.privacyApproved||!deps?.deliveryVerified||!deps?.repository)throw Error('Questionnaire not operational');
}
export async function createInvitation(reference,deps,{now=Date.now(),ttlMs=7*86400000}={}){
 assertReady(deps);
 const r=await deps.repository.getBooking(reference);
 if(!eligible(r))throw Error('Confirmed and fully paid appointment required');
 if(!Number.isFinite(now)||!Number.isFinite(ttlMs)||ttlMs<=0||ttlMs>7*86400000)throw Error('Invalid invitation lifetime');
 const token=randomBytes(32).toString('hex');
 // Production adapter must atomically recheck eligible booking, revoke previous
 // invitation, and store only digest and expiration, not the raw token.
 const receipt=await deps.repository.issueIfEligible({reference,digest:digest(token),expiresAt:now+ttlMs,now});
 if(receipt?.committed!==true)throw Error('Invitation not issued');
 return {token,expiresAt:now+ttlMs};
}
export async function submitPreferences(token,answers,deps,{now=Date.now()}={}){
 assertReady(deps);
 if(!validToken(token)||!answers||typeof answers!=='object'||Array.isArray(answers)||!Number.isFinite(now))throw Error('Invalid submission');
 const clean={};let size=0;
 for(const [key,value] of Object.entries(answers)){
  if(!fields.has(key))throw Error('Unexpected field');
  const values=Array.isArray(value)?value:[value];
  if(values.length>20||values.some(v=>typeof v!=='string'||v.length>900))throw Error('Invalid answer');
  size+=values.reduce((n,v)=>n+v.length,0);if(size>6000)throw Error('Answers too long');
  clean[key]=Array.isArray(value)?values.map(v=>v.trim()):value.trim();
 }
 // Single atomic operation must check digest, expiry, unused status, current
 // confirmed/paid booking, and save answers plus a durable notification outbox.
 // Fail closed: no success before commit. No client-supplied booking email trusted.
 const result=await deps.repository.acceptOnceIfEligible({digest:digest(token),now,answers:clean});
 if(result?.committed!==true)throw Error('Invitation invalid, expired, used or booking no longer eligible');
 return {accepted:true};
}
