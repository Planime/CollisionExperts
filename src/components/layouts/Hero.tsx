import { useTranslation } from '@hooks/useTranslation'
import locales from '../../content/locales.json'
import spanishHome from '../../content/spanish-home.json'
import Container from '@components/container/Container'

const content = {
    en: {
        heading: 'Independent Auto Damage Appraisals & Collision Estimates in Sacramento',
        intro: 'After an accident, get an independent assessment of your vehicle damage and repair costs, or a second opinion on your insurance valuation.',
        services: [
            'Detailed repair estimates and insurance supplements',
            'Total loss valuations, Appraisal Clause and diminished value',
            'Collision repair and 24/7 accident towing assistance',
        ],
        request: 'Request an independent review',
        next: 'Find the right service',
        towing: 'Need accident towing? 24/7',
        languages: 'We speak English, Russian and Ukrainian.',
        caseTitle: 'A real total loss appraisal',
        vehicle: '2011 Ford Mustang V6 Premium',
        photoAlt: 'Actual inspection photo of the damaged 2011 Ford Mustang on a lift',
        initial: 'Initial insurer valuation',
        final: 'Final agreed vehicle value',
        increase: 'Increase in vehicle value',
        caseNote: 'Individual result. Vehicle valuation, not net insurance payout. Results vary.',
        evidence: 'See the original documents',
    },
    ru: {
        heading: 'Независимая оценка авто после ДТП в Сакраменто',
        intro: 'После ДТП получите независимую оценку повреждений и стоимости ремонта или второе мнение по оценке автомобиля от страховой.',
        services: [
            'Детальные эстимейты ремонта и Supplement для страховой',
            'Оценка Total Loss, Appraisal Clause и потеря стоимости',
            'Кузовной ремонт и помощь с эвакуацией 24/7',
        ],
        request: 'Запросить независимую оценку',
        next: 'Подобрать услугу',
        towing: 'Нужен эвакуатор после ДТП? 24/7',
        languages: 'Говорим по-русски, по-английски и по-украински.',
        caseTitle: 'Реальный кейс Total Loss',
        vehicle: 'Ford Mustang V6 Premium 2011 года',
        photoAlt: 'Реальное фото поврежденного Ford Mustang 2011 года на подъемнике при осмотре',
        initial: 'Оценка страховой',
        final: 'Согласованная стоимость авто',
        increase: 'Увеличение стоимости авто',
        caseNote: 'Результат конкретного случая. Стоимость авто, а не чистая выплата. Результаты различаются.',
        evidence: 'Посмотреть оригинальные документы',
    },
    uk: {
        heading: 'Незалежна оцінка авто після ДТП у Сакраменто',
        intro: 'Після ДТП отримайте незалежну оцінку пошкоджень та вартості ремонту або другу думку щодо оцінки автомобіля страховою компанією.',
        services: [
            'Детальні кошториси ремонту та Supplement для страхової',
            'Оцінка Total Loss, Appraisal Clause та втрата вартості',
            'Кузовний ремонт і допомога з евакуацією 24/7',
        ],
        request: 'Запросити незалежну оцінку',
        next: 'Обрати послугу',
        towing: 'Потрібен евакуатор після ДТП? 24/7',
        languages: 'Розмовляємо українською, англійською та російською.',
        caseTitle: 'Реальний випадок Total Loss',
        vehicle: 'Ford Mustang V6 Premium 2011 року',
        photoAlt: 'Реальне фото пошкодженого Ford Mustang 2011 року на підйомнику під час огляду',
        initial: 'Оцінка страхової',
        final: 'Погоджена вартість авто',
        increase: 'Збільшення вартості авто',
        caseNote: 'Результат конкретного випадку. Вартість авто, а не чиста виплата. Результати різняться.',
        evidence: 'Переглянути оригінальні документи',
    },
    es: {
        heading: 'Estimados independientes de daños de auto en Sacramento',
        intro: 'Después de un choque, obtenga una evaluación independiente de los daños y costos de reparación, o una segunda opinión sobre la valoración de su aseguradora.',
        services: [
            'Estimados detallados de reparación y suplementos para el seguro',
            'Pérdida total, cláusula de tasación y pérdida de valor',
            'Reparación de carrocería y asistencia de grúa 24/7',
        ],
        request: 'Solicitar una revisión independiente',
        next: 'Elegir el servicio adecuado',
        towing: '¿Necesita una grúa después de un choque? 24/7',
        languages: 'Información de servicios en español.',
        caseTitle: 'Caso real de tasación por pérdida total',
        vehicle: 'Ford Mustang V6 Premium 2011',
        photoAlt: 'Foto real de la inspección del Ford Mustang 2011 dañado en un elevador',
        initial: 'Valoración inicial del seguro',
        final: 'Valor final acordado del auto',
        increase: 'Aumento del valor del auto',
        caseNote: 'Resultado individual. Valor del auto, no pago neto del seguro. Los resultados varían.',
        evidence: 'Ver los documentos originales',
    },
}

