import { load } from 'cheerio';
import { writeFile, mkdir } from 'node:fs/promises';
const origin = 'https://collisionexperts.us';
const get = async url => { const r = await fetch(url,{signal:AbortSignal.timeout(20000)}); return {status:r.status,url:r.url,body:await r.text(),robots:r.headers.get('x-robots-tag')||''}; };
const sitemap = await get(origin+'/sitemap.xml');
if(sitemap.status!==200) throw Error('Sitemap HTTP '+sitemap.status);
const xml=load(sitemap.body,{xmlMode:true});
const urls=[...new Set(xml('url > loc').map((_,e)=>xml(e).text().trim()).get())];
if(!urls.length) throw Error('Empty or unsupported sitemap');
const known=new Set(urls), rows=[], links=new Map(), docs=new Map();
const expectedProfiles = [
 'https://www.instagram.com/collision_experts_/',
 'https://www.facebook.com/profile.php?id=61577860139495',
 'https://maps.app.goo.gl/QE692mh9FycjF9Vn9',
 'https://www.bbb.org/us/ca/north-highlands/profile/auto-repair-consultants/collision-experts-1156-90107628',
 'https://www.yelp.com/biz/collision-experts-north-highlands'
];
const businessId=origin+'/#business';
const profileSources=new Map();

