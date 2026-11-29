function page(body,status=200){return new Response(body,{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'}})}
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
export default {async fetch(req){
 const url=new URL(req.url),path=url.pathname;
 if(req.method==='GET'){
  const pages={'/':home,'/index.html':home,'/modules':modulesPage,'/privacy':privacyPage,'/questionnaire':questionnaire};
  if(pages[path.replace(/\/$/,'')||'/'])return page(pages[path.replace(/\/$/,'')||'/']);
  if(path==='/robots.txt')return new Response('User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain'}});
  if(path==='/faq'||path==='/how-it-works')return Response.redirect(new URL(path==='/faq'?'/#faq':'/#process',url),302);
  if(path==='/book'||path==='/book/')return page(booking.replace('__ID__',crypto.randomUUID()).replace('__TODAY__',today()).replace('__STARTED__',String(Date.now())));
  return page('<!doctype html><html lang="en"><title>Page not found</title><h1>Page not found</h1><a href="/">Back to AI To Work</a></html>',404);
 }
 if(req.method!=='POST'||path!=='/book')return new Response('Method not allowed',{status:405,headers:{Allow:'GET'}});
 const fail=(message,status)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
 if(req.headers.get('origin')!==url.origin)return fail('Please use the request page.',403);
 if(!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return fail('Unsupported form format.',415);
 const reader=req.body?.getReader();let size=0,chunks=[];if(!reader)return fail('Missing form.',400);
 while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>15000){await reader.cancel();return fail('Please shorten your request.',413)}chunks.push(value)}
 const body=new TextDecoder().decode(Uint8Array.from(chunks.flatMap(v=>Array.from(v))));const data=new URLSearchParams(body);
 try{validateRequest(data)}catch(e){return fail(e.message,400)}
 // Preview is deliberately compiled without a production delivery adapter.
 // A validated form is not an accepted appointment request.
 return Response.json({accepted:false,preview:true,message:'Preview check complete. Your request has NOT been submitted; no email was sent and no information was saved. No appointment is confirmed and no payment is required.'},{headers:{'Cache-Control':'no-store'}});
}}
