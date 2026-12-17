import { mkdir, readFile, writeFile } from 'node:fs/promises'

const slug = 'independent-car-appraisal'
const address = '6315 Watt Ave #117, North Highlands, CA 95660'
const phone = '916-999-7975'
const tel = 'tel:+19169997975'
const locale = lang => lang === 'es' ? 'es-US' : lang
const languages = {en:'English',ru:'Русский',uk:'Українська',es:'Español (US)'}
const prefix = lang => lang === 'en' ? '' : '/' + lang
const pathFor = (lang, service = slug) => prefix(lang) + '/' + service + '/'
const homeFor = lang => prefix(lang) + '/'
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const json = value => JSON.stringify(value).replace(/</g, '\\u003c')

const copy = {
 en: {
  title:'Independent Car Appraisal in Sacramento',
  description:'Independent car appraisal in Sacramento. Review vehicle market value, collision damage, total loss ACV and diminished value with Collision Experts.',
  home:'Home', nav:'Independent Car Appraisal', language:'Language', call:'Call us', request:'Request an appraisal', alt:'Vehicle appraisal and damage assessment',
  intro:'Need an independent opinion about what your car is worth or how much its damage should cost to repair? Collision Experts provides vehicle appraisal and damage assessment services in Greater Sacramento. We review the available evidence, explain our findings and help you choose the right type of report.',
  trust:'North Highlands, CA · English, Russian and Ukrainian',
  overviewTitle:'Choose the right vehicle appraisal',
  overview:'A repair estimate and a market value appraisal answer different questions. Tell us why you need the report so we can define its scope before you authorize any work.',
  services:[
   ['collision-estimates','Collision damage appraisal','An assessment of visible damage, parts, labor and repair procedures. Hidden damage may require a separate authorized inspection or disassembly.'],
   ['total-loss','Total loss and actual cash value (ACV)','Review a total loss valuation and relevant comparable vehicles. Equipment, mileage, condition and market evidence can affect the analysis.'],
   ['diminished-value','Diminished value appraisal','Assess whether documented collision history and repairs may affect the vehicle’s market value. The appropriate methodology depends on the facts of the vehicle and claim.'],
   ['appraisal-clause','Insurance appraisal clause','Discuss a valuation dispute and whether the requested appraisal fits the policy’s requirements. The process and appraiser qualifications depend on the individual policy.'],
   ['classic-car-appraisals','Classic car appraisal','Review the purpose, condition, originality and documentation of a collector vehicle.'],
   ['exotic-car-appraisals','Exotic and specialty car appraisal','Consider configuration, options, condition, history and available market evidence for specialty vehicles.']
  ],
  processTitle:'How our appraisal process works',
  steps:[
   ['Define the purpose','Tell us whether you need a value opinion, insurance valuation review, damage estimate or appraisal for another purpose. We confirm the scope, fee and expected timing before you authorize the service.'],
   ['Gather the evidence','Provide the VIN, year, make, model, mileage, options, photographs, prior damage or repairs and any insurance estimate or valuation report. We identify missing information.'],
   ['Review the vehicle and market','Depending on the assignment, we review documents, inspect the vehicle by appointment or analyze relevant comparable vehicles. We identify the limitations of the available evidence.'],
   ['Receive documented findings','We explain the conclusions, supporting evidence and any limitations of the agreed report. You can use the information to make an informed decision or discuss it with the appropriate party.']
  ],
  reportTitle:'What can be included in your appraisal',
  report:['Vehicle identification, mileage and equipment','Relevant condition and damage documentation','Repair estimate or comparable-market analysis, depending on scope','Explanation of adjustments, assumptions and limitations','Written findings and supporting documentation as agreed'],
  independenceTitle:'Independent assessment and repair are separate',
  independence:'You can request an appraisal without arranging a repair with us. Collision Experts also provides collision repair services; we distinguish the appraisal assignment from any repair authorization and discuss potential conflicts where relevant. If an insurer or policy requires a particular appraiser qualification or impartiality standard, confirm those requirements before retaining us. We do not guarantee a claim outcome, coverage or a particular settlement amount.',
  areaTitle:'Local car appraisers serving Greater Sacramento',
  area:'Our facility is in North Highlands. We serve customers from Sacramento, Citrus Heights, Antelope, Roseville, Rocklin, Rancho Cordova, Folsom and nearby communities. Call to discuss your vehicle, available documents and whether an in-person inspection is appropriate.',
  directions:'Get directions', about:'About Collision Experts', cases:'View completed case studies', privacy:'Privacy policy', areas:'Sacramento service area', faqTitle:'Frequently asked questions',
  faq:[
   ['How much does an independent car appraisal cost?','The fee depends on the type of report, vehicle, available records and inspection requirements. Contact us for a quote before authorizing the service.'],
   ['How long does an appraisal take?','Timing depends on the report scope, appointment availability and how complete the evidence is. We confirm an expected timeframe for your assignment.'],
   ['Can you review an appraisal from my insurance company?','Yes. Share the valuation report or damage estimate and supporting documents. We can discuss an independent review of its assumptions and evidence.'],
   ['Is a vehicle inspection required?','It depends on the assignment. Some reviews can begin with documents and photos; a physical inspection may be necessary to support conclusions about condition or damage.'],
   ['Do I need to repair my car at Collision Experts?','No. Appraisal and repair are separate services.'],
   ['Will an independent appraisal increase my insurance payment?','An appraisal can provide evidence for a discussion or dispute, but no particular payment, claim acceptance or outcome is guaranteed.']
  ],
  finalTitle:'Get an independent opinion about your vehicle', final:'Send your vehicle information and tell us what you need to establish. We will discuss the appropriate report and confirm the next steps.'
 },
 ru: {
  title:'Независимая оценка автомобиля в Сакраменто',
  description:'Независимая оценка авто в Сакраменто: рыночная стоимость, ущерб после ДТП, оценка Total Loss (ACV) и потеря стоимости. Collision Experts.',
  home:'Главная', nav:'Независимая оценка авто', language:'Язык', call:'Позвонить нам', request:'Заказать оценку', alt:'Оценка стоимости и повреждений автомобиля',
  intro:'Нужно независимое мнение о стоимости вашего автомобиля или размере ущерба после ДТП? Collision Experts проводит оценку транспортных средств и повреждений в районе Сакраменто. Мы изучаем доступные материалы, объясняем выводы и помогаем выбрать подходящий вид отчета.',
  trust:'Норт-Хайлендс, Калифорния · Говорим по-русски, по-украински и по-английски',
  overviewTitle:'Какой вид оценки автомобиля вам нужен?',
  overview:'Эстимейт ремонта и отчет о рыночной стоимости отвечают на разные вопросы. Расскажите, для чего вам нужна оценка, чтобы мы согласовали объем работы до ее начала.',
  services:[
   ['collision-estimates','Независимая оценка ущерба после ДТП','Оценка видимых повреждений, деталей, трудозатрат и ремонтных процедур. Для скрытых повреждений может понадобиться отдельно согласованный осмотр или разборка.'],
   ['total-loss','Оценка Total Loss и рыночной стоимости (ACV)','Проверка оценки полной гибели автомобиля и подходящих аналогов на рынке. Учитываются комплектация, пробег, состояние и рыночные данные.'],
   ['diminished-value','Оценка потери стоимости после ДТП','Анализ возможного влияния истории ДТП и ремонта на рыночную стоимость авто. Методика зависит от обстоятельств и доступных сведений.'],
   ['appraisal-clause','Оценка по Appraisal Clause','Обсуждение спора о стоимости и требований вашего страхового полиса к оценке. Порядок и требования к оценщику зависят от конкретного полиса.'],
   ['classic-car-appraisals','Оценка классических автомобилей','Учет цели оценки, состояния, оригинальности и документов коллекционного автомобиля.'],
   ['exotic-car-appraisals','Оценка экзотических автомобилей','Анализ комплектации, опций, состояния, истории и рыночных данных для редких и специализированных авто.']
  ],
  processTitle:'Как проходит независимая оценка',
  steps:[
   ['Определяем цель','Уточняем, нужна ли рыночная оценка, проверка страхового отчета, эстимейт ущерба или другой вид оценки. До начала работы согласовываем объем, стоимость и ожидаемый срок.'],
   ['Собираем материалы','Подготовьте VIN, год выпуска, марку, модель, пробег, комплектацию, фото, сведения о предыдущих ДТП и ремонтах, страховой эстимейт или отчет. Мы определим, каких сведений не хватает.'],
   ['Изучаем автомобиль и рынок','В зависимости от задачи рассматриваем документы, осматриваем автомобиль по записи или сравниваем с рыночными аналогами. Отмечаем ограничения имеющихся данных.'],
   ['Предоставляем обоснованные выводы','Разъясняем выводы, доказательства и ограничения согласованного отчета. Вы можете использовать информацию для принятия решений или обсуждения с заинтересованной стороной.']
  ],
  reportTitle:'Что может включать отчет об оценке',
  report:['Идентификационные данные авто, пробег и комплектация','Документирование состояния и повреждений','Расчет ремонта или анализ рыночных аналогов согласно задаче','Обоснование корректировок, допущений и ограничений','Письменные выводы и согласованные подтверждающие материалы'],
  independenceTitle:'Независимая оценка и ремонт - отдельные услуги',
  independence:'Вы можете заказать оценку без обязательства ремонтировать автомобиль у нас. Collision Experts также занимается кузовным ремонтом; мы отделяем задание на оценку от разрешения на ремонт и обсуждаем возможные конфликты интересов, если это актуально. Если полис или страховщик требует определенной квалификации или независимости оценщика, уточните требования заранее. Мы не гарантируем одобрение страхового случая, покрытие или конкретную сумму выплаты.',
  areaTitle:'Автооценка в Сакраменто и окрестностях',
  area:'Наш офис находится в North Highlands. Мы работаем с клиентами из Sacramento, Citrus Heights, Antelope, Roseville, Rocklin, Rancho Cordova, Folsom и соседних районов. Позвоните, чтобы обсудить документы и необходимость очного осмотра.',
  directions:'Как проехать', about:'О компании', cases:'Посмотреть наши кейсы', privacy:'Политика конфиденциальности', areas:'Зона обслуживания Сакраменто', faqTitle:'Частые вопросы',
  faq:[
   ['Сколько стоит независимая оценка авто?','Цена зависит от вида отчета, автомобиля, имеющихся документов и необходимости осмотра. Уточните стоимость до начала работ.'],
   ['Сколько времени занимает оценка?','Срок зависит от объема работы, записи на осмотр и полноты материалов. Мы согласуем ожидаемый срок для вашей задачи.'],
   ['Можно проверить оценку страховой компании?','Да. Пришлите отчет о стоимости автомобиля или эстимейт ущерба и подтверждающие документы. Мы обсудим независимую проверку исходных данных.'],
   ['Нужно ли привозить автомобиль?','Это зависит от задачи. Некоторые проверки можно начать с документов и фотографий; для выводов о состоянии или повреждениях может потребоваться очный осмотр.'],
   ['Обязательно ли делать ремонт у вас?','Нет. Оценка и ремонт - отдельные услуги.'],
   ['Гарантирует ли оценка увеличение страховой выплаты?','Отчет может служить доказательством при обсуждении или споре, но не гарантирует выплату, принятие страхового случая или конкретный результат.']
  ],
  finalTitle:'Получите независимое мнение о вашем автомобиле', final:'Отправьте сведения об автомобиле и расскажите, какую оценку хотите получить. Мы обсудим подходящий отчет и дальнейшие шаги.'
 },
 uk: {
  title:'Незалежна оцінка автомобіля в Сакраменто',
  description:'Незалежна оцінка авто в Сакраменто: ринкова вартість, збитки після ДТП, Total Loss (ACV) і втрата вартості. Collision Experts.',
  home:'Головна', nav:'Незалежна оцінка авто', language:'Мова', call:'Зателефонувати', request:'Замовити оцінку', alt:'Оцінка вартості та пошкоджень автомобіля',
  intro:'Потрібна незалежна думка про вартість вашого автомобіля або розмір збитків після ДТП? Collision Experts надає послуги оцінки транспортних засобів та пошкоджень у районі Сакраменто. Ми вивчаємо наявні матеріали, пояснюємо висновки та допомагаємо вибрати відповідний вид звіту.',
  trust:'Норт-Хайлендс, Каліфорнія · Розмовляємо українською, російською та англійською',
  overviewTitle:'Який вид оцінки автомобіля вам потрібен?',
  overview:'Кошторис ремонту та звіт про ринкову вартість відповідають на різні питання. Розкажіть, для чого потрібна оцінка, щоб ми погодили обсяг робіт до їх початку.',
  services:[
   ['collision-estimates','Незалежна оцінка збитків після ДТП','Оцінка видимих пошкоджень, деталей, трудовитрат і ремонтних процедур. Приховані пошкодження можуть потребувати окремо погодженого огляду або розбирання.'],
   ['total-loss','Оцінка Total Loss і ринкової вартості (ACV)','Перевірка оцінки повної загибелі автомобіля та відповідних ринкових аналогів. Комплектація, пробіг, стан і ринкові дані можуть впливати на результат.'],
   ['diminished-value','Оцінка втрати вартості після ДТП','Аналіз можливого впливу історії ДТП та ремонту на ринкову вартість авто. Методика залежить від обставин і наявних відомостей.'],
   ['appraisal-clause','Оцінка за Appraisal Clause','Обговорення спору про вартість та вимог страхового поліса до оцінки. Процедура й вимоги до оцінювача залежать від конкретного поліса.'],
   ['classic-car-appraisals','Оцінка класичних автомобілів','Врахування мети оцінки, стану, оригінальності та документації колекційного автомобіля.'],
   ['exotic-car-appraisals','Оцінка екзотичних автомобілів','Аналіз комплектації, опцій, стану, історії та доступних ринкових даних для рідкісних автомобілів.']
  ],
  processTitle:'Як відбувається незалежна оцінка',
  steps:[
   ['Визначаємо мету','Уточнюємо, чи потрібна ринкова оцінка, перевірка страхового звіту, кошторис пошкоджень або інший вид оцінки. До початку роботи погоджуємо обсяг, ціну та очікуваний строк.'],
   ['Збираємо матеріали','Підготуйте VIN, рік випуску, марку, модель, пробіг, комплектацію, фото, відомості про попередні ДТП і ремонти, страховий кошторис або звіт. Визначимо, яких даних бракує.'],
   ['Вивчаємо автомобіль і ринок','Відповідно до завдання розглядаємо документи, оглядаємо автомобіль за записом або порівнюємо ринкові аналоги. Зазначаємо обмеження доступних даних.'],
   ['Надаємо обґрунтовані висновки','Пояснюємо висновки, підтвердження та обмеження погодженого звіту. Ви можете використовувати інформацію для ухвалення рішень або обговорення із зацікавленою стороною.']
  ],
  reportTitle:'Що може містити звіт про оцінку',
  report:['Ідентифікаційні дані авто, пробіг і комплектація','Документування стану та пошкоджень','Розрахунок ремонту або аналіз ринкових аналогів відповідно до завдання','Пояснення коригувань, припущень та обмежень','Письмові висновки й погоджені підтвердні матеріали'],
  independenceTitle:'Незалежна оцінка та ремонт - окремі послуги',
  independence:'Ви можете замовити оцінку без зобов’язання ремонтувати автомобіль у нас. Collision Experts також надає послуги кузовного ремонту; ми відокремлюємо завдання на оцінку від дозволу на ремонт і обговорюємо можливі конфлікти інтересів, коли це актуально. Якщо поліс або страховик вимагає певної кваліфікації чи незалежності оцінювача, уточніть вимоги заздалегідь. Ми не гарантуємо прийняття страхового випадку, покриття або конкретну суму виплати.',
  areaTitle:'Оцінка автомобілів у Сакраменто та околицях',
  area:'Наш офіс розташований у North Highlands. Ми працюємо з клієнтами із Sacramento, Citrus Heights, Antelope, Roseville, Rocklin, Rancho Cordova, Folsom та сусідніх районів. Зателефонуйте, щоб обговорити документи й необхідність особистого огляду.',
  directions:'Як дістатися', about:'Про компанію', cases:'Переглянути наші кейси', privacy:'Політика конфіденційності', areas:'Зона обслуговування Сакраменто', faqTitle:'Поширені запитання',
  faq:[
   ['Скільки коштує незалежна оцінка авто?','Ціна залежить від типу звіту, автомобіля, наявних документів та потреби в огляді. Уточніть вартість до початку роботи.'],
   ['Скільки часу триває оцінка?','Строк залежить від обсягу робіт, доступності запису й повноти матеріалів. Погодимо очікуваний строк для вашого завдання.'],
   ['Чи можна перевірити оцінку страхової компанії?','Так. Надішліть звіт про вартість автомобіля або кошторис пошкоджень і підтвердні документи. Обговоримо незалежну перевірку вихідних даних.'],
   ['Чи необхідно привозити автомобіль?','Це залежить від завдання. Деякі перевірки можна розпочати з документів і фотографій; для висновків про стан або пошкодження може знадобитися особистий огляд.'],
   ['Чи обов’язково ремонтувати авто у вас?','Ні. Оцінка та ремонт - окремі послуги.'],
   ['Чи гарантує оцінка підвищення страхової виплати?','Звіт може надати докази для обговорення або спору, але не гарантує виплату, прийняття страхового випадку чи конкретний результат.']
  ],
  finalTitle:'Отримайте незалежну думку про ваш автомобіль', final:'Надішліть відомості про автомобіль і розкажіть, яку оцінку бажаєте отримати. Обговоримо відповідний звіт і наступні кроки.'
 },
 es: {
  title:'Tasación independiente de autos en Sacramento',
  description:'Tasación independiente de autos en Sacramento: valor de mercado, daños por choque, pérdida total (ACV) y pérdida de valor. Collision Experts.',
  home:'Inicio', nav:'Tasación independiente de autos', language:'Idioma', call:'Llámenos', request:'Solicitar una tasación', alt:'Evaluación del valor y los daños de un automóvil',
  intro:'¿Necesita una opinión independiente sobre el valor de su auto o el costo de reparar los daños de un choque? Collision Experts ofrece servicios de tasación de vehículos y evaluación de daños en el área de Sacramento. Revisamos la documentación, explicamos los resultados y le ayudamos a elegir el tipo de informe adecuado.',
  trust:'North Highlands, California · Información en español',
  overviewTitle:'Elija el tipo de tasación adecuado',
  overview:'Un estimado de reparación y un informe de valor de mercado responden a preguntas distintas. Cuéntenos para qué necesita la tasación y confirmaremos el alcance antes de que autorice el trabajo.',
  services:[
   ['collision-estimates','Evaluación independiente de daños por choque','Evaluación de daños visibles, piezas, mano de obra y procedimientos de reparación. Los daños ocultos pueden requerir una inspección o un desmontaje autorizado por separado.'],
   ['total-loss','Pérdida total y valor real en efectivo (ACV)','Revisión de la valoración de pérdida total y vehículos comparables. El equipamiento, millaje, condición y los datos del mercado pueden afectar el análisis.'],
   ['diminished-value','Tasación de pérdida de valor','Evaluación del posible efecto del historial de accidentes y reparaciones sobre el valor de mercado. La metodología depende de las circunstancias y la información disponible.'],
   ['appraisal-clause','Cláusula de tasación del seguro','Conversamos sobre la disputa de valoración y los requisitos de su póliza. El proceso y los requisitos del tasador dependen de cada póliza.'],
   ['classic-car-appraisals','Tasación de autos clásicos','Consideramos el propósito, la condición, la originalidad y la documentación del vehículo de colección.'],
   ['exotic-car-appraisals','Tasación de autos exóticos','Análisis del equipamiento, las opciones, la condición, el historial y los datos de mercado disponibles de vehículos especiales.']
  ],
  processTitle:'Cómo funciona nuestra tasación',
  steps:[
   ['Definir el propósito','Díganos si necesita una valoración, revisión del informe del seguro, estimado de daños u otro tipo de tasación. Confirmamos el alcance, costo y plazo previsto antes de que autorice el servicio.'],
   ['Recopilar la documentación','Prepare el VIN, año, marca, modelo, millaje, equipamiento, fotos, historial de daños o reparaciones y el estimado o informe de la aseguradora. Identificamos la información que falta.'],
   ['Revisar el vehículo y el mercado','Según el encargo, revisamos documentos, inspeccionamos el vehículo con cita previa o analizamos vehículos comparables. Identificamos las limitaciones de la información disponible.'],
   ['Entregar los resultados documentados','Explicamos las conclusiones, las pruebas y las limitaciones del informe acordado. Puede utilizar esta información para tomar decisiones o conversar con la parte correspondiente.']
  ],
  reportTitle:'Qué puede incluir el informe de tasación',
  report:['Identificación, millaje y equipamiento del vehículo','Documentación de la condición y los daños pertinentes','Estimado de reparación o análisis de comparables según el alcance','Explicación de ajustes, supuestos y limitaciones','Conclusiones por escrito y documentación de respaldo acordada'],
  independenceTitle:'La tasación y la reparación son servicios independientes',
  independence:'Puede solicitar una tasación sin contratar la reparación con nosotros. Collision Experts también ofrece servicios de reparación de carrocería; separamos el encargo de tasación de la autorización de reparación y conversamos sobre posibles conflictos de interés cuando corresponda. Si su póliza o aseguradora exige una calificación específica o un estándar de imparcialidad del tasador, confirme los requisitos de antemano. No garantizamos cobertura, aceptación del reclamo ni un monto específico de pago.',
  areaTitle:'Tasación de autos en el área de Sacramento',
  area:'Nuestras instalaciones están en North Highlands. Atendemos a clientes de Sacramento, Citrus Heights, Antelope, Roseville, Rocklin, Rancho Cordova, Folsom y comunidades cercanas. Llame para conversar sobre sus documentos y si corresponde una inspección presencial.',
  directions:'Cómo llegar', about:'Acerca de la empresa', cases:'Ver casos de estudio', privacy:'Política de privacidad', areas:'Área de servicio de Sacramento', faqTitle:'Preguntas frecuentes',
  faq:[
   ['¿Cuánto cuesta una tasación independiente?','El costo depende del tipo de informe, el vehículo, los documentos y los requisitos de inspección. Solicite una cotización antes de autorizar el trabajo.'],
   ['¿Cuánto tiempo tarda la tasación?','Depende del alcance, la disponibilidad de citas y la información disponible. Confirmamos un plazo previsto para su caso.'],
   ['¿Pueden revisar la tasación de mi aseguradora?','Sí. Comparta el informe de valoración o el estimado de daños y la documentación de respaldo. Podemos conversar sobre una revisión independiente de las pruebas y los supuestos.'],
   ['¿Es necesaria una inspección del vehículo?','Depende del encargo. Algunas revisiones pueden comenzar con documentos y fotos; para confirmar la condición o los daños puede ser necesaria una inspección presencial.'],
   ['¿Tengo que reparar mi auto con Collision Experts?','No. La tasación y la reparación son servicios separados.'],
   ['¿Una tasación independiente aumentará el pago del seguro?','Puede aportar pruebas para una conversación o disputa, pero no garantiza un pago, la aceptación del reclamo ni un resultado específico.']
  ],
  finalTitle:'Obtenga una opinión independiente sobre su auto', final:'Envíenos los datos de su vehículo y cuéntenos qué necesita determinar. Conversaremos sobre el informe adecuado y los próximos pasos.'
 }
}

