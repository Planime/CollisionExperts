import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const phone = '916-999-7975'
const tel = 'tel:+19169997975'
const slug = 'accident-towing'
const guide = 'accident-towing-sacramento-guide'
const address = '6315 Watt Ave #117, North Highlands, CA 95660'
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))

const copy = {
 es: {
  home:'Inicio', nav:'Grúa después de un accidente', title:'Grúa después de un accidente 24/7 en Sacramento',
  metaTitle:'Grúa por accidente 24/7 en Sacramento | Casos elegibles sin costo',
  description:'Asistencia de grúa 24/7 en Sacramento. Traslado sin costo a Collision Experts para casos elegibles en los que usted no tuvo la culpa. Llame al 916-999-7975.',
  offer:'Traslado sin costo para conductores elegibles que no tuvieron la culpa',
  intro:'¿Tuvo un accidente de auto? Llame a Collision Experts antes de contratar una grúa. Podemos ayudarle a coordinar el traslado a nuestras instalaciones en North Highlands para una inspección de daños, un estimado independiente o una reparación.',
  call:'Llame ahora', request:'Solicitar una llamada', callHint:'Para asistencia inmediata, llame. Una solicitud por internet no es un despacho de emergencia.',
  condition:'El traslado sin costo se ofrece para reclamos elegibles cuando otro conductor es responsable y el destino son nuestras instalaciones. Confirmamos elegibilidad, disponibilidad y cualquier cargo antes del despacho.',
  location:'Área metropolitana de Sacramento', languages:'Información en español', imageAlt:'Parte delantera de un vehículo con daños de colisión durante una evaluación',
  eligibleTitle:'¿Puedo recibir una grúa sin costo?', eligibleIntro:'Si otro conductor causó la colisión, su caso podría calificar para un traslado a Collision Experts sin costo para usted.',
  eligibility:[['Su accidente','Cuéntenos qué ocurrió, dónde está el vehículo y si otro conductor fue responsable.'],['Su destino','La oferta corresponde a traslados elegibles a nuestras instalaciones en North Highlands.'],['Confirmación antes del despacho','Revisamos disponibilidad, circunstancias del reclamo y condiciones de pago antes de coordinar la grúa.']],
  otherTitle:'Si usted tuvo la culpa o la responsabilidad no está clara', otherText:'Aun así puede llamarnos para conversar sobre el traslado. Le explicaremos las opciones disponibles y confirmaremos los cargos antes de transportar el auto. No ofrecemos grúa gratuita para todos los accidentes ni asistencia vial general.',
  processTitle:'Cómo funciona', steps:[['Llámenos','Indique dónde recoger el vehículo, sus datos y su condición. Si tiene número de reclamo, téngalo a mano.'],['Confirme las condiciones','Conversamos sobre elegibilidad, disponibilidad, destino y pago. No autorice una grúa hasta aclarar las condiciones.'],['Llegada a Collision Experts','Coordinamos el traslado para la inspección, estimado o reparación acordados. La inspección y reparación se autorizan por separado.']],
  prepareTitle:'Tenga esta información a mano', prepare:['Dirección exacta de recogida y si el auto está en un depósito de grúas','Año, marca, modelo y si el auto puede rodar o girar','Datos del accidente, información del seguro y número de reclamo, si los tiene'],
  safety:'Si hay personas lesionadas o peligro inmediato, llame primero al 911. No conduzca un vehículo que pueda ser inseguro.',
  servicesTitle:'Más que un traslado', servicesText:'Cuando llegue el vehículo, podemos conversar sobre un estimado de daños, una inspección después del accidente y las opciones de reparación según el daño real.',
  services:['Estimado de daños','Inspecciones de vehículos','Reparación de carrocería'],
  areaTitle:'Asistencia de grúa en el área de Sacramento', areaText:'Estamos en North Highlands. Llame para confirmar disponibilidad de recogida en Sacramento, Citrus Heights, Antelope, Roseville, Rancho Cordova, Folsom, Rocklin, Elk Grove y los alrededores.',
  map:'Cómo llegar', faqTitle:'Preguntas frecuentes',
  faq:[['¿Hay asistencia 24/7?','Llame a nuestro número de asistencia de grúa por accidente 24/7. El despacho depende de la ubicación, condición del auto y disponibilidad.'],['¿Cuándo es gratuita la grúa?','Ofrecemos traslado sin costo a nuestras instalaciones para reclamos elegibles en los que usted no tuvo la culpa. Confirmamos las condiciones y cargos antes del despacho.'],['¿Puedo llamar sin número de reclamo?','Sí. Tenga a mano los datos del accidente y vehículo. No garantizamos aceptación del reclamo ni cobertura.'],['¿Qué pasa si mi auto está en un depósito?','Llámenos antes de contratar otra grúa. Podemos hablar de la liberación, recogida y destino. Los cargos existentes de grúa, depósito y almacenamiento no se incluyen automáticamente.'],['¿Pueden trasladar un auto que no se puede conducir?','Avise si tiene ruedas bloqueadas, problemas de dirección o si es eléctrico o tiene tracción integral para discutir el traslado apropiado.'],['¿Debo autorizar la reparación antes del traslado?','No. Traslado, inspección y reparación son acuerdos separados.']],
  guideTitle:'Más información sobre el pago de la grúa', guideText:'Nuestra guía en inglés explica aspectos del seguro, liberación del vehículo de un depósito y pasos después del accidente.', guideLink:'Leer la guía de grúa (en inglés)',
  finalTitle:'¿Necesita una grúa después de un choque?', finalText:'Llámenos con su ubicación y datos del vehículo. Conversaremos sobre las opciones y confirmaremos las condiciones.'
 },

 en: {
  home:'Home', nav:'Accident towing', title:'24/7 Accident Towing in Sacramento',
  metaTitle:'24/7 Accident Towing Sacramento | Eligible Free Towing',
  description:'Accident towing in Sacramento, 24/7 assistance. Free towing to Collision Experts for qualifying not-at-fault drivers. Call 916-999-7975.',
  offer:'Free towing for eligible not-at-fault drivers',
  intro:'Had a car accident? Call Collision Experts before arranging a tow. We help coordinate transportation to our North Highlands facility for damage inspection, an independent estimate or collision repair.',
  call:'Call Now', request:'Request a callback', callHint:'For immediate assistance, please call. Online requests are not emergency dispatch.',
  condition:'Free towing is available for qualifying claims when another driver is at fault and transportation is to our facility. Eligibility, availability and any charges are confirmed before dispatch.',
  location:'Greater Sacramento', languages:'English, Russian & Ukrainian', imageAlt:'Collision damage on the front of a vehicle being assessed',
  eligibleTitle:'Can I get free accident towing?', eligibleIntro:'If another driver caused the collision, you may qualify for transportation to Collision Experts at no cost to you.',
  eligibility:[['Your accident','Tell us what happened, where the vehicle is and whether the other driver was at fault.'],['Your destination','The offer applies to qualifying transportation to our North Highlands facility.'],['Confirmation before dispatch','We check availability, claim circumstances and payment arrangements before arranging the tow.']],
  otherTitle:'If you were at fault or liability is unclear', otherText:'You can still call us for help coordinating a tow. We will explain available options and confirm any charges before transportation. This is not a promise of free towing for every accident or general roadside assistance.',
  processTitle:'How it works', steps:[['Call us','Give us your pickup location, vehicle details and the condition of the car. A claim number is helpful but not required to start the conversation.'],['Confirm the arrangements','We discuss eligibility, availability, destination and payment terms. Do not authorize a tow until the terms are clear.'],['Arrive at Collision Experts','We coordinate transportation for the agreed inspection, estimate or repair. Inspection and repair are authorized separately.']],
  prepareTitle:'Have this information ready', prepare:['Exact pickup address and whether the car is already at a towing yard','Vehicle year, make, model and whether it can roll or steer','Accident details, available insurance information and claim number, if any'],
  safety:'If anyone is injured or there is immediate danger, call 911 first. Do not drive a vehicle that may be unsafe.',
  servicesTitle:'More than transportation', servicesText:'When your vehicle arrives, we can discuss a collision damage estimate, post-accident inspection and repair options based on the actual damage.',
  services:['Collision damage estimates','Vehicle inspections','Collision repair'],
  areaTitle:'Accident towing assistance in Greater Sacramento', areaText:'Our facility is in North Highlands. Call to confirm pickup availability in Sacramento, Citrus Heights, Antelope, Roseville, Rancho Cordova, Folsom, Rocklin, Elk Grove and nearby communities.',
  map:'Get directions', faqTitle:'Frequently asked questions',
  faq:[
   ['Is towing available 24/7?','Call our 24/7 accident towing assistance number. Actual dispatch depends on location, vehicle condition and current availability.'],
   ['When is towing free?','Free transportation to our facility is available for qualifying not-at-fault claims. We confirm eligibility, payment arrangements and any costs before dispatch.'],
   ['Can I call before I have a claim number?','Yes. Give us the accident and vehicle information you have. Claim acceptance and coverage are not guaranteed.'],
   ['What if my car is already at a towing yard?','Call us before arranging a second tow. We can discuss release, pickup and destination; existing towing, storage and impound charges are not automatically included.'],
   ['Can you transport a car that cannot be driven?','Tell us if the wheels are locked, the vehicle cannot steer or it is electric or all-wheel drive. We will discuss appropriate transportation based on its condition.'],
   ['Do I have to authorize repairs before towing?','No. Transportation, inspection and repair are separate arrangements. We explain applicable terms before work is authorized.']
  ],
  guideTitle:'Learn who pays for accident towing', guideText:'Read our guide for information on insurance coverage, release from a towing yard and next steps after an accident.', guideLink:'Read the accident towing guide',
  finalTitle:'Need a tow after an accident?', finalText:'Call with your location and vehicle information. We will discuss the next step and confirm the terms.'
 },
 ru: {
  home:'Главная', nav:'Эвакуация после ДТП', title:'Эвакуатор после ДТП в Сакраменто 24/7',
  metaTitle:'Эвакуатор после ДТП в Сакраменто 24/7 | Бесплатная эвакуация',
  description:'Помощь с эвакуацией после ДТП в Сакраменто 24/7. Бесплатная перевозка в Collision Experts для подходящих случаев без вашей вины. 916-999-7975.',
  offer:'Бесплатная эвакуация, если ДТП произошло не по вашей вине и соблюдены условия',
  intro:'Попали в ДТП? Позвоните Collision Experts, прежде чем заказывать эвакуатор. Поможем организовать транспортировку в наш сервис в North Highlands для осмотра, независимой оценки ущерба или кузовного ремонта.',
  call:'Позвонить сейчас', request:'Заказать обратный звонок', callHint:'Если помощь нужна сейчас, позвоните. Онлайн-заявка не является экстренным вызовом эвакуатора.',
  condition:'Бесплатная эвакуация доступна при подходящих страховых случаях, когда виноват другой водитель и автомобиль перевозится в наш сервис. Условия, наличие эвакуатора и возможные расходы подтверждаем до выезда.',
  location:'Большой Сакраменто', languages:'Говорим по-русски, по-английски и по-украински', imageAlt:'Поврежденная передняя часть автомобиля во время оценки',
  eligibleTitle:'Могу ли я получить бесплатный эвакуатор?', eligibleIntro:'Если аварию вызвал другой водитель, вы можете получить перевозку до Collision Experts без оплаты с вашей стороны при соблюдении условий.',
  eligibility:[['Обстоятельства ДТП','Сообщите, что произошло, где находится автомобиль и был ли виноват другой водитель.'],['Место назначения','Предложение действует для подходящих перевозок в наш сервис в North Highlands.'],['Подтверждение до выезда','Проверяем наличие транспорта, обстоятельства страхового случая и условия оплаты до организации эвакуации.']],
  otherTitle:'Если ДТП произошло по вашей вине или виновность еще не определена', otherText:'Вы также можете обратиться к нам за помощью с перевозкой. Обсудим варианты и подтвердим расходы до эвакуации. Бесплатная перевозка не распространяется автоматически на каждое ДТП или обычную помощь на дороге.',
  processTitle:'Как это работает', steps:[['Позвоните нам','Сообщите адрес, данные автомобиля и его состояние. Номер страхового дела полезен, но не обязателен для первого звонка.'],['Согласуем условия','Обсудим право на бесплатную перевозку, наличие транспорта, место назначения и оплату. Не разрешайте выезд, пока условия не ясны.'],['Доставим автомобиль в Collision Experts','Организуем перевозку для согласованного осмотра, оценки или ремонта. Осмотр и ремонт согласуются отдельно.']],
  prepareTitle:'Что подготовить к звонку', prepare:['Точный адрес автомобиля и сведения о том, находится ли он уже на стоянке','Год, марку, модель и информацию о том, может ли машина катиться или поворачивать колеса','Обстоятельства ДТП, доступные данные страховки и номер дела, если он есть'],
  safety:'При травмах или непосредственной опасности сначала звоните 911. Не управляйте автомобилем, если он может быть небезопасен.',
  servicesTitle:'Не только эвакуация', servicesText:'После доставки обсудим оценку ущерба, осмотр после ДТП и варианты ремонта на основании фактических повреждений.',
  services:['Оценка повреждений после ДТП','Осмотр автомобиля','Кузовной ремонт'],
  areaTitle:'Эвакуация после ДТП в районе Сакраменто', areaText:'Наш сервис находится в North Highlands. Позвоните, чтобы уточнить возможность эвакуации из Sacramento, Citrus Heights, Antelope, Roseville, Rancho Cordova, Folsom, Rocklin, Elk Grove и соседних районов.',
  map:'Как проехать', faqTitle:'Частые вопросы',
  faq:[
   ['Доступен ли эвакуатор круглосуточно?','Звоните по номеру помощи с эвакуацией после ДТП 24/7. Фактический выезд зависит от местоположения, состояния машины и наличия транспорта.'],
   ['Когда эвакуатор бесплатный?','Бесплатная перевозка в наш сервис доступна для подходящих ДТП не по вашей вине. Подтверждаем право на нее, условия оплаты и возможные расходы до выезда.'],
   ['Можно ли позвонить до открытия страхового дела?','Да. Сообщите имеющуюся информацию о ДТП и автомобиле. Принятие ответственности и страховое покрытие не гарантируются.'],
   ['Что делать, если машина уже на стоянке?','Свяжитесь с нами до заказа повторной эвакуации. Обсудим выдачу и перевозку; прежние расходы за эвакуацию, хранение и штрафстоянку не включаются автоматически.'],
   ['Можно ли перевезти машину, которая не на ходу?','Сообщите, если колеса заблокированы, машина не управляется, имеет полный привод или является электромобилем. Обсудим подходящий способ перевозки.'],
   ['Нужно ли соглашаться на ремонт для эвакуации?','Нет. Перевозка, осмотр и ремонт согласуются отдельно. Объясняем применимые условия до разрешения работ.']
  ],
  guideTitle:'Кто оплачивает эвакуацию после аварии?', guideText:'Читайте наше руководство о страховом покрытии, выдаче автомобиля со стоянки и дальнейших действиях после ДТП.', guideLink:'Читать руководство об эвакуации',
  finalTitle:'Нужен эвакуатор после ДТП?', finalText:'Позвоните, сообщите местоположение и данные автомобиля. Обсудим следующий шаг и подтвердим условия.'
 },
 uk: {
  home:'Головна', nav:'Евакуація після ДТП', title:'Евакуатор після ДТП у Сакраменто 24/7',
  metaTitle:'Евакуатор після ДТП у Сакраменто 24/7 | Безкоштовна евакуація',
  description:'Допомога з евакуацією після ДТП у Сакраменто 24/7. Безкоштовне перевезення до Collision Experts за відповідних умов без вашої вини.',
  offer:'Безкоштовна евакуація, якщо ДТП сталося не з вашої вини та виконані умови',
  intro:'Потрапили в ДТП? Зателефонуйте Collision Experts, перш ніж замовляти евакуатор. Допоможемо організувати транспортування до нашої майстерні North Highlands для огляду, незалежної оцінки пошкоджень або кузовного ремонту.',
  call:'Зателефонувати зараз', request:'Замовити зворотний дзвінок', callHint:'Якщо допомога потрібна зараз, телефонуйте. Онлайн-заявка не є екстреним викликом евакуатора.',
  condition:'Безкоштовна евакуація доступна для відповідних страхових випадків, коли винен інший водій і авто перевозять до нашої майстерні. Умови, наявність транспорту та можливі витрати підтверджуємо до виїзду.',
  location:'Великий Сакраменто', languages:'Англійська, російська та українська', imageAlt:'Пошкоджена передня частина автомобіля під час оцінки',
  eligibleTitle:'Чи можу я отримати безкоштовний евакуатор?', eligibleIntro:'Якщо ДТП спричинив інший водій, за відповідних умов перевезення до Collision Experts може бути безкоштовним для вас.',
  eligibility:[['Обставини ДТП','Повідомте, що сталося, де знаходиться авто та чи був винен інший водій.'],['Місце призначення','Пропозиція діє для відповідних перевезень до нашої майстерні North Highlands.'],['Підтвердження до виїзду','Перевіряємо наявність транспорту, обставини страхової справи та умови оплати до організації евакуації.']],
  otherTitle:'Якщо ДТП сталося з вашої вини або відповідальність ще не визначено', otherText:'Ви також можете звернутися по допомогу з перевезенням. Обговоримо варіанти та підтвердимо витрати до транспортування. Безкоштовна евакуація не поширюється автоматично на кожне ДТП чи звичайну допомогу на дорозі.',
  processTitle:'Як це працює', steps:[['Зателефонуйте нам','Повідомте адресу, дані авто та його стан. Номер страхової справи корисний, але не обов’язковий для першого дзвінка.'],['Узгодимо умови','Обговоримо право на безкоштовне перевезення, наявність транспорту, місце призначення й оплату. Не дозволяйте виїзд, доки умови не зрозумілі.'],['Доставимо авто до Collision Experts','Організуємо перевезення для погодженого огляду, оцінки або ремонту. Огляд і ремонт узгоджуються окремо.']],
  prepareTitle:'Що підготувати до дзвінка', prepare:['Точна адреса авто та інформація, чи знаходиться воно вже на майданчику','Рік, марка, модель і відомості про можливість котитися чи повертати колеса','Обставини ДТП, доступні дані страховки та номер справи, якщо він є'],
  safety:'При травмах або безпосередній небезпеці спочатку телефонуйте 911. Не керуйте авто, якщо воно може бути небезпечним.',
  servicesTitle:'Більше ніж евакуація', servicesText:'Після доставки обговоримо оцінку пошкоджень, огляд після ДТП та варіанти ремонту на основі фактичних пошкоджень.',
  services:['Оцінка пошкоджень після ДТП','Огляд автомобіля','Кузовний ремонт'],
  areaTitle:'Евакуація після ДТП в районі Сакраменто', areaText:'Наша майстерня знаходиться в North Highlands. Телефонуйте, щоб уточнити можливість евакуації з Sacramento, Citrus Heights, Antelope, Roseville, Rancho Cordova, Folsom, Rocklin, Elk Grove та сусідніх районів.',
  map:'Як дістатися', faqTitle:'Поширені запитання',
  faq:[
   ['Чи доступний евакуатор цілодобово?','Телефонуйте за номером допомоги з евакуацією після ДТП 24/7. Фактичний виїзд залежить від місця, стану авто та наявності транспорту.'],
   ['Коли евакуатор безкоштовний?','Безкоштовне перевезення до нашої майстерні доступне для відповідних ДТП не з вашої вини. Право на нього, умови оплати й можливі витрати підтверджуємо до виїзду.'],
   ['Чи можна зателефонувати до відкриття страхової справи?','Так. Повідомте доступні відомості про ДТП та авто. Прийняття відповідальності й страхове покриття не гарантуються.'],
   ['Що робити, якщо авто вже на майданчику?','Зверніться до нас до замовлення повторної евакуації. Обговоримо видачу й перевезення; попередні витрати за евакуацію, зберігання та штрафмайданчик не включені автоматично.'],
   ['Чи можна перевезти авто, яке не на ходу?','Повідомте, якщо колеса заблоковані, авто не керується, має повний привід або є електромобілем. Обговоримо відповідний спосіб перевезення.'],
   ['Чи потрібно погоджувати ремонт для евакуації?','Ні. Транспортування, огляд і ремонт погоджуються окремо. Пояснюємо застосовні умови до дозволу на роботи.']
  ],
  guideTitle:'Хто оплачує евакуацію після аварії?', guideText:'Читайте наш посібник про страхове покриття, видачу авто з майданчика й наступні кроки після ДТП.', guideLink:'Читати посібник з евакуації',
  finalTitle:'Потрібен евакуатор після ДТП?', finalText:'Зателефонуйте, повідомте місце та дані автомобіля. Обговоримо наступний крок і підтвердимо умови.'
 }
}

