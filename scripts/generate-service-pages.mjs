import { generateEstimateReview } from './generate-estimate-review.mjs'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const origin = 'https://collisionexperts.us'
const services = JSON.parse(await readFile('src/content/services.json', 'utf8'))
const guidance = JSON.parse(await readFile('src/content/claim-guidance.json','utf8'))
const template = await readFile('dist/index.html', 'utf8')
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const json = value => JSON.stringify(value).replace(/</g, '\\u003c')
const primarySlugs = new Set(['collision-estimates','insurance-supplements','total-loss','diminished-value','appraisal-clause','collision-repair'])
const expandedServices = {"appraisal-clause":[["When appraisal may help","If your own auto insurance policy contains an appraisal provision, a disagreement about the amount of loss may qualify. Review the policy before invoking it; coverage and liability disputes may require a different process."],["Documents we review","Provide the complete policy, valuation or repair estimate, VIN, mileage, equipment list, photographs and written insurer responses. We identify discrepancies and discuss the appropriate scope of an independent assessment."],["Requests from across the United States","We welcome inquiries from outside California. Remote document review and any formal appraisal engagement depend on the policy, state requirements and whether an inspection is necessary. Contact us to confirm availability before retaining an appraiser."],["Costs and outcomes","Ask about fees, possible umpire expenses and the disputed amount before proceeding. No particular settlement increase is guaranteed."]],"total-loss":[["Reviewing the valuation report","Check the exact trim, options, mileage, condition adjustments and comparable vehicles. A listing price alone does not establish market value; differences must be explained."],["What to send us","Provide the insurer valuation report, VIN, pre-loss photographs, maintenance records and relevant comparable listings. We review the evidence for supported corrections."],["Requests outside California","Contact us to discuss remote review availability and applicable state requirements. The vehicle value, deductible, salvage retention and applicable taxes or fees should be considered separately."],["Next steps","Request a written response to documented discrepancies. If your policy includes appraisal, review its terms before deciding whether to invoke it."]],"collision-estimates":[["Beyond a photo estimate","A photo estimate may not reveal damaged brackets, structural components or sensor mounting points. An inspection can identify areas requiring further diagnosis or authorized disassembly."],["What an estimate includes","We review parts, labor, materials and applicable repair procedures. We distinguish confirmed damage from items requiring further inspection and avoid duplicating operations already included."],["Preparing for your appointment","Bring the insurer estimate, claim number, vehicle identification and photographs. Disclose previous damage and repairs so the assessment can distinguish them from the current collision."],["After the assessment","Discuss the documented findings with your insurer and repair facility. Additional work may require a supplement; payment depends on the claim and applicable coverage."]]}
Object.assign(expandedServices, {"insurance-supplements":[["Reviewing omitted operations","Compare the original estimate with the actual vehicle and repair plan. Separate newly discovered damage from differences in labor, parts or repair methods. Each requested change should have a clear explanation and supporting evidence."],["Preparing a supplement package","Keep the original estimate, revised line items, photographs and relevant procedure references together. Identify the claim and vehicle on the submission and retain the insurer's written response."]],"diminished-value":[["Market evidence matters","An accident history can affect buyer demand, but the effect varies by vehicle and market. Compare relevant vehicles and distinguish accident-related loss from ordinary depreciation, prior damage and mileage."],["Before requesting an assessment","Gather the final repair invoice, accident history, mileage and pre-loss condition records. Ask about eligibility, scope and fees before commissioning a report."]],"collision-repair":[["Planning a safe repair","An initial inspection identifies visible damage and helps determine whether further measurements, diagnostic scans or disassembly are needed. The repair plan should account for vehicle-specific procedures and affected safety systems."],["Authorization and additional findings","Discuss the scope, parts and expected costs before authorizing work. If additional damage is discovered, document the findings and discuss the revised scope before proceeding."]]})
const links = services.map(s => '<li><a href="/'+s.slug+'/">'+esc(s.title)+'</a></li>').join('')
const css = `body{margin:0;background:#fafafa;color:#151515;font-family:Montserrat,Arial,sans-serif;line-height:1.7}header,main,footer{max-width:1080px;margin:auto;padding:24px}header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}header img{width:140px;height:auto}a{color:#1554c9}h1{font-size:clamp(2rem,5vw,3.6rem);line-height:1.15}h2{line-height:1.3}section{background:white;padding:clamp(20px,4vw,40px);border-radius:20px;margin:24px 0} .cta{display:inline-block;background:#1c68ff;color:white;padding:12px 22px;border-radius:12px;text-decoration:none;font-weight:600;margin:8px 12px 8px 0}a:focus-visible{outline:3px solid #151515;outline-offset:4px}footer{border-top:1px solid #ddd}nav ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;padding-left:22px}`
for (const s of services) {
 const url = origin+'/'+s.slug+'/'
 const title = s.seoTitle+' | Collision Experts'
 const description = s.description
 const faq = [{q:s.question,a:s.answer},...s.faq]
 const related = s.related.map(slug=>services.find(item=>item.slug===slug))
 const relatedLinks = related.map(item=>'<li><a href="/'+item.slug+'/">'+esc(item.title)+'</a></li>').join('')
 const processHtml = '<section class="service-process"><h2>Assessment and service process</h2><ol>'+s.process.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol></section>'
 const faqHtml = faq.map(item=>'<details><summary>'+esc(item.q)+'</summary><p>'+esc(item.a)+'</p></details>').join('')
 const schema = {'@context':'https://schema.org','@type':'Service',name:s.title,description,url,provider:{'@id':origin+'/#business'},areaServed:['Sacramento','Roseville','Citrus Heights','Rancho Cordova','Folsom','Elk Grove','Rocklin'].map(name=>({'@type':'City',name:name+', CA'})).concat(['North Highlands','Antelope'].map(name=>({'@type':'Place',name:name+', CA'})))}
 const breadcrumb = {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:s.title,item:url}]}
 let html = template.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(title)+'</title>')
 for (const [key,value] of [['description',description],['og:title',title],['og:description',description],['og:url',url],['twitter:title',title],['twitter:description',description]]) {
  html=html.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
 }
 html=html.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+url+'">')
 // Service pages are fully static, so do not load the homepage React entry.
 html=html.replace(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g,'').replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g,'').replace(/<link\b[^>]*rel="stylesheet"[^>]*href="[^"]*\/assets\/[^"]*"[^>]*>/g,'')
 html=html.replace(/<link[^>]*rel="preload"[^>]*as="image"[^>]*>/g,'').replace(/<noscript>\s*<h1>[\s\S]*?<\/noscript>/g,'')
 html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>{const data=JSON.parse(raw); if (!data['@graph']) return tag; data['@graph']=data['@graph'].filter(item=>item['@type']!=='FAQPage'); return '<script type="application/ld+json">'+json(data)+'</script>'})
 html=html.replace('</head>',()=>'<style>'+css+'</style><script type="application/ld+json">'+json(schema)+'</script><script type="application/ld+json">'+json(breadcrumb)+'</script></head>')
 const body='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main class="service-main"><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+esc(s.title)+'</nav><div class="service-hero"><div class="service-kicker">COLLISION EXPERTS · SACRAMENTO</div><h1>'+esc(s.title)+(['appraisal-clause','total-loss'].includes(s.slug)?'':' in Sacramento')+'</h1><p>'+esc(s.intro)+'</p><a class="cta" href="/#payment">Request a consultation</a><a class="cta" href="tel:+19169997975">Call Collision Experts</a></div><section class="service-overview"><div><h2>How we can help</h2><p>'+esc(s.scope)+'</p></div><div><h2>What to prepare</h2><p>'+esc(s.prepare)+'</p></div></section>'+processHtml+(expandedServices[s.slug]||[]).map(([heading,body])=>'<section><h2>'+esc(heading)+'</h2><p>'+esc(body)+'</p></section>').join('')+'<section class="service-faq"><h2>Frequently asked questions</h2>'+faqHtml+'</section><section><h2>Serving the Sacramento area</h2><p>We speak English, Russian and Ukrainian.<br><span lang="ru">Говорим по-русски</span> · <span lang="uk">Розмовляємо українською</span></p><p>Collision Experts is located at 6315 Watt Ave #117, North Highlands, CA 95660. We welcome customers from Sacramento, Roseville, Citrus Heights, Rancho Cordova, Folsom, Elk Grove, Rocklin and Antelope. Contact us to discuss your vehicle and service needs.</p><p><a href="https://www.google.com/maps/search/?api=1&amp;query=6315+Watt+Ave+%23117+North+Highlands+CA+95660">Get directions to our North Highlands facility</a> | <a href="tel:+19169997975">916-999-7975</a></p><nav aria-label="Related services"><h2>Related services</h2><ul>'+relatedLinks+'</ul><h2>All services</h2><ul>'+links+'</ul></nav></section></main><footer><a href="/">Collision Experts</a> | <a href="/about-us/">About Us</a> | <a href="/case-studies/">Case Studies</a> | <a href="/resources/">Resources</a> | <a href="/privacy/">Privacy policy</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
 html=html.replace('<div id="root"></div>',()=>body)
 if (!html.includes(esc(description)) || !html.includes(faqHtml) || !html.includes(processHtml) || html.includes('<div id="root"></div>')) throw new Error('Incomplete service page: '+s.slug)
 await mkdir(join('dist',s.slug),{recursive:true})
 await writeFile(join('dist',s.slug,'index.html'),html)
}