const Hero = () => {
    const { lang } = useTranslation()
    const text = content[lang]
    const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)
    const prefix = lang === 'en' ? '' : '/' + lang
    return (
        <Container>
            <section id='homepage-intro' className='grid items-center gap-6 pt-7 pb-5 sm:gap-8 sm:pt-10 md:pb-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:pt-14'>
                <div className='min-w-0'>
                    <h1 className='text-[clamp(30px,3.6vw,48px)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#181d25]'>
                        {locale?.heroHeading ?? text.heading}
                    </h1>
                    <p className='mt-4 max-w-[62ch] text-base leading-relaxed text-slate-700 md:text-lg'>{text.intro}</p>
                    <ul className='mt-5 grid gap-2.5 text-sm leading-relaxed font-medium text-[#17212e] md:text-base'>
                        {text.services.map(item => (
                            <li key={item} className='flex items-start gap-2.5'>
                                <span aria-hidden='true' className='mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1554D1]' />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    <div className='mt-6 flex flex-wrap items-stretch gap-3'>
                        <a href={prefix+'/estimate-review/'} className='inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1554D1] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#1246ab] focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto md:text-base'>{text.request}</a>
                        <a href='#accident-helper' className='inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border border-[#1554D1] bg-white px-5 py-3 text-center text-sm font-semibold text-[#1554D1] hover:bg-[#EDF2FA] focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto md:text-base'>{text.next}</a>
                    </div>
                    <a href={prefix+'/accident-towing/'} className='mt-4 inline-flex min-h-[44px] items-center font-semibold text-[#1554D1] underline underline-offset-4'>{text.towing}</a>
                    <p className='mt-1 text-sm leading-relaxed text-slate-600'>{text.languages}</p>
                </div>
                <article id='homepage-featured-case' className='min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
                    <img src='/case-media/mustang/mustang-front-lift.webp' width={1000} height={563} alt={text.photoAlt} fetchPriority='high' decoding='async' className='aspect-[16/9] w-full object-cover object-center' />
                    <div className='p-4 sm:p-5 lg:p-6'>
                        <p className='text-sm font-semibold text-[#1554D1]'>{text.caseTitle}</p>
                        <h2 className='mt-1 text-lg font-semibold md:text-xl'>{text.vehicle}</h2>
                        <dl className='mt-4 grid grid-cols-2 gap-3'>
                            <div className='min-w-0'>
                                <dt className='text-xs leading-tight text-slate-600 sm:text-sm'>{text.initial}</dt>
                                <dd className='mt-1 text-xl font-semibold tabular-nums text-slate-800 sm:text-2xl'>$9,047.00</dd>
                            </div>
                            <div className='min-w-0'>
                                <dt className='text-xs leading-tight text-slate-600 sm:text-sm'>{text.final}</dt>
                                <dd className='mt-1 text-xl font-semibold tabular-nums text-[#176740] sm:text-2xl'>$11,787.71</dd>
                            </div>
                        </dl>
                        <div className='mt-4 rounded-xl bg-[#ECF7EF] p-3'>
                            <p className='text-lg font-bold tabular-nums text-[#176740] md:text-xl'>+$2,740.71 (+30.3%)</p>
                            <p className='mt-1 text-xs font-medium text-[#185737] sm:text-sm'>{text.increase}</p>
                        </div>
                        <p className='mt-3 text-xs leading-relaxed text-slate-600'>{text.caseNote}</p>
                        <a href={prefix+'/case-studies/total-loss-valuation-review/#mustang-valuation-documents'} className='mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#1554D1] underline underline-offset-4'>{text.evidence}</a>
                    </div>
                </article>
            </section>
        </Container>
    )
}

export default Hero
