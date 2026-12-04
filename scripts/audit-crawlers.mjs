const origin='https://collisionexperts.us';
const agents=['Googlebot','bingbot','OAI-SearchBot','ChatGPT-User','PerplexityBot','Claude-SearchBot'];
let failed=false;
for(const agent of agents){
 for(const path of ['/robots.txt','/sitemap.xml','/','/ru/','/uk/','/collision-estimates/']){
  try {
   const res=await fetch(origin+path,{headers:{'User-Agent':agent},signal:AbortSignal.timeout(20000)});
   const body=await res.text();
   const ok=res.ok && (path==='/robots.txt'?/User-agent:/i.test(body):path==='/sitemap.xml'?/<urlset/.test(body):/<h1[\s>]/i.test(body)&&!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(body));
   console.log(agent,path,res.status,ok?'PASS':'FAIL');
   if(!ok) failed=true;
  } catch(e){console.error(agent,path,e.message);failed=true;}
 }
}
if(failed)process.exitCode=1;
