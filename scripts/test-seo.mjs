import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const origin='https://collisionexperts.us';
const sitemap=await readFile('dist/sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert(urls.length>20);
assert.equal(new Set(urls).size,urls.length);
for(const url of urls){
 const u=new URL(url);assert.equal(u.origin,origin);
 const html=await readFile('dist'+u.pathname+'index.html','utf8');
 assert(html.includes('href="'+url+'"'),url+' canonical URL missing');
 assert(/<title>[^<]+<\/title>/.test(html),url+' title missing');
 assert(/<h1[\s>]/i.test(html),url+' H1 missing');
 assert(!/<div id="root"><\/div>/.test(html),url+' empty root');
 for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
}
for(const path of ['/','/ru/','/uk/'])assert(urls.includes(origin+path));
for(const file of ['robots.txt','llms.txt','llms-full.txt'])assert((await readFile('dist/'+file,'utf8')).length>0);
console.log('Validated '+urls.length+' sitemap pages');

const services=['collision-estimates','insurance-supplements','diminished-value','total-loss','appraisal-clause','vehicle-inspections','collision-repair','truck-estimates'];
for(const slug of services){for(const lang of ['en','ru','uk']){const path=(lang==='en'?'':'/'+lang)+'/'+slug+'/';assert(urls.includes(origin+path),path+' missing from sitemap');const html=await readFile('dist'+path+'index.html','utf8');assert(new RegExp('<html[^>]*lang=["\\\']'+lang+'["\\\']').test(html),path+' language mismatch');for(const alternate of ['en','ru','uk']){const target=origin+(alternate==='en'?'':'/'+alternate)+'/'+slug+'/';assert(html.includes(target),path+' alternate missing '+target);}}}

// Campaign landing pages must retain their localized URL, direct call action,
// actual online form destination, and links from both the homepage and guide.
for(const lang of ['en','ru','uk']){
 const prefix=lang==='en'?'':'/'+lang
 const towing=prefix+'/accident-towing/'
 const landing=await readFile('dist'+towing+'index.html','utf8')
 assert(urls.includes(origin+towing),towing+' missing from sitemap')
 assert(landing.includes('<html lang="'+lang+'">'),towing+' language mismatch')
 assert.equal((landing.match(/<h1[\s>]/g)||[]).length,1,towing+' duplicate/missing H1')
 for(const target of ['en','ru','uk','x-default']){
  const targetPath=(target==='en'||target==='x-default'?'':'/'+target)+'/accident-towing/'
  assert(landing.includes('hreflang="'+target+'" href="'+origin+targetPath+'"'),towing+' missing alternate '+target)
 }
 assert(landing.includes('href="tel:+19169997975" data-tow-action="call"'),towing+' missing direct call CTA')
 assert(landing.includes('href="'+prefix+'/estimate-review/?service=accident-towing"'),towing+' missing towing callback CTA')
 assert(landing.includes('towing_call_click')&&landing.includes('towing_request_click'),towing+' missing tracking events')
 assert(landing.includes('class="tow-sticky"'),towing+' missing mobile CTA')
 assert(landing.includes('href="'+prefix+'/resources/accident-towing-sacramento-guide/"'),towing+' missing educational guide')
 const homepage=await readFile('dist'+prefix+'/index.html','utf8')
 assert(homepage.includes('id="accident-towing-heading"')&&homepage.includes('href="'+towing+'"'),towing+' missing homepage promotion')
 const guide=await readFile('dist'+prefix+'/resources/accident-towing-sacramento-guide/index.html','utf8')
 assert(guide.includes('href="'+towing+'"'),towing+' missing guide-to-service link')
 const form=await readFile('dist'+prefix+'/estimate-review/index.html','utf8')
 assert(form.includes('value="accident-towing"')&&form.includes('accident_towing'),towing+' missing callback routing/tracking')
}
console.log('Validated all 3 accident towing landing pages, homepage links and callback destinations.')
