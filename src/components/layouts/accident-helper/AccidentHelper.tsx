import { useEffect, useState } from 'react'
import Container from '@components/container/Container'
import { useTranslation } from '@hooks/useTranslation'

const situations = [
    { service: 'accident-towing', primary: 'call', page: 'accident-towing' },
    { service: 'collision-estimates', primary: 'request', page: 'collision-estimates' },
    { service: 'insurance-supplements', primary: 'request', page: 'insurance-supplements' },
    { service: 'collision-repair', primary: 'request', page: 'collision-repair' },
    { service: 'total-loss-offer-review', primary: 'compare', page: 'total-loss-offer-review' },
    { service: 'total-loss', primary: 'request', page: 'total-loss' },
    { service: 'diminished-value', primary: 'request', page: 'diminished-value' },
    { service: 'independent-car-appraisal', primary: 'request', page: 'independent-car-appraisal' },
] as const

type Service = typeof situations[number]['service']
type Lang = 'en' | 'ru' | 'uk' | 'es'
type Copy = {
    heading: string
    intro: string
    safety: string
    request: string
    details: string
    call: string
    compare: string
    close: string
    nextStep: string
    previews: Record<Service, string>
    options: Record<Service, [label: string, guidance: string]>
}

const copy: Record<Lang, Copy> = {
    en: {
        heading: "How can we help after an accident?",
        intro: "Find the service that matches your situation. Select a card for your next step.",
        safety: 'If anyone is injured or in immediate danger, call 911.',
        request: 'Request a review',
        details: 'Service details',
        call: 'Call 916-999-7975',
        compare: 'Compare your offer',
        close: "Choose another situation",
        nextStep: "Your next step",
        previews: {
            'accident-towing': "24/7 accident transport to our facility.",
            'collision-estimates': "Detailed damage assessment and repair costs.",
            'insurance-supplements': "Review missing damage and repair operations.",
            'collision-repair': "Discuss the repair plan and manufacturer procedures.",
            'total-loss-offer-review': "Compare the insurer’s offer with your estimated market value.",
            'total-loss': "Independent review of your vehicle’s pre-loss value.",
            'diminished-value': "Assess potential loss of market value after repairs.",
            'independent-car-appraisal': "Independent vehicle valuation or damage assessment.",
        },
        options: {
            'insurance-supplements': ["My insurance repair estimate is too low", "Share the insurer’s estimate and photos. We can review omitted damage and repair operations, discuss an authorized inspection, and prepare documented supplements."],
            'collision-repair': ["I need collision repair", "Share photos or an existing repair estimate. We can discuss required repairs, applicable manufacturer procedures, and scheduling an inspection."],
            'accident-towing': ['I need towing after an accident', 'Contact us to coordinate transport to our North Highlands facility. We will confirm availability, eligibility and towing terms.'],
            'collision-estimates': ['I need an accident repair estimate', 'Send any existing estimate or damage photos. We can discuss an independent assessment, repair costs and whether an inspection is needed.'],
            'total-loss-offer-review': ['My total loss offer seems too low', 'Compare the insurer’s vehicle value with your own market estimate. We can review the valuation report and discuss appraisal options.'],
            'total-loss': ['My car was declared a total loss', 'Share the insurer’s valuation report, VIN and mileage. We can review the pre-loss value and discuss an independent appraisal.'],
            'diminished-value': ['My car lost value after an accident', 'After repairs, share your repair records and vehicle details so we can assess whether an independent diminished value evaluation is appropriate.'],
            'independent-car-appraisal': ['I need an independent auto appraisal', 'Tell us what you need evaluated and share available documents. We can confirm the scope and next steps for an independent appraisal.'],
        },
    },
    ru: {
        heading: "Чем мы можем помочь после ДТП?",
        intro: "Найдите услугу для вашей ситуации. Выберите карточку, чтобы узнать следующий шаг.",
        safety: 'Если есть пострадавшие или непосредственная опасность, звоните 911.',
        request: 'Отправить заявку',
        details: 'Подробнее об услуге',
        call: 'Позвонить 916-999-7975',
        compare: 'Сравнить оценку',
        close: "Выбрать другую ситуацию",
        nextStep: "Ваш следующий шаг",
        previews: {
            'accident-towing': "Доставка автомобиля после ДТП в наш центр 24/7.",
            'collision-estimates': "Подробная оценка повреждений и стоимости ремонта.",
            'insurance-supplements': "Проверка пропущенных повреждений и работ.",
            'collision-repair': "План ремонта с учетом процедур производителя.",
            'total-loss-offer-review': "Сравнение оценки страховой с вашей оценкой рынка.",
            'total-loss': "Независимая проверка стоимости авто до ДТП.",
            'diminished-value': "Оценка возможной потери стоимости после ремонта.",
            'independent-car-appraisal': "Независимая оценка стоимости или повреждений авто.",
        },
        options: {
            'insurance-supplements': ["Страховая занизила эстимейт ремонта", "Предоставьте эстимейт страховой и фото. Мы можем проверить пропущенные повреждения и работы, обсудить согласованный осмотр и подготовить обоснованный Supplement."],
            'collision-repair': ["Нужен кузовной ремонт", "Пришлите фотографии или имеющийся эстимейт. Обсудим необходимые работы, применимые процедуры производителя и запись на осмотр."],
            'accident-towing': ['Нужен эвакуатор после ДТП', 'Свяжитесь с нами, чтобы организовать доставку автомобиля в наш центр в North Highlands. Подтвердим доступность, условия и возможность эвакуации.'],
            'collision-estimates': ['Нужен эстимейт после ДТП', 'Пришлите имеющийся эстимейт или фотографии повреждений. Обсудим независимую оценку, стоимость ремонта и необходимость осмотра.'],
            'total-loss-offer-review': ['Страховая занизила оценку Total Loss', 'Сравните стоимость автомобиля по отчету страховой со своей оценкой рынка. Мы можем проверить отчет и обсудить варианты независимой оценки.'],
            'total-loss': ['Автомобиль признан Total Loss', 'Пришлите отчет страховой о стоимости автомобиля, VIN и пробег. Мы можем проверить стоимость до ДТП и обсудить независимую оценку.'],
            'diminished-value': ['Автомобиль потерял стоимость после ДТП', 'После ремонта предоставьте документы о ремонте и данные авто. Мы обсудим целесообразность независимой оценки потери рыночной стоимости.'],
            'independent-car-appraisal': ['Нужна независимая автооценка', 'Расскажите, что нужно оценить, и предоставьте имеющиеся документы. Мы согласуем объем независимой оценки и следующие шаги.'],
        },
    },
    uk: {
        heading: "Чим ми можемо допомогти після ДТП?",
        intro: "Знайдіть послугу для вашої ситуації. Оберіть картку, щоб дізнатися наступний крок.",
        safety: 'Якщо є постраждалі або безпосередня небезпека, телефонуйте 911.',
        request: 'Надіслати заявку',
        details: 'Докладніше про послугу',
        call: 'Зателефонувати 916-999-7975',
        compare: 'Порівняти оцінку',
        close: "Обрати іншу ситуацію",
        nextStep: "Ваш наступний крок",
        previews: {
            'accident-towing': "Доставка авто після ДТП до нашого центру 24/7.",
            'collision-estimates': "Детальна оцінка пошкоджень та вартості ремонту.",
            'insurance-supplements': "Перевірка пропущених пошкоджень та робіт.",
            'collision-repair': "План ремонту з урахуванням процедур виробника.",
            'total-loss-offer-review': "Порівняння оцінки страхової з вашою оцінкою ринку.",
            'total-loss': "Незалежна перевірка вартості авто до ДТП.",
            'diminished-value': "Оцінка можливої втрати вартості після ремонту.",
            'independent-car-appraisal': "Незалежна оцінка вартості чи пошкоджень авто.",
        },
        options: {
            'insurance-supplements': ["Страхова занизила кошторис ремонту", "Надайте кошторис страхової та фото. Ми можемо перевірити пропущені пошкодження і роботи, обговорити погоджений огляд та підготувати обґрунтований Supplement."],
            'collision-repair': ["Потрібен кузовний ремонт", "Надішліть фото або наявний кошторис. Обговоримо необхідні роботи, застосовні процедури виробника та запис на огляд."],
            'accident-towing': ['Потрібен евакуатор після ДТП', 'Зв’яжіться з нами, щоб організувати доставку авто до нашого центру в North Highlands. Підтвердимо доступність і умови евакуації.'],
            'collision-estimates': ['Потрібен кошторис після ДТП', 'Надішліть наявний кошторис або фото пошкоджень. Обговоримо незалежну оцінку, вартість ремонту та потребу в огляді.'],
            'total-loss-offer-review': ['Страхова занизила оцінку Total Loss', 'Порівняйте вартість авто за звітом страхової зі своєю ринковою оцінкою. Ми можемо перевірити звіт та обговорити варіанти незалежної оцінки.'],
            'total-loss': ['Автомобіль визнано Total Loss', 'Надішліть звіт страхової про вартість авто, VIN і пробіг. Ми можемо перевірити вартість до ДТП та обговорити незалежну оцінку.'],
            'diminished-value': ['Автомобіль втратив вартість після ДТП', 'Після ремонту надайте документи про ремонт і дані авто. Ми обговоримо доцільність незалежної оцінки втрати ринкової вартості.'],
            'independent-car-appraisal': ['Потрібна незалежна оцінка авто', 'Розкажіть, що потрібно оцінити, і надайте наявні документи. Ми погодимо обсяг незалежної оцінки та наступні кроки.'],
        },
    },
    es: {
        heading: "¿Cómo podemos ayudarle después de un choque?",
        intro: "Encuentre el servicio para su situación. Elija una tarjeta para ver el siguiente paso.",
        safety: 'Si hay heridos o peligro inmediato, llame al 911.',
        request: 'Solicitar una revisión',
        details: 'Detalles del servicio',
        call: 'Llamar al 916-999-7975',
        compare: 'Comparar su oferta',
        close: "Elegir otra situación",
        nextStep: "Su siguiente paso",
        previews: {
            'accident-towing': "Traslado después de un choque a nuestras instalaciones 24/7.",
            'collision-estimates': "Evaluación detallada de daños y costos de reparación.",
            'insurance-supplements': "Revisión de daños y operaciones de reparación omitidos.",
            'collision-repair': "Plan de reparación según procedimientos del fabricante.",
            'total-loss-offer-review': "Compare la oferta del seguro con su valor de mercado estimado.",
            'total-loss': "Revisión independiente del valor del auto antes del choque.",
            'diminished-value': "Evalúe la posible pérdida de valor después de la reparación.",
            'independent-car-appraisal': "Tasación independiente del valor o los daños del auto.",
        },
        options: {
            'insurance-supplements': ["El estimado de reparación del seguro es demasiado bajo", "Comparta el estimado del seguro y las fotos. Podemos revisar los daños y las operaciones omitidos, conversar sobre una inspección autorizada y preparar suplementos documentados."],
            'collision-repair': ["Necesito reparación de carrocería", "Comparta fotos o el estimado que tiene. Podemos hablar de las reparaciones necesarias, los procedimientos aplicables del fabricante y una cita de inspección."],
            'accident-towing': ['Necesito una grúa después de un choque', 'Comuníquese con nosotros para coordinar el traslado a nuestras instalaciones en North Highlands. Confirmaremos disponibilidad, elegibilidad y condiciones del servicio.'],
            'collision-estimates': ['Necesito un estimado de reparación', 'Envíe el estimado que ya tiene o fotos de los daños. Podemos hablar de una evaluación independiente, costos de reparación y si hace falta una inspección.'],
            'total-loss-offer-review': ['La oferta por pérdida total es demasiado baja', 'Compare la valoración de la aseguradora con su estimado del valor de mercado. Podemos revisar el informe y conversar sobre opciones de tasación.'],
            'total-loss': ['Declararon mi auto como pérdida total', 'Comparta el informe de valoración de la aseguradora, el VIN y el millaje. Podemos revisar el valor previo al choque y hablar de una tasación independiente.'],
            'diminished-value': ['Mi auto perdió valor después de un choque', 'Después de la reparación, comparta los documentos de reparación y los datos del auto. Podemos evaluar si corresponde una revisión independiente de la pérdida de valor.'],
            'independent-car-appraisal': ['Necesito una tasación independiente', 'Cuéntenos qué necesita evaluar y comparta los documentos disponibles. Confirmaremos el alcance y los próximos pasos de la tasación independiente.'],
        },
    },
}

