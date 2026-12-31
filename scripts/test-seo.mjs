import { parseCalculatorAmount, compareCalculatorValues, validateCalculatorTransfer } from './total-loss-calculator.mjs';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const origin='https://collisionexperts.us';
const verificationHead=(await readFile('dist/index.html','utf8')).match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0];
assert(verificationHead,'Homepage head missing');
assert.equal((verificationHead.match(/<meta\b[^>]*name="business-profile-verification"[^>]*>/gi)||[]).length,1,'Expected exactly one business profile verification tag');
assert(/<meta\b[^>]*name="business-profile-verification"[^>]*content="cZuhqW6MS6JLLjZTUtsDrAta3mLKUdLWtVZ36w2T_Uo"[^>]*>/i.test(verificationHead),'Business profile verification tag missing from built homepage');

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
 
// The homepage trust credentials stay in one row in all four languages.
for(const [prefix,heading,result,qualifier] of [
 ['', 'No Upfront Payment', 'Results-Driven Service', 'For qualifying cases'],
 ['/ru', 'Без предоплаты', 'Работаем на результат', 'Для подходящих страховых случаев'],
 ['/uk', 'Без передоплати', 'Працюємо на результат', 'Для відповідних страхових випадків'],
 ['/es', 'Sin pago por adelantado', 'Enfocados en resultados', 'Para casos que califican']
]){
 const home=await readFile('dist'+prefix+'/index.html','utf8');
 const block=home.match(/<section[^>]*id="bbb-accreditation"[^>]*>[\s\S]*?<\/section>/)?.[0];
 assert(block,prefix+' missing trust section');
 assert.equal((block.match(/<h3\b/g)||[]).length,4,prefix+' trust section must have four credentials');
 for(const item of ['grid-cols-4','overflow-x-auto','BBB','BAR #313071','1,000+',heading,result,qualifier,'href="#feedback"']){
  assert(block.includes(item),prefix+' trust section missing '+item);
 }
}
console.log('Validated four localized trust credentials and single-row layout.');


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
 assert(homepage.includes('id="emergency-towing"')&&homepage.includes('href="'+towing+'"'),towing+' missing homepage service section')
 const guide=await readFile('dist'+prefix+'/resources/accident-towing-sacramento-guide/index.html','utf8')
 assert(guide.includes('href="'+towing+'"'),towing+' missing guide-to-service link')
 const form=await readFile('dist'+prefix+'/estimate-review/index.html','utf8')
 assert(form.includes('value="accident-towing"')&&form.includes('accident_towing'),towing+' missing callback routing/tracking')
}
console.log('Validated all 3 accident towing landing pages, homepage links and callback destinations.')

// US Spanish is served as static HTML: all supported equivalents and reciprocal
// hreflang tags must exist, with no pretend translation of untranslated guides.
const spanishSlugs=['','collision-estimates','insurance-supplements','diminished-value','total-loss','appraisal-clause','vehicle-inspections','collision-repair','truck-estimates','classic-car-appraisals','exotic-car-appraisals','property-damage-claims','accident-towing','estimate-review']
for(const slug of spanishSlugs){
 const suffix=slug?slug+'/':''
 const path='/es/'+suffix
 const html=await readFile('dist'+path+'index.html','utf8')
 assert(urls.includes(origin+path),path+' absent from sitemap')
 assert(html.includes('<html lang="es-US">'),path+' invalid language')
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,path+' invalid H1')
 assert(html.includes('rel="canonical" href="'+origin+path+'"'),path+' bad canonical')
 for(const [lang,prefix] of [['en','/'],['ru','/ru/'],['uk','/uk/'],['es-US','/es/']]){
  const alt=prefix+suffix
  assert(html.includes('hreflang="'+lang+'" href="'+origin+alt+'"'),path+' missing alternate '+lang)
  const other=await readFile('dist'+alt+'index.html','utf8')
  assert(other.includes('hreflang="es-US" href="'+origin+path+'"'),alt+' missing reciprocal Spanish alternate')
  if(slug)assert(other.includes('href="'+path+'"'),alt+' missing language navigation')
 }
 if(slug&&slug!=='estimate-review'){
  assert(html.includes('href="/es/estimate-review/?service='+slug+'"'),path+' missing localized service CTA')
  const home=await readFile('dist/es/index.html','utf8')
  assert(home.includes('href="'+path+'"'),path+' missing homepage link')
 }
}
const spanishTow=await readFile('dist/es/accident-towing/index.html','utf8')
assert(spanishTow.includes('towing_call_click')&&spanishTow.includes('class="tow-sticky"')&&spanishTow.includes('href="/es/resources/accident-towing-sacramento-guide/"'))
const spanishForm=await readFile('dist/es/estimate-review/index.html','utf8')
for(const slug of spanishSlugs.filter(s=>s&&s!=='estimate-review'))assert(spanishForm.includes('value="'+slug+'"'),'Spanish form missing '+slug)
assert(spanishForm.includes('Enviar solicitud')&&spanishForm.includes('Términos y condiciones'))
assert.equal(urls.filter(url=>url.startsWith(origin+'/es/resources/')).length,18)
console.log('Validated '+spanishSlugs.length+' US Spanish pages, reciprocal language links and localized form.')