const locale = lang => lang==='es'?'es-US':lang
const prefix = lang => lang==='en'?'':'/'+lang
const pathFor = lang => prefix(lang)+'/'+slug+'/'
const styles = `
.tow-main{max-width:1160px;padding:18px clamp(16px,4vw,40px) 45px;margin:0 auto;color:#15223a}
.tow-main *{box-sizing:border-box}.tow-main h1,.tow-main h2,.tow-main h3{letter-spacing:-.025em;line-height:1.17}.tow-main h2{margin:0 0 16px;font-size:clamp(24px,3.2vw,34px)}.tow-main h3{margin:0 0 8px;font-size:20px}.tow-main p{margin:0 0 15px;line-height:1.6}.tow-main a{overflow-wrap:anywhere}.tow-crumb{font-size:14px;color:#526176;margin:4px 0 14px}
.tow-hero{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:34px;background:#fff;border:1px solid #dfe5ed;border-top:4px solid #c92329;border-radius:24px;padding:clamp(20px,4.5vw,48px);overflow:hidden;box-shadow:0 12px 36px #15223a0a}
.tow-hero h1{font-size:clamp(31px,4.8vw,56px);line-height:1.08;margin:0 0 17px;font-weight:800}.tow-hero .tow-offer{font-size:clamp(19px,2.6vw,28px);color:#14532d;line-height:1.25;font-weight:750;margin:0 0 18px}.tow-lead{font-size:clamp(16px,1.6vw,19px);color:#46546a}
.tow-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:stretch;margin:22px 0 12px}.tow-button{display:inline-flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;text-decoration:none;font-weight:700;padding:13px 20px;border-radius:12px;min-height:52px;font-size:16px;line-height:1.2;flex:1;min-width:0}.tow-button small{font-size:12px;font-weight:600;margin-bottom:4px}.tow-call{color:white;background:#187749;border:1px solid #187749}.tow-call:hover{background:#105c36}.tow-request{color:#1554c9;border:1px solid #b9c8df;background:#fff}.tow-request:hover{background:#f1f6ff}.tow-button:focus-visible,.tow-main a:focus-visible,.tow-main summary:focus-visible{outline:3px solid #2563eb;outline-offset:3px}.tow-subtle{color:#526176;font-size:13px;line-height:1.5}
.tow-visual{min-width:0;display:flex;flex-direction:column;gap:14px;justify-content:center}.tow-visual img{width:100%;height:clamp(200px,30vw,305px);object-fit:cover;object-position:center;border-radius:16px;display:block;background:#e0e5eb}.tow-quick{padding:16px 18px;border-radius:14px;background:#f0f7f3;border:1px solid #cde4d7;color:#214834;font-size:14px;line-height:1.5}.tow-quick p{margin:0}
.tow-trust{display:flex;flex-wrap:wrap;gap:8px 22px;padding:17px 10px;color:#45536a;font-size:14px;font-weight:650}.tow-panel{padding:clamp(20px,3.5vw,36px);background:#fff;border:1px solid #dfe5ed;border-radius:20px;margin:16px 0}.tow-main .tow-panel{box-shadow:none}.tow-panel>p{color:#475569}.tow-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:20px}.tow-tile{background:#f7f9fc;border:1px solid #e1e6ef;border-radius:14px;padding:18px 20px}.tow-tile p{color:#475569;font-size:15px;margin:0}.tow-num{display:flex;width:38px;height:38px;align-items:center;justify-content:center;background:#e7eefb;color:#174ca5;border-radius:50%;font-weight:800;margin-bottom:12px}.tow-note{background:#f4f7fc;border-left:4px solid #1554c9;padding:18px 20px;margin:20px 0 0;border-radius:0 12px 12px 0}.tow-note h3{font-size:18px}.tow-note p{margin:0;color:#334155}
.tow-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.tow-two>.tow-panel{min-width:0;margin:0}.tow-list{padding-left:22px;margin:12px 0}.tow-list li{margin-bottom:10px}.tow-service-links{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0}.tow-service-links a{border:1px solid #d9e0ec;border-radius:10px;padding:11px 14px;background:white;text-decoration:none;font-weight:650}.tow-faq details{border-bottom:1px solid #e1e6ef;padding:14px 0}.tow-faq details:last-child{border:0}.tow-faq summary{cursor:pointer;font-weight:650;min-height:32px}.tow-faq details p{color:#475569;padding:10px 0 0;margin:0}.tow-final{background:#15223a;color:white;text-align:center;padding:clamp(22px,4vw,42px);border-radius:20px;margin:20px 0}.tow-final p{color:#dbe5f5}.tow-final .tow-actions{max-width:560px;margin:18px auto 0}.tow-final .tow-request{background:#fff}.tow-sticky{display:none}
@media(max-width:800px){.tow-hero{grid-template-columns:1fr;gap:16px}.tow-visual{display:grid;grid-template-columns:1fr;gap:12px}.tow-visual img{height:190px}.tow-grid,.tow-two{grid-template-columns:1fr}.tow-main{padding-bottom:26px}.tow-sticky{display:flex;gap:8px;position:fixed;bottom:0;left:0;right:0;z-index:30;background:white;border-top:1px solid #dbe2ea;box-shadow:0 -4px 20px #14203a15;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px))}.tow-sticky .tow-button{min-height:46px;font-size:14px;padding:9px 6px}.tow-sticky .tow-button small{font-size:11px}.tow-landing{padding-bottom:85px}.tow-hero .tow-actions{flex-direction:column}.tow-final .tow-actions{flex-direction:column}}
`