// Reuse the existing service header so the navigation labels stay in sync.
const headerLanguageLabels={en:'EN',ru:'RU',uk:'UA',es:'Español (US)'}
export async function localizedServiceHeader(lang,targetSlug=slug){
 const source=await readFile('dist'+pathFor(lang,'total-loss')+'index.html','utf8')
 const header=source.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]
 if(!header)throw new Error('Missing localized service header: '+lang)
 const menuPattern=/<details><summary>(?:EN|RU|UA|Español \(US\))<\/summary><ul>[\s\S]*?<\/ul><\/details>/
 if(!menuPattern.test(header))throw new Error('Missing localized language dropdown: '+lang)
 const menu='<details class="appraisal-language"><summary aria-label="'+esc(copy[lang].language)+': '+esc(languages[lang])+'">'+esc(headerLanguageLabels[lang])+'</summary><ul>'+Object.keys(copy).map(l=>'<li><a hreflang="'+locale(l)+'" lang="'+locale(l)+'" href="'+pathFor(l,targetSlug)+'"'+(l===lang?' aria-current="page"':'')+'>'+esc(languages[l])+'</a></li>').join('')+'</ul></details>'
 return header.replace(menuPattern,()=>menu)
}

export const serviceLandingHeaderCss = `
/* The same header treatment as the other static localized service pages. */
.site-header,.es-header{font-family:system-ui,sans-serif;max-width:none;margin:0;padding:14px clamp(16px,4vw,64px);background:white;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;gap:16px;position:relative;z-index:30;flex-wrap:wrap}
.site-brand,.es-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#c92329;font-weight:800;line-height:1.05;font-size:20px}.site-brand img,.es-brand img{width:48px;height:48px;object-fit:contain}
.site-nav,.es-menu{display:flex;align-items:center;gap:18px;flex-wrap:wrap;font-size:16px;color:#151515}.site-nav details,.es-menu details{position:relative;padding:0;border:0}.site-nav summary,.es-menu summary{cursor:pointer;font-weight:600;list-style:none;white-space:nowrap}.site-nav summary::-webkit-details-marker,.es-menu summary::-webkit-details-marker{display:none}.site-nav summary::after,.es-menu summary::after{content:" ▾"}.site-nav details ul,.es-menu details ul{position:absolute;top:100%;right:0;min-width:220px;max-width:min(90vw,320px);max-height:60vh;overflow:auto;background:white;list-style:none;padding:10px;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 8px 24px #0002;z-index:30;margin:8px 0 0}.site-nav details:not([open])>ul,.es-menu details:not([open])>ul{display:none}.site-nav li a,.es-menu li a{display:block;padding:9px;color:#17243a;text-decoration:none;border-radius:7px}.site-nav li a:hover,.es-menu li a:hover,.site-nav li a:focus-visible,.es-menu li a:focus-visible{background:#f3f4f6}.appraisal-language li a[aria-current=page]{background:#eef3fc;color:#174eaa}
.site-call,.es-phone{background:#187749;color:white;text-decoration:none;border-radius:999px;padding:10px 18px;font-weight:600;white-space:nowrap}
@media(max-width:760px){.site-header,.es-header{gap:10px}.site-brand,.es-brand{font-size:16px}.site-brand img,.es-brand img{width:40px;height:40px}.site-nav,.es-menu{order:3;width:100%;gap:12px;justify-content:space-between;font-size:14px}.site-nav details[open],.es-menu details[open]{width:100%}.site-nav details ul,.es-menu details ul{position:static;min-width:0;max-width:100%;box-shadow:none}.site-call,.es-phone{padding:8px 12px;font-size:14px}}

`

