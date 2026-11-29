export const windows={morning:'Morning: 9 AM–12 PM',afternoon:'Afternoon: 12 PM–4 PM',evening:'Evening: 4 PM–7 PM',flexible:'I’m flexible'};
export function pacificDate(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)}
export function validateRequest(data,now=Date.now()){
 if(data.get('website'))throw Error('We could not process this request. Please contact us by email.');
 const started=Number(data.get('started'));if(!Number.isFinite(started)||now-started<1500||now-started>7200000)throw Error('Please take a moment to complete the form, or reload it if it has expired.');
 const fields=['id','name','email','phone','city','date','time','location','device','use','goals'];
 if(fields.some(k=>data.getAll(k).length>1))throw Error('Please reload the form and try again.');
 const v=Object.fromEntries(fields.map(k=>[k,(data.get(k)||'').trim()]));
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v.id))throw Error('Please reload the form and try again.');
 for(const [k,max] of [['name',100],['city',100],['device',120]])if(!v[k]||v[k].length>max||/[\r\n\x00-\x1f]/.test(v[k]))throw Error('Enter your full name, city or ZIP code, and device type.');
 if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v.email)||v.email.length>254)throw Error('Enter a valid email address.');v.email=v.email.toLowerCase();
 if(v.phone&&(!/^[+()\d .x-]{7,30}$/i.test(v.phone)))throw Error('Check your phone number, or leave it blank.');
 if(!/^\d{4}-\d\d-\d\d$/.test(v.date)||Number.isNaN(Date.parse(v.date))||new Date(v.date).toISOString().slice(0,10)!==v.date||v.date<pacificDate(new Date(now)))throw Error('Choose today or a future date in Pacific Time.');
 if(!Object.hasOwn(windows,v.time)||!['public','home'].includes(v.location)||!['Personal life','Small business','Both'].includes(v.use))throw Error('Choose a time window, meeting location and personal or business use.');
 if(v.goals.length>800||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(v.goals))throw Error('Keep your optional note under 800 characters.');
 return v;
}
export function requestEmails(v){return [
 {kind:'owner',to:'hello.aitowork@gmail.com',replyTo:v.email,subject:`New Appointment Request — ${v.name} — ${v.date}`,text:`Full name: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone||'Not provided'}\nCity or ZIP: ${v.city}\nPreferred date: ${v.date}\nPreferred time: ${windows[v.time]} (Pacific Time)\nMeeting location: ${v.location==='public'?'Public location':'In-home'}\nDevice: ${v.device}\nUse: ${v.use}\nAdditional notes: ${v.goals||'None'}\n\nRequest only — no appointment confirmed and no payment due.`},
 {kind:'customer',to:v.email,replyTo:'hello.aitowork@gmail.com',subject:'Your AI To Work appointment request',text:'Your request has been received.\n\nWe’ll be in touch to confirm your appointment details and answer any questions.\n\nSubmitting a request does not confirm an appointment or require payment.\n\nAI To Work\nhello.aitowork@gmail.com'}];}