const about = JSON.parse(await readFile('src/content/about.json','utf8'))
const aboutUrl = origin+'/about-us/'
let aboutHtml = template.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(about.title)+'</title>')
for (const [key,value] of [['description',about.description],['og:title',about.title],['og:description',about.description],['og:url',aboutUrl],['twitter:title',about.title],['twitter:description',about.description]]) {
 aboutHtml=aboutHtml.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
}
aboutHtml=aboutHtml.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+aboutUrl+'">')
 .replace(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g,'')
 .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g,'')
 .replace(/<link\b[^>]*rel="stylesheet"[^>]*href="[^"]*\/assets\/[^"]*"[^>]*>/g,'')
 .replace(/<link[^>]*rel="preload"[^>]*as="image"[^>]*>/g,'')
 .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>{const data=JSON.parse(raw);if(!data['@graph'])return tag;data['@graph']=data['@graph'].filter(item=>item['@type']!=='FAQPage');return '<script type="application/ld+json">'+json(data)+'</script>'})
const aboutSchema={'@context':'https://schema.org','@graph':[{'@type':'AboutPage','@id':aboutUrl+'#page',url:aboutUrl,name:about.title,description:about.description,mainEntity:{'@id':origin+'/#business'}},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:'About Us',item:aboutUrl}]}]}
aboutHtml=aboutHtml.replace('</head>',()=>'<style>'+css+'</style><script type="application/ld+json">'+json(aboutSchema)+'</script></head>')
const aboutBody='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / About Us</nav><h1>About Collision Experts</h1><p>'+esc(about.description)+'</p><a class="cta" href="/#contact">Request a consultation</a><a class="cta" href="tel:+19169997975">Call Collision Experts</a>'+about.sections.map(s=>'<section><h2>'+esc(s.heading)+'</h2><p>'+esc(s.body)+'</p></section>').join('')+'<section><h2>Our services</h2><nav aria-label="Services"><ul>'+links+'</ul></nav></section><section><h2>Contact our facility</h2><address>6315 Watt Ave #117, North Highlands, CA 95660</address><p><a href="tel:+19169997975">916-999-7975</a> | <a href="mailto:collisionexperts.claims@gmail.com">Email us</a> | <a href="https://www.google.com/maps/search/?api=1&amp;query=6315+Watt+Ave+%23117+North+Highlands+CA+95660">Get directions</a></p></section></main><footer><a href="/">Home</a> | <a href="/privacy/">Privacy policy</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
aboutHtml=aboutHtml.replace('<div id="root"></div>',()=>aboutBody)
if(!aboutHtml.includes(aboutBody)||!aboutHtml.includes(esc(about.description))||!aboutHtml.includes('href="'+aboutUrl+'"'))throw new Error('Incomplete About Us page')
await mkdir('dist/about-us',{recursive:true})
await writeFile('dist/about-us/index.html',aboutHtml)


const casesUrl=origin+'/case-studies/'
const caseTitle='Vehicle Insurance Claim Case Studies | Collision Experts Sacramento'
const caseDescription='See how Collision Experts helped challenge a total loss valuation through the appraisal clause process, increasing the agreed vehicle value by $2,740.'
const cases=[{title:guidance.story.title,body:guidance.story.body,initial:9047,final:11787,related:['total-loss','appraisal-clause'],steps:['Reviewed the initial insurer valuation of $9,047.','Reviewed market data and comparable vehicles through the appraisal clause process.','Reached an agreed valuation of $11,787.']}]
let casesHtml=aboutHtml.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(caseTitle)+'</title>')
for(const [key,value] of [['description',caseDescription],['og:title',caseTitle],['og:description',caseDescription],['og:url',casesUrl],['twitter:title',caseTitle],['twitter:description',caseDescription]]){
 casesHtml=casesHtml.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
}
const caseSchema={'@context':'https://schema.org','@graph':[{'@type':'CollectionPage','@id':casesUrl+'#page',url:casesUrl,name:caseTitle,description:caseDescription,publisher:{'@id':origin+'/#business'}},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:'Case Studies',item:casesUrl}]}]}
casesHtml=casesHtml.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+casesUrl+'">').replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>{const data=JSON.parse(raw);return data['@graph']?.some(item=>item['@type']==='AboutPage')?'<script type="application/ld+json">'+json(caseSchema)+'</script>':tag})
const dollars=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
const caseCards=cases.map(item=>'<section><article><h2>'+esc(item.title)+'</h2><p>'+esc(item.body)+'</p><h3>Assessment and outcome</h3><ol>'+item.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol><dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px"><div><dt>Initial valuation</dt><dd style="margin:0;font-size:1.6rem;font-weight:600">'+dollars(item.initial)+'</dd></div><div><dt>Final agreed valuation</dt><dd style="margin:0;font-size:1.6rem;font-weight:600">'+dollars(item.final)+'</dd></div><div><dt>Increase in valuation</dt><dd style="margin:0;font-size:1.6rem;font-weight:600;color:#166534">'+dollars(item.final-item.initial)+' ('+((item.final-item.initial)/item.initial*100).toFixed(1)+'%)</dd></div></dl><h3>Related services</h3><ul>'+item.related.map(slug=>{const s=services.find(s=>s.slug===slug);return '<li><a href="/'+s.slug+'/">'+esc(s.title)+'</a></li>'}).join('')+'</ul></article></section>').join('')
const caseBody='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / Case Studies</nav><h1>Vehicle Insurance Claim Case Studies</h1><p>Examples of Collision Experts’ work on vehicle damage and valuation disputes. Each claim is different; these examples do not guarantee future results.</p>'+caseCards+'<section><h2>Need help reviewing your vehicle claim?</h2><p>Contact our North Highlands facility to discuss your estimate or valuation report.</p><a class="cta" href="/#contact">Request a consultation</a><a class="cta" href="tel:+19169997975">Call Collision Experts</a></section></main><footer><a href="/">Home</a> | <a href="/about-us/">About Us</a> | <a href="/privacy/">Privacy policy</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
casesHtml=casesHtml.replace(aboutBody,()=>caseBody)
if(!casesHtml.includes(caseBody)||!casesHtml.includes(esc(caseDescription))||!casesHtml.includes('href="'+casesUrl+'"'))throw new Error('Incomplete case studies page')
await mkdir('dist/case-studies',{recursive:true})
await writeFile('dist/case-studies/index.html',casesHtml)


const articles=JSON.parse(await readFile('src/content/articles.json','utf8'))
const resourcesUrl=origin+'/resources/'
const articleLinks=articles.map(a=>'<li><a href="/resources/'+a.slug+'/">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>').join('')
const resourcePages=[{path:'resources',title:'Vehicle Insurance Claim Guides',description:'Practical guides to collision estimates, total loss disputes, diminished value and vehicle insurance claims in California.',body:'<section><h2>Explore our guides</h2><ul>'+articleLinks+'</ul></section>'},...articles.map(a=>({path:'resources/'+a.slug,title:a.title,description:a.description,article:true,body:a.sections.map(s=>'<section><h2>'+esc(s.heading)+'</h2><p>'+esc(s.body)+'</p></section>').join('')+(a.source?'<section><h2>Official consumer information</h2><p><a href="'+esc(a.source)+'">California Department of Insurance: accident and claim guide</a></p></section>':'')+'<section><h2>Related services</h2><ul>'+a.related.map(slug=>{const s=services.find(s=>s.slug===slug);return '<li><a href="/'+s.slug+'/">'+esc(s.title)+'</a></li>'}).join('')+'</ul></section>'}))]
const articleSeoTitles = {
  "resources/photo-estimates-hidden-damage": "Photo Estimates vs. Hidden Collision Damage",
  "resources/diminished-value-california": "Diminished Value Claims in California",
  "resources/insurance-underestimates-car-damage": "When Insurance Underestimates Car Damage",
  "resources/dispute-total-loss-california": "Disputing Total Loss Valuations in California"
}
for(const page of resourcePages){
 const url=origin+'/'+page.path+'/'
 const title=articleSeoTitles[page.path] || page.title+' | Collision Experts'
 let html=aboutHtml.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(title)+'</title>')
 for(const [key,value] of [['description',page.description],['og:title',title],['og:description',page.description],['og:url',url],['twitter:title',title],['twitter:description',page.description]]){
  html=html.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
 }
 const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:'Resources',item:resourcesUrl}]
 if(page.article)crumbs.push({'@type':'ListItem',position:3,name:page.title,item:url})
 const schema={'@context':'https://schema.org','@graph':[{'@type':page.article?'Article':'CollectionPage','@id':url+'#content',url,name:page.title,description:page.description,publisher:{'@id':origin+'/#business'},...(page.article?{headline:page.title,author:{'@id':origin+'/#business'},mainEntityOfPage:url}: {})},{'@type':'BreadcrumbList',itemListElement:crumbs}]}
 html=html.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+url+'">').replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>JSON.parse(raw)['@graph']?.some(item=>item['@type']==='AboutPage')?'<script type="application/ld+json">'+json(schema)+'</script>':tag)
 const body='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+(page.article?'<a href="/resources/">Resources</a> / '+esc(page.title):'Resources')+'</nav><h1>'+esc(page.title)+'</h1><p>'+esc(page.description)+'</p>'+page.body+'<section><h2>Discuss your vehicle claim</h2><p>Collision Experts in North Highlands offers independent vehicle damage assessments and collision repair. This information is educational, not legal advice; coverage and claim outcomes vary.</p><a class="cta" href="/#contact">Request a consultation</a><a class="cta" href="tel:+19169997975">Call Collision Experts</a></section></main><footer><a href="/">Home</a> | <a href="/resources/">Resources</a> | <a href="/about-us/">About Us</a> | <a href="/privacy/">Privacy policy</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
 html=html.replace(aboutBody,()=>body)
 if(!html.includes(body)||!html.includes('href="'+url+'"')||!html.includes('<title>'+esc(title)+'</title>'))throw new Error('Incomplete resource: '+page.path)
 await mkdir(join('dist',page.path),{recursive:true})
 await writeFile(join('dist',page.path,'index.html'),html)
}