const normalize=u=>{const x=new URL(u);x.hash='';return x.href;};
for(const url of urls){
 const errors=[], warnings=[];
 const row={url,errors,warnings}; rows.push(row);
 try{
 if(new URL(url).origin!==origin) throw Error('Unexpected sitemap origin');
 const r=await get(url); row.status=r.status;
 if(r.status!==200) errors.push('HTTP '+r.status);
 if(r.url!==url) warnings.push('Redirect to '+r.url);
 const $=load(r.body);
 row.title=$('title').first().text().trim();
 row.description=$('meta[name="description"]').attr('content')?.trim()||'';
 if(!row.title) errors.push('Missing title');
 if(!row.description) errors.push('Missing description');
 const canonical=$('link[rel="canonical"]');
 if(canonical.length!==1 || canonical.attr('href')!==url) errors.push('Canonical missing, duplicated or not self-referencing');
 if(/noindex/i.test(r.robots+' '+$('meta[name="robots"],meta[name="googlebot"],meta[name="bingbot"]').map((_,e)=>$(e).attr('content')||'').get().join(' '))) errors.push('Noindex directive');
 row.h1=$('h1').length;
 if(row.h1!==1) warnings.push('H1 count: '+row.h1);
 const body=$('body').clone();body.find('script,style,noscript,template').remove();
 if(body.text().trim().length<200) warnings.push('Little server-rendered text');
 row.schemaTypes=[];
 const businesses=[];
 const scan=o=>{if(!o||typeof o!=='object')return;if(o['@type'])row.schemaTypes.push(...[o['@type']].flat());if(o['@id']===businessId && o['@type']) businesses.push(o);Object.values(o).forEach(scan);};
 $('script[type="application/ld+json"]').each((_,e)=>{try{scan(JSON.parse($(e).text()));}catch{errors.push('Invalid JSON-LD');}});
 if(!row.schemaTypes.length) warnings.push('No JSON-LD types found');
 if(url===origin+'/' && !businesses.length) errors.push('Missing business schema on homepage');
 for(const business of businesses){
   const types=[business['@type']].flat();
   if(!types.includes('LocalBusiness') && !types.includes('AutoRepair')) errors.push('Unexpected business schema type');
   const profiles=[business.sameAs||[]].flat();
   for(const expected of expectedProfiles) if(!profiles.includes(expected)) errors.push('Missing business sameAs: '+expected);
   for(const profile of profiles){
     if(typeof profile!=='string' || !/^https:\/\//.test(profile)){errors.push('Invalid business sameAs URL');continue;}
     if(!expectedProfiles.includes(profile))continue;
     if(!profileSources.has(profile))profileSources.set(profile,new Set());
     profileSources.get(profile).add(row);
   }
 }
 row.businessProfiles=businesses.flatMap(b=>[b.sameAs||[]].flat());

 row.alternates={};
 $('link[rel="alternate"][hreflang]').each((_,e)=>{const lang=$(e).attr('hreflang'),href=$(e).attr('href');if(!href){errors.push('Missing hreflang URL');return;}if(row.alternates[lang])warnings.push('Duplicate hreflang '+lang);row.alternates[lang]=new URL(href,url).href;});
 const basePath=new URL(url).pathname.replace(/^\/(ru|uk)(?=\/)/,'');
 const expected=['', '/ru','/uk'].map(prefix=>origin+prefix+basePath).filter(u=>known.has(u));
 if(expected.length>1){for(const target of expected)if(!Object.values(row.alternates).includes(target))errors.push('Missing hreflang alternate: '+target);}
 row.language=$('html').attr('lang')||'';
 if(!row.language)warnings.push('Missing HTML language');
 if(row.schemaTypes.some(t=>typeof t!=='string'||!t.trim()))errors.push('Invalid JSON-LD type');
 docs.set(url,row);
 $('a[href]').each((_,e)=>{try{const target=normalize(new URL($(e).attr('href'),url));if(new URL(target).origin===origin&&!known.has(target)){if(!links.has(target))links.set(target,new Set());links.get(target).add(row);}}catch{}});
 }catch(e){errors.push(String(e));}
}
for(const row of rows){
 for(const [lang,target] of Object.entries(row.alternates||{})){
 if(!known.has(target))row.warnings.push('Hreflang target outside sitemap: '+lang+' '+target);
 else if(!Object.values(docs.get(target)?.alternates||{}).includes(row.url))row.errors.push('Missing reciprocal hreflang: '+target);
 }
}
for(const field of ['title','description']){
 const seen=new Map();for(const row of rows){if(!row[field])continue;const key=row[field];if(seen.has(key)){row.warnings.push('Duplicate '+field+' with '+seen.get(key).url);}else seen.set(key,row);}
}
for(const [url, sources] of links){try{const r=await get(url);if(r.status>=400)for(const row of sources)row.errors.push('Broken link '+url+' HTTP '+r.status);}catch(e){for(const row of sources)row.warnings.push('Link check failed '+url);}}
for(const [url,sources] of profileSources){
 try{
   const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(15000)});
   if(r.body)await r.body.cancel();
   if(!r.ok)for(const row of sources)row.warnings.push('External profile HTTP '+r.status+' (manual verification may be required): '+url);
 }catch(e){for(const row of sources)row.warnings.push('External profile check inconclusive: '+url);}
}
let robots;try{robots=await get(origin+'/robots.txt');}catch(e){robots={error:String(e)};}
const report={date:new Date().toISOString(),count:rows.length,robots,errors:rows.reduce((n,r)=>n+r.errors.length,0),warnings:rows.reduce((n,r)=>n+r.warnings.length,0),rows};
await mkdir('seo-report',{recursive:true});
await writeFile('seo-report/audit.json',JSON.stringify(report,null,2));
const summary=['# Live SEO audit','Pages: '+report.count+' | Errors: '+report.errors+' | Warnings: '+report.warnings,'Robots HTTP: '+(robots.status||'failed'),'','JSON-LD checks cover syntax and expected business profiles, not full Schema.org validation. External profile checks may be blocked by providers. Robots rules require separate review.','',...rows.flatMap(r=>['## '+r.url,...r.errors.map(e=>'- ERROR: '+e),...r.warnings.map(e=>'- WARNING: '+e),...(!r.errors.length&&!r.warnings.length?['- Passed']:[]),''])].join('\n');
await writeFile('seo-report/audit.md',summary);
if(process.env.GITHUB_STEP_SUMMARY)await writeFile(process.env.GITHUB_STEP_SUMMARY,summary);
console.log(summary);
if(report.errors)process.exitCode=1;