const css = `
*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#17212e;background:#f7f7f8;line-height:1.6}a{color:#174eaa;text-underline-offset:3px}a:focus-visible,summary:focus-visible{outline:3px solid #1c60cf;outline-offset:4px}nav{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:14px}nav a[aria-current=page]{font-weight:700;color:#17212e}.wrap{max-width:1200px;margin:0 auto;padding:0 20px}main{padding-top:24px!important;padding-bottom:48px!important}h1,h2,h3{line-height:1.22;color:#151719;margin:0 0 14px}h1{font-size:clamp(2rem,4.4vw,3.65rem);letter-spacing:-.035em}h2{font-size:clamp(1.5rem,2.6vw,2.15rem)}h3{font-size:1.18rem}p{margin:0 0 16px} .crumb{font-size:14px;margin-bottom:18px;color:#586171}.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:32px;align-items:center;background:white;border:1px solid #e1e3e6;border-top:5px solid #c92329;border-radius:24px;padding:clamp(22px,4vw,48px)}.hero img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;display:block}.hero p{font-size:1.08rem;color:#465361}.buttons{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.button{display:inline-flex;justify-content:center;align-items:center;min-height:48px;padding:12px 20px;border-radius:12px;font-weight:700;text-decoration:none;background:#174eaa;color:white;border:2px solid #174eaa;text-align:center}.button.call{background:#176e45;border-color:#176e45}.button:hover{filter:brightness(.9)}.trust{margin:16px 0 0;color:#465361;font-size:14px;font-weight:600}.section{margin-top:22px;background:white;border:1px solid #e1e3e6;border-radius:20px;padding:clamp(20px,3.5vw,36px)}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.tile{background:#f5f6f8;border:1px solid #e3e5e9;padding:20px;border-radius:14px}.tile h3 a{color:#17212e}.tile p{margin:0;color:#465361}.steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:0;list-style:none;counter-reset:step}.steps li{counter-increment:step;background:#f5f6f8;padding:20px;border-radius:14px}.steps li h3:before{content:counter(step) ". ";color:#b9121b}.steps p{margin:0}.columns{display:grid;grid-template-columns:1fr 1fr;gap:14px}.report{padding-left:22px;margin:0}.report li{margin:8px 0}.notice{border-left:4px solid #c92329;padding-left:18px}.area-links{display:flex;flex-wrap:wrap;gap:14px}details{border-top:1px solid #dde1e5;padding:16px 0}summary{cursor:pointer;font-weight:700}details p{margin:10px 0 0;color:#465361}.final{background:#edf2fb;border-color:#d6e2f6}.footer{background:#111821;color:#fff;padding:28px 0}.footer a{color:#fff}.footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px}.footer p{margin:0}.sticky{display:none}@media(max-width:850px){.hero,.columns{grid-template-columns:1fr}.hero img{max-height:300px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.wrap{padding-left:14px;padding-right:14px}.hero{gap:18px}.grid,.steps{grid-template-columns:1fr}.buttons .button{flex:1 1 100%}.sticky{display:flex;position:fixed;bottom:0;left:0;right:0;gap:8px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:white;border-top:1px solid #ddd;z-index:10}.sticky a{flex:1;font-size:14px;padding:9px}.footer{padding-bottom:100px}nav{gap:9px}h1{font-size:2rem}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
${serviceLandingHeaderCss}
`

