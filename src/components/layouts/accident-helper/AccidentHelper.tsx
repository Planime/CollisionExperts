import { useEffect, useState } from 'react'
import Container from '@components/container/Container'
import { useTranslation } from '@hooks/useTranslation'

const situations = [
    { service: 'accident-towing', primary: 'call', page: 'accident-towing' },
    { service: 'collision-estimates', primary: 'request', page: 'collision-estimates' },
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
    options: Record<Service, [label: string, guidance: string]>
}

const copy: Record<Lang, Copy> = {
    en: {
        heading: 'What happened to your car?',
        intro: 'Choose your situation and find the right next step.',
        safety: 'If anyone is injured or in immediate danger, call 911.',
        request: 'Request a review',
        details: 'Service details',
        call: 'Call 916-999-7975',
        compare: 'Compare your offer',
        options: {
            'accident-towing': ['I need towing after an accident', 'Contact us to coordinate transport to our North Highlands facility. We will confirm availability, eligibility and towing terms.'],
            'collision-estimates': ['I need an accident repair estimate', 'Send any existing estimate or damage photos. We can discuss an independent assessment, repair costs and whether an inspection is needed.'],
            'total-loss-offer-review': ['My total loss offer seems too low', 'Compare the insurer’s vehicle value with your own market estimate. We can review the valuation report and discuss appraisal options.'],
            'total-loss': ['My car was declared a total loss', 'Share the insurer’s valuation report, VIN and mileage. We can review the pre-loss value and discuss an independent appraisal.'],
            'diminished-value': ['My car lost value after an accident', 'After repairs, share your repair records and vehicle details so we can assess whether an independent diminished value evaluation is appropriate.'],
            'independent-car-appraisal': ['I need an independent auto appraisal', 'Tell us what you need evaluated and share available documents. We can confirm the scope and next steps for an independent appraisal.'],
        },
    },
    ru: {
        heading: 'Что произошло с вашим автомобилем?',
        intro: 'Выберите свою ситуацию, чтобы узнать, что делать дальше.',
        safety: 'Если есть пострадавшие или непосредственная опасность, звоните 911.',
        request: 'Отправить заявку',
        details: 'Подробнее об услуге',
        call: 'Позвонить 916-999-7975',
        compare: 'Сравнить оценку',
        options: {
            'accident-towing': ['Нужен эвакуатор после ДТП', 'Свяжитесь с нами, чтобы организовать доставку автомобиля в наш центр в North Highlands. Подтвердим доступность, условия и возможность эвакуации.'],
            'collision-estimates': ['Нужен эстимейт после ДТП', 'Пришлите имеющийся эстимейт или фотографии повреждений. Обсудим независимую оценку, стоимость ремонта и необходимость осмотра.'],
            'total-loss-offer-review': ['Страховая занизила оценку Total Loss', 'Сравните стоимость автомобиля по отчету страховой со своей оценкой рынка. Мы можем проверить отчет и обсудить варианты независимой оценки.'],
            'total-loss': ['Автомобиль признан Total Loss', 'Пришлите отчет страховой о стоимости автомобиля, VIN и пробег. Мы можем проверить стоимость до ДТП и обсудить независимую оценку.'],
            'diminished-value': ['Автомобиль потерял стоимость после ДТП', 'После ремонта предоставьте документы о ремонте и данные авто. Мы обсудим целесообразность независимой оценки потери рыночной стоимости.'],
            'independent-car-appraisal': ['Нужна независимая автооценка', 'Расскажите, что нужно оценить, и предоставьте имеющиеся документы. Мы согласуем объем независимой оценки и следующие шаги.'],
        },
    },
    uk: {
        heading: 'Що сталося з вашим автомобілем?',
        intro: 'Оберіть свою ситуацію, щоб дізнатися, що робити далі.',
        safety: 'Якщо є постраждалі або безпосередня небезпека, телефонуйте 911.',
        request: 'Надіслати заявку',
        details: 'Докладніше про послугу',
        call: 'Зателефонувати 916-999-7975',
        compare: 'Порівняти оцінку',
        options: {
            'accident-towing': ['Потрібен евакуатор після ДТП', 'Зв’яжіться з нами, щоб організувати доставку авто до нашого центру в North Highlands. Підтвердимо доступність і умови евакуації.'],
            'collision-estimates': ['Потрібен кошторис після ДТП', 'Надішліть наявний кошторис або фото пошкоджень. Обговоримо незалежну оцінку, вартість ремонту та потребу в огляді.'],
            'total-loss-offer-review': ['Страхова занизила оцінку Total Loss', 'Порівняйте вартість авто за звітом страхової зі своєю ринковою оцінкою. Ми можемо перевірити звіт та обговорити варіанти незалежної оцінки.'],
            'total-loss': ['Автомобіль визнано Total Loss', 'Надішліть звіт страхової про вартість авто, VIN і пробіг. Ми можемо перевірити вартість до ДТП та обговорити незалежну оцінку.'],
            'diminished-value': ['Автомобіль втратив вартість після ДТП', 'Після ремонту надайте документи про ремонт і дані авто. Ми обговоримо доцільність незалежної оцінки втрати ринкової вартості.'],
            'independent-car-appraisal': ['Потрібна незалежна оцінка авто', 'Розкажіть, що потрібно оцінити, і надайте наявні документи. Ми погодимо обсяг незалежної оцінки та наступні кроки.'],
        },
    },
    es: {
        heading: '¿Qué le pasó a su auto?',
        intro: 'Elija su situación para saber cuál es el siguiente paso.',
        safety: 'Si hay heridos o peligro inmediato, llame al 911.',
        request: 'Solicitar una revisión',
        details: 'Detalles del servicio',
        call: 'Llamar al 916-999-7975',
        compare: 'Comparar su oferta',
        options: {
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

    const trackedPath = (path: string, service?: Service) => {
        const params = new URLSearchParams()
        if (service) params.set('service', service)
        params.set('from', 'accident-helper')
        new URLSearchParams(attribution).forEach((value, key) => params.set(key, value))
        return prefix + '/' + path + '/?' + params.toString()
    }

    return (
        <Container className='pb-8 md:pb-12'>
            <section id='accident-helper' aria-labelledby='accident-helper-heading' className='rounded-3xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 md:p-8'>
                <h2 id='accident-helper-heading' className='text-2xl font-semibold leading-tight md:text-3xl'>{text.heading}</h2>
                <p className='mt-2 text-sm text-slate-600 md:text-base'>{text.intro}</p>
                <p className='mt-2 text-sm font-medium text-slate-700'>{text.safety}</p>
                <div className='mt-5 grid items-start gap-2.5 sm:grid-cols-2 lg:grid-cols-3'>
                    {situations.map(({ service, primary, page }) => {
                        const [label, guidance] = text.options[service]
                        const selected = active === service
                        const servicePage = trackedPath(page)
                        const requestPage = trackedPath('estimate-review', service)
                        const primaryHref = primary === 'call' ? 'tel:+19169997975' : primary === 'compare' ? servicePage + '#offer-calculator' : requestPage
                        const secondaryHref = primary === 'compare' ? requestPage : servicePage
                        return (
                            <details key={service} open={selected} data-accident-helper-service={service}
                                className='group overflow-hidden rounded-xl border border-gray-200 bg-[#F7F8FA] open:border-[#1554D1] open:bg-white'>
                                <summary className='flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold leading-snug text-[#17212e] hover:bg-[#EDF2FA] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#1554D1] md:min-h-[68px] md:text-base [&::-webkit-details-marker]:hidden'
                                    onClick={event => {
                                        event.preventDefault()
                                        setActive(selected ? null : service)
                                        if (!selected) track('accident_helper_select', service, lang)
                                    }}>
                                    <span>{label}</span>
                                    <span aria-hidden='true' className='shrink-0 text-xl font-normal text-[#1554D1] group-open:rotate-45'>+</span>
                                </summary>
                                <div className='border-t border-gray-200 px-4 pt-3 pb-4'>
                                    <p className='text-sm leading-relaxed text-slate-700'>{guidance}</p>
                                    <div className='mt-3 flex flex-col gap-2'>
                                        <a href={primaryHref} data-accident-helper-action={primary}
                                            onClick={() => track('accident_helper_action', service, lang, primary)}
                                            className={'inline-flex min-h-[46px] items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 ' + (primary === 'call' ? 'bg-[#c92329] hover:bg-[#aa2024]' : 'bg-[#1554D1] hover:bg-[#1246ab]')}>
                                            {text[primary]}
                                        </a>
                                        <a href={secondaryHref} data-accident-helper-action={primary === 'compare' ? 'request' : 'details'}
                                            onClick={() => track('accident_helper_action', service, lang, primary === 'compare' ? 'request' : 'details')}
                                            className='inline-flex min-h-[44px] items-center justify-center rounded-xl border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-[#1554D1] hover:bg-[#EDF2FA] focus-visible:outline-2 focus-visible:outline-offset-2'>
                                            {primary === 'compare' ? text.request : text.details}
                                        </a>
                                    </div>
                                </div>
                            </details>
                        )
                    })}
                </div>
            </section>
        </Container>
    )
}
