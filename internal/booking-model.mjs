// Provider-independent test model. Not connected to checkout, a database, or email.
export class BookingModel {
 constructor(){this.records=new Map();this.events=new Set();this.outbox=[];this.slots=new Map();}
 request(id){if(!this.records.has(id))this.records.set(id,{id,state:'requested'});return this.records.get(id)}
 compatible(id,requirements){const b=this.records.get(id);if(!b||b.state!=='requested'||!requirements)throw Error('Compatibility required');b.state='compatible'}
 select(id,slot){const b=this.records.get(id);if(b?.state!=='compatible'||this.slots.has(slot))throw Error('Slot unavailable');this.slots.set(slot,id);Object.assign(b,{slot,state:'selected'})}
 accept(id,version,timestamp,{legalApproved=false}={}){const b=this.records.get(id);if(b?.state!=='selected'||!version||!Number.isFinite(Date.parse(timestamp))||!legalApproved)throw Error('Reviewed agreement required');Object.assign(b,{version,acceptedAt:timestamp,state:'accepted'})}
 paid(id,event,{verified=false,amount=0,technicalApproved=false}={}){const b=this.records.get(id);if(!verified||!technicalApproved||amount!==25000)throw Error('Verified payment required');if(this.events.has(event))return;if(b?.state!=='accepted')throw Error('Agreement required');this.events.add(event);b.state='confirmed';this.outbox.push(...['confirmation','receipt','preparation','questionnaire'].map(type=>({id,type})));}
 refund(id,{approved=false,mandatoryRightsReviewed=false}={}){const b=this.records.get(id);if(!approved||!mandatoryRightsReviewed||b?.state!=='confirmed')throw Error('Manual review required');b.state='refund_pending';}
 refundConfirmed(id,event,{verified=false}={}){const b=this.records.get(id);if(!verified)throw Error('Verified provider event required');if(this.events.has(event))return;if(b?.state!=='refund_pending')throw Error('Refund not requested');this.events.add(event);b.state='refunded';this.outbox.push({id,type:'refund'});}
}
export function reminders(start){const t=Date.parse(start);if(!Number.isFinite(t)||!/(Z|[+-]\d\d:\d\d)$/.test(start))throw Error('Explicit time zone required');return [new Date(t-86400000).toISOString(),new Date(t-7200000).toISOString()]}