const brands=JSON.parse(await readFile('src/content/brands.json','utf8'))
const brandsUrl=origin+'/vehicle-brands/'
const brandPages=[{path:'vehicle-brands',title:'Vehicle Brands We Assess',description:'Vehicle-specific collision damage and valuation considerations in Greater Sacramento.',body:'<section><h2>Explore vehicle brands</h2><ul>'+brands.map(b=>'<li><a href="/vehicle-brands/'+b.slug+'/">'+esc(b.name)+'</a></li>').join('')+'</ul></section>'},...brands.map(b=>({path:'vehicle-brands/'+b.slug,title:b.name+' Collision Estimates and Appraisals in Sacramento',description:'Independent '+b.name+' collision damage estimates and vehicle valuation reviews in Greater Sacramento. Contact us to confirm inspection scope.',brand:b.name,body:'<section><h2>Vehicle-specific inspection considerations</h2><p>'+esc(b.inspection)+'</p><h2>Examples of models</h2><p>'+esc(b.models)+'. Contact us with your VIN and damage details to confirm available services.</p></section><section><h2>Total loss and diminished value considerations</h2><p>'+esc(b.valuation)+'</p><p>Market evidence and accident history are evaluated individually. Claim eligibility and outcomes vary.</p></section><section><h2>Related services</h2><ul>'+services.filter(s=>['collision-estimates','vehicle-inspections','total-loss','diminished-value','appraisal-clause'].includes(s.slug)).map(s=>'<li><a href="/'+s.slug+'/">'+esc(s.title)+'</a></li>').join('')+'</ul></section>'}))]
for(const page of brandPages){
 const url=origin+'/'+page.path+'/'
 const title=page.brand ? page.brand+' Collision Appraisals in Sacramento' : page.title+' | Collision Experts'
 let html=aboutHtml.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(title)+'</title>')
 for(const [key,value] of [['description',page.description],['og:title',title],['og:description',page.description],['og:url',url],['twitter:title',title],['twitter:description',page.description]]){
  html=html.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
 }
 const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:'Vehicle Brands',item:brandsUrl}]
 if(page.brand)crumbs.push({'@type':'ListItem',position:3,name:page.title,item:url})
 const schema={'@context':'https://schema.org','@graph':[{'@type':page.brand?'WebPage':'CollectionPage','@id':url+'#content',url,name:page.title,description:page.description,publisher:{'@id':origin+'/#business'}},{'@type':'BreadcrumbList',itemListElement:crumbs}]}
 html=html.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+url+'">').replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>JSON.parse(raw)['@graph']?.some(item=>item['@type']==='AboutPage')?'<script type="application/ld+json">'+json(schema)+'</script>':tag)
 const body='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+(page.brand?'<a href="/vehicle-brands/">Vehicle Brands</a> / '+esc(page.title):'Vehicle Brands')+'</nav><h1>'+esc(page.title)+'</h1><p>'+esc(page.description)+'</p>'+page.body+'<section><h2>Discuss your vehicle assessment</h2><p>Collision Experts in North Highlands offers independent vehicle damage assessments and collision repair. Brand names identify vehicles only and do not imply manufacturer affiliation or certification. Confirm available inspection and repair scope before authorizing work.</p><a class="cta" href="/#contact">Request a consultation</a><a class="cta" href="tel:+19169997975">Call Collision Experts</a></section></main><footer><a href="/">Home</a> | <a href="/vehicle-brands/">Vehicle Brands</a> | <a href="/about-us/">About Us</a> | <a href="/privacy/">Privacy policy</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
 html=html.replace(aboutBody,()=>body)
 if(!html.includes(body)||!html.includes('href="'+url+'"')||!html.includes('<title>'+esc(title)+'</title>'))throw new Error('Incomplete brand page: '+page.path)
 await mkdir(join('dist',page.path),{recursive:true})
 await writeFile(join('dist',page.path,'index.html'),html)
}




const cities=JSON.parse(await readFile('src/content/cities.json','utf8'))
const areasUrl=origin+'/service-areas/'
const cityLinks=cities.map(c=>'<li><a href="/service-areas/'+c.slug+'/">'+esc(c.name)+'</a></li>').join('')
const cityPages=[{path:'service-areas',title:'Greater Sacramento Service Areas',description:'Independent vehicle damage assessments and collision repair for Greater Sacramento customers at our North Highlands facility.',body:'<section><h2>Communities we serve</h2><ul>'+cityLinks+'</ul></section>'},...cities.map(city=>({path:'service-areas/'+city.slug,city,title:'Collision Estimates and Vehicle Appraisals for '+city.name+', CA',description:'Independent vehicle damage estimates, insurance supplements and valuation reviews for '+city.name+' customers at our North Highlands facility.',body:'<section><h2>Vehicle claim guidance for '+esc(city.name)+' customers</h2><p>'+esc(city.intro)+'</p><h2>What to prepare</h2><p>'+esc(city.prepare)+'</p><h2>Relevant services</h2><ul>'+city.related.map(slug=>{const s=services.find(s=>s.slug===slug);return '<li><a href="/'+s.slug+'/">'+esc(s.title)+'</a>: '+esc(s.intro)+'</li>'}).join('')+'</ul><p>Claim coverage, eligibility and outcomes vary.</p></section>'}))]
for(const page of cityPages){
 const url=origin+'/'+page.path+'/'
 const title=page.city ? 'Collision Estimates & Appraisals | '+page.city.name+', CA' : page.title+' | Collision Experts'
 let html=aboutHtml.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(title)+'</title>')
 for(const [key,value] of [['description',page.description],['og:title',title],['og:description',page.description],['og:url',url],['twitter:title',title],['twitter:description',page.description]]){
  html=html.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
 }
 const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:'Service Areas',item:areasUrl}]
 if(page.city)crumbs.push({'@type':'ListItem',position:3,name:page.city.name,item:url})
 const schema={'@context':'https://schema.org','@graph':[{'@type':page.city?'WebPage':'CollectionPage','@id':url+'#page',url,name:page.title,description:page.description,inLanguage:'en',isPartOf:{'@id':origin+'/#website'},publisher:{'@id':origin+'/#business'},...(page.city?{mainEntity:{'@id':url+'#service'}}:{mainEntity:{'@type':'ItemList',itemListElement:cities.map((c,i)=>({'@type':'ListItem',position:i+1,url:areasUrl+c.slug+'/'}))}})},{'@type':'BreadcrumbList',itemListElement:crumbs},...(page.city?[{'@type':'Service','@id':url+'#service',name:'Vehicle damage assessment and valuation services',provider:{'@id':origin+'/#business'},areaServed:{'@type':page.city.type,name:page.city.name+', CA'},url,serviceType:'Independent vehicle damage estimates and appraisals'}]:[])]}
 html=html.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+url+'">').replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>JSON.parse(raw)['@graph']?.some(item=>item['@type']==='AboutPage')?'<script type="application/ld+json">'+json(schema)+'</script>':tag)
 const body='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+(page.city?'<a href="/service-areas/">Service Areas</a> / '+esc(page.city.name):'Service Areas')+'</nav><h1>'+esc(page.title)+'</h1><p>'+esc(page.description)+'</p>'+page.body+'<section><h2>Visit our North Highlands facility</h2><p>We serve customers across Greater Sacramento from one facility. We do not claim a separate branch in each service area.</p><address>6315 Watt Ave #117, North Highlands, CA 95660</address><p>English, Russian and Ukrainian customer service.</p><a class="cta" href="tel:+19169997975">Call 916-999-7975</a><a class="cta" href="/#payment">Request a consultation</a><p><a href="https://www.google.com/maps/search/?api=1&amp;query=6315+Watt+Ave+%23117+North+Highlands+CA+95660">Directions to our facility</a></p></section><section><h2>All services</h2><ul>'+links+'</ul><p><a href="/service-areas/">All service areas</a> | <a href="/resources/">Claim guides</a> | <a href="/case-studies/">Case studies</a></p></section></main><footer><a href="/">Home</a> | <a href="/about-us/">About Us</a> | <a href="/privacy/">Privacy policy</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
 html=html.replace(aboutBody,()=>body)
 if(!html.includes(body)||!html.includes('href="'+url+'"')||!html.includes(url+'#page'))throw new Error('Incomplete city page: '+page.path)
 await mkdir(join('dist',page.path),{recursive:true})
 await writeFile(join('dist',page.path,'index.html'),html)
}

