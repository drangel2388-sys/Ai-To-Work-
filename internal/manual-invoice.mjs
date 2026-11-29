// Internal manual record helpers only. No API, payment processing or email sending.
export const statuses=['Request received','Compatibility verified','Appointment proposed','Agreement accepted','Square invoice sent','Awaiting payment','Payment verified','Appointment confirmed','Appointment completed','Refund pending','Refunded','Canceled'];
export function newRecord(reference){return {reference,status:statuses[0],agreedAmountCents:25000,currency:'USD',squareInvoiceReference:'',paymentStatus:'Unpaid',agreementVersion:'',agreementAcceptedAt:'',paymentVerifiedAt:'',refundReference:'',history:[]}}
export function advance(record,status,evidence={}){
 if(!statuses.includes(status))throw Error('Unknown booking status');
 const index=statuses.indexOf(status),current=statuses.indexOf(record.status);
 if(status==='Refund pending'){if(record.paymentStatus!=='Paid'||!evidence.approved||!evidence.legalReviewed)throw Error('Approved refund and legal review required');}
 else if(status==='Refunded'){if(record.status!=='Refund pending'||!evidence.squareRefundReference||!evidence.verifiedAt)throw Error('Verify refund in Square first');}
 else if(status==='Canceled'){if(record.paymentStatus==='Paid')throw Error('Review any refund separately before closing a paid booking');}
 else if(index!==current+1||current>=8)throw Error('Complete the preceding booking step first');
 if(status==='Agreement accepted'&&(!evidence.version||!evidence.acceptedAt))throw Error('Agreement acceptance evidence required');
 if(status==='Square invoice sent'&&(!evidence.squareOperational||!evidence.launchApproved||!evidence.invoiceReference))throw Error('Verified Square account, launch clearance and real invoice reference required');
 if(status==='Payment verified'&&(!evidence.verifiedInSquare||evidence.amountCents!==record.agreedAmountCents||!evidence.verifiedAt))throw Error('Verify full agreed payment in Square');
 if(status==='Appointment confirmed'&&record.paymentStatus!=='Paid')throw Error('Full payment required');
 const next={...record,status,history:[...record.history,{status,recordedAt:new Date().toISOString()}]};
 if(status==='Agreement accepted'){next.agreementVersion=evidence.version;next.agreementAcceptedAt=evidence.acceptedAt;}
 if(status==='Square invoice sent')next.squareInvoiceReference=evidence.invoiceReference;
 if(status==='Awaiting payment')next.paymentStatus='Awaiting payment';
 if(status==='Payment verified'){next.paymentStatus='Paid';next.paymentVerifiedAt=evidence.verifiedAt;}
 if(status==='Refund pending')next.paymentStatus='Refund pending';
 if(status==='Refunded'){next.paymentStatus='Refunded';next.refundReference=evidence.squareRefundReference;}
 return next;
}
export function reminders(start){const t=Date.parse(start);if(!Number.isFinite(t)||!/(Z|[+-]\d\d:\d\d)$/.test(start))throw Error('Explicit time zone required');return [new Date(t-86400000).toISOString(),new Date(t-7200000).toISOString()]}
export const operationalPaymentCopy='Once we’ve confirmed your appointment details, we’ll send you a secure payment invoice through Square. Your appointment is confirmed once payment is received.';
export const guarantee={title:'Book with confidence.',body:'Your payment is processed securely. If we cannot honor your appointment, you receive a full refund.',footer:'Secure payment · Appointment confirmation · One free reschedule'};
// Keep this exact approved copy out of published pages until account verification.
export function paymentInformation({squareOperational=false,launchApproved=false}={}){if(!squareOperational||!launchApproved)return null;return {copy:operationalPaymentCopy,guarantee}}
export const invoiceTemplates={
 invoice:{subject:'Your AI To Work Square invoice',body:'Hi {{name}},\n\nYour appointment details and service agreement are agreed. Your individual Square invoice for {{amount}} is being sent separately by email. Invoice reference: {{invoiceReference}}.\n\nOnce we’ve confirmed your appointment details, we’ll send you a secure payment invoice through Square. Your appointment is confirmed once payment is received.\n\nCredit cards, debit cards, Apple Pay and Google Pay are subject to Square support. No deposit, partial payment, automatic gratuity request or recurring charge. No additional charges without approval.\n\nBook with confidence.\nYour payment is processed securely. If we cannot honor your appointment, you receive a full refund.\nSecure payment · Appointment confirmation · One free reschedule\nFull cancellation policy: {{cancellationPolicyUrl}}'},
 payment:{subject:'Your AI To Work payment is verified',body:'Hi {{name}},\n\nWe verified your full payment of {{amount}} against Square invoice {{invoiceReference}}. Square provides your payment receipt. Your appointment confirmation and preparation details follow separately.\n\nhello.aitowork@gmail.com'},
 appointment:{subject:'Your AI To Work appointment is confirmed',body:'Hi {{name}},\n\nYour appointment is confirmed for {{appointmentPacific}} at {{location}}. Duration: 90 minutes. Booking reference: {{reference}}.\n\nBring your charged preferred device and a charger if possible. Make sure you can sign into your accounts. Think about tasks you would like help with. No AI experience is needed.\n\nOptional questionnaire: {{questionnaireUrl}}. You may skip it and discuss everything at your appointment. We will send reminders 24 hours and two hours before. Your 15-minute one-week and 30-minute one-month follow-ups are included.\n\nhello.aitowork@gmail.com'}
};