// Spanish home must be the same hydrated React home as other locales,
// not the standalone detail-page design.
const spanishHomepage=await readFile('dist/es/index.html','utf8')
for(const marker of ['id="root"','id="hero"','/hero-bg.webp','id="service"','id="feedback"','id="payment"','id="faq"','id="contact"','id="spanish-services-heading"','id="emergency-towing"','value="es" selected=""','Estimados independientes de daños de auto en Sacramento','Cómo funciona','Preguntas frecuentes','Grúa de emergencia 24/7']){
 assert(spanishHomepage.includes(marker),'Spanish homepage missing shared layout or content: '+marker)
}
assert(!spanishHomepage.includes('class="es-hero"'),'Spanish homepage still uses old standalone layout')
assert(spanishHomepage.includes('href="/es/resources/"'),'Spanish home lacks Spanish guides link')
console.log('Spanish home uses the shared React homepage, translated content, and service links.')

// US Spanish contact and footer social links must match the English profiles.
const englishHomepage=await readFile('dist/index.html','utf8')
for(const url of ['https://www.instagram.com/collisionexperts.claims/','https://www.facebook.com/profile.php?id=61577860139495']){
 const count=(html)=>html.split('href="'+url+'"').length-1
 assert(count(englishHomepage)>=2,'English homepage missing social profile '+url)
 assert.equal(count(spanishHomepage),count(englishHomepage),'Spanish homepage social links differ from English: '+url)
}
assert(!spanishHomepage.includes('href="https://www.instagram.com/collision_experts_/"'),'Spanish homepage still links to the other Instagram profile')
assert(!spanishHomepage.includes('href="https://www.facebook.com/people/Collision-Experts/61577860139495/"'),'Spanish homepage still uses the other Facebook URL')


/* The large shared homepage towing section replaces the rental block in all locales. */
for(const [prefix,title,call,details] of [
 ['', 'Emergency Towing 24/7', 'Call for emergency towing', 'View towing details'],
 ['/ru', 'Экстренная эвакуация 24/7', 'Вызвать эвакуатор', 'Подробнее об эвакуации'],
 ['/uk', 'Екстрена евакуація 24/7', 'Викликати евакуатор', 'Докладніше про евакуацію'],
 ['/es', 'Grúa de emergencia 24/7', 'Llamar para pedir una grúa', 'Ver detalles del servicio de grúa']
]){
 const home=await readFile('dist'+prefix+'/index.html','utf8')
 const block=home.match(/<section[^>]*id="emergency-towing"[^>]*>[\s\S]*?<\/section>/)?.[0]
 assert(block,prefix+' missing emergency towing service block')
 assert.equal((home.match(/id="emergency-towing"/g)||[]).length,1,prefix+' duplicate emergency towing service block')
 assert(!home.includes('id="accident-towing-heading"')&&!home.includes('aria-labelledby="accident-towing-heading"'),prefix+' old duplicate towing banner still present')
 const hero=home.match(/<div[^>]*id="hero"[^>]*>[\s\S]*?<section[\s\S]*?<\/section>/)?.[0]
 assert(hero?.includes('href="'+prefix+'/accident-towing/"'),prefix+' missing localized hero towing link')
 assert(!home.includes('id="rental"'),prefix+' still contains rental reimbursement homepage block')
 for(const marker of [title,call,details,'href="tel:+19169997975"','href="'+prefix+'/accident-towing/"','src="/emergency-towing.webp"']){
  assert(block.includes(marker),prefix+' towing block missing '+marker)
 }
}
assert((await readFile('dist/emergency-towing.webp')).length>0,'Emergency towing image missing')
console.log('Validated emergency towing service block, localized CTAs and image in all four homepages.')

/* The desktop checklist is compact and completely hidden below the md breakpoint.
   The four-step process and interactive comparison remain available on mobile. */
for(const prefix of ['','/ru','/uk','/es']){
 const home=await readFile('dist'+prefix+'/index.html','utf8')
 const block=home.match(/<section[^>]*id="hidden-damage-checklist"[^>]*>[\s\S]*?<\/section>/)?.[0]
 assert(block,prefix+' missing hidden damage checklist')
 const classes=block.match(/^<section[^>]*class="([^"]+)"/)?.[1]?.split(/\s+/)||[]
 assert(classes.includes('hidden')&&classes.includes('md:block'),prefix+' checklist must be hidden on mobile')
 assert.equal((block.match(/<li[\s>]/g)||[]).length,9,prefix+' checklist missing items')
 assert(block.includes('href="#payment"'),prefix+' checklist missing desktop CTA')
 assert(home.includes('inspection-before.webp')&&home.includes('inspection-after.webp'),prefix+' missing comparison images')
}
console.log('Validated compact desktop-only hidden damage checklist and retained comparison in all 4 languages.')

