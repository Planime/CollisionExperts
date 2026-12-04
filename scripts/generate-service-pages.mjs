import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const origin = 'https://collisionexperts.us'
const services = JSON.parse(await readFile('src/content/services.json', 'utf8'))
const guidance = JSON.parse(await readFile('src/content/claim-guidance.json','utf8'))
const template = await readFile('dist/index.html', 'utf8')
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const json = value => JSON.stringify(value).replace(/</g, '\\u003c')
const links = services.map(s => '<li><a href="/'+s.slug+'/">'+esc(s.title)+'</a></li>').join('')
const css = `body{margin:0;background:#fafafa;color:#151515;font-family:Montserrat,Arial,sans-serif;line-height:1.7}header,main,footer{max-width:1080px;margin:auto;padding:24px}header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}header img{width:140px;height:auto}a{color:#1554c9}h1{font-size:clamp(2rem,5vw,3.6rem);line-height:1.15}h2{line-height:1.3}section{background:white;padding:clamp(20px,4vw,40px);border-radius:20px;margin:24px 0} .cta{display:inline-block;background:#1c68ff;color:white;padding:12px 22px;border-radius:12px;text-decoration:none;font-weight:600;margin:8px 12px 8px 0}a:focus-visible{outline:3px solid #151515;outline-offset:4px}footer{border-top:1px solid #ddd}nav ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;padding-left:22px}`
for (const s of services) {
 const url = origin+'/'+s.slug+'/'
 const title = s.title+' in Sacramento | Collision Experts'
 const description = s.title+' in Greater Sacramento, CA. Contact Collision Experts in North Highlands for an independent assessment or service consultation.'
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
 html=html.replace('</head>',()=>'<style>'+css+'</style><script type="application/ld+json">'+json(schema)+'</script><script type="application/ld+json">'+json(breadcrumb)+'</script></head>')
 const body='<header><a href="/"><img src="/logo.png" alt="Collision Experts"></a><a href="tel:+19169997975">916-999-7975</a></header><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+esc(s.title)+'</nav><h1>'+esc(s.title)+' in Sacramento</h1><p>'+esc(s.intro)+'</p><a class="cta" href="/#contact">Request a consultation</a><a class="cta" href="tel:+19169997975">Call Collision Experts</a><section><h2>How we can help</h2><p>'+esc(s.scope)+'</p><h2>What to prepare</h2><p>'+esc(s.prepare)+'</p><h2>Frequently asked question</h2><h3>'+esc(s.question)+'</h3><p>'+esc(s.answer)+'</p></section><section><h2>Serving the Sacramento area</h2><p>We speak English, Russian and Ukrainian.<br><span lang="ru">Говорим по-русски</span> · <span lang="uk">Розмовляємо українською</span></p><p>Collision Experts is located at 6315 Watt Ave #117, North Highlands, CA 95660. We welcome customers from Sacramento, Roseville, Citrus Heights, Rancho Cordova, Folsom, Elk Grove, Rocklin and Antelope. Contact us to discuss your vehicle and service needs.</p><p><a href="https://www.google.com/maps/search/?api=1&amp;query=6315+Watt+Ave+%23117+North+Highlands+CA+95660">Get directions to our North Highlands facility</a> | <a href="tel:+19169997975">916-999-7975</a></p><nav aria-label="Related services"><h2>Explore our services</h2><ul>'+links+'</ul></nav></section></main><footer><a href="/">Collision Experts</a> | <a href="/privacy/">Privacy policy</a></footer>'
 html=html.replace('<div id="root"></div>',()=>body)
 await mkdir(join('dist',s.slug),{recursive:true})
 await writeFile(join('dist',s.slug,'index.html'),html)
}
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['/', '/privacy/',...services.map(s=>'/'+s.slug+'/')].map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>\n'
await writeFile('dist/sitemap.xml',sitemap)
console.log('Generated '+services.length+' static service pages and sitemap.')

 // Deliver meaningful HTML before React starts. React replaces this initial
 // content on mount; the same HTML is served to visitors and crawlers.
 const guidanceHtml = '<section><h2>Vehicle insurance claim questions</h2>'+guidance.faq.map(item=>'<details><summary>'+esc(item.q)+'</summary><p>'+esc(item.a)+'</p></details>').join('')+'</section><section><h2>Case study: '+esc(guidance.story.title)+'</h2><p>'+esc(guidance.story.body)+'</p><p><a href="/total-loss/">Total loss valuations</a> | <a href="/appraisal-clause/">Appraisal clause services</a></p></section>'
 const home = '<main style="max-width:1080px;margin:auto;padding:32px;font-family:Arial,sans-serif"><h1>Collision Experts - Auto Damage Estimates in Sacramento</h1><p>Independent vehicle damage estimates, insurance supplements, diminished value assessments, total loss valuations, appraisal clause services and collision repair.</p><h2>Our services</h2><ul>'+links+'</ul><h2>Serving Greater Sacramento</h2><p>We welcome customers from Sacramento, North Highlands, Roseville, Citrus Heights, Rancho Cordova, Folsom, Elk Grove, Rocklin and Antelope.</p>'+guidanceHtml+'<h2 id="contact">Contact Collision Experts</h2><p>We speak English, Russian and Ukrainian.<br><span lang="ru">Говорим по-русски</span> · <span lang="uk">Розмовляємо українською</span></p><address>6315 Watt Ave #117, North Highlands, CA 95660</address><p><a href="tel:+19169997975">916-999-7975</a> | <a href="mailto:collisionexperts.claims@gmail.com">Email us</a></p><a href="/privacy/">Privacy policy</a></main>'
 const root = '<div id="root"></div>'
 if (!template.includes(root)) throw new Error('Missing React root in built HTML')
 const homepage = template.replace(root,()=>'<div id="root">'+home+'</div>').replace(/<noscript>\s*<h1>[\s\S]*?<\/noscript>/g,'')
 await writeFile('dist/index.html',homepage)
 const overview = '# Collision Experts\n\n> Independent vehicle damage estimates and collision repair in Greater Sacramento, California.\n\n6315 Watt Ave #117, North Highlands, CA 95660. Phone: 916-999-7975. Email: collisionexperts.claims@gmail.com. Customer service in English, Russian and Ukrainian.\n\n## Services\n\n'+services.map(s=>'- ['+s.title+']('+origin+'/'+s.slug+'/): '+s.intro).join('\n')+'\n\n- [Homepage]('+origin+'/)\n'
 await writeFile('dist/llms.txt',overview)
 await writeFile('dist/llms-full.txt',overview+'\n## Service details\n'+services.map(s=>'\n### '+s.title+'\n'+s.scope+'\n'+s.prepare+'\n'+s.question+'\n'+s.answer).join('\n')+'\n## Claim questions\n'+guidance.faq.map(item=>'\n### '+item.q+'\n'+item.a).join('\n')+'\n## Case study\n'+guidance.story.body+'\n')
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
 for (const path of ['index.html','privacy/index.html',...services.map(s=>s.slug+'/index.html')]) {
 const page=await readFile(join('dist',path),'utf8')
 if (!/<h1[\s>]/.test(page)||!/<link rel="canonical"/.test(page)) throw new Error('Missing crawler content: '+path)
 }
