function page(body,status=200){return new Response(body,{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'}})}
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
export default {async fetch(req){
 const url=new URL(req.url),path=url.pathname;
 if(req.method==='GET'){
  const pages={'/':home,'/index.html':home,'/modules':modulesPage,'/privacy':privacyPage,'/questionnaire':questionnaire};
  if(pages[path.replace(/\/$/,'')||'/'])return page(pages[path.replace(/\/$/,'')||'/']);
  if(path==='/robots.txt')return new Response('User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain'}});
  if(path==='/faq'||path==='/how-it-works')return Response.redirect(new URL(path==='/faq'?'/#faq':'/#process',url),302);
  if(path==='/book'||path==='/book/')return page(booking.replace('__ID__',crypto.randomUUID()).replace('__TODAY__',today()));
  return page('<!doctype html><html lang="en"><title>Page not found</title><h1>Page not found</h1><a href="/">Back to AI To Work</a></html>',404);
 }
 if(req.method!=='POST'||path!=='/book')return new Response('Method not allowed',{status:405,headers:{Allow:'GET'}});
 const fail=(message,status)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
 if(req.headers.get('origin')!==url.origin)return fail('Please use the request page.',403);
 if(!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return fail('Unsupported form format.',415);
 const reader=req.body?.getReader();let size=0,chunks=[];if(!reader)return fail('Missing form.',400);
 while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>15000){await reader.cancel();return fail('Please shorten your request.',413)}chunks.push(value)}
 const body=new TextDecoder().decode(Uint8Array.from(chunks.flatMap(v=>Array.from(v))));const data=new URLSearchParams(body);
 const [id,name,email,city,date,time,goals,device,use]=['id','name','email','city','date','time','goals','device','use'].map(k=>(data.get(k)||'').trim());
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)||!name||name.length>100||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||!city||city.length>100||!/^\d{4}-\d\d-\d\d$/.test(date)||date<today()||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||goals.length>800||!device||device.length>120||!['Personal life','Small business','Both'].includes(use))return fail('Check your contact details, device, use, and preferred Pacific date and time.',400);
 return fail('Test complete. Your details were not saved or sent. No appointment is reserved and no payment was taken.',200);
}}
