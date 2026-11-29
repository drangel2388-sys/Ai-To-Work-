import test from 'node:test';
import assert from 'node:assert/strict';
import {createInvitation,submitPreferences} from '../internal/questionnaire-gate.mjs';
function fixture(){
 const booking={status:'Appointment confirmed',paymentStatus:'Paid',paymentVerifiedAt:'2026-11-29',agreementVersion:'test',agreementAcceptedAt:'2026-11-29'};
 let invitation,answers;
 const repository={async getBooking(){return booking},async issueIfEligible(v){if(booking.status!=='Appointment confirmed'||booking.paymentStatus!=='Paid')return {committed:false};invitation=v;return {committed:true}},async acceptOnceIfEligible(v){if(!invitation||v.digest!==invitation.digest||v.now>=invitation.expiresAt||booking.status!=='Appointment confirmed'||booking.paymentStatus!=='Paid')return {committed:false};invitation=null;answers=v.answers;return {committed:true}}};
 return {booking,deps:{privacyApproved:true,deliveryVerified:true,repository},getAnswers:()=>answers,getInvitation:()=>invitation};
}
test('No invitation before confirmed paid booking and deployment readiness',async()=>{const f=fixture();await assert.rejects(createInvitation('TEST',{...f.deps,deliveryVerified:false}));f.booking.paymentStatus='Unpaid';await assert.rejects(createInvitation('TEST',f.deps));f.booking.paymentStatus='Paid';f.booking.status='Appointment proposed';await assert.rejects(createInvitation('TEST',f.deps))});
test('Only digest stored; optional empty preferences accepted once',async()=>{const f=fixture();const i=await createInvitation('TEST',f.deps,{now:100});assert.equal(i.token.length,64);assert.notEqual(i.token,f.getInvitation().digest);assert.deepEqual(await submitPreferences(i.token,{},f.deps,{now:101}),{accepted:true});assert.deepEqual(f.getAnswers(),{});await assert.rejects(submitPreferences(i.token,{},f.deps,{now:102}))});
test('Invalid, expired, canceled and unexpected fields rejected',async()=>{const f=fixture();const i=await createInvitation('TEST',f.deps,{now:100,ttlMs:100});await assert.rejects(submitPreferences('bad',{},f.deps,{now:101}));await assert.rejects(submitPreferences(i.token,{password:'bad'},f.deps,{now:101}));await assert.rejects(submitPreferences(i.token,{},f.deps,{now:200}));f.booking.status='Canceled';await assert.rejects(submitPreferences(i.token,{},f.deps,{now:101}));assert.equal(f.getAnswers(),undefined)});
