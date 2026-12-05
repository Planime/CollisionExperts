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