const locales=JSON.parse(await readFile('src/content/locales.json','utf8'))
const alternates=[['en','/'],['ru','/ru/'],['uk','/uk/'],['x-default','/']].map(([lang,path])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+path+'">').join('')
const languageNav='<nav aria-label="Languages"><a href="/" lang="en" hreflang="en">English</a> | <a href="/ru/" lang="ru" hreflang="ru">Русский</a> | <a href="/uk/" lang="uk" hreflang="uk">Українська</a></nav>'
for(const l of locales){
 const url=origin+'/'+l.lang+'/'
 const title=l.title+' | Collision Experts'
 let html=aboutHtml.replace(/<html\b[^>]*>/,()=>'<html lang="'+l.lang+'">').replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(title)+'</title>')
 for(const [key,value] of [['description',l.description],['og:title',title],['og:description',l.description],['og:url',url],['twitter:title',title],['twitter:description',l.description]]){
  html=html.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
 }
 const schema={'@context':'https://schema.org','@type':'WebPage','@id':url+'#page',url,name:l.title,description:l.description,inLanguage:l.lang,publisher:{'@id':origin+'/#business'}}
 html=html.replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+url+'">'+alternates).replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>JSON.parse(raw)['@graph']?.some(item=>item['@type']==='AboutPage')?'<script type="application/ld+json">'+json(schema)+'</script>':tag).replace(/<meta\s+property="og:locale"[^>]*>/g,'').replace('</head>',()=>'<meta property="og:locale" content="'+(l.lang==='ru'?'ru_RU':'uk_UA')+'"></head>')
 const body='<header><a href="/"><img src="/ce-logo.svg" alt="Collision Experts"></a>'+languageNav+'<a href="tel:+19169997975">916-999-7975</a></header><main><h1>'+esc(l.title)+'</h1><p>'+esc(l.description)+'</p><a class="cta" href="tel:+19169997975">'+esc(l.call)+'</a><a class="cta" href="mailto:collisionexperts.claims@gmail.com">'+esc(l.email)+'</a><section><h2>'+esc(l.servicesHeading)+'</h2><ul>'+l.services.map(s=>'<li>'+esc(s.body)+' <a lang="en" hreflang="en" href="/'+s.slug+'/">EN</a></li>').join('')+'</ul></section><section><h2>'+esc(l.faqHeading)+'</h2>'+l.faq.map(([q,a])=>'<h3>'+esc(q)+'</h3><p>'+esc(a)+'</p>').join('')+'</section><section><h2>'+esc(l.contact)+'</h2><p>'+esc(l.note)+'</p><address>6315 Watt Ave #117, North Highlands, CA 95660</address><p><a href="tel:+19169997975">916-999-7975</a> | <a href="mailto:collisionexperts.claims@gmail.com">collisionexperts.claims@gmail.com</a></p></section></main><footer>'+languageNav+' | <a href="/privacy/" hreflang="en">'+esc(l.privacy)+'</a><p>Collision Experts LLC | California BAR Automotive Repair Dealer registration #313071 | <a href="tel:+19169997975">916-999-7975</a> | <a href="https://search.dca.ca.gov/">Verify registration in the California DCA registry</a></p></footer>'
 html=html.replace(aboutBody,()=>body)
 if(!html.includes(body)||!html.includes('href="'+url+'"')||!html.includes('<html lang="'+l.lang+'">')||!html.includes(alternates))throw new Error('Incomplete locale: '+l.lang)
 await mkdir(join('dist',l.lang),{recursive:true})
 await writeFile(join('dist',l.lang,'index.html'),html)
}

