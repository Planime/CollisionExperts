import { mustangCaseEvidence, mustangCover } from './mustang-case-evidence.mjs'
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {esBrandDetails,esBrandGuides} from './spanish-brand-content.mjs';
import {aboutSections,cityDetails,privacySections,termsSections} from './spanish-page-content.mjs';
import {esArticles} from './spanish-articles.mjs';
import {spanishServices} from './spanish-services.mjs';
import {spanishTitles} from './generate-spanish-services.mjs';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const file=p=>'dist/'+p.replace(/^\/|\/$/g,'')+'/index.html';
const links=items=>'<ul>'+items.map(([p,t,d])=>'<li><a href="'+esc(p)+'">'+esc(t)+'</a>'+(d?': '+esc(d):'')+'</li>').join('')+'</ul>';
const sections=(rows,prefix='topic-',number=false)=>rows.map(([t,d],i)=>'<section id="'+prefix+(i+1)+'"><h2>'+(number?(i+1)+'. ':'')+esc(t)+'</h2>'+d.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('')+'</section>').join('');
const toc=(rows,prefix='topic-',number=false)=>'<section><nav aria-label="Contenido"><h2>Contenido</h2><ol>'+rows.map(([t],i)=>'<li><a href="#'+prefix+(i+1)+'">'+(number?(i+1)+'. ':'')+esc(t)+'</a></li>').join('')+'</ol></nav></section>';
const variantsFor=p=>[['en',p],['ru','/ru'+p],['uk','/uk'+p],['es-US','/es'+p]];
const alt=(origin,v)=>[...v,['x-default',v[0][1]]].map(([l,p])=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+p+'">').join('');
const names={'en':'English','ru':'Русский','uk':'Українська','es-US':'Español (US)'};
const langLinks=v=>v.map(([l,p])=>'<a href="'+p+'" hreflang="'+l+'" lang="'+l+'">'+names[l]+'</a>');
const menu=(v,l)=>'<details><summary>'+({'en':'EN','ru':'RU','uk':'UA','es-US':'Español (US)'}[l])+'</summary><ul>'+langLinks(v).map(a=>'<li>'+a+'</li>').join('')+'</ul></details>';
function switchMenu(html,v,l){
 const pattern=/<details><summary>(?:EN|RU|UA|Español \(US\))<\/summary><ul>[\s\S]*?<\/ul><\/details>/;
 if(pattern.test(html)) return html.replace(pattern,()=>menu(v,l));
 const nav='<nav aria-label="Languages">'+langLinks(v).join(' | ')+'</nav>';
 if(html.includes('<nav aria-label="Languages">'))return html.replace(/<nav aria-label="Languages">[\s\S]*?<\/nav>/,()=>nav);
 return html.replace(/<main(?:\s[^>]*)?>|<h1\b[^>]*>/,m=>m.startsWith('<main')?m+nav:nav+m);
}
export async function linkSpanishAlternates(origin,v){
 for(const [l,p] of v.slice(0,3)){
  let html=await readFile(file(p),'utf8');
  html=html.replace(/<link\s+[^>]*rel="alternate"[^>]*hreflang="(?:en|ru|uk|es-US|x-default)"[^>]*>/g,'').replace('</head>',()=>alt(origin,v)+'</head>');
  await writeFile(file(p),switchMenu(html,v,l));
 }
}
export async function generateSpanishEditorial(origin,{brands,cities,articles,resourceVariants,toyotaPath}){
 const sample=await readFile(file('/es/collision-estimates/'),'utf8');
 const header=sample.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0];
 const footer=sample.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
 if(!header||!footer)throw Error('missing Spanish navigation');
 const styles=[...sample.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/g)].map(x=>x[0]).join('');
 const extra='<style>.es-main a{overflow-wrap:anywhere}.es-main .es-card{display:flex;flex-direction:column;gap:8px;text-decoration:none;border:1px solid #dfe5ed;border-radius:12px;background:white;padding:18px;color:#17243a}.es-card:hover{border-color:#1554c9}.es-card strong{font-size:20px}.es-card img{width:100%;height:auto;border-radius:8px}.es-main li{line-height:1.6;margin:6px 0}.es-main .legal-note{font-size:14px}.es-main input,.es-main select{font:inherit;padding:10px;border:1px solid #aaa;border-radius:8px;max-width:100%}.es-card[hidden],#brand-controls[hidden]{display:none!important}</style>';
 const titles=new Map();
 const serviceLinks=slugs=>links(slugs.map(s=>['/es/'+s+'/',spanishServices[s].name]));
 const cta='<section><h2>Solicite una revisión independiente</h2><p>Comparta fotos y documentos para confirmar alcance y honorarios.</p><div class="es-actions"><a class="es-button es-primary" href="/es/estimate-review/">Solicitar revisión</a><a class="es-button es-secondary" href="tel:+19169997975">Llamar al 916-999-7975</a></div></section>';
 const page=async(p,t,d,body,{parent,type='WebPage',faq,contact=true}={})=>{
  const v=resourceVariants.has(p.slice(1,-1))?[...resourceVariants.get(p.slice(1,-1)),['es-US','/es'+p]]:variantsFor(p);
  const path='/es'+p,url=origin+path;const crumbs=[['/es/','Inicio'],...(parent?[parent]:[])];
  const graph=[{'@type':type,'@id':url+'#page',url,name:t,description:d,inLanguage:'es-US',publisher:{'@id':origin+'/#business'}},{'@type':'BreadcrumbList',itemListElement:[...crumbs,[path,t]].map(([p,name],i)=>({'@type':'ListItem',position:i+1,name,item:origin+p}))}];
  if(faq)graph.push({'@type':'FAQPage',inLanguage:'es-US',mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  let desc=d.length<=160?d:d.slice(0,157).replace(/\s+\S*$/,'')+'…';
  const html='<!doctype html><html lang="es-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t)+' | Collision Experts</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+url+'">'+alt(origin,v)+'<meta property="og:locale" content="es_US"><meta property="og:title" content="'+esc(t)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+url+'"><meta property="og:type" content="website">'+styles+extra+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')+'</script></head><body>'+switchMenu(header,v,'es-US')+'<main class="es-main"><nav class="es-crumb" aria-label="Ruta de navegación">'+crumbs.map(([p,n])=>'<a href="'+p+'">'+esc(n)+'</a>').join(' / ')+' / '+esc(t)+'</nav><h1>'+esc(t)+'</h1><p>'+esc(d)+'</p>'+body+(contact?cta:'')+'</main>'+footer.replace(/<nav aria-label="Idiomas">[\s\S]*?<\/nav>/,()=>'<nav aria-label="Idiomas">'+langLinks(v).join('')+'</nav>')+'</body></html>';
  await mkdir('dist'+path,{recursive:true});await writeFile(file(path),html);titles.set(path,t);
  if(p!='/sitemap/')await linkSpanishAlternates(origin,v);
 };
 const grid=items=>'<div class="es-grid">'+items.map(([p,t,d,img])=>'<a class="es-card" href="'+p+'">'+(img?'<img src="'+img+'" alt="'+(img===mustangCover?'Ford Mustang 2011, foto real':'Toyota Sequoia')+'" loading="lazy" width="'+(img===mustangCover?1000:1248)+'" height="'+(img===mustangCover?563:1248)+'">':'')+'<strong>'+esc(t)+'</strong><span>'+esc(d)+'</span></a>').join('')+'</div>';
 const brandParent=['/es/vehicle-brands/','Marcas de vehículos'];
 const brandTitle=b=>'Estimado y tasación de '+b.name+' después de un accidente';
 const category=b=>b.slug==='tesla'?'Eléctricos':['ford','chevrolet','gmc','ram','jeep','cadillac','buick','chrysler','dodge','lincoln'].includes(b.slug)?'Estadounidenses':['hyundai','kia'].includes(b.slug)?'Coreanos':['bmw','mercedes-benz','porsche','audi','volkswagen','volvo'].includes(b.slug)?'Europeos':'Japoneses';
 await page('/vehicle-brands/','Marcas de vehículos','Estimados de daños y valoración de vehículos de diferentes marcas en Sacramento.','<section><h2>Seleccione una marca</h2><div id="brand-controls" hidden><label for="brand-search">Buscar marca o modelo </label><input id="brand-search" type="search" placeholder="Toyota"><label for="brand-category"> Categoría </label><select id="brand-category"><option value="">Todas</option>'+['Estadounidenses','Japoneses','Europeos','Coreanos','Eléctricos'].map(c=>'<option>'+c+'</option>').join('')+'</select><p id="brand-count" role="status"></p></div><div class="es-grid">'+[...brands].sort((a,b)=>a.name.localeCompare(b.name)).map(b=>'<a class="es-card" data-category="'+category(b)+'" href="/es/vehicle-brands/'+b.slug+'/"><strong>'+esc(b.name)+'</strong><span>'+esc(esBrandDetails[b.slug][0])+'</span></a>').join('')+'</div></section><script>(function(){const q=document.getElementById("brand-search"),c=document.getElementById("brand-category"),cards=Array.from(document.querySelectorAll(".es-card"));function filter(){let n=0;for(const a of cards){const show=(!c.value||a.dataset.category===c.value)&&a.textContent.toLowerCase().includes(q.value.trim().toLowerCase());a.hidden=!show;if(show)n++}document.getElementById("brand-count").textContent="Resultados: "+n}document.getElementById("brand-controls").hidden=false;q.addEventListener("input",filter);c.addEventListener("change",filter);filter()})()</script>',{type:'CollectionPage'});
 for(const b of brands){
  const [models,inspection,valuation]=esBrandDetails[b.slug],g=esBrandGuides[b.slug];
  if(b.sections&&(!g||g.sections.length!==b.sections.length||g.faq.length!==b.faq.length))throw Error('Incomplete Spanish brand '+b.slug);
  const detail=g?toc(g.sections,'brand-topic-')+sections(g.sections,'brand-topic-')+'<section><h2>Preguntas frecuentes</h2>'+g.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</section>':'';
  await page('/vehicle-brands/'+b.slug+'/',brandTitle(b),'Estimado independiente de daños de '+b.name+' y revisión de su valor de mercado en el área de Sacramento.',detail+sections([['Inspección del vehículo',inspection],['Ejemplos de modelos',models+'. Proporcione VIN y datos de daños para acordar el servicio.'],['Pérdida total y pérdida de valor',valuation+' La elegibilidad y resultados dependen de las circunstancias.']])+'<section><h2>Servicios relacionados</h2>'+serviceLinks(['collision-estimates','vehicle-inspections','total-loss','diminished-value','appraisal-clause'])+'</section>',{parent:brandParent,faq:g?.faq});
 }
 const cityParent=['/es/service-areas/','Áreas de servicio'];
 await page('/service-areas/','Áreas de servicio en Sacramento y la Bahía','Atendemos Greater Sacramento desde North Highlands y recibimos consultas de la Bahía para revisión documental y tasación independiente cuando corresponda.','<section><h2>Ciudades y áreas que atendemos</h2>'+links(cities.map(c=>['/es/service-areas/'+c.slug+'/',c.name]))+'<p>6315 Watt Ave #117, North Highlands, CA 95660.</p></section>',{type:'CollectionPage'});
 for(const c of cities){const [name,intro,prep]=cityDetails[c.slug];await page('/service-areas/'+c.slug+'/',c.remoteReview?'Tasación independiente de autos y pérdida total - '+name:'Estimado de daños de auto en '+name,c.remoteReview?'Tasación y revisión de pérdida total para '+name+'. Revisión remota por acuerdo; taller en North Highlands.':'Evaluación independiente, suplementos y revisión de valor para clientes de '+name+' en nuestro taller de North Highlands.',sections([['Asistencia después de un accidente',intro],['Qué preparar',prep]])+(['san-francisco','san-jose','bay-area'].includes(c.slug)?'<section id="vehicle-transport"><h2>¿No puede traer su vehículo a nuestro taller?</h2><p>Si su vehículo resultó dañado en un accidente y no puede traerlo, Collision Experts puede coordinar el traslado en grúa a nuestro taller en North Highlands, incluso desde fuera del área de Sacramento.</p><p><strong>En algunos casos, el servicio de grúa puede estar disponible sin costo para usted.</strong> Llámenos primero para confirmar disponibilidad, requisitos y posibles cargos antes de coordinar el traslado.</p><div class="es-actions"><a class="es-button es-primary" href="tel:+19169997975">Llamar al 916-999-7975</a></div></section>':'')+'<section><h2>Servicios relacionados</h2>'+serviceLinks(c.related)+'<p>La cobertura y los resultados dependen de las circunstancias.</p></section><p>Dirección: 6315 Watt Ave #117, North Highlands, CA 95660.</p>',{parent:cityParent});}
 await page('/about-us/','Acerca de Collision Experts','Estimados independientes, valoración y reparación de carrocería en North Highlands. Collision Experts LLC está registrada en California BAR.',sections(aboutSections)+'<p><a href="https://search.dca.ca.gov/">Verificar registro California BAR</a> | <a href="/es/service-areas/">Áreas de servicio</a> | <a href="/es/case-studies/">Casos reales</a></p>',{type:'AboutPage'});
 const caseParent=['/es/case-studies/','Casos reales'];
 const a='/case-studies/total-loss-valuation-review/',b='/case-studies/hidden-damage-total-loss/',t='/'+toyotaPath+'/';
 const cases=[['/es'+t,'Toyota Sequoia 2016: aumento de $5,201.02','De $25,798.98 a $31,000 mediante la cláusula de tasación.','/Toyota%20Sequoia%20Appraisal%20Success%20Story-2.png'],['/es'+a,'Revisión de pérdida total: +$2,740.71','Valoración acordada por Appraisal Clause: de $9,047 a $11,787.71.',mustangCover],['/es'+b,'Daños ocultos: del estimado inicial a pérdida total','Desmontaje reveló daños graves tras estimado de poco más de $1,000.']];
 await page('/case-studies/','Casos reales de Collision Experts','Ejemplos de estimados, inspecciones y disputas de valoración. No garantizan resultados futuros.','<section><h2>Casos de clientes</h2>'+grid(cases)+'</section>',{type:'CollectionPage'});
 const caseNote='<p>Los resultados de casos anteriores no garantizan resultados futuros. Las cifras son valores acordados, no necesariamente pagos netos.</p><section><h2>Servicios relacionados</h2>'+serviceLinks(['total-loss','collision-estimates','appraisal-clause'])+'</section><p><a href="/es/case-studies/">Todos los casos</a></p>';
 await page(t,cases[0][1],cases[0][2],'<section><img src="'+cases[0][3]+'" alt="Toyota Sequoia 2016" width="1248" height="1248" style="max-width:100%;height:auto"><h2>La valoración inicial</h2><p>Progressive valoró el Toyota Sequoia Platinum 4WD 2016 en $25,798.98. Revisamos equipamiento, comparables y evidencia de mercado mediante la cláusula de tasación.</p><h2>El resultado</h2><p>Valor acordado: $31,000, aumento de $5,201.02 (aproximadamente 20.2%).</p></section>'+caseNote,{parent:caseParent,type:'Article'});
 await page(a,cases[1][1],cases[1][2],sections([['Valoración inicial','El seguro valoró el auto en $9,047.'],['Revisión mediante cláusula de tasación','Analizamos información de mercado y vehículos comparables.'],['Resultado acordado','Valor final $11,787.71, $2,740.71 más.']])+mustangCaseEvidence('es')+caseNote,{parent:caseParent,type:'Article'});
 await page(b,cases[2][1],cases[2][2],sections([['Estimado inicial','Varios talleres rechazaron el vehículo. El seguro estimó daños en poco más de $1,000. A petición del cliente coordinamos traslado sin costo.'],['Inspección detallada','El desmontaje descubrió daños de motor, transmisión, subchasis, soporte de radiador y otras zonas. Documentamos con fotos, mediciones y estimado.'],['Resultado','El seguro declaró pérdida total y coordinamos entrega del auto. Modelo y monto final no se divulgan.']])+caseNote,{parent:caseParent,type:'Article'});
 const resourceParent=['/es/resources/','Artículos y guías'];
 await page('/resources/','Artículos y guías de seguros y reparación','Información en español sobre accidentes, estimados, seguros, grúas y pérdida total.','<section><h2>Guías para propietarios de vehículos</h2>'+grid(articles.map(a=>['/es/resources/'+a.slug+'/',esArticles[a.slug][0],esArticles[a.slug][1]]))+'</section>',{type:'CollectionPage'});
 for(const a of articles){
  const [title,description,rows]=esArticles[a.slug];if(rows.length!==a.sections.length)throw Error('Incomplete Spanish article '+a.slug);
  const sourceList=a.sources?.length?'<section><h2>Fuentes y recursos oficiales</h2>'+links(a.sources.map(([s,url])=>[url,{'Verify registration':'Verificar registro','California Department of Insurance':'Departamento de Seguros de California','California Bureau of Automotive Repair':'Oficina de Reparación Automotriz de California'}[s]||s]))+'</section>':a.source?'<p>Fuente: <a href="'+esc(a.source)+'">'+esc(a.source)+'</a></p>':'';
  await page('/resources/'+a.slug+'/',title,description,toc(rows,'guide-section-')+sections(rows,'guide-section-')+sourceList+'<section><h2>Servicios relacionados</h2>'+serviceLinks(a.related)+'</section><p><a href="/es/resources/">Todas las guías</a></p>',{parent:resourceParent,type:'Article'});
 }
 const legal=rows=>'<p>Fecha de revisión: 13 de diciembre de 2026.</p><p class="legal-note">Traducción para facilitar la lectura. <a href="'+(rows===privacySections?'/privacy/':'/terms/')+'" lang="en">Original en inglés</a>.</p>'+toc(rows,'section-',true)+sections(rows,'section-',true);
 await page('/privacy/','Política de privacidad','Cómo Collision Experts procesa datos personales, documentos del seguro y consultas de privacidad.',legal(privacySections)+'<p><a href="/es/terms/">Términos y condiciones</a> | <a href="mailto:claims@collisionexperts.us">Contáctenos</a></p><p>Protegido por reCAPTCHA; se aplican la <a href="https://policies.google.com/privacy">política de privacidad</a> y los <a href="https://policies.google.com/terms">términos de Google</a>.</p>',{contact:false});
 await page('/terms/','Términos y condiciones','Condiciones del sitio, alcance de servicios, tasaciones y obligaciones de los clientes.',legal(termsSections)+'<p><a href="/es/privacy/">Política de privacidad</a> | <a href="mailto:claims@collisionexperts.us">Contáctenos</a></p>',{contact:false});
 const sitemap=await readFile('dist/sitemap.xml','utf8');
 const existing=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname).filter(p=>p.startsWith('/es/'));
 const all=new Map([...spanishTitles,...titles,['/es/sitemap/','Mapa del sitio']]); 
 for(const p of existing)if(!all.has(p))throw Error('Missing Spanish directory label '+p);
 const groups=new Map();
 for(const [p,title] of all){const g=p.startsWith('/es/vehicle-brands/')?'Marcas de vehículos':p.startsWith('/es/service-areas/')?'Áreas de servicio':p.startsWith('/es/resources/')?'Artículos y guías':p.startsWith('/es/case-studies/')?'Casos reales':spanishServices[p.split('/')[2]]?'Servicios':'Empresa y otras páginas';if(!groups.has(g))groups.set(g,[]);groups.get(g).push([p,title]);}
 await page('/sitemap/','Mapa del sitio','Todas las páginas en español de Collision Experts.','<div class="es-grid">'+Array.from(groups,([g,items])=>'<section><h2>'+g+'</h2>'+links(items)+'</section>').join('')+'</div><p><a href="/sitemap/">Mapa en todos los idiomas</a> | <a href="/sitemap.xml">XML sitemap</a></p>',{type:'CollectionPage',contact:false});
 // Validate the complete path inventory rather than freezing the number of cities.
 const expectedEditorialPaths=['/vehicle-brands/',...brands.map(b=>'/vehicle-brands/'+b.slug+'/'),'/service-areas/',...cities.map(c=>'/service-areas/'+c.slug+'/'),'/about-us/','/case-studies/',t,a,b,'/resources/',...articles.map(article=>'/resources/'+article.slug+'/'),'/privacy/','/terms/','/sitemap/'].map(p=>'/es'+p);
 const expectedEditorial=new Set(expectedEditorialPaths);
 const expectedAll=new Set([...spanishTitles.keys(),...expectedEditorial]);
 if(expectedEditorial.size!==expectedEditorialPaths.length||titles.size!==expectedEditorial.size||[...expectedEditorial].some(p=>!titles.has(p))||all.size!==expectedAll.size||[...expectedAll].some(p=>!all.has(p)))throw Error('Unexpected Spanish coverage '+titles.size+'/'+all.size);
 await writeFile('dist/sitemap.xml',sitemap.replace('</urlset>',()=>Array.from(titles.keys(),p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>'));
 for(const name of ['llms.txt','llms-full.txt'])await writeFile('dist/'+name,(await readFile('dist/'+name,'utf8'))+'\n## Páginas en español (Estados Unidos)\n'+Array.from(titles,([p,t])=>'- ['+t+']('+origin+p+')').join('\n')+'\n');
 return titles;
}
