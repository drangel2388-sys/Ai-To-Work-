function page(body,status=200){return new Response(body,{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})}
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function notice(title,message){return booking.split('<main>')[0]+'<main><h1>'+title+'</h1><p>'+message+'</p><a href="/">Back to home</a></main></body></html>'}
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname;
 if(req.method==='GET'){
  if(path==='/'||path==='/index.html')return page(home);
  if(path==='/modules'||path==='/modules/')return page(modulesPage);
  if(path==='/privacy'||path==='/privacy/')return page(privacyPage);
  if(path==='/faq'||path==='/how-it-works')return Response.redirect(new URL(path==='/faq'?'/#faq':'/#process',url),302);
  if(path==='/book'||path==='/book/')return page(booking.replace('__ID__',crypto.randomUUID()).replace('__TODAY__',today()));
  if(path==='/book/received')return page(notice('Appointment request received','Your request has been saved. It does not reserve a time or take payment. We’ll review availability and contact you by email with appointment details and next steps. Full payment is due upon booking. Questions? <a href="mailto:hello.aitowork@gmail.com">hello.aitowork@gmail.com</a>.'));
  return page(notice('Page not found','Use the links below to find your way back. <a href="/book">Book an appointment</a> or <a href="/modules">explore modules</a>.'),404);
 }
 if(req.method!=='POST'||path!=='/book')return new Response('Method not allowed',{status:405});
 const json=req.headers.get('accept')?.includes('application/json');
 const fail=(message,status)=>json?Response.json({message},{status}):page(notice('Please try again',message+' <a href="/book">Return to the booking form</a>.'),status);
 const origin=req.headers.get('origin');if(origin&&origin!==url.origin)return fail('Please use the booking page.',403);
 if(!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return fail('Unsupported form format.',415);
 const body=await req.text();if(body.length>15000)return fail('Please shorten your request.',413);
 const data=new URLSearchParams(body);
 const [id,name,email,city,date,time,goals]=['id','name','email','city','date','time','goals'].map(k=>(data.get(k)||'').trim());
 if(!/^[a-f0-9-]{36}$/i.test(id)||!name||name.length>100||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||!city||city.length>100||!/^\d{4}-\d\d-\d\d$/.test(date)||date<today()||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||goals.length>800)return fail('Check your contact details and choose a valid date and time.',400);
 try{await env.DB.prepare('INSERT INTO appointment_requests (id,name,email,city,preferred_date,preferred_time,goals) VALUES (?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,name,email,city,date,time,goals).run()}catch{return fail('Your request could not be saved. Please try again.',503)}
 return json?Response.json({next:'/book/received'}):Response.redirect(new URL('/book/received',url),303);
}}
