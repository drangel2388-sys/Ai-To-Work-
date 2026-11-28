export const sender='hello.aitowork@gmail.com';
export const templates={
 confirmation:['Your AI To Work appointment is confirmed','Hi {{name}}, your 90-minute appointment is confirmed for {{appointment}} at {{location}}. Your booking reference is {{reference}}. Reply here for help.'],
 receipt:['Your AI To Work payment receipt','We received {{amount}} for your approved setup. Receipt: {{receiptUrl}}. Booking reference: {{reference}}.'],
 preparation:['Getting ready for your AI To Work appointment','Bring your preferred device, charge it, and bring a charger if possible. Make sure you can sign into your own accounts. Think about tasks you would like help with. No previous AI experience is necessary. You enter your own passwords and verification codes.'],
 questionnaire:['Optional: tell us about your assistant','Hi {{name}}, share your preferences here: {{questionnaireUrl}}. This is entirely optional. We can discuss everything at your appointment; skipping it will not delay or change your service. Never include passwords, verification codes or sensitive financial information.'],
 reminder24:['Your AI To Work appointment is tomorrow','A reminder of your appointment: {{appointment}} at {{location}}. Bring your charged device. Reply here if you need assistance.'],
 reminder2:['Your AI To Work appointment is in two hours','Your appointment is at {{appointment}}, {{location}}. Bring your preferred device and charger if possible.'],
 reschedule:['Your AI To Work appointment has been rescheduled','Your new confirmed appointment is {{appointment}} at {{location}}. This replaces the previous appointment. Reference: {{reference}}.'],
 refund:['Your AI To Work refund has been initiated','We initiated your approved refund of {{amount}}. Reference: {{refundReference}}. Your payment provider and bank determine when it appears in your account.'],
 guide:['Your personalized AI assistant guide','Hi {{name}}, your personalized guide is ready: {{guideUrl}}. It covers your two modules, two starter routines, preferences, permissions and how to ask for help. Basic email support is included for 30 days, with a response within one business day.'],
 feedback:['How did your appointment go?','Please reply privately: How satisfied are you? Were the instructions clear? How confident do you feel? What was most helpful? What could we improve? Your feedback is optional. We are not asking for a public review.'],
 followupWeek:['Let’s schedule your one-week follow-up','Your included 15-minute follow-up is due after one week. Choose an available time: {{schedulingUrl}}, or reply with your availability.'],
 followupMonth:['Let’s schedule your one-month follow-up','Your included 30-minute follow-up is due after one month. Choose an available time: {{schedulingUrl}}, or reply with your availability.']
};
export function render(type,values={}){if(!templates[type])throw Error('Unknown communication');const fill=t=>t.replace(/{{(\w+)}}/g,(_,k)=>{if(!values[k])throw Error(`Missing ${k}`);return String(values[k])});return {from:sender,subject:fill(templates[type][0]),body:fill(templates[type][1])}}
export class TestMailbox{constructor(){this.messages=[];this.ids=new Set()}send(id,message){if(this.ids.has(id))return;this.ids.add(id);this.messages.push(message)}}