export async function generateIndependentAppraisal(origin) {
 const titles = new Map()
 const alternates = Object.keys(copy).map(lang=>'<link rel="alternate" hreflang="'+locale(lang)+'" href="'+origin+pathFor(lang)+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+origin+pathFor('en')+'">'
 for (const [lang,c] of Object.entries(copy)) {
  const path = pathFor(lang)
  const url = origin+path
  const review = pathFor(lang,'estimate-review')+'?service='+slug
  const link = (label,service) => '<a href="'+pathFor(lang,service)+'">'+esc(label)+'</a>'
  const buttons = () => '<a href="'+review+'" class="button" data-appraisal-action="request">'+esc(c.request)+'</a><a href="'+tel+'" class="button call" data-appraisal-action="call">'+esc(c.call)+': '+phone+'</a>'
  const title = c.title+' | Collision Experts'
  const schema = {'@context':'https://schema.org','@graph':[
   {'@type':'WebPage','@id':url+'#page',url,name:c.title,description:c.description,inLanguage:locale(lang),mainEntity:{'@id':url+'#service'},breadcrumb:{'@id':url+'#breadcrumbs'}},
   {'@type':'Service','@id':url+'#service',url,name:c.title,description:c.description,serviceType:c.nav,provider:{'@id':origin+'/#business'},areaServed:[{'@type':'City',name:'Sacramento'},{'@type':'Place',name:'North Highlands'}]},
   {'@type':'AutoRepair','@id':origin+'/#business',name:'Collision Experts',url:origin+'/',telephone:'+1-916-999-7975',address:{'@type':'PostalAddress',streetAddress:'6315 Watt Ave #117',addressLocality:'North Highlands',addressRegion:'CA',postalCode:'95660',addressCountry:'US'}},
   {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[{'@type':'ListItem',position:1,name:c.home,item:origin+homeFor(lang)},{'@type':'ListItem',position:2,name:c.nav,item:url}]}
  ]}
  const html = `<!doctype html><html lang="${locale(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(c.description)}"><link rel="canonical" href="${url}">${alternates}<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/vehicle@2x.webp"><meta name="twitter:card" content="summary_large_image"><style>${css}</style><script type="application/ld+json">${json(schema)}</script><script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':Date.now(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','GTM-NF28S7DC');</script></head><body>${await localizedServiceHeader(lang)}<main class="wrap"><nav class="crumb" aria-label="${esc(c.home)}"><a href="${homeFor(lang)}">${esc(c.home)}</a><span>/</span><span aria-current="page">${esc(c.nav)}</span></nav><section class="hero"><div><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p><div class="buttons">${buttons()}</div><div class="trust">${esc(c.trust)}</div></div><img src="/vehicle.webp" srcset="/vehicle.webp 1x, /vehicle@2x.webp 2x" alt="${esc(c.alt)}" width="640" height="480" fetchpriority="high" decoding="async"></section><section class="section"><h2>${esc(c.overviewTitle)}</h2><p>${esc(c.overview)}</p><div class="grid">${c.services.map(([s,label,body])=>'<article class="tile"><h3>'+link(label,s)+'</h3><p>'+esc(body)+'</p></article>').join('')}</div></section><section class="section"><h2>${esc(c.processTitle)}</h2><ol class="steps">${c.steps.map(([heading,body])=>'<li><h3>'+esc(heading)+'</h3><p>'+esc(body)+'</p></li>').join('')}</ol></section><div class="columns"><section class="section"><h2>${esc(c.reportTitle)}</h2><ul class="report">${c.report.map(item=>'<li>'+esc(item)+'</li>').join('')}</ul></section><section class="section"><div class="notice"><h2>${esc(c.independenceTitle)}</h2><p>${esc(c.independence)}</p></div></section></div><section class="section"><h2>${esc(c.areaTitle)}</h2><p>${esc(c.area)}</p><p><strong>Collision Experts LLC</strong><br>${address}<br><a href="${tel}">${phone}</a></p><div class="area-links"><a href="https://www.google.com/maps/search/?api=1&amp;query=6315+Watt+Ave+%23117+North+Highlands+CA+95660">${esc(c.directions)}</a>${link(c.areas,'service-areas/sacramento')}${link(c.about,'about-us')}${link(c.cases,'case-studies')}</div></section><section class="section"><h2>${esc(c.faqTitle)}</h2>${c.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')}</section><section class="section final"><h2>${esc(c.finalTitle)}</h2><p>${esc(c.final)}</p><div class="buttons">${buttons()}</div></section></main><footer class="footer"><div class="wrap"><p><strong>Collision Experts LLC</strong><br>${address}<br><a href="${tel}">${phone}</a></p><nav><a href="${homeFor(lang)}">${esc(c.home)}</a>${link(c.about,'about-us')}${link(c.privacy,'privacy')}</nav></div></footer><div class="sticky">${buttons()}</div><script>var header=document.querySelector('body>header');if(header){header.querySelectorAll('details').forEach(function(menu){menu.addEventListener('toggle',function(){if(menu.open)header.querySelectorAll('details[open]').forEach(function(other){if(other!==menu)other.open=false})})});document.addEventListener('click',function(e){if(!header.contains(e.target))header.querySelectorAll('details[open]').forEach(function(menu){menu.open=false})});document.addEventListener('keydown',function(e){if(e.key==='Escape')header.querySelectorAll('details[open]').forEach(function(menu){menu.open=false;menu.querySelector('summary').focus()})})}document.addEventListener('click',function(e){var el=e.target.closest('[data-appraisal-action]');if(el){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:el.dataset.appraisalAction==='call'?'appraisal_call_click':'appraisal_request_click',language:document.documentElement.lang})}});</script></body></html>`
  await mkdir('dist'+path,{recursive:true})
  await writeFile('dist'+path+'index.html',html)
  titles.set(path,c.title)
  if(lang!=='en'){
   const directory='dist'+prefix(lang)+'/sitemap/index.html'
   const source=await readFile(directory,'utf8')
   if(!source.includes('</main>'))throw new Error('Appraisal directory missing main: '+directory)
   if(!source.includes('href="'+path+'"'))await writeFile(directory,source.replace('</main>',()=>'<section><h2>'+esc(c.nav)+'</h2><ul><li><a href="'+path+'">'+esc(c.title)+'</a></li></ul></section></main>'))
  }
  // Contextual cross-links from existing localized service pages, not a second homepage block.
  for(const service of ['collision-estimates','total-loss','appraisal-clause','diminished-value','service-areas/sacramento']) {
   const file='dist'+pathFor(lang,service)+'index.html'
   const source=await readFile(file,'utf8')
   if(!source.includes('</main>')) throw new Error('Appraisal cross-link target missing main: '+file)
   if(!source.includes('href="'+path+'"')) await writeFile(file,source.replace('</main>',()=>'<p class="related-appraisal"><a href="'+path+'">'+esc(c.title)+'</a></p></main>'))
  }
 }
 const sitemap=await readFile('dist/sitemap.xml','utf8')
 await writeFile('dist/sitemap.xml',sitemap.replace('</urlset>',()=>[...titles.keys()].filter(p=>!sitemap.includes('<loc>'+origin+p+'</loc>')).map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>'))
 for(const file of ['llms.txt','llms-full.txt']){
  const existing=await readFile('dist/'+file,'utf8')
  if(!existing.includes(origin+pathFor('en')))await writeFile('dist/'+file,existing+'\n## Independent vehicle appraisals\n'+[...titles].map(([p,title])=>'- ['+title+']('+origin+p+'): '+copy[Object.keys(copy).find(l=>pathFor(l)===p)].description).join('\n')+'\n')
 }
 return titles
}
