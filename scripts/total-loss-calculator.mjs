// A comparison of user-entered vehicle values, never an independent valuation or payout estimate.
export const calculatorStorageKey='ce-total-loss-comparison-v1'
export const calculatorCopy={
 en:{title:'Compare your total loss offer',intro:'Enter the insurer’s base vehicle value and your own estimate of its pre-loss market value.',insurer:'Insurer’s base vehicle value (USD)',market:'Your estimated market value (USD)',help:'Compare vehicle values before taxes, deductibles, salvage retention or fees.',placeholder:'Enter both values to see the difference.',invalid:'Enter two positive amounts in USD, up to $10 million each, with no more than two decimal places.',difference:'Difference between entered values',positive:'Your estimated value is higher than the insurer’s base value.',equal:'The two entered values are the same.',negative:'Your estimated value is lower than the insurer’s base value.',disclaimer:'This calculator compares the amounts you enter. It does not determine actual cash value, coverage or a settlement amount. A higher payment is not guaranteed.',button:'Request a review of these values',summary:'Calculator comparison (customer-entered, not independently verified)',ready:'Your calculator values are included in the additional information below. Review or edit them before submitting.',unavailable:'Your calculator values could not be carried over. Please enter both values in the additional information below.'},
 ru:{title:'Сравните предложение страховой Total Loss',intro:'Введите базовую стоимость автомобиля по оценке страховой и вашу предполагаемую рыночную стоимость до ДТП.',insurer:'Базовая стоимость по оценке страховой (USD)',market:'Предполагаемая вами рыночная стоимость (USD)',help:'Сравнивайте стоимость автомобиля без учета налогов, франшизы, удержания остатков и сборов.',placeholder:'Введите обе суммы, чтобы увидеть разницу.',invalid:'Введите две положительные суммы в долларах США, до $10 млн каждая, не более двух знаков после запятой.',difference:'Разница между введенными суммами',positive:'Ваша предполагаемая стоимость выше базовой оценки страховой.',equal:'Введенные суммы совпадают.',negative:'Ваша предполагаемая стоимость ниже базовой оценки страховой.',disclaimer:'Калькулятор сравнивает введенные вами суммы. Он не определяет фактическую рыночную стоимость, страховое покрытие или размер выплаты. Увеличение выплаты не гарантируется.',button:'Запросить проверку этих сумм',summary:'Сравнение калькулятора (суммы указаны клиентом, независимая проверка не проводилась)',ready:'Суммы из калькулятора внесены в дополнительную информацию ниже. Проверьте или измените их перед отправкой.',unavailable:'Не удалось перенести суммы из калькулятора. Укажите обе суммы в дополнительной информации ниже.'},
 uk:{title:'Порівняйте пропозицію страхової щодо Total Loss',intro:'Введіть базову вартість автомобіля за оцінкою страхової та вашу очікувану ринкову вартість до ДТП.',insurer:'Базова вартість за оцінкою страхової (USD)',market:'Оцінена вами ринкова вартість (USD)',help:'Порівнюйте вартість автомобіля без урахування податків, франшизи, утримання залишків і зборів.',placeholder:'Введіть обидві суми, щоб побачити різницю.',invalid:'Введіть дві додатні суми в доларах США, до $10 млн кожна, не більше двох знаків після коми.',difference:'Різниця між введеними сумами',positive:'Ваша очікувана вартість вища за базову оцінку страхової.',equal:'Введені суми збігаються.',negative:'Ваша очікувана вартість нижча за базову оцінку страхової.',disclaimer:'Калькулятор порівнює введені вами суми. Він не визначає фактичну ринкову вартість, страхове покриття або розмір виплати. Збільшення виплати не гарантується.',button:'Запросити перевірку цих сум',summary:'Порівняння калькулятора (суми вказані клієнтом, незалежна перевірка не проводилася)',ready:'Суми з калькулятора внесено в додаткову інформацію нижче. Перевірте або змініть їх перед надсиланням.',unavailable:'Не вдалося перенести суми з калькулятора. Вкажіть обидві суми в додатковій інформації нижче.'},
 es:{title:'Compare su oferta de pérdida total',intro:'Ingrese el valor base del vehículo según la aseguradora y su propia estimación del valor de mercado antes del accidente.',insurer:'Valor base de la aseguradora (USD)',market:'Valor de mercado que usted estima (USD)',help:'Compare los valores del vehículo antes de impuestos, deducible, retención de salvamento o cargos.',placeholder:'Ingrese ambos valores para ver la diferencia.',invalid:'Ingrese dos cantidades positivas en dólares estadounidenses, hasta $10 millones cada una, con un máximo de dos decimales.',difference:'Diferencia entre los valores ingresados',positive:'Su valor estimado es superior al valor base de la aseguradora.',equal:'Los dos valores ingresados son iguales.',negative:'Su valor estimado es inferior al valor base de la aseguradora.',disclaimer:'Esta calculadora compara las cantidades que usted ingresa. No determina el valor real en efectivo, la cobertura ni el monto de la indemnización. No se garantiza un pago mayor.',button:'Solicitar revisión de estos valores',summary:'Comparación de la calculadora (valores ingresados por el cliente, sin verificación independiente)',ready:'Los valores de la calculadora se incluyeron en la información adicional. Revise o edite los datos antes de enviarlos.',unavailable:'No se pudieron transferir los valores de la calculadora. Ingrese ambos valores en la información adicional.'}
}