const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid']

function track(event: string, service: Service, lang: Lang, action?: string) {
    const target = window as Window & { dataLayer?: Record<string, unknown>[] }
    target.dataLayer = target.dataLayer || []
    target.dataLayer.push({
        event,
        requested_service: service,
        language: lang === 'es' ? 'es-US' : lang,
        ...(action ? { helper_action: action } : {}),
    })
}

export default function AccidentHelper() {
    const { lang } = useTranslation()
    const text = copy[lang]
    const prefix = lang === 'en' ? '' : '/' + lang
    const [active, setActive] = useState<Service | null>(null)
    const [attribution, setAttribution] = useState('')

    useEffect(() => {
        const current = new URLSearchParams(window.location.search)
        const params = new URLSearchParams()
        attributionKeys.forEach(key => {
            const value = current.get(key)
            if (value && value.length <= 500) params.set(key, value)
        })
        setAttribution(params.toString())
    }, [])

    useEffect(() => {
        if (!active) return
        const panel = document.getElementById('helper-panel-' + active)
        if (!panel) return
        panel.focus({ preventScroll: true })
        panel.scrollIntoView({ block: 'nearest', behavior: 'auto' })
    }, [active])

    const trackedPath = (path: string, service?: Service) => {
        const params = new URLSearchParams()
        if (service) params.set('service', service)
        params.set('from', 'accident-helper')
        new URLSearchParams(attribution).forEach((value, key) => params.set(key, value))
        return prefix + '/' + path + '/?' + params.toString()
    }

    return (
        <div className='my-5 md:my-8'>
            <Container>
                <section id='accident-helper' aria-labelledby='accident-helper-heading' className='scroll-mt-28 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 md:p-8'>
                    <h2 id='accident-helper-heading' className='text-2xl font-semibold leading-tight md:text-3xl'>{text.heading}</h2>
                    <p className='mt-2 text-sm text-slate-600 md:text-base'>{text.intro}</p>
                    <div className='mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
                        {situations.map(({ service }) => {
                            const selected = active === service
                            return (
                                <button key={service} type='button' id={'helper-option-' + service}
                                    data-accident-helper-service={service}
                                    aria-expanded={selected} aria-controls={'helper-panel-' + service}
                                    onClick={() => {
                                        setActive(selected ? null : service)
                                        if (!selected) track('accident_helper_select', service, lang)
                                    }}
                                    className={'flex min-h-[92px] w-full cursor-pointer flex-col items-start justify-between gap-1.5 rounded-xl border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554D1] md:min-h-[126px] ' + (selected ? 'border-[#1554D1] bg-[#EDF2FA]' : 'border-gray-200 bg-[#F7F8FA] hover:border-[#1554D1] hover:bg-[#EDF2FA]')}>
                                    <span className='flex w-full items-start justify-between gap-2'>
                                        <span className='text-sm font-semibold leading-snug text-[#17212e] md:text-base'>{text.options[service][0]}</span>
                                        <span aria-hidden='true' className='shrink-0 text-lg leading-tight text-[#1554D1]'>{selected ? '×' : '+'}</span>
                                    </span>
                                    <span data-helper-preview className='text-xs font-normal leading-relaxed text-slate-600 md:text-sm'>{text.previews[service]}</span>
                                </button>
                            )
                        })}
                    </div>
                    {situations.map(({ service, primary, page }) => {
                        const [label, guidance] = text.options[service]
                        const servicePage = trackedPath(page)
                        const requestPage = trackedPath('estimate-review', service)
                        const primaryHref = primary === 'call' ? 'tel:+19169997975' : primary === 'compare' ? servicePage + '#offer-calculator' : requestPage
                        const secondaryHref = primary === 'compare' ? requestPage : servicePage
                        return (
                            <div key={service} id={'helper-panel-' + service} data-accident-helper-panel={service} hidden={active !== service}
                                role='region' aria-labelledby={'helper-option-' + service} tabIndex={-1}
                                className='mt-4 scroll-mt-28 rounded-xl border border-[#b9c8df] bg-[#F4F7FC] p-4 outline-none focus-visible:outline-2 focus-visible:outline-[#1554D1] sm:p-5'>
                                <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
                                    <div className='min-w-0 flex-1'>
                                        <p className='text-xs font-semibold text-[#1554D1]'>{text.nextStep}</p>
                                        <h3 className='mt-1 text-lg leading-snug font-semibold text-[#17212e]'>{label}</h3>
                                        <p className='mt-2 text-sm leading-relaxed text-slate-700 md:text-base'>{guidance}</p>
                                    </div>
                                    <div className='flex shrink-0 flex-col gap-2 sm:flex-row lg:w-[230px] lg:flex-col'>
                                        <a href={primaryHref} data-accident-helper-action={primary}
                                            onClick={() => track('accident_helper_action', service, lang, primary)}
                                            className={'inline-flex min-h-[46px] items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 ' + (primary === 'call' ? 'bg-[#c92329] hover:bg-[#aa2024]' : 'bg-[#1554D1] hover:bg-[#1246ab]')}>
                                            {text[primary]}
                                        </a>
                                        <a href={secondaryHref} data-accident-helper-action={primary === 'compare' ? 'request' : 'details'}
                                            onClick={() => track('accident_helper_action', service, lang, primary === 'compare' ? 'request' : 'details')}
                                            className='inline-flex min-h-[44px] items-center justify-center rounded-xl border border-gray-300 bg-white px-3 py-2 text-center text-sm font-semibold text-[#1554D1] hover:bg-[#EDF2FA] focus-visible:outline-2 focus-visible:outline-offset-2'>
                                            {primary === 'compare' ? text.request : text.details}
                                        </a>
                                    </div>
                                </div>
                                <button type='button' className='mt-3 inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[#1554D1] underline underline-offset-4 focus-visible:outline-2'
                                    onClick={() => {
                                        setActive(null)
                                        document.getElementById('helper-option-' + service)?.focus()
                                    }}>{text.close}</button>
                            </div>
                        )
                    })}
                    <p className='mt-4 text-xs text-slate-600 sm:text-sm'>{text.safety}</p>
                    <noscript>
                        <ul className='mt-3 space-y-2'>
                            {situations.map(({service, page}) => <li key={service}><a className='text-[#1554D1] underline' href={trackedPath(page)}>{text.options[service][0]}</a></li>)}
                        </ul>
                    </noscript>
                </section>
            </Container>
        </div>
    )
}