// All previously English-only editorial, legal and directory pages now have Russian equivalents.
const brandRegistry=JSON.parse(await readFile('src/content/brands.json','utf8'))
const cityRegistry=JSON.parse(await readFile('src/content/cities.json','utf8'))
const translatedEditorial=['/vehicle-brands/',...brandRegistry.map(b=>'/vehicle-brands/'+b.slug+'/'),'/service-areas/',...cityRegistry.map(c=>'/service-areas/'+c.slug+'/'),'/about-us/','/case-studies/','/case-studies/total-loss-valuation-review/','/case-studies/hidden-damage-total-loss/','/privacy/','/terms/','/sitemap/']
for(const path of translatedEditorial){
 const target='/ru'+path
 assert(urls.includes(origin+target),target+' missing from XML sitemap')
 const english=await readFile('dist'+path+'index.html','utf8')
 const russian=await readFile('dist'+target+'index.html','utf8')
 assert(russian.includes('<html lang="ru">'),target+' language mismatch')
 assert(russian.includes('<link rel="canonical" href="'+origin+target+'">'),target+' canonical mismatch')
 assert.equal((russian.match(/<h1[\s>]/g)||[]).length,1,target+' duplicate or missing H1')
 for(const html of [english,russian])for(const [lang,href] of [['en',path],['ru',target],['x-default',path]])assert(html.includes('<link rel="alternate" hreflang="'+lang+'" href="'+origin+href+'">'),target+' missing hreflang '+lang)
 assert(english.includes('href="'+target+'"'),path+' has no Russian language link')
 assert(russian.includes('href="'+path+'"'),target+' has no English language link')
 for(const [,href] of russian.matchAll(/href="(\/ru\/[^"#?]*\/)(?:[?#][^"]*)?"/g))assert(urls.includes(origin+href),target+' broken Russian link '+href)
}
for(const b of brandRegistry.filter(b=>b.sections)){
 const html=await readFile('dist/ru/vehicle-brands/'+b.slug+'/index.html','utf8')
 assert.equal((html.match(/<section id="brand-topic-/g)||[]).length,b.sections.length,b.slug+' incomplete section translation')
 const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]||''
 assert.equal((main.match(/<details>/g)||[]).length,b.faq.length,b.slug+' incomplete FAQ translation')
}
for(const [path,count] of [['privacy',20],['terms',21]]){
 const html=await readFile('dist/ru/'+path+'/index.html','utf8')
 assert.equal((html.match(/<section id="section-/g)||[]).length,count,path+' incomplete legal translation')
}
const ruDirectory=await readFile('dist/ru/sitemap/index.html','utf8')
const ruPaths=urls.map(u=>new URL(u).pathname).filter(p=>p.startsWith('/ru/'))
for(const path of ruPaths)assert(ruDirectory.includes('href="'+path+'"'),path+' missing from Russian sitemap directory')
assert.equal(ruPaths.length,urls.filter(u=>!/^\/(ru|uk|es)\//.test(new URL(u).pathname)).length,'Russian page count differs from English inventory')
const ruHome=await readFile('dist/ru/index.html','utf8')
for(const path of ['/ru/vehicle-brands/','/ru/service-areas/','/ru/case-studies/','/ru/about-us/','/ru/sitemap/','/ru/privacy/','/ru/terms/'])assert(ruHome.includes('href="'+path+'"'),'Russian homepage footer missing '+path)
const ruReview=await readFile('dist/ru/estimate-review/index.html','utf8')
for(const path of ['/ru/privacy/','/ru/terms/'])assert(ruReview.includes('href="'+path+'"'),'Russian form missing '+path)
const ruEstimate=await readFile('dist/ru/collision-estimates/index.html','utf8')
assert.equal((ruEstimate.match(/id="estimate-topic-/g)||[]).length,11,'Russian collision estimate editorial incomplete')
console.log('Validated '+translatedEditorial.length+' new Russian equivalents, '+ruPaths.length+' Russian sitemap URLs, complete guides and localized navigation.')

// Ukrainian equivalents, including reciprocal English and Russian language navigation.
for(const path of translatedEditorial){
 const target='/uk'+path
 assert(urls.includes(origin+target),target+' missing from XML sitemap')
 const english=await readFile('dist'+path+'index.html','utf8')
 const russian=await readFile('dist/ru'+path+'index.html','utf8')
 const ukrainian=await readFile('dist'+target+'index.html','utf8')
 assert(ukrainian.includes('<html lang="uk">'),target+' language mismatch')
 assert(ukrainian.includes('<link rel="canonical" href="'+origin+target+'">'),target+' canonical mismatch')
 assert.equal((ukrainian.match(/<h1[\s>]/g)||[]).length,1,target+' duplicate or missing H1')
 for(const html of [english,russian,ukrainian])for(const [lang,href] of [['en',path],['ru','/ru'+path],['uk',target],['x-default',path]])assert(html.includes('<link rel="alternate" hreflang="'+lang+'" href="'+origin+href+'">'),target+' missing hreflang '+lang)
 assert(english.includes('href="'+target+'"')&&russian.includes('href="'+target+'"'),path+' has no Ukrainian language link')
 assert(ukrainian.includes('href="'+path+'"'),target+' has no English language link')
 for(const [,href] of ukrainian.matchAll(/href="(\/uk\/[^"#?]*\/)(?:[?#][^"]*)?"/g))assert(urls.includes(origin+href),target+' broken Ukrainian link '+href)
}
for(const b of brandRegistry.filter(b=>b.sections)){
 const html=await readFile('dist/uk/vehicle-brands/'+b.slug+'/index.html','utf8')
 assert.equal((html.match(/<section id="brand-topic-/g)||[]).length,b.sections.length,b.slug+' incomplete section translation')
 const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]||''
 assert.equal((main.match(/<details>/g)||[]).length,b.faq.length,b.slug+' incomplete FAQ translation')
}
for(const [path,count] of [['privacy',20],['terms',21]]){
 const html=await readFile('dist/uk/'+path+'/index.html','utf8')
 assert.equal((html.match(/<section id="section-/g)||[]).length,count,path+' incomplete legal translation')
}
const ukDirectory=await readFile('dist/uk/sitemap/index.html','utf8')
const ukPaths=urls.map(u=>new URL(u).pathname).filter(p=>p.startsWith('/uk/'))
for(const path of ukPaths)assert(ukDirectory.includes('href="'+path+'"'),path+' missing from Ukrainian sitemap directory')
assert.equal(ukPaths.length,urls.filter(u=>!/^\/(ru|uk|es)\//.test(new URL(u).pathname)).length,'Ukrainian page count differs from English inventory')
const ukHome=await readFile('dist/uk/index.html','utf8')
for(const path of ['/uk/vehicle-brands/','/uk/service-areas/','/uk/case-studies/','/uk/about-us/','/uk/sitemap/','/uk/privacy/','/uk/terms/'])assert(ukHome.includes('href="'+path+'"'),'Ukrainian homepage footer missing '+path)
const ukReview=await readFile('dist/uk/estimate-review/index.html','utf8')
for(const path of ['/uk/privacy/','/uk/terms/'])assert(ukReview.includes('href="'+path+'"'),'Ukrainian form missing '+path)
const ukEstimate=await readFile('dist/uk/collision-estimates/index.html','utf8')
assert.equal((ukEstimate.match(/id="estimate-topic-/g)||[]).length,11,'Ukrainian collision estimate editorial incomplete')
console.log('Validated '+translatedEditorial.length+' new Ukrainian equivalents, '+ukPaths.length+' Ukrainian sitemap URLs, complete guides and localized navigation.')

// All US Spanish URLs have real localized content and four-way hreflang.
const esPaths=urls.map(u=>new URL(u).pathname).filter(p=>p.startsWith('/es/'))
assert.equal(new Set(esPaths).size,esPaths.length,'Duplicate Spanish sitemap URLs')
assert.equal(esPaths.length,ruPaths.length)
assert.equal(esPaths.length,ukPaths.length)
const esDirectory=await readFile('dist/es/sitemap/index.html','utf8')
for(const p of esPaths)assert(esDirectory.includes('href="'+p+'"'),p+' absent from Spanish directory')
const esArticleRegistry=JSON.parse(await readFile('src/content/articles.json','utf8'))
const esRuSlugs={'insurance-underestimates-car-damage':'insurance-underpayment-california','dispute-total-loss-california':'total-loss-valuation-dispute-california','auto-insurance-appraisal-clause':'appraisal-clause-usa','photo-estimates-hidden-damage':'hidden-collision-damage-california'}
const esEditorialPaths=[...translatedEditorial,'/case-studies/toyota-sequoia-total-loss-appraisal/','/resources/',...esArticleRegistry.map(a=>'/resources/'+a.slug+'/')]
assert.equal(esEditorialPaths.length,brandRegistry.length+cityRegistry.length+esArticleRegistry.length+11,'Spanish editorial inventory incomplete')
assert.equal(new Set(esEditorialPaths).size,esEditorialPaths.length,'Duplicate Spanish editorial paths')
for(const p of esEditorialPaths){
 const es='/es'+p,slug=p.split('/')[2]
 const ru=p.startsWith('/resources/')&&esRuSlugs[slug]?'/ru/resources/'+esRuSlugs[slug]+'/':'/ru'+p
 const variants=[['en',p],['ru',ru],['uk','/uk'+p],['es-US',es]]
 for(const [,target] of variants){
  const html=await readFile('dist'+target+'index.html','utf8')
  assert(urls.includes(origin+target),target+' absent from sitemap')
  assert(html.includes('href="'+es+'"'),target+' missing Spanish navigation')
  for(const [lang,href] of [...variants,['x-default',p]])assert(html.includes('<link rel="alternate" hreflang="'+lang+'" href="'+origin+href+'">'),target+' missing '+lang+' alternate')
 }
 const html=await readFile('dist'+es+'index.html','utf8')
 assert(html.includes('<html lang="es-US">'),es+' wrong language')
 assert(html.includes('<link rel="canonical" href="'+origin+es+'">'),es+' canonical mismatch')
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1)
 for(const [,href] of html.matchAll(/href="(\/es\/[^"#?]*\/)(?:[?#][^"]*)?"/g))assert(urls.includes(origin+href),es+' broken link '+href)
}
for(const a of esArticleRegistry){
 const html=await readFile('dist/es/resources/'+a.slug+'/index.html','utf8')
 assert.equal((html.match(/<section id="guide-section-/g)||[]).length,a.sections.length,a.slug+' incomplete Spanish article')
}
const invokeGuidePath='/resources/auto-insurance-appraisal-clause/'
const invokeGuide=await readFile('dist'+invokeGuidePath+'index.html','utf8')
assert(urls.includes(origin+invokeGuidePath),'Appraisal invocation guide missing from sitemap')
assert(invokeGuide.includes('How to Invoke the Appraisal Clause in Auto Insurance'),'Appraisal invocation guide title missing')
assert(invokeGuide.includes('Step 2: Send a written demand to invoke appraisal'),'Appraisal demand guidance missing')
assert(invokeGuide.includes('Subject: Appraisal demand'),'Appraisal demand sample missing')
assert(invokeGuide.includes('href="/appraisal-clause/"'),'Appraisal guide missing related service')
for(const slug of ['appraisal-clause','total-loss']){
 const service=await readFile('dist/'+slug+'/index.html','utf8')
 assert(service.includes('href="'+invokeGuidePath+'"'),'Missing appraisal invocation guide link on '+slug)
}
for(const b of brandRegistry.filter(b=>b.sections)){
 const html=await readFile('dist/es/vehicle-brands/'+b.slug+'/index.html','utf8')
 assert.equal((html.match(/<section id="brand-topic-/g)||[]).length,b.sections.length,b.slug+' incomplete Spanish guide')
 assert.equal((html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)[0].match(/<details>/g)||[]).length,b.faq.length,b.slug+' incomplete Spanish FAQ')
}
for(const [p,n] of [['privacy',20],['terms',21]])assert.equal((await readFile('dist/es/'+p+'/index.html','utf8')).match(/<section id="section-/g).length,n)
for(const p of ['/es/vehicle-brands/','/es/service-areas/','/es/case-studies/','/es/about-us/','/es/sitemap/','/es/privacy/','/es/terms/'])assert(spanishHomepage.includes('href="'+p+'"'),'Missing Spanish home link '+p)
for(const p of ['/es/privacy/','/es/terms/'])assert(spanishForm.includes('href="'+p+'"'),'Missing Spanish form link '+p)
const esEstimate=await readFile('dist/es/collision-estimates/index.html','utf8')
assert.equal((esEstimate.match(/id="estimate-topic-/g)||[]).length,11)
console.log('Validated all '+esPaths.length+' Spanish URLs, '+esEditorialPaths.length+' editorial translations, language alternates, legal, article and brand section coverage.')

// Independent appraisal service: four equivalent pages, discovery and working lead form.
for(const [lang,prefix] of [['en',''],['ru','/ru'],['uk','/uk'],['es-US','/es']]){
 const path=prefix+'/independent-car-appraisal/'
 assert(urls.includes(origin+path),path+' missing sitemap URL')
 const html=await readFile('dist'+path+'index.html','utf8')
 assert(html.includes('<html lang="'+lang+'">'),path+' wrong locale')
 assert(html.includes('<link rel="canonical" href="'+origin+path+'">'),path+' wrong canonical')
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1)
 for(const [code,p] of [['en',''],['ru','/ru'],['uk','/uk'],['es-US','/es'],['x-default','']]){
  const target=p+'/independent-car-appraisal/'
  assert(html.includes('hreflang="'+code+'" href="'+origin+target+'"'),path+' missing alternate '+code)
  assert(html.includes('href="'+target+'"')||code==='x-default',path+' missing language switch '+code)
 }
 assert(html.includes('href="tel:+19169997975"'))
 assert(html.includes('href="'+prefix+'/estimate-review/?service=independent-car-appraisal"'))
 assert(html.includes('appraisal_call_click')&&html.includes('appraisal_request_click'))
 const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]||''
 assert.equal((main.match(/<details>/g)||[]).length,8)
 assert(main.includes('id="appraisal-method"')&&main.includes('id="appraisal-case"'),path+' missing appraisal methodology or case evidence')
 assert(main.includes('src="/case-media/mustang/mustang-front-lift.webp"'),path+' missing real appraisal photo')
 for(const value of ['$9,047.00','$11,787.71','+$2,740.71'])assert(main.includes(value),path+' missing documented value '+value)
 assert(main.includes('href="'+prefix+'/case-studies/total-loss-valuation-review/#mustang-valuation-documents"'),path+' missing redacted appraisal document link')
 if(lang==='en'){assert(html.includes('<title>Car Appraisal in Sacramento, CA | Collision Experts</title>'));assert(main.includes('<h1>Independent Car Appraisal in Sacramento, CA</h1>'))}
 const header=html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]||''
 const originalHeader=(await readFile('dist'+prefix+'/total-loss/index.html','utf8')).match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]||''
 const menu=header.match(/<details class="appraisal-language">[\s\S]*?<\/details>/)?.[0]||''
 assert(menu,path+' missing standard language dropdown')
 const label={'en':'EN','ru':'RU','uk':'UA','es-US':'Español (US)'}[lang]
 assert(menu.includes('>'+label+'</summary>'),path+' wrong current language label')
 assert.equal((menu.match(/<a\s/g)||[]).length,4,path+' language dropdown should contain four links')
 for(const [code,p] of [['en',''],['ru','/ru'],['uk','/uk'],['es-US','/es']]){
  const link=menu.match(new RegExp('<a[^>]*hreflang="'+code+'"[^>]*>'))?.[0]||''
  assert(link.includes('href="'+p+'/independent-car-appraisal/"'),path+' wrong dropdown target '+code)
  assert.equal(link.includes('aria-current="page"'),code===lang,path+' incorrect current locale '+code)
 }
 assert.equal(header.replace(menu,''),originalHeader.replace(/<details><summary>(?:EN|RU|UA|Español \(US\))<\/summary><ul>[\s\S]*?<\/ul><\/details>/,''),path+' header diverged from standard service header')
 for(const [,href] of html.matchAll(/href="(\/[^"#?]*\/)(?:[?#][^"]*)?"/g))assert(urls.includes(origin+href),path+' broken internal URL '+href)
 const form=await readFile('dist'+prefix+'/estimate-review/index.html','utf8')
 assert(form.includes('value="independent-car-appraisal"'),path+' missing lead service option')
 const home=await readFile('dist'+prefix+'/index.html','utf8')
 const block=home.match(/<section[^>]*id="independent"[^>]*>[\s\S]*?<\/section>/)?.[0]
 assert(block?.includes('href="'+path+'"'),path+' missing link in existing homepage appraisal block')
 if(lang==='en')assert(block.includes('Car appraisal in Sacramento'),path+' missing descriptive home anchor')
 const directory=await readFile('dist'+prefix+'/sitemap/index.html','utf8')
 assert(directory.includes('href="'+path+'"'),path+' missing directory link')
 for(const service of ['collision-estimates','total-loss','appraisal-clause','diminished-value','service-areas/sacramento','classic-car-appraisals','exotic-car-appraisals','case-studies/total-loss-valuation-review','case-studies']){
  const related=await readFile('dist'+prefix+'/'+service+'/index.html','utf8')
  const contextual=related.match(/<section id="related-appraisal-service">[\s\S]*?<\/section>/)?.[0]||''
  assert(contextual.includes('href="'+path+'"'),path+' missing contextual appraisal link from '+service)
  assert.equal((related.match(/id="related-appraisal-service"/g)||[]).length,1,path+' duplicate appraisal block '+service)
 }
}
for(const f of ['llms.txt','llms-full.txt'])assert((await readFile('dist/'+f,'utf8')).includes(origin+'/independent-car-appraisal/'))
assert((await readFile('dist/vehicle.webp')).length>0,'Appraisal image missing')
console.log('Validated all four independent appraisal pages, localized links, lead form and GEO discovery.')

// Low total loss offer: localized commercial landing pages, correct form routing and case evidence.
for(const [lang,prefix] of [['en',''],['ru','/ru'],['uk','/uk'],['es-US','/es']]){
 const path=prefix+'/total-loss-offer-review/'
 const html=await readFile('dist'+path+'index.html','utf8')
 assert(urls.includes(origin+path),path+' missing sitemap URL')
 assert(html.includes('<html lang="'+lang+'">'),path+' wrong locale')
 assert(html.includes('<link rel="canonical" href="'+origin+path+'">'),path+' wrong canonical')
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1)
 const header=html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]||''
 const menu=header.match(/<details class="appraisal-language">[\s\S]*?<\/details>/)?.[0]||''
 assert(menu,path+' missing shared header language dropdown')
 assert.equal((menu.match(/<a\s/g)||[]).length,4)
 for(const [code,p] of [['en',''],['ru','/ru'],['uk','/uk'],['es-US','/es'],['x-default','']]){
  const target=p+'/total-loss-offer-review/'
  assert(html.includes('hreflang="'+code+'" href="'+origin+target+'"'),path+' missing alternate '+code)
  if(code!=='x-default'){
   const link=menu.match(new RegExp('<a[^>]*hreflang="'+code+'"[^>]*>'))?.[0]||''
   assert(link.includes('href="'+target+'"'),path+' wrong dropdown destination '+code)
   assert.equal(link.includes('aria-current="page"'),code===lang)
  }
 }
 for(const label of ['$9,047','$11,787.71','+$2,740.71 (+30.3%)'])assert(html.includes(label),path+' missing published case data')
 assert(html.includes('href="'+prefix+'/case-studies/total-loss-valuation-review/"'))
 assert(html.includes('href="'+prefix+'/estimate-review/?service=total-loss-offer-review"'))
 assert(html.includes('href="'+prefix+'/estimate-review/?service=appraisal-clause"'))
 assert(html.includes('href="tel:+19169997975"'))
 for(const event of ['total_loss_offer_review_click','total_loss_offer_appraisal_clause_click','total_loss_offer_call_click'])assert(html.includes(event))
 assert.equal((html.match(/<details class="faq">/g)||[]).length,5)
 for(const [,href] of html.matchAll(/href="(\/[^"#?]*\/)(?:[?#][^"]*)?"/g))assert(urls.includes(origin+href),path+' broken internal URL '+href)
 const form=await readFile('dist'+prefix+'/estimate-review/index.html','utf8')
 for(const service of ['total-loss-offer-review','appraisal-clause'])assert(form.includes('value="'+service+'"'),path+' missing form selection '+service)
 const home=await readFile('dist'+prefix+'/index.html','utf8')
 const block=home.match(/<section[^>]*id="total"[^>]*>[\s\S]*?<\/section>/)?.[0]
 assert(block?.includes('href="'+path+'"'),path+' missing existing homepage Total Loss block link')
 const directory=await readFile('dist'+prefix+'/sitemap/index.html','utf8')
 assert(directory.includes('href="'+path+'"'),path+' missing directory link')
 for(const service of ['total-loss','appraisal-clause','independent-car-appraisal','resources/insurance-total-loss-offer-too-low','case-studies/total-loss-valuation-review']){
  const related=await readFile('dist'+prefix+'/'+service+'/index.html','utf8')
  assert(related.includes('href="'+path+'"'),path+' missing related page link '+service)
 }
}
for(const f of ['llms.txt','llms-full.txt'])assert((await readFile('dist/'+f,'utf8')).includes(origin+'/total-loss-offer-review/'))
for(const img of ['total.webp','total@2x.webp'])assert((await readFile('dist/'+img)).length>0,'Total loss image missing: '+img)
console.log('Validated all four low total loss offer landing pages, case, standard language dropdown, review and appraisal clause form links, sitemap and GEO discovery.')

const mustangAssets=['mustang-front-lift.webp','mustang-front-inspection.webp','mustang-airbags.webp','mustang-rear-redacted.webp','mustang-insurer-valuation-redacted.webp','mustang-appraisal-award-redacted.webp']
for(const filename of mustangAssets){
 const bytes=await readFile('dist/case-media/mustang/'+filename)
 assert.equal(bytes.toString('ascii',0,4),'RIFF')
 assert.equal(bytes.toString('ascii',8,12),'WEBP')
 assert(bytes.length<200000,'Unoptimized Mustang image: '+filename)
 // Public evidence must use freshly rasterized images, not an embedded original document.
 assert(!bytes.includes(Buffer.from('EXIF'))&&!bytes.includes(Buffer.from('XMP ')),'Metadata found in '+filename)
}
for(const prefix of ['','/ru','/uk','/es']){
 const casePath=prefix+'/case-studies/total-loss-valuation-review/'
 const page=await readFile('dist'+casePath+'index.html','utf8')
 assert(page.includes('id="mustang-case-evidence"')&&page.includes('id="mustang-valuation-documents"'),casePath)
 for(const filename of mustangAssets)assert(page.includes('src="/case-media/mustang/'+filename+'"'),casePath+' missing '+filename)
 for(const value of ['$9,047.00','$11,787.71','$2,740.71'])assert(page.includes(value),casePath+' missing '+value)
 const listing=await readFile('dist'+prefix+'/case-studies/index.html','utf8')
 assert(listing.includes('src="/case-media/mustang/mustang-front-lift.webp"'),casePath+' missing real case cover')
 const offer=await readFile('dist'+prefix+'/total-loss-offer-review/index.html','utf8')
 assert(offer.includes('href="'+casePath+'#mustang-valuation-documents"')&&offer.includes('src="/case-media/mustang/mustang-front-lift.webp"'),casePath+' missing evidence link')
}
console.log('Validated redacted Mustang appraisal evidence and actual inspection photos across all four languages.')


// Calculator uses integer cents, compares values (not settlement amounts), and only carries
// explicit user-entered numbers to the review form using temporary session storage.
assert.deepEqual(compareCalculatorValues('9,047.00','11,787.71'),{insurerCents:904700,marketCents:1178771,differenceCents:274071,percent:274071/904700*100})
assert.equal(compareCalculatorValues('12000','9000').differenceCents,-300000)
assert.equal(compareCalculatorValues('10000','10000').differenceCents,0)
assert.equal(compareCalculatorValues('0.10','0.30').differenceCents,20)
for(const [input,cents] of [['$9,047.00',904700],['9 047,00',904700],['11.787,71',1178771],['12000',1200000],['0.01',1]]) assert.equal(parseCalculatorAmount(input),cents)
for(const input of ['', '0','-1','Infinity','1e5','1.234','1,2,3','12345.678','10000000.01','abc','9 04'])assert.equal(parseCalculatorAmount(input),null,input)
for(const [a,b] of [['','12000'],['0','100'],['100','-10']])assert.equal(compareCalculatorValues(a,b),null)
const time=1700000000000
const transfer=JSON.stringify({insurerCents:904700,marketCents:1178771,createdAt:time,differenceCents:99999})
assert.deepEqual(validateCalculatorTransfer(transfer,time+1000),{insurerCents:904700,marketCents:1178771,differenceCents:274071})
assert.equal(validateCalculatorTransfer(transfer,time+15*60*1000+1),null)
assert.equal(validateCalculatorTransfer(transfer,time-1),null)
assert.equal(validateCalculatorTransfer('{}',time),null)
assert.equal(validateCalculatorTransfer('invalid',time),null)
for(const prefix of ['','/ru','/uk','/es']){
 const landing=await readFile('dist'+prefix+'/total-loss-offer-review/index.html','utf8')
 const form=await readFile('dist'+prefix+'/estimate-review/index.html','utf8')
 for(const id of ['offer-calculator','calculator-insurer','calculator-market','calculator-output','calculator-amount','calculator-continue'])assert(landing.includes('id="'+id+'"'),prefix+' missing '+id)
 assert(landing.includes('aria-live="polite"')&&landing.includes('sessionStorage.setItem')&&landing.includes('total_loss_offer_calculator_continue'),prefix+' missing calculator interaction or event')
 assert(form.includes('id="calculator-transfer-hint"')&&form.includes('validateCalculatorTransfer')&&form.includes("query.get('from')!=='calculator'")&&form.includes('sessionStorage.getItem'),prefix+' missing calculator handoff')
 for(const html of [landing,form]){
  // Compile the generated inline JavaScript, catching template syntax errors.
  for(const script of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))if(!/application\/ld\+json|src=/.test(script[1]))new Function(script[2])
 }
}
console.log('Validated calculator arithmetic, invalid inputs, expired transfers, and generated localized JavaScript.')

// The homepage accident helper provides crawlable, localized routes with
// native disclosures, without replacing the existing emergency towing section.
const accidentHelperServices = ['accident-towing','collision-estimates','total-loss-offer-review','total-loss','diminished-value','independent-car-appraisal']
for(const [prefix,heading,firstLabel,lastLabel] of [
 ['', 'What happened to your car?', 'I need towing after an accident', 'I need an independent auto appraisal'],
 ['/ru','Что произошло с вашим автомобилем?', 'Нужен эвакуатор после ДТП', 'Нужна независимая автооценка'],
 ['/uk','Що сталося з вашим автомобілем?', 'Потрібен евакуатор після ДТП', 'Потрібна незалежна оцінка авто'],
 ['/es','¿Qué le pasó a su auto?', 'Necesito una grúa después de un choque', 'Necesito una tasación independiente'],
]){
 const home=await readFile('dist'+prefix+'/index.html','utf8')
 const helper=home.match(/<section[^>]*id="accident-helper"[^>]*>[\s\S]*?<\/section>/)?.[0]
 assert(helper,prefix+' missing homepage accident helper')
 assert.equal((home.match(/id="accident-helper"/g)||[]).length,1,prefix+' duplicate accident helper')
 for(const marker of [heading,firstLabel,lastLabel,'911','aria-labelledby="accident-helper-heading"']) assert(helper.includes(marker),prefix+' missing helper content: '+marker)
 assert.equal((helper.match(/<details[\s>]/g)||[]).length,6,prefix+' helper must have six situations')
 assert.equal((helper.match(/<summary[\s>]/g)||[]).length,6,prefix+' helper must have six disclosure controls')
 assert(!/<details[^>]*\sopen(?:=|\s|>)/.test(helper),prefix+' helper must start collapsed')
 const form=await readFile('dist'+prefix+'/estimate-review/index.html','utf8')
 assert(form.includes("lead_origin:'accident_helper'"),prefix+' missing helper lead origin')
 for(const slug of accidentHelperServices){
  const detail=helper.match(new RegExp('<details[^>]*data-accident-helper-service="'+slug+'"[^>]*>[\\s\\S]*?<\\/details>'))?.[0]
  assert(detail,prefix+' missing helper situation '+slug)
  const servicePath=prefix+'/'+slug+'/'
  assert(urls.includes(origin+servicePath),servicePath+' not in sitemap')
  assert(detail.includes('href="'+servicePath+'?from=accident-helper'),prefix+' missing helper service destination '+slug)
  if(slug==='accident-towing'){
   assert(detail.includes('href="tel:+19169997975"'),prefix+' helper missing towing phone')
  }else{
   assert(detail.includes('href="'+prefix+'/estimate-review/?service='+slug+'&amp;from=accident-helper"'),prefix+' helper missing matching form '+slug)
   assert(form.includes('value="'+slug+'"'),prefix+' form lacks helper service '+slug)
  }
  if(slug==='total-loss-offer-review') assert(detail.includes('#offer-calculator"'),prefix+' helper missing calculator link')
 }
 for(const [,href] of helper.matchAll(/href="(\/[^"]+)"/g)){
  assert(urls.includes(origin+new URL(href.replaceAll('&amp;','&'),origin).pathname),prefix+' broken helper link '+href)
 }
}
console.log('Validated localized, accessible accident helper disclosures, service routes and preselected request forms on all four homepages.')