export async function generateAccidentTowing(origin, css, template) {
 const gtm = Array.from(template.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/g),m=>m[0]).find(tag=>tag.includes('googletagmanager.com/gtm.js'))||''
 const alternates = [...Object.keys(copy).map(lang=>[lang,pathFor(lang)]),['x-default',pathFor('en')]].map(([lang,path])=>'<link rel="alternate" hreflang="'+locale(lang)+'" href="'+origin+path+'">').join('')
 for(const [lang,c] of Object.entries(copy)){
  const e=escape,p=prefix(lang),path=pathFor(lang),url=origin+path
  const requestUrl=p+'/estimate-review/?service=accident-towing'
  const actions=position=>'<div class="tow-actions">'+callButton(position)+requestButton(position)+'</div>'
  const callButton=position=>'<a class="tow-button tow-call" href="'+tel+'" data-tow-action="call" data-tow-position="'+position+'"><small>'+e(c.call)+'</small>'+phone+'</a>'
  const requestButton=position=>'<a class="tow-button tow-request" href="'+requestUrl+'" data-tow-action="request" data-tow-position="'+position+'">'+e(c.request)+'</a>'
  const schema={'@context':'https://schema.org','@graph':[
   {'@type':'Service','@id':url+'#service',name:c.title,description:c.description,url,inLanguage:locale(lang),provider:{'@type':'Organization','@id':origin+'/#business',name:'Collision Experts LLC',url:origin+'/',telephone:'+19169997975',address:{'@type':'PostalAddress',streetAddress:'6315 Watt Ave #117',addressLocality:'North Highlands',addressRegion:'CA',postalCode:'95660',addressCountry:'US'}},areaServed:['Sacramento','North Highlands','Citrus Heights','Antelope','Roseville','Rancho Cordova','Folsom','Rocklin','Elk Grove'].map(name=>({'@type':'Place',name:name+', CA'}))},
   {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:c.home,item:origin+p+'/'},{'@type':'ListItem',position:2,name:c.nav,item:url}]}
  ]}
  const cards=(rows,numbered=false)=>'<div class="tow-grid">'+rows.map(([heading,body],i)=>'<div class="tow-tile">'+(numbered?'<span class="tow-num" aria-hidden="true">'+(i+1)+'</span>':'')+'<h3>'+e(heading)+'</h3><p>'+e(body)+'</p></div>').join('')+'</div>'
  const title=c.metaTitle+' | Collision Experts'
  const maps='https://www.google.com/maps/search/?api=1&amp;query=6315+Watt+Ave+%23117+North+Highlands+CA+95660'
  const html='<!doctype html><html lang="'+locale(lang)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+e(title)+'</title><meta name="description" content="'+e(c.description)+'"><link rel="canonical" href="'+url+'">'+alternates+'<link rel="icon" href="/ce-logo.svg"><meta property="og:type" content="website"><meta property="og:title" content="'+e(title)+'"><meta property="og:description" content="'+e(c.description)+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+origin+'/damage.webp"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+e(title)+'"><meta name="twitter:description" content="'+e(c.description)+'"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script><style>'+css+styles+'</style>'+gtm+'</head><body class="tow-landing"><header><a href="'+p+'/">Collision Experts</a></header><main class="tow-main"><nav class="tow-crumb" aria-label="'+e(c.home)+'"><a href="'+p+'/">'+e(c.home)+'</a> / '+e(c.nav)+'</nav><div class="tow-hero"><div><h1>'+e(c.title)+'</h1><p class="tow-offer">'+e(c.offer)+'</p><p class="tow-lead">'+e(c.intro)+'</p>'+actions('hero')+'<p class="tow-subtle">'+e(c.callHint)+'</p></div><div class="tow-visual"><img src="/damage.webp" width="667" height="505" alt="'+e(c.imageAlt)+'" fetchpriority="high"><div class="tow-quick"><p>'+e(c.condition)+'</p></div></div></div><div class="tow-trust"><span>'+e(c.location)+'</span><span>'+e(c.languages)+'</span><span>California BAR #313071</span></div><section class="tow-panel"><h2>'+e(c.eligibleTitle)+'</h2><p>'+e(c.eligibleIntro)+'</p>'+cards(c.eligibility)+'<div class="tow-note"><h3>'+e(c.otherTitle)+'</h3><p>'+e(c.otherText)+'</p></div></section><section class="tow-panel"><h2>'+e(c.processTitle)+'</h2>'+cards(c.steps,true)+'</section><div class="tow-two"><section class="tow-panel"><h2>'+e(c.prepareTitle)+'</h2><ul class="tow-list">'+c.prepare.map(item=>'<li>'+e(item)+'</li>').join('')+'</ul><p class="tow-subtle">'+e(c.safety)+'</p>'+callButton('prepare')+'</section><section class="tow-panel"><h2>'+e(c.areaTitle)+'</h2><p>'+e(c.areaText)+'</p><p><strong>'+e(address)+'</strong></p><a href="'+maps+'">'+e(c.map)+'</a></section></div><section class="tow-panel"><h2>'+e(c.servicesTitle)+'</h2><p>'+e(c.servicesText)+'</p><div class="tow-service-links">'+['collision-estimates','vehicle-inspections','collision-repair'].map((item,i)=>'<a href="'+p+'/'+item+'/">'+e(c.services[i])+'</a>').join('')+'</div></section><section class="tow-panel tow-faq"><h2>'+e(c.faqTitle)+'</h2>'+c.faq.map(([q,a])=>'<details><summary>'+e(q)+'</summary><p>'+e(a)+'</p></details>').join('')+'</section><section class="tow-panel"><h2>'+e(c.guideTitle)+'</h2><p>'+e(c.guideText)+'</p><a href="'+(lang==='es'?'':p)+'/resources/'+guide+'/">'+e(c.guideLink)+'</a></section><div class="tow-final"><h2>'+e(c.finalTitle)+'</h2><p>'+e(c.finalText)+'</p>'+actions('bottom')+'</div></main><footer>Collision Experts</footer><div class="tow-sticky">'+callButton('mobile_sticky')+requestButton('mobile_sticky')+'</div><script>document.addEventListener("click",function(event){var link=event.target.closest("[data-tow-action]");if(!link)return;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:link.dataset.towAction==="call"?"towing_call_click":"towing_request_click",placement:link.dataset.towPosition,language:document.documentElement.lang,service:"accident-towing"});});(function(){var source=new URLSearchParams(location.search);document.querySelectorAll("[data-tow-action=request]").forEach(function(link){var url=new URL(link.href);["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","gbraid","wbraid"].forEach(function(key){var value=source.get(key);if(value&&value.length<=500)url.searchParams.set(key,value);});link.href=url.pathname+url.search;});})();</script></body></html>'
  await mkdir(join('dist',path),{recursive:true})
  await writeFile(join('dist',path,'index.html'),html)
 }
}