const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['/', '/privacy/', '/about-us/', '/case-studies/',...locales.map(l=>'/'+l.lang+'/'),...resourcePages.map(p=>'/'+p.path+'/'),...brandPages.map(p=>'/'+p.path+'/'),...cityPages.map(p=>'/'+p.path+'/'),...services.map(s=>'/'+s.slug+'/')].map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>\n'
await writeFile('dist/sitemap.xml',sitemap)
console.log('Generated '+services.length+' static service pages and sitemap.')

 // Deliver meaningful HTML before React starts. React replaces this initial
 // content on mount; the same HTML is served to visitors and crawlers.
 const { renderHome } = await import('../.prerender/entry-server.js')
 const home = renderHome()
 if (!home.includes('What should I do if insurance underestimates my car damage?') || !home.includes('href="/case-studies/"') || !home.includes('href="/collision-estimates/"') || !home.includes('Розмовляємо українською')) throw new Error('React prerender missing expected homepage content')
 const root = '<div id="root"></div>'
 if (!template.includes(root)) throw new Error('Missing React root in built HTML')
 const homepage = template.replace(root,()=>'<div id="root">'+home+'</div>').replace(/<noscript>\s*<h1>[\s\S]*?<\/noscript>/g,'')
 await writeFile('dist/index.html',homepage.replace('</head>',()=>alternates+'</head>'))
 for (const l of locales) {
  const path = '/'+l.lang+'/'
  const localized = renderHome(path)
  let page = template.replace(root,()=>'<div id="root">'+localized+'</div>').replace(/<noscript>\s*<h1>[\s\S]*?<\/noscript>/g,'').replace('<html lang="en">','<html lang="'+l.lang+'">').replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(l.title)+' | Collision Experts</title>').replace(/<link rel="canonical"[^>]*>/,()=>'<link rel="canonical" href="'+origin+path+'">'+alternates)
  page = page.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,()=>'<meta name="description" content="'+esc(l.description)+'">')
  for (const [key,value] of [['og:title',l.title+' | Collision Experts'],['og:description',l.description],['og:url',origin+path],['og:locale',l.lang==='ru'?'ru_RU':'uk_UA'],['twitter:title',l.title+' | Collision Experts'],['twitter:description',l.description]]) {
   page=page.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+(key.startsWith('twitter:')?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
  }
  const dictionary=JSON.parse(await readFile('src/content/ui-translations.json','utf8'))
  const translate=value=>dictionary[value.replace(/\s+/g,' ').trim()]?.[l.lang]
  page=page.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,raw)=>{
   const data=JSON.parse(raw)
   if(!data['@graph'])return tag
   data['@graph']=data['@graph'].filter(item=>item['@type']!=='FAQPage')
   data['@graph'].push({'@type':'WebPage','@id':origin+path+'#page',url:origin+path,name:l.title,description:l.description,inLanguage:l.lang,isPartOf:{'@id':origin+'/#website'},publisher:{'@id':origin+'/#business'}})
   const questions=[...guidance.faq.filter((_,i)=>[3,4].includes(i)).map(item=>({q:translate(item.q),a:translate(item.a)})).filter(item=>item.q&&item.a),...l.faq.filter((_,i)=>![7,8,11].includes(i)).map(([q,a])=>({q,a}))]
   if(questions.length)data['@graph'].push({'@type':'FAQPage','@id':origin+path+'#faq',inLanguage:l.lang,mainEntity:questions.map(item=>({'@type':'Question',name:item.q,acceptedAnswer:{'@type':'Answer',text:item.a}}))})
   return '<script type="application/ld+json">'+json(data)+'</script>'
  })
  if (!localized.includes(l.heroHeading) || !l.faq.filter((_,i)=>![7,8,11].includes(i)).every(([q])=>localized.includes(esc(q)) || localized.includes(q))) throw new Error('Missing localized SEO content: '+l.lang)
  await writeFile('dist'+path+'index.html',page)
 }
 const overview = '# Collision Experts\n\n> Independent vehicle damage estimates and collision repair in Greater Sacramento, California.\n\n6315 Watt Ave #117, North Highlands, CA 95660. Phone: 916-999-7975. Email: collisionexperts.claims@gmail.com. Customer service in English, Russian and Ukrainian.\n\nLegal name: Collision Experts LLC. California BAR Automotive Repair Dealer registration #313071. Verify current status: https://search.dca.ca.gov/\n\n## Services\n\n'+services.map(s=>'- ['+s.title+']('+origin+'/'+s.slug+'/): '+s.intro).join('\n')+'\n\n- [About Us]('+aboutUrl+'): '+about.description+'\n- [Case Studies]('+casesUrl+')\n- [Homepage]('+origin+'/)\n'
 const extendedOverview=overview+'\n## Resources\n- [Resources]('+resourcesUrl+')\n'+articles.map(a=>'- ['+a.title+']('+resourcesUrl+a.slug+'/): '+a.description).join('\n')+'\n\n## Vehicle brands\n- [Vehicle Brands]('+brandsUrl+')\n'+brands.map(b=>'- ['+b.name+']('+brandsUrl+b.slug+'/)').join('\n')+'\n'
 const multilingualOverview=extendedOverview+'\n## Service areas\n- [Service areas]('+areasUrl+')\n'+cities.map(c=>'- ['+c.name+']('+areasUrl+c.slug+'/): '+c.intro+' '+c.prepare).join('\n')+'\n'+'\n## Languages\n'+locales.map(l=>'- ['+l.label+']('+origin+'/'+l.lang+'/): '+l.description).join('\n')+'\n'
 await writeFile('dist/llms.txt',multilingualOverview)
 await writeFile('dist/llms-full.txt',multilingualOverview+'\n## Multilingual services\n'+locales.map(l=>'\n### '+l.label+'\n'+l.description+'\n'+l.heroHeading+'\n'+l.heroBody+'\n'+l.services.map(s=>s.body).join('\n')+'\n'+l.faq.map(([q,a])=>q+'\n'+a).join('\n')+'\n'+l.note).join('\n')+'\n## Vehicle brand considerations\n'+brands.map(b=>'\n### '+b.name+'\n'+b.models+'\n'+b.inspection+'\n'+b.valuation).join('\n')+'\n## About Collision Experts\n'+about.sections.map(s=>'\n### '+s.heading+'\n'+s.body).join('\n')+'\n## Service details\n'+services.map(s=>'\n### '+s.title+'\n'+s.scope+'\n'+s.prepare+'\n'+s.process.join('\n')+'\n'+s.question+'\n'+s.answer+'\n'+s.faq.map(item=>item.q+'\n'+item.a).join('\n')).join('\n')+'\n## Claim questions\n'+guidance.faq.map(item=>'\n### '+item.q+'\n'+item.a).join('\n')+'\n## Case study\n'+guidance.story.body+'\n\n## Educational guides\n'+articles.map(a=>'\n### '+a.title+'\n'+a.sections.map(s=>s.heading+'\n'+s.body).join('\n')+(a.source?'\nSource: '+a.source:'')).join('\n')+'\n')
 // Render the existing privacy policy as HTML without duplicating its text.
 const privacySource = await readFile('src/screens/Privacy.tsx','utf8')
 const privacyMatch = privacySource.match(/return\s*\(\s*(<div[\s\S]*?<\/div>)\s*\)/)
 if (!privacyMatch) throw new Error('Privacy markup changed; update static generator')
 const privacyBody = privacyMatch[1].replace(/className=/g,'class=').replace(/\{' '\}/g,' ')
 if (/[{}]/.test(privacyBody)) throw new Error('Unexpected JSX in privacy policy')
 const privacyUrl = origin+'/privacy/'
 let privacy = template.replace(/<title>[\s\S]*?<\/title>/,'<title>Privacy Policy | Collision Experts</title>').replace(/<link rel="canonical"[^>]*>/,'<link rel="canonical" href="'+privacyUrl+'">').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'').replace(/<noscript>\s*<h1>[\s\S]*?<\/noscript>/g,'').replace(root,()=>'<div id="root">'+privacyBody+'</div>')
 for (const [key,value] of [['description','Learn how Collision Experts collects, uses and protects information submitted through our website.'],['og:title','Privacy Policy | Collision Experts'],['og:url',privacyUrl],['og:description','Collision Experts website privacy policy.'],['twitter:title','Privacy Policy | Collision Experts'],['twitter:description','Collision Experts website privacy policy.']]) {
 privacy=privacy.replace(new RegExp('<meta\\s+(?:name|property)="'+key+'"\\s+content="[^"]*"\\s*/?>'),()=>'<meta '+((key==='description'||key.startsWith('twitter:'))?'name':'property')+'="'+key+'" content="'+esc(value)+'">')
 }
 await mkdir('dist/privacy',{recursive:true})
 await writeFile('dist/privacy/index.html',privacy)
 for (const path of ['index.html','privacy/index.html','about-us/index.html','case-studies/index.html',...locales.map(l=>l.lang+'/index.html'),...resourcePages.map(p=>p.path+'/index.html'),...brandPages.map(p=>p.path+'/index.html'),...cityPages.map(p=>p.path+'/index.html'),...services.map(s=>s.slug+'/index.html')]) {
 const page=await readFile(join('dist',path),'utf8')
 if (!/<h1[\s>]/.test(page)||!/<link rel="canonical"/.test(page)) throw new Error('Missing crawler content: '+path)
 }


 // Localized service detail pages with reciprocal language links.
 const localizedDetails = {"ru":[["Независимая оценка авто после ДТП","Привезите автомобиль, фотографии и первоначальную смету. Мы проверим поврежденные детали, необходимые операции и стоимость ремонта; согласуем дополнительный осмотр при необходимости."],["Дополнительный эстимейт после ДТП","Если страховая не учла детали или работы, сравним ее смету с результатами осмотра. Подготовим обоснованный Supplement для рассмотрения страховой."],["Оценка потери стоимости автомобиля","Для анализа Diminished Value нужны сведения о пробеге, комплектации, истории ДТП и выполненном ремонте. Возможность возмещения зависит от обстоятельств дела."],["Переоценка Total Loss","Запросите отчет страховой о рыночной стоимости. Проверим сопоставимые автомобили, пробег, комплектацию и состояние, чтобы выявить возможные ошибки."],["Независимая оценка по Appraisal Clause","Предоставьте полис и отчет об оценке. Проверим предмет спора и обсудим процедуру независимой оценки, если она предусмотрена полисом."],["Осмотр автомобиля после аварии","Визуальная оценка по фото не всегда выявляет скрытые повреждения. Согласуем необходимость разборки, измерений кузова и диагностики."],["Кузовной ремонт после ДТП","Обсудим объем ремонта, детали и применимые технологии производителя. Независимую смету можно заказать отдельно от ремонта."],["Оценка повреждений грузовиков","Для сметы коммерческого транспорта важны конфигурация шасси, оборудование и поврежденные компоненты. Согласуем объем осмотра и необходимые документы."],["Оценка классических и коллекционных автомобилей","Предоставьте фотографии, документы о реставрации и страховой эстимейт. Проверим доступность деталей и рыночные аналоги."],["Оценка экзотических и премиальных автомобилей","Проверяем комплектацию, специальные материалы, скрытые повреждения и стоимость необходимых работ. Для Total Loss анализируем рыночные аналоги."],["Эвакуатор после ДТП","Сообщите местоположение и состояние автомобиля. Согласуем доступность эвакуатора, стоимость и доставку в наш центр North Highlands."]],"uk":[["Незалежна оцінка авто після ДТП","Надайте автомобіль, фотографії та початковий кошторис. Перевіримо пошкоджені деталі, необхідні операції та вартість ремонту; за потреби погодимо додатковий огляд."],["Додатковий кошторис після ДТП","Якщо страхова не врахувала деталі або роботи, порівняємо її кошторис із результатами огляду. Підготуємо обґрунтований Supplement для розгляду страховою."],["Оцінка втрати вартості автомобіля","Для аналізу Diminished Value потрібні дані про пробіг, комплектацію, історію ДТП та виконаний ремонт. Можливість відшкодування залежить від обставин справи."],["Повторна оцінка Total Loss","Запросіть звіт страхової про ринкову вартість. Перевіримо зіставні автомобілі, пробіг, комплектацію та стан, щоб виявити можливі помилки."],["Незалежна оцінка за Appraisal Clause","Надайте поліс і звіт про оцінку. Перевіримо предмет спору та обговоримо процедуру незалежної оцінки, якщо її передбачено полісом."],["Огляд автомобіля після аварії","Візуальна оцінка за фото не завжди виявляє приховані пошкодження. Погодимо необхідність розбирання, вимірювань кузова та діагностики."],["Кузовний ремонт після ДТП","Обговоримо обсяг ремонту, деталі та застосовні технології виробника. Незалежний кошторис можна замовити окремо від ремонту."],["Оцінка пошкоджень вантажівок","Для кошторису комерційного транспорту важливі конфігурація шасі, обладнання та пошкоджені компоненти. Погодимо обсяг огляду й необхідні документи."],["Оцінка класичних і колекційних автомобілів","Надайте фотографії, документи про реставрацію та страховий кошторис. Перевіримо доступність деталей і ринкові аналоги."],["Оцінка екзотичних і преміальних автомобілів","Перевіряємо комплектацію, спеціальні матеріали, приховані пошкодження та вартість робіт. Для Total Loss аналізуємо ринкові аналоги."],["Евакуатор після ДТП","Повідомте місцезнаходження та стан автомобіля. Погодимо доступність евакуатора, вартість і доставку до нашого центру North Highlands."]]};
 const localizedSeoTitles = {
  "ru/classic-car-appraisals": "Оценка классических авто в Сакраменто",
  "ru/appraisal-clause": "Оценка по Appraisal Clause в Сакраменто",
  "ru/exotic-car-appraisals": "Оценка экзотических и премиальных авто в Сакраменто",
  "uk/classic-car-appraisals": "Оцінка класичних авто в Сакраменто",
  "uk/exotic-car-appraisals": "Оцінка екзотичних і преміальних авто в Сакраменто"
};
 const localizedUrls=[];
 for(const s of services){
  const variants=[['en','/'+s.slug+'/'],...locales.map(l=>[l.lang,'/'+l.lang+'/'+s.slug+'/'])];
  const hreflang=variants.concat([['x-default','/'+s.slug+'/']]).map(([lang,path])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+path+'">').join('');
  const englishPath=join('dist',s.slug,'index.html');
  await writeFile(englishPath,(await readFile(englishPath,'utf8')).replace('</head>',()=>hreflang+'</head>'));
  for(const l of locales){
   const i=l.services.findIndex(item=>item.slug===s.slug);
   const [heading,detail]=localizedDetails[l.lang][i];
   const extraLocalized = ({"collision-estimates":[["Что проверяем при оценке","Сравниваем повреждения с первоначальной сметой, проверяем детали, трудоемкость и необходимые операции. Фотографии не всегда показывают повреждения усилителей, креплений и внутренних элементов. При необходимости согласуем дополнительный осмотр.","Що перевіряємо під час оцінки","Порівнюємо пошкодження з початковим кошторисом, перевіряємо деталі, трудомісткість і необхідні операції. Фотографії не завжди показують пошкодження підсилювачів, кріплень і внутрішніх елементів. За потреби погоджуємо додатковий огляд."],["Можно ли заказать оценку без ремонта?","Да, предварительно согласуйте объем и стоимость независимой оценки. Разрешение на ремонт оформляется отдельно.","Чи можна замовити оцінку без ремонту?","Так, попередньо погодьте обсяг і вартість незалежної оцінки. Дозвіл на ремонт оформлюється окремо."]],"insurance-supplements":[["Когда нужен Supplement","Дополнительная смета может понадобиться, если после разборки выявлены скрытые повреждения или в первоначальном расчете отсутствуют необходимые операции. Каждое изменение следует обосновать документами.","Коли потрібен Supplement","Додатковий кошторис може знадобитися, якщо після розбирання виявлено приховані пошкодження або в початковому розрахунку відсутні необхідні операції. Кожну зміну слід обґрунтувати документами."],["Что отправить на проверку","Первоначальный эстимейт, фотографии, номер страхового дела и ответы страховой. Дополнительная смета не гарантирует выплату.","Що надіслати на перевірку","Початковий кошторис, фотографії, номер страхової справи та відповіді страхової. Додатковий кошторис не гарантує виплату."]],"total-loss":[["Как проверяем стоимость автомобиля","Сопоставляем комплектацию, пробег, состояние и аналоги из отчета страховой. Проверяем корректировки стоимости и документируем обоснованные расхождения. Остаток кредита сам по себе не определяет рыночную стоимость.","Як перевіряємо вартість автомобіля","Зіставляємо комплектацію, пробіг, стан і аналоги зі звіту страхової. Перевіряємо коригування вартості та документуємо обґрунтовані розбіжності. Залишок кредиту сам по собі не визначає ринкову вартість."],["Обращения из других штатов США","Отправьте отчет страховой, VIN, пробег и укажите штат. Возможность дистанционной оценки зависит от обстоятельств и применимых требований. Увеличение выплаты не гарантируется.","Звернення з інших штатів США","Надішліть звіт страхової, VIN, пробіг і зазначте штат. Можливість дистанційної оцінки залежить від обставин та застосовних вимог. Збільшення виплати не гарантується."]],"appraisal-clause":[["Как работает Appraisal Clause","Если полис предусматривает процедуру appraisal, она может помочь разрешить спор о размере покрываемого ущерба. Условия назначения оценщиков, сроки и расходы определяются полисом. Споры о покрытии требуют отдельного рассмотрения.","Як працює Appraisal Clause","Якщо поліс передбачає процедуру appraisal, вона може допомогти вирішити спір щодо розміру покритих збитків. Умови призначення оцінювачів, строки та витрати визначаються полісом. Спори щодо покриття потребують окремого розгляду."],["Независимая оценка в США","Принимаем обращения из разных штатов. Предоставьте положение полиса об appraisal, отчет страховой и переписку. Возможность выполнения конкретного задания подтверждается индивидуально с учетом требований штата.","Незалежна оцінка у США","Приймаємо звернення з різних штатів. Надайте положення поліса про appraisal, звіт страхової та листування. Можливість виконання конкретного завдання підтверджується індивідуально з урахуванням вимог штату."]],"diminished-value":[["Почему автомобиль может потерять стоимость","Даже после ремонта история ДТП может влиять на спрос. Оценка учитывает состояние, пробег, предыдущие повреждения и рыночные данные. Фиксированный процент не всегда отражает реальную потерю.","Чому автомобіль може втратити вартість","Навіть після ремонту історія ДТП може впливати на попит. Оцінка враховує стан, пробіг, попередні пошкодження та ринкові дані. Фіксований відсоток не завжди відображає реальну втрату."],["Какие документы нужны","Итоговый счет за ремонт, фотографии, история автомобиля и пробег. Возможность возмещения зависит от полиса, обстоятельств и применимых правил.","Які документи потрібні","Підсумковий рахунок за ремонт, фотографії, історія автомобіля та пробіг. Можливість відшкодування залежить від поліса, обставин і застосовних правил."]],"collision-repair":[["Планирование кузовного ремонта","Осмотр помогает определить необходимые работы, детали, измерения и диагностику. При выявлении скрытых повреждений согласовывается дополнительный объем работ.","Планування кузовного ремонту","Огляд допомагає визначити необхідні роботи, деталі, вимірювання та діагностику. У разі виявлення прихованих пошкоджень погоджується додатковий обсяг робіт."],["Сколько времени занимает ремонт","Срок зависит от повреждений, наличия деталей, технологии ремонта и согласований. Уточняем сроки после осмотра.","Скільки часу займає ремонт","Строк залежить від пошкоджень, наявності деталей, технології ремонту та погоджень. Уточнюємо строки після огляду."]]}[s.slug] || []).map(row=>'<section><h2>'+esc(row[l.lang==='ru'?0:2])+'</h2><p>'+esc(row[l.lang==='ru'?1:3])+'</p></section>').join('');
   const ru=l.lang==='ru', path='/'+l.lang+'/'+s.slug+'/', url=origin+path;
   const title=heading+(['appraisal-clause','total-loss'].includes(s.slug)?(ru?' в США':' у США'):(ru?' в Сакраменто':' у Сакраменто'));
   const description=l.services[i].body;
   const nav=variants.map(([lang,p])=>'<a hreflang="'+lang+'" href="'+p+'">'+lang.toUpperCase()+'</a>').join(' | ');
   const schema={'@context':'https://schema.org','@type':'Service',name:title,description,url,provider:{'@id':origin+'/#business',name:'Collision Experts LLC'},areaServed:{'@type':'City',name:'Sacramento, CA'}};
   const body='<header><a href="/'+l.lang+'/">Collision Experts</a><nav>'+nav+'</nav></header><main class="service-main"><div class="service-hero"><div class="service-kicker">COLLISION EXPERTS · SACRAMENTO</div><h1>'+esc(title)+'</h1><p>'+esc(l.services[i].body)+'</p><a class="cta" href="/'+l.lang+'/#payment">'+esc(l.contact)+'</a><a class="cta" href="tel:+19169997975">916-999-7975</a></div><section><h2>'+(ru?'Как мы можем помочь':'Як ми можемо допомогти')+'</h2><p>'+esc(detail)+'</p><p>'+esc(l.note)+'</p></section>'+extraLocalized+'<section class="service-contact"><h2>'+esc(l.contact)+'</h2><address>6315 Watt Ave #117, North Highlands, CA 95660</address><p><a href="tel:+19169997975">916-999-7975</a></p><a href="/'+l.lang+'/#payment">'+esc(l.contact)+'</a></section><nav><h2>'+esc(l.servicesHeading)+'</h2><ul>'+l.services.map((item,j)=>'<li><a href="/'+l.lang+'/'+item.slug+'/">'+esc(localizedDetails[l.lang][j][0])+'</a></li>').join('')+'</ul></nav></main><footer>Collision Experts LLC | BAR #313071 | <a href="https://search.dca.ca.gov/">DCA</a></footer>';
   const html='<!doctype html><html lang="'+l.lang+'"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(localizedSeoTitles[l.lang+'/'+s.slug] || title+' | Collision Experts')+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+url+'">'+hreflang+'<link rel="icon" href="/ce-logo.svg"><style>'+css+'</style><script type="application/ld+json">'+json(schema)+'</script></head><body>'+body+'</body></html>';
   await mkdir(join('dist',l.lang,s.slug),{recursive:true});
   await writeFile(join('dist',l.lang,s.slug,'index.html'),html);
   localizedUrls.push(url);
  }
 }
 await writeFile('dist/sitemap.xml',(await readFile('dist/sitemap.xml','utf8')).replace('</urlset>',()=>localizedUrls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'));
 for(const name of ['llms.txt','llms-full.txt'])await writeFile('dist/'+name,(await readFile('dist/'+name,'utf8'))+'\n## Localized service pages\n'+localizedUrls.map(url=>'- '+url).join('\n')+'\n');

 // Apply a common, script-free navigation shell to generated content pages.
 const shellCss = `
 .site-header{max-width:none;margin:0;padding:14px clamp(16px,4vw,64px);background:white;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;gap:16px;position:relative;z-index:10}
 .site-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#dc2626;font-weight:800;line-height:1.05;font-size:20px}.site-brand img{width:48px;height:48px;object-fit:contain}
 .site-nav{display:flex;align-items:center;gap:24px;flex-wrap:wrap}.site-nav details{position:relative}.site-nav summary{cursor:pointer;font-weight:600;list-style:none}.site-nav summary::after{content:" ▾"}.site-nav details ul{position:absolute;top:100%;left:0;min-width:240px;max-height:65vh;overflow:auto;display:block;background:white;padding:10px;list-style:none;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 8px 24px #0002;z-index:20}.site-nav li a{display:block;padding:8px;text-decoration:none;color:#151515}.site-nav li a:hover{background:#f3f4f6}
 .site-call{background:#2fb45a;color:white;text-decoration:none;border-radius:999px;padding:10px 18px;font-weight:600;white-space:nowrap}.site-footer{display:flex;flex-wrap:wrap;gap:12px 24px}.site-footer p{flex-basis:100%;font-size:14px}.site-footer a{text-decoration:none}
 main>section{border:1px solid #e5e7eb;box-shadow:0 4px 16px #00000006}main>nav[aria-label="Breadcrumb"]{font-size:14px;color:#555}main>h1{margin-bottom:16px}main>p{max-width:80ch}
 @media(max-width:760px){.site-header{gap:10px}.site-brand{font-size:16px}.site-brand img{width:40px;height:40px}.site-nav{order:3;width:100%;gap:16px;justify-content:space-between}.site-nav details ul{position:static;min-width:0;max-width:100%;box-shadow:none}.site-nav details[open]{width:100%}.site-call{padding:8px 12px;font-size:14px}}
 `
 const sharedFooters={}
 let privacyHeader=''
 for(const lang of ['en','ru','uk']){
  const markup=lang==='en'?home:renderHome('/'+lang+'/')
  const match=markup.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)
  if(!match)throw new Error('Missing shared React footer: '+lang)
  sharedFooters[lang]=match[0]
  if(lang==='en') privacyHeader=markup.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0] || ''
 }
 const serviceCss = `
 .service-main{max-width:1160px;padding:24px clamp(16px,4vw,48px) 56px;box-sizing:border-box}
 .service-main *{box-sizing:border-box}
 .service-main .service-hero{background:#fff;border:1px solid #e5e7eb;border-radius:24px;padding:clamp(24px,5vw,64px);margin:20px 0 28px;position:relative;overflow:hidden;border-top:4px solid #1c68ff}
 .service-kicker{font-size:12px;letter-spacing:.12em;font-weight:700;color:#1554c9}
 .service-hero h1{max-width:850px;margin:16px 0;font-size:clamp(2rem,4.5vw,3.4rem);overflow-wrap:anywhere}
 .service-hero p{max-width:72ch;font-size:clamp(16px,2vw,19px);color:#475569}
 .service-main .cta{border-radius:999px;margin:8px 8px 0 0;max-width:100%;white-space:normal}
 .service-hero .cta[href^="tel:"]{background:white;color:#1554c9;border:1px solid #1554c9}
 .service-main section{margin:20px 0;padding:clamp(20px,3vw,36px)}
 .service-main h2{margin-top:0;font-size:clamp(1.35rem,2.5vw,1.8rem)}
 .service-overview{display:grid;grid-template-columns:1fr 1fr;gap:28px}
 .service-overview>div+div{border-left:1px solid #e5e7eb;padding-left:28px}
 .service-process ol{list-style:none;counter-reset:steps;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px}
 .service-process li{counter-increment:steps;background:#f5f7fa;border-radius:14px;padding:20px}
 .service-process li:before{content:counter(steps,decimal-leading-zero);display:block;color:#1554c9;font-weight:700;font-size:1.4rem;margin-bottom:10px}
 .service-faq details{border-top:1px solid #e5e7eb;padding:16px 0}
 .service-faq summary{cursor:pointer;font-weight:600}
 .service-faq details p{color:#475569;margin-bottom:0}
 .service-main nav ul{grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
 @media(max-width:640px){.service-overview{grid-template-columns:1fr;gap:12px}.service-overview>div+div{border-left:0;border-top:1px solid #e5e7eb;padding:20px 0 0}.service-hero .cta{display:block;text-align:center;margin-right:0}}
 `
 const ruArticles=JSON.parse(await readFile('src/content/articles.ru.json','utf8'))
 const ruBase='/ru/resources/'
 const ruPages=[{slug:'',title:'Статьи о ДТП, оценке и ремонте автомобилей',description:'Практические руководства по ДТП, страховым выплатам, оценке ущерба и кузовному ремонту в Калифорнии.'},...ruArticles]
 const ruLinks=ruArticles.map(a=>'<li><a href="'+ruBase+a.slug+'/">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>').join('')
 const ruUrls=[]
 for(const a of ruPages){
  const path=ruBase+(a.slug?a.slug+'/':'')
  const url=origin+path
  const title=a.title+' | Collision Experts'
  const schema={'@context':'https://schema.org','@graph':[{'@type':a.slug?'Article':'CollectionPage',name:a.title,headline:a.title,description:a.description,url,inLanguage:'ru',publisher:{'@type':'Organization',name:'Collision Experts LLC',url:origin},...(a.slug?{author:{'@type':'Organization',name:'Collision Experts LLC',url:origin},mainEntityOfPage:url}:{})},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Главная',item:origin+'/ru/'},{'@type':'ListItem',position:2,name:'Статьи',item:origin+ruBase},...(a.slug?[{'@type':'ListItem',position:3,name:a.title,item:url}]:[])]}]}
  const summaries={
 'what-to-do-after-accident-california':'Обеспечьте безопасность, соберите доказательства, уведомите страховщика и подайте SR-1 в DMV, если этого требуют обстоятельства ДТП.',
 'insurance-underpayment-california':'Сравните полный страховой эстимейт с технической оценкой, документируйте скрытые повреждения и обоснуйте необходимые дополнительные операции.',
 'collision-repair-california':'Выбирайте мастерскую с учетом регистрации BAR, ремонтных процедур производителя, диагностики и документированного контроля качества.'
 }
 const minutes=a.slug?Math.max(1,Math.ceil(a.sections.map(x=>x.join(' ')).join(' ').split(/\s+/).length/180)):0
 const intro=a.slug?'<div class="guide-meta">Редакция Collision Experts · '+minutes+' мин. чтения</div><aside class="guide-summary"><strong>Кратко:</strong> '+esc(summaries[a.slug]||a.description)+'</aside>':''
 const questionTitle=heading=>heading.slice(5).trim().replace(/^./u,c=>c.toLocaleUpperCase('ru'))
  const entries=a.slug?a.sections.map(([heading,body],i)=>({heading,body,i,faq:heading.startsWith('FAQ: ')})):[]
  const regular=entries.filter(e=>!e.faq), questions=entries.filter(e=>e.faq)
  const paragraphs=body=>body.split(/\n\n/).map(p=>'<p>'+esc(p)+'</p>').join('')
  const content=a.slug?'<details class="article-toc"><summary>Содержание статьи</summary><ol>'+regular.map(({heading,i})=>'<li><a href="#part-'+i+'">'+esc(heading)+'</a></li>').join('')+(questions.length?'<li><a href="#faq">Часто задаваемые вопросы</a></li>':'')+'</ol></details><article class="guide-body">'+regular.map(({heading,body,i})=>'<section id="part-'+i+'"><h2>'+esc(heading)+'</h2>'+paragraphs(body)+'</section>').join('')+(questions.length?'<section id="faq"><h2>Часто задаваемые вопросы</h2>'+questions.map(({heading,body,i})=>'<details class="guide-faq" id="part-'+i+'"><summary>'+esc(questionTitle(heading))+'</summary>'+paragraphs(body)+'</details>').join('')+'</section>':'')+'</article><section><h2>Официальные источники</h2><ul>'+a.sources.map(([name,href])=>'<li><a href="'+esc(href)+'">'+esc(name)+'</a></li>').join('')+'</ul></section>':''
  const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(a.description)+'"><link rel="canonical" href="'+url+'"><link rel="icon" href="/ce-logo.svg"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(a.description)+'"><meta property="og:url" content="'+url+'"><script type="application/ld+json">'+json(schema)+'</script><style>'+css+' .ru-editorial{background:#fff}.ru-editorial main.guide-page{max-width:900px;width:100%;box-sizing:border-box;margin:0 auto;padding:48px 24px 64px;color:#171717}.guide-page h1{font-size:clamp(30px,4vw,40px);line-height:1.18;letter-spacing:-.025em;margin:24px 0 12px}.guide-page>p{font-size:18px;color:#555;line-height:1.55;margin:0 0 16px}.guide-meta{font-size:14px;color:#666;margin:16px 0 24px}.guide-summary{border:1px solid #dbe3ef;border-left:4px solid #1554c9;border-radius:10px;padding:18px 22px;background:#f5f8ff;font-size:17px;line-height:1.65;margin:24px 0}.guide-page .article-toc{border:1px solid #e1e5eb;border-radius:10px;padding:14px 18px;margin:24px 0;background:#fff}.article-toc summary,.guide-faq summary{cursor:pointer;font-weight:650}.article-toc li{margin:6px 0}.guide-page .guide-body{max-width:none;margin:32px 0}.guide-page .guide-body section{background:transparent;border:0;box-shadow:none;padding:0;margin:32px 0;border-radius:0;scroll-margin-top:100px}.guide-page h2{font-size:clamp(23px,3vw,28px);line-height:1.3;margin:0 0 14px}.guide-page .guide-body p{font-size:17px;margin:0 0 16px;line-height:1.75}.guide-page .guide-faq{border-bottom:1px solid #e1e5eb;padding:14px 0;scroll-margin-top:100px}.guide-faq p{padding-top:12px}.guide-page>section{padding:20px 0;border:0;border-top:1px solid #e1e5eb;box-shadow:none;border-radius:0;background:transparent;margin:28px 0}.guide-page a{overflow-wrap:anywhere}@media(max-width:600px){.ru-editorial main.guide-page{padding:24px 16px 40px}.guide-summary{padding:14px}.guide-page .guide-body p{font-size:16px}}</style></head><body class="ru-editorial"><header><a href="/ru/">Collision Experts</a></header><main class="'+(a.slug?'guide-page':'guide-index')+'"><nav aria-label="Навигация"><a href="/ru/">Главная</a> / <a href="'+ruBase+'">Статьи</a></nav><h1>'+esc(a.title)+'</h1><p>'+esc(a.description)+'</p>'+intro+content+'<section><h2>'+ (a.slug?'Другие статьи':'Все статьи')+'</h2><ul>'+ruLinks+'</ul><a href="/resources/">Articles in English</a></section><section><h2>Помощь после ДТП в Сакраменто</h2><p>Collision Experts LLC. Информация не является юридической консультацией или гарантией страховой выплаты.</p><a class="cta" href="/ru/estimate-review/">Отправить эстимейт</a> <a class="cta" href="tel:+19169997975">916-999-7975</a></section></main><footer>Collision Experts LLC</footer></body></html>'
  await mkdir(join('dist',path),{recursive:true})
  await writeFile(join('dist',path,'index.html'),html)
  ruUrls.push(url)
 }
 await writeFile('dist/sitemap.xml',(await readFile('dist/sitemap.xml','utf8')).replace('</urlset>',()=>ruUrls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'))
 for(const name of ['llms.txt','llms-full.txt'])await writeFile('dist/'+name,(await readFile('dist/'+name,'utf8'))+'\n## Русские статьи\n'+ruArticles.map(a=>'- '+a.title+': '+origin+ruBase+a.slug+'/').join('\n')+'\n')
 const ruHomeFile='dist/ru/index.html'
 const ruHome=await readFile(ruHomeFile,'utf8')
 await writeFile(ruHomeFile,ruHome.replace(/href="\/resources\/"|href='\/resources\/'/g,'href="/ru/resources/"'))
 const shellPages=[...ruUrls.map(url=>new URL(url).pathname.replace(/^\/|\/$/g,'')),...services.map(s=>s.slug), 'about-us','case-studies',...resourcePages.map(p=>p.path),...brandPages.map(p=>p.path),...cityPages.map(p=>p.path),...localizedUrls.map(url=>new URL(url).pathname.replace(/^\/|\/$/g,''))]
 for(const path of shellPages){
  const file=join('dist',path,'index.html')
  let page=await readFile(file,'utf8')
  const lang=path.startsWith('ru/')?'ru':path.startsWith('uk/')?'uk':'en'
  const prefix=lang==='en'?'':'/'+lang
  const tr=(en,ru,uk)=>lang==='ru'?ru:lang==='uk'?uk:en
  const home=prefix+'/'
  const group=(title,items)=>'<details><summary>'+esc(title)+'</summary><ul>'+items.map(([name,href])=>'<li><a href="'+esc(href)+'">'+esc(name)+'</a></li>').join('')+'</ul></details>'
  const serviceItems=services.filter(s=>primarySlugs.has(s.slug)).map(s=>[lang==='en'?s.title:localizedDetails[lang][locales.find(l=>l.lang===lang).services.findIndex(item=>item.slug===s.slug)][0],prefix+'/'+s.slug+'/'])
  serviceItems.push([tr('Auto Property Damage Claim Handling','Помощь с имущественным ущербом после ДТП','Допомога з майновими збитками після ДТП'),home+'#damage'])
  const resourceItems=[[tr('Articles & Guides','Статьи','Статті'),lang==='ru'?'/ru/resources/':'/resources/'],[tr('Case Studies','Наши кейсы','Наші кейси'),'/case-studies/'],[tr('Vehicle Brands','Марки автомобилей','Марки автомобілів'),'/vehicle-brands/'],['FAQ',home+'#faq']]
  const aboutItems=[[tr('About Us','О нас','Про нас'),'/about-us/'],[tr('Customer Reviews','Отзывы','Відгуки'),home+'#feedback'],[tr('Service Areas','Районы обслуживания','Райони обслуговування'),'/service-areas/'],[tr('Contact Us','Связаться с нами','Зв’язатися з нами'),home+'#payment']]
  const slug=path.split('/').pop()
  const isService=services.some(s=>s.slug===slug)
  const languageItems=[['English',''],['Русский','/ru'],['Українська','/uk']].map(([name,p])=>[name,p+'/'+(isService?slug+'/':'')])
  const header='<header class="site-header"><a class="site-brand" aria-label="Collision Experts" href="'+home+'"><img src="/ce-logo.svg" alt="Collision Experts"><span aria-hidden="true">COLLISION<br>EXPERTS</span></a><nav class="site-nav" aria-label="'+tr('Main navigation','Главное меню','Головне меню')+'">'+group(tr('Services','Услуги','Послуги'),serviceItems)+group(tr('Resources','Полезное','Корисне'),resourceItems)+group(tr('About Us','О нас','Про нас'),aboutItems)+group(lang==='uk'?'UA':lang.toUpperCase(),languageItems)+'</nav><a class="site-call" href="tel:+19169997975">'+tr('Call Us','Позвонить','Зателефонувати')+'</a></header>'
  const editorial=path==='resources'||path.startsWith('resources/')||path==='vehicle-brands'||path.startsWith('vehicle-brands/')||path==='case-studies'||path==='about-us'||path==='ru/resources'
  if(editorial){
   const editorialCss='body.editorial-page{background:#fff}body.editorial-page main{width:100%;max-width:900px;box-sizing:border-box;margin:0 auto;padding:48px 24px 64px;color:#171717}body.editorial-page main h1{font-size:clamp(30px,4vw,40px);line-height:1.18;letter-spacing:-.025em;margin:24px 0 12px}body.editorial-page main>p{font-size:18px;color:#555;line-height:1.55;margin:0 0 20px}body.editorial-page main section{background:transparent;border:0;box-shadow:none;padding:0;margin:28px 0;border-radius:0;scroll-margin-top:100px}body.editorial-page main h2{font-size:clamp(23px,3vw,28px);line-height:1.3;margin:0 0 14px}body.editorial-page main h3{font-size:20px;line-height:1.4;margin:20px 0 10px}body.editorial-page main section p,body.editorial-page main li{font-size:17px;line-height:1.75;margin:0 0 12px}body.editorial-page main a{overflow-wrap:anywhere}body.editorial-page main section+section{border-top:1px solid #e1e5eb;padding-top:24px}body.editorial-page main .editorial-meta{font-size:14px;color:#666;margin:16px 0 24px}body.editorial-page main .editorial-summary{border:1px solid #dbe3ef;border-left:4px solid #1554c9;border-radius:10px;padding:18px 22px;background:#f5f8ff;font-size:17px;line-height:1.65;margin:24px 0}body.editorial-page main .editorial-toc{border:1px solid #e1e5eb;border-radius:10px;padding:14px 18px;margin:24px 0}body.editorial-page main .editorial-toc summary{cursor:pointer;font-weight:650}@media(max-width:600px){body.editorial-page main{padding:24px 16px 40px}body.editorial-page main section p,body.editorial-page main li{font-size:16px}}'
   page=page.replace(/<body([^>]*)>/,(tag,attrs)=>/class="/.test(attrs)?tag.replace(/class="/,'class="editorial-page '):'<body'+attrs+' class="editorial-page">').replace('</head>',()=>'<style>'+editorialCss+'</style></head>')
   const resource=resourcePages.find(p=>p.path===path&&p.article)
   if(resource){
    const headings=[]
    page=page.replace(/<main>[\s\S]*?<\/main>/,main=>{
     let n=0
     main=main.replace(/<section><h2>([\s\S]*?)<\/h2>/g,(tag,heading)=>{const id='guide-section-'+(++n);headings.push([id,heading]);return '<section id="'+id+'"><h2>'+heading+'</h2>'})
     const minutes=Math.max(1,Math.ceil(resource.body.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length/180))
     const intro='<div class="editorial-meta">Collision Experts editorial team · '+minutes+' min read</div><aside class="editorial-summary"><strong>In brief:</strong> '+esc(resource.description)+'</aside><details class="editorial-toc"><summary>Contents</summary><ol>'+headings.map(([id,heading])=>'<li><a href="#'+id+'">'+heading+'</a></li>').join('')+'</ol></details>'
     return main.replace(/<\/h1><p>[\s\S]*?<\/p>/,tag=>tag+intro)
    })
   }
  }
  const footer=sharedFooters[lang]
  page=page.replace(/<header>[\s\S]*?<\/header>/,()=>header).replace(/<footer>[\s\S]*?<\/footer>/,()=>footer).replace(/<noscript>\s*<h1>[\s\S]*?<\/noscript>/g,'').replace('</head>',()=>'<style>'+shellCss+(isService?serviceCss:'')+'</style></head>')
  if(!page.includes(header)||!page.includes(footer))throw new Error('Missing common navigation: '+path)
  await writeFile(file,page)
 }
 const privacyFile='dist/privacy/index.html'
 const privacyPage=await readFile(privacyFile,'utf8')
 const privacySchema={'@context':'https://schema.org','@type':'WebPage','@id':origin+'/privacy/#page',url:origin+'/privacy/',name:'Privacy Policy',inLanguage:'en',publisher:{'@type':'Organization','@id':origin+'/#business',name:'Collision Experts LLC'}}
 await writeFile(privacyFile,privacyPage.replace('</head>',()=>'<script type="application/ld+json">'+json(privacySchema)+'</script></head>').replace('<div id="root">'+privacyBody+'</div>',()=>'<div id="root">'+privacyHeader+privacyBody+sharedFooters.en+'</div>'))


 const reviewUrls=await generateEstimateReview(origin,css)
 await writeFile('dist/sitemap.xml',(await readFile('dist/sitemap.xml','utf8')).replace('</urlset>',()=>reviewUrls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'))
 for(const name of ['llms.txt','llms-full.txt'])await writeFile('dist/'+name,(await readFile('dist/'+name,'utf8'))+'\n## Insurance estimate review\n'+reviewUrls.join('\n')+'\n')
 await writeFile('dist/favicon.svg',await readFile('dist/ce-logo.svg','utf8'))
 // Validate the final sitemap HTML, counting decoded characters rather than HTML entities.
 const finalSitemap = await readFile('dist/sitemap.xml','utf8')
 for (const [,url] of finalSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(url).pathname
  const file = join('dist',path.replace(/^\//,''),'index.html')
  let html = await readFile(file,'utf8')
  html = html.replace(/<link\b[^>]*\brel=["'](?:shortcut icon|icon|apple-touch-icon)["'][^>]*>/gi,'').replace('</head>',()=>'<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg"></head>')
  await writeFile(file,html)
  const tags = [...html.matchAll(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?>/gi)]
  if (tags.length !== 1) throw new Error('Expected one meta description: '+path)
  const decoded = tags[0][1].replace(/&(amp|lt|gt|quot|#39);/g,(_,entity)=>({'amp':'&','lt':'<','gt':'>','quot':'"','#39':"'"}[entity]))
  const length = [...decoded].length
  if (length < 25 || length > 160) throw new Error('Meta description length '+length+': '+path)
 }