// Parse USD in cents; accept US grouping, European decimal notation, and correctly grouped spaces.
// Reject exponent notation, signs, ambiguous decimals, malformed groups, and unreasonable values.
export function parseCalculatorAmount(raw){
 let value=String(raw??'').trim()
 if(!value)return null
 value=value.replace(/^\$\s*|\s*\$$/g,'').trim()
 if(/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d{1,2})?$/.test(value))value=value.replace(/[ \u00a0\u202f]/g,'')
 if(/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(value))value=value.replace(/,/g,'')
 else if(/^\d{1,3}(?:\.\d{3})+,\d{1,2}$/.test(value))value=value.replace(/\./g,'').replace(',','.')
 else if(/^\d+,\d{1,2}$/.test(value))value=value.replace(',','.')
 if(!/^\d+(?:\.\d{1,2})?$/.test(value))return null
 const [whole,fraction='']=value.split('.')
 const cents=Number(whole)*100+Number(fraction.padEnd(2,'0'))
 return Number.isSafeInteger(cents)&&cents>0&&cents<=1000000000?cents:null
}
export function compareCalculatorValues(insurer,market){
 const a=parseCalculatorAmount(insurer),b=parseCalculatorAmount(market)
 if(a===null||b===null)return null
 return {insurerCents:a,marketCents:b,differenceCents:b-a,percent:(b-a)/a*100}
}
export function validateCalculatorTransfer(raw,now=Date.now()){
 try{
  const v=JSON.parse(raw)
  if(!v||!Number.isSafeInteger(v.insurerCents)||!Number.isSafeInteger(v.marketCents)||v.insurerCents<=0||v.marketCents<=0||v.insurerCents>1000000000||v.marketCents>1000000000||!Number.isSafeInteger(v.createdAt)||v.createdAt>now||now-v.createdAt>15*60*1000)return null
  return {insurerCents:v.insurerCents,marketCents:v.marketCents,differenceCents:v.marketCents-v.insurerCents}
 }catch{return null}
}
function formatCalculatorUsd(cents){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100)}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c')
export const calculatorCss=`
.valuation-calculator{scroll-margin-top:110px;margin-top:26px;padding:clamp(16px,2vw,24px);background:#f5f7fa;border:1px solid #dce4ed;border-radius:16px;min-width:0}
.valuation-calculator h2{font-size:clamp(1.25rem,2.1vw,1.55rem);margin:0 0 10px}
.valuation-calculator p{font-size:.94rem;margin:0 0 12px}
.calculator-fields{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.calculator-fields label{display:grid;gap:6px;font-size:.92rem;font-weight:650;color:#17212e}
.calculator-input{font:inherit;font-size:1.05rem;min-width:0;width:100%;min-height:48px;padding:10px 12px;border:1px solid #8795a7;border-radius:9px;background:#fff;color:#17212e}
.calculator-input:focus-visible,.calculator-submit:focus-visible{outline:3px solid #2465cf;outline-offset:2px}
.calculator-input[aria-invalid=true]{border-color:#b42318}
.calculator-output{border:1px solid #cdd7e2;background:white;padding:14px;border-radius:12px;margin-top:14px;min-width:0}
.calculator-output[data-state=positive]{border-color:#9ac4ad;background:#f1faf4}
.calculator-output[data-state=positive] .calculator-amount{color:#14613b}
.calculator-output[data-state=invalid]{border-color:#e4a19b}
.calculator-amount{display:block;color:#17212e;font-size:clamp(1.4rem,2.8vw,2rem);line-height:1.15;font-weight:750;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.calculator-percent{font-size:.95rem;font-weight:650;color:#465467;display:block;margin-top:4px}
.calculator-output p{font-size:.88rem;margin:6px 0 0}
.calculator-submit{display:block;width:100%;margin:14px 0 10px;font:inherit;cursor:pointer}
.calculator-submit:disabled{background:#dce3ec;color:#465467;border-color:#dce3ec;cursor:not-allowed;filter:none}
.valuation-calculator .calculator-disclaimer{font-size:.8rem;margin:0;color:#536070}
.valuation-calculator [hidden]{display:none!important}
@media(min-width:1100px){.calculator-fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
`
export function calculatorMarkup(lang,review){
 const c=calculatorCopy[lang]
 return '<section class="valuation-calculator" id="offer-calculator" aria-labelledby="offer-calculator-title"><h2 id="offer-calculator-title">'+escape(c.title)+'</h2><p>'+escape(c.intro)+'</p><div class="calculator-fields"><label for="calculator-insurer">'+escape(c.insurer)+'<input type="text" class="calculator-input" id="calculator-insurer" inputmode="decimal" autocomplete="off" maxlength="24" aria-describedby="calculator-help" placeholder="9,000.00"></label><label for="calculator-market">'+escape(c.market)+'<input type="text" class="calculator-input" id="calculator-market" inputmode="decimal" autocomplete="off" maxlength="24" aria-describedby="calculator-help" placeholder="12,000.00"></label></div><p id="calculator-help" style="margin-top:10px">'+escape(c.help)+'</p><div class="calculator-output" id="calculator-output" role="status" aria-live="polite" aria-atomic="true"><span id="calculator-label" hidden>'+escape(c.difference)+'</span><output class="calculator-amount" id="calculator-amount" for="calculator-insurer calculator-market" hidden></output><span class="calculator-percent" id="calculator-percent" hidden></span><p id="calculator-message">'+escape(c.placeholder)+'</p></div><button class="button calculator-submit" id="calculator-continue" type="button" disabled>'+escape(c.button)+'</button><noscript><p><a href="'+escape(review)+'">'+escape(c.button)+'</a></p></noscript><p class="calculator-disclaimer">'+escape(c.disclaimer)+'</p></section>'
}
export function calculatorClientScript(lang,review){
 return `(function(){
 const c=${json(calculatorCopy[lang])},review=${json(review)},key=${json(calculatorStorageKey)}
 ${parseCalculatorAmount.toString()}
 ${compareCalculatorValues.toString()}
 ${formatCalculatorUsd.toString()}
 const insurer=document.getElementById('calculator-insurer'),market=document.getElementById('calculator-market'),panel=document.getElementById('calculator-output'),label=document.getElementById('calculator-label'),amount=document.getElementById('calculator-amount'),percent=document.getElementById('calculator-percent'),message=document.getElementById('calculator-message'),button=document.getElementById('calculator-continue')
 function update(){
  const result=compareCalculatorValues(insurer.value,market.value)
  const invalidA=!!insurer.value.trim()&&parseCalculatorAmount(insurer.value)===null
  const invalidB=!!market.value.trim()&&parseCalculatorAmount(market.value)===null
  insurer.setAttribute('aria-invalid',String(invalidA));market.setAttribute('aria-invalid',String(invalidB))
  button.disabled=!result;label.hidden=amount.hidden=percent.hidden=!result
  if(!result){panel.dataset.state=invalidA||invalidB?'invalid':'empty';message.textContent=invalidA||invalidB?c.invalid:c.placeholder;amount.textContent='';percent.textContent='';return null}
  const sign=result.differenceCents>0?'+':''
  panel.dataset.state=result.differenceCents>0?'positive':'neutral'
  amount.textContent=sign+formatCalculatorUsd(result.differenceCents)
  percent.textContent=sign+new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1,minimumFractionDigits:1}).format(result.percent)+'%'
  message.textContent=result.differenceCents>0?c.positive:result.differenceCents<0?c.negative:c.equal
  return result
 }
 insurer.addEventListener('input',update);market.addEventListener('input',update);update()
 button.addEventListener('click',function(){
  const result=update();if(!result)return
  const url=new URL(review,location.href);url.searchParams.set('from','calculator')
  const params=new URLSearchParams(location.search)
  for(const name of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid']){const value=params.get(name);if(value&&value.length<=500)url.searchParams.set(name,value)}
  try{sessionStorage.setItem(key,JSON.stringify({insurerCents:result.insurerCents,marketCents:result.marketCents,createdAt:Date.now()}))}catch{}
  window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'total_loss_offer_calculator_continue',language:document.documentElement.lang})
  location.assign(url.href)
 })
 addEventListener('pageshow',update)
 })();`
}
export function calculatorTransferScript(lang){
 return `(function(){
 if(selected!=='total-loss-offer-review'||query.get('from')!=='calculator')return
 const c=${json(calculatorCopy[lang])},key=${json(calculatorStorageKey)}
 ${validateCalculatorTransfer.toString()}
 ${formatCalculatorUsd.toString()}
 const hint=document.getElementById('calculator-transfer-hint')
 let values=null;try{values=validateCalculatorTransfer(sessionStorage.getItem(key))}catch{}
 if(values){
  if(!form.elements.message.value)form.elements.message.value=[c.summary,c.insurer+': '+formatCalculatorUsd(values.insurerCents),c.market+': '+formatCalculatorUsd(values.marketCents),c.difference+': '+formatCalculatorUsd(values.differenceCents)].join('\\n')
  hint.textContent=c.ready
 }else{hint.textContent=c.unavailable}
 hint.hidden=false
 })();`
}
