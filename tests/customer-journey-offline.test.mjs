import test from 'node:test';
import assert from 'node:assert/strict';
import {newRecord,advance,reminders} from '../internal/manual-invoice.mjs';
import {render,TestMailbox} from '../internal/communications.mjs';
import {createInvitation,submitPreferences} from '../internal/questionnaire-gate.mjs';

// All scenarios are offline. These tests never contact Gmail, Square, Calendar,
// Formspree or live customers, and do not change customer records.
const REF='ATW-FICTIONAL-TEST-NO-CUSTOMER';
const PAYMENT_DATE='2026-11-29T20:00:00Z';
const CUSTOMER='fictional@example.invalid';
function proposed(){
  let record=newRecord(REF);
  record=advance(record,'Compatibility verified');
  record=advance(record,'Appointment proposed');
  return record;
}
function agreed(){
  return advance(proposed(),'Agreement accepted',{version:'FICTIONAL-AGREEMENT-v1',acceptedAt:'2026-11-29T19:00:00Z'});
}
function invoiced(){
  const sent=advance(agreed(),'Square invoice sent',{squareOperational:true,launchApproved:true,invoiceReference:'FICTIONAL-INVOICE-NEVER-SEND'});
  return advance(sent,'Awaiting payment');
}
function paid(){
  return advance(invoiced(),'Payment verified',{verifiedInSquare:true,amountCents:25000,verifiedAt:PAYMENT_DATE});
}
function mockGate(initial){
  const booking={status:initial.status,paymentStatus:initial.paymentStatus,paymentVerifiedAt:initial.paymentVerifiedAt,agreementVersion:initial.agreementVersion,agreementAcceptedAt:initial.agreementAcceptedAt};
  let privateRecord=null,answers=null;
  return {
    booking,
    deps:{
      privacyApproved:true,deliveryVerified:true,
      repository:{
        async getBooking(){return booking;},
        async issueIfEligible(i){
          if(booking.status!=='Appointment confirmed'||booking.paymentStatus!=='Paid')return {committed:false};
          privateRecord=i;return {committed:true};
        },
        async acceptOnceIfEligible(i){
          if(!privateRecord||i.digest!==privateRecord.digest||i.now>=privateRecord.expiresAt||booking.status!=='Appointment confirmed'||booking.paymentStatus!=='Paid')return {committed:false};
          privateRecord=null;answers=i.answers;return {committed:true};
        }
      }
    },
    getAnswers(){return answers;}
  };
}
test('HOLD: request cannot invoice without owner-verified Square and launch clearance',()=>{
  const r=agreed();
  assert.throws(()=>advance(r,'Square invoice sent',{squareOperational:false,launchApproved:false,invoiceReference:'TEST'}));
  assert.throws(()=>advance(r,'Payment verified',{verifiedInSquare:false}));
  assert.equal(r.status,'Agreement accepted');
});
test('HOLD: no confirmation, appointment invite or questionnaire for an unpaid booking',async()=>{
  const r=invoiced();
  assert.throws(()=>advance(r,'Appointment confirmed'));
  assert.throws(()=>advance(r,'Payment verified',{verifiedInSquare:true,amountCents:12500,verifiedAt:PAYMENT_DATE}));
  const gate=mockGate(r);
  await assert.rejects(createInvitation(REF,gate.deps,{now:100}));
  assert.equal(gate.getAnswers(),null);
});
test('FICTIONAL full journey: payment evidence, appointment, exactly one onboarding invite, test inbox only',async()=>{
  const confirmed=advance(paid(),'Appointment confirmed');
  const box=new TestMailbox();
  const time='2026-12-07T10:00:00-08:00';
  const values={name:'Fictional Customer',reference:REF,appointment:'Dec 7 2026 10 AM Pacific',location:'Fictional public meeting place',questionnaireUrl:'https://aitowork.co/questionnaire.html'};
  for(const key of ['confirmation','preparation','questionnaire']){
    box.send(REF+':'+key,render(key,values));
    box.send(REF+':'+key,render(key,values));
  }
  assert.equal(box.messages.length,3,'One of each mock email despite duplicate attempts');
  assert.equal(box.messages.filter(m=>m.body.includes(values.questionnaireUrl)).length,1);
  assert.deepEqual(reminders(time),['2026-12-06T18:00:00.000Z','2026-12-07T16:00:00.000Z']);
  const gate=mockGate(confirmed);
  const invitation=await createInvitation(REF,gate.deps,{now:100});
  assert.equal(invitation.token.length,64);
  assert.deepEqual(await submitPreferences(invitation.token,{perfect_outcome:'FICTIONAL, no customer information'},gate.deps,{now:200}),{accepted:true});
  assert.equal(gate.getAnswers().perfect_outcome,'FICTIONAL, no customer information');
  await assert.rejects(submitPreferences(invitation.token,{},gate.deps,{now:201}),'Replay must fail');
});
test('FICTIONAL canceled booking is ineligible for optional onboarding',async()=>{
  const gate=mockGate(advance(paid(),'Appointment confirmed'));
  const invite=await createInvitation(REF,gate.deps,{now:100});
  gate.booking.status='Canceled';
  await assert.rejects(submitPreferences(invite.token,{},gate.deps,{now:101}));
  assert.equal(gate.getAnswers(),null);
});
test('No paid/confirmed customer fields in public booking simulation',()=>{
  const r=newRecord(REF);
  assert.equal(r.status,'Request received');
  assert.equal(r.paymentStatus,'Unpaid');
  assert.equal(r.squareInvoiceReference,'');
  assert.equal(r.paymentVerifiedAt,'');
});
