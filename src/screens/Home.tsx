import { FiActivity, FiAward, FiClipboard, FiCreditCard, FiFileText, FiMapPin, FiShield, FiTool, FiUsers } from 'react-icons/fi'
import { useEffect } from 'react'
import { useTranslation } from '@hooks/useTranslation'
import locales from '../content/locales.json'
import spanishHome from '../content/spanish-home.json'
import articles from '../content/articles.json'
import bbb from '../content/bbb-accreditation.json'
import Container from '@components/container/Container'
import AccidentHelper from '@components/layouts/accident-helper/AccidentHelper'
import Header from '@components/header/Header'
import Hero from '@components/layouts/Hero'
import Contacts from '@components/layouts/contacts/Contacts'
import Faq from '@components/layouts/faq/Faq'
import Footer from '@components/layouts/footer/Footer'
import Services from '@components/layouts/services/Services'
import Steps from '@components/layouts/steps/Steps'
import { lazy, Suspense } from 'react'
import usePageMeta from '@hooks/usePageMeta'
import DeferredSection from '@components/DeferredSection'

const ContactForm = lazy(() => import('@components/layouts/contact-form/ContactForm'))
const Feedback = lazy(() => import('@components/layouts/feedback/Feedback'))


function Home() {
 const {lang,t} = useTranslation()
 const trust = {
     en: { reviews: 'Read Customer Reviews', insurance: 'Insurance Claim Support', diagnostics: 'Advanced Diagnostics', local: 'Locally Owned & Operated', heading: 'Trusted. Registered. Independent.', clients: 'Clients Helped', registration: 'California registration', verifyBar: 'Verify BAR registration', oem: 'OEM Repair Procedures', independent: 'Independent Appraisals', noUpfront: 'No Upfront Payment', results: 'Results-Driven Service', qualifying: 'For qualifying cases' },
     ru: { reviews: 'Читать отзывы клиентов', insurance: 'Помощь со страховыми', diagnostics: 'Расширенная диагностика', local: 'Местная компания', heading: 'Доверие. Регистрация. Независимость.', clients: 'Клиентов получили помощь', registration: 'Регистрация в Калифорнии', verifyBar: 'Проверить регистрацию BAR', oem: 'Процедуры ремонта производителя', independent: 'Независимая оценка авто', noUpfront: 'Без предоплаты', results: 'Работаем на результат', qualifying: 'Для подходящих страховых случаев' },
     uk: { reviews: 'Читати відгуки клієнтів', insurance: 'Допомога зі страховими', diagnostics: 'Розширена діагностика', local: 'Місцева компанія', heading: 'Довіра. Реєстрація. Незалежність.', clients: 'Клієнтів отримали допомогу', registration: 'Реєстрація в Каліфорнії', verifyBar: 'Перевірити реєстрацію BAR', oem: 'Процедури ремонту виробника', independent: 'Незалежна оцінка авто', noUpfront: 'Без передоплати', results: 'Працюємо на результат', qualifying: 'Для відповідних страхових випадків' },
     es: { reviews: 'Leer reseñas de clientes', insurance: 'Apoyo con reclamaciones de seguros', diagnostics: 'Diagnóstico avanzado', local: 'Empresa local', heading: 'Confianza. Registro. Independencia.', clients: 'Clientes atendidos', registration: 'Registro en California', verifyBar: 'Verificar registro BAR', oem: 'Procedimientos de reparación OEM', independent: 'Tasaciones independientes', noUpfront: 'Sin pago por adelantado', results: 'Enfocados en resultados', qualifying: 'Para casos que califican' },
 }[lang]
 const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)

 useEffect(() => { document.documentElement.lang = lang === 'es' ? 'es-US' : lang }, [lang])

	usePageMeta({
		title: locale ? locale.title + ' | Collision Experts' : 'Collision Experts | Auto Damage Estimates & Insurance Claim Help in Sacramento',
		description: locale?.description ??
			'Collision Experts in North Highlands & Sacramento, CA: independent auto damage estimates, supplements, total loss reviews, diminished value and insurance claim handling. Call 916-999-7975.',
		path: lang === 'en' ? '/' : '/'+lang+'/'
	})


	return (
		<div className='wrapper ce-home overflow-x-hidden'>
			<Header />
			<main>
				<div id='hero'>
					<Hero />

				</div>

				<Container className='ce-trust'>
                    <section id='bbb-accreditation' aria-labelledby='trust-credentials-heading' className='rounded-2xl border border-gray-200 bg-white px-4 py-5 text-center md:px-8 md:py-7'>
                        <h2 id='trust-credentials-heading' className='text-xl font-semibold text-slate-900 md:text-2xl'>{trust.heading}</h2>
                        <div role='region' aria-labelledby='trust-credentials-heading' tabIndex={0} className='mt-4 overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554D1] md:mt-6'>
                        <div className='grid min-w-[560px] grid-cols-4 divide-x divide-gray-200'>
                            <div className='flex min-w-0 flex-col items-center gap-2 px-2 py-2 md:px-3'>
                                <FiAward aria-hidden='true' className='h-7 w-7 text-[#1554D1]' />
                                <h3 className='text-xl font-bold text-[#1C68FF] md:text-2xl'>BBB</h3>
                                <p className='text-sm font-medium text-slate-700'>{bbb.locales[lang].title}</p>
                                <a className='mt-auto inline-flex min-h-11 items-center justify-center rounded text-sm font-semibold text-[#1554D1] underline underline-offset-4 hover:text-[#173D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554D1]' href={bbb.profile} target='_blank' rel='noopener noreferrer'>{bbb.locales[lang].link}</a>
                            </div>
                            <div className='flex min-w-0 flex-col items-center gap-2 px-2 py-2 md:px-3'>
                                <FiShield aria-hidden='true' className='h-7 w-7 text-[#1554D1]' />
                                <h3 className='text-xl font-bold text-[#1C68FF] md:text-2xl'>BAR #313071</h3>
                                <p className='text-sm font-medium text-slate-700'>{trust.registration}</p>
                                <a className='mt-auto inline-flex min-h-11 items-center justify-center rounded text-sm font-semibold text-[#1554D1] underline underline-offset-4 hover:text-[#173D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554D1]' href='https://search.dca.ca.gov/advanced?BD=21' target='_blank' rel='noopener noreferrer'>{trust.verifyBar}</a>
                            </div>
                            <div className='flex min-w-0 flex-col items-center gap-2 px-2 py-2 md:px-3'>
                                <FiUsers aria-hidden='true' className='h-7 w-7 text-[#1554D1]' />
                                <h3 className='text-xl font-bold text-[#1C68FF] md:text-2xl'>1,000+</h3>
                                <p className='text-sm font-medium text-slate-700'>{trust.clients}</p>
                                <a className='mt-auto inline-flex min-h-11 items-center justify-center rounded text-sm font-semibold text-[#1554D1] underline underline-offset-4 hover:text-[#173D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554D1]' href='#feedback'>{trust.reviews}</a>
                            </div>
                            <div className='flex min-w-0 flex-col items-center gap-2 px-2 py-2 md:px-3'>
                                <FiCreditCard aria-hidden='true' className='h-7 w-7 shrink-0 text-[#1554D1]' />
                                <h3 className='break-words text-xl font-bold leading-tight text-[#1C68FF] md:text-2xl'>{trust.noUpfront}</h3>
                                <p className='text-sm font-medium text-slate-700'>{trust.results}</p>
                                <p className='mt-auto flex min-h-11 items-center text-xs leading-snug text-slate-600'>{trust.qualifying}</p>
                            </div>
                        </div>
                        </div>
                        <ul className='mt-4 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-gray-200 pt-5 md:mt-6 md:grid-cols-5 md:gap-x-3 md:pt-6'>
                            {[
                                { Icon: FiTool, label: trust.oem },
                                { Icon: FiClipboard, label: trust.independent },
                                { Icon: FiFileText, label: trust.insurance },
                                { Icon: FiActivity, label: trust.diagnostics },
                                { Icon: FiMapPin, label: trust.local },
                            ].map(({ Icon, label }, index) => (
                                <li key={label} className={`flex min-w-0 flex-col items-center gap-2 px-1 text-center text-sm font-medium leading-snug text-slate-700 ${index === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
                                    <Icon aria-hidden='true' className='h-6 w-6 shrink-0 text-[#1554D1]' />
                                    <span className='break-words'>{label}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </Container>
                <AccidentHelper />
                {lang === 'es' && (
                    <Container className='my-12 md:my-16'><section aria-labelledby='spanish-services-heading'>
                        <h2 id='spanish-services-heading' className='mb-6 text-2xl font-semibold md:text-3xl'>Nuestros servicios</h2>
                        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>{spanishHome.services.map(([slug,name,description])=><article key={slug} className='rounded-2xl border border-gray-200 bg-white p-5'><h3 className='text-lg font-semibold'><a href={'/es/'+slug+'/'}>{name}</a></h3><p className='mt-3 text-sm leading-relaxed text-slate-600'>{description}</p><a className='mt-4 inline-block text-sm font-semibold text-[#1554D1] underline' href={'/es/'+slug+'/'}>Ver servicio</a></article>)}</div>
                    </section></Container>
                )}
                {/* Next block for scroll animation anchor */}
				<div>
					<Services />

				</div>

				{lang !== 'es' && <Container className='my-12 md:my-16'><section aria-labelledby='specialty-services'><h2 id='specialty-services' className='mb-6 text-2xl font-semibold md:text-3xl'>{lang === 'ru' ? 'Специализированные услуги' : lang === 'uk' ? 'Спеціалізовані послуги' : t('Specialty Vehicle Services')}</h2><div className='grid gap-4 md:grid-cols-2'>{[{"slug":"classic-car-appraisals","en":["Classic & Collector Car Appraisals","Independent collision damage assessments and vehicle valuations for classic, vintage and collector cars."],"ru":["Оценка классических и коллекционных автомобилей","Оцениваем повреждения и стоимость ретроавтомобилей с учетом оригинальности, редкости, состояния и истории реставрации."],"uk":["Оцінка класичних і колекційних автомобілів","Оцінюємо пошкодження та вартість ретроавтомобілів з урахуванням оригінальності, рідкісності, стану та історії реставрації."]},{"slug":"exotic-car-appraisals","en":["Exotic & Luxury Vehicle Appraisals","Independent collision damage assessments for exotic, luxury and high-performance vehicles."],"ru":["Оценка экзотических и премиальных автомобилей","Независимая оценка повреждений дорогих, спортивных и экзотических автомобилей с учетом OEM-процедур и обоснованных оригинальных деталей."],"uk":["Оцінка екзотичних і преміальних автомобілів","Незалежна оцінка пошкоджень дорогих, спортивних та екзотичних автомобілів з урахуванням OEM-процедур і обґрунтованих оригінальних деталей."]}].map(item => <article key={item.slug} className='rounded-2xl border border-gray-200 bg-white p-6'><h3 className='text-lg font-semibold'><a href={(lang === 'en' ? '' : '/'+lang)+'/'+item.slug+'/'}>{item[lang][0]}</a></h3><p className='mt-3 text-sm leading-relaxed'>{item[lang][1]}</p><a className='mt-4 inline-block font-semibold text-[#1554D1] underline' href={(lang === 'en' ? '' : '/'+lang)+'/'+item.slug+'/'}>{item[lang][0]}</a></article>)}</div></section></Container>}
<div className='overlap-next ce-process'>
					<Steps />
				</div>

				<div id='feedback' className='overlap-next scroll-mt-24'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Customer reviews")}</h2><p>{t("Read customer feedback when this section loads.")}</p></section>}><Suspense fallback={<p role='status'>{t("Loading reviews...")}</p>}><Feedback /></Suspense></DeferredSection>
					
				</div>

                <Container className='my-12 md:my-16'>
                    <section aria-labelledby='articles-heading'>
                        <div className='mb-6 flex flex-wrap items-center justify-between gap-4'>
                            <h2 id='articles-heading' className='text-2xl font-semibold md:text-3xl'>{lang === 'ru' ? 'Полезные статьи' : lang === 'uk' ? 'Корисні статті' : t('Featured Articles')}</h2>
                            <a className='rounded-full border border-[#1C68FF] px-5 py-2 text-sm font-semibold text-[#1C68FF]' href={lang==='es'?'/es/resources/':'/resources/'}>{lang === 'ru' ? 'Все статьи' : lang === 'uk' ? 'Усі статті' : t('All articles')}</a>
                        </div>
                        <div className='grid gap-4 md:grid-cols-3'>
                            {articles.slice(0,3).map(article => <article key={article.slug} lang={lang==='es'?'es-US':'en'} className='flex flex-col gap-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] p-6'>
                                <span className='text-xs font-semibold uppercase tracking-wide text-[#1C68FF]'>{lang==='es'?t('Claim guide'):'Claim guide'}</span>
                                <h3 className='text-lg font-semibold'><a href={(lang==='es'?'/es':'')+'/resources/'+article.slug+'/'}>{lang==='es'?t(article.title):article.title}</a></h3>
                                <p className='text-sm leading-relaxed'>{lang==='es'?t(article.description):article.description}</p>
                                <a className='mt-auto text-sm font-semibold text-[#1C68FF] underline' href={(lang==='es'?'/es':'')+'/resources/'+article.slug+'/'}>{lang==='es'?t('Read article →'):'Read article →'}</a>
                            </article>)}
                        </div>
                    </section>
                </Container>
				<Container className='ce-invite my-12'><section className='rounded-2xl border border-gray-200 bg-white p-6 md:p-10'><h2 className='text-2xl font-semibold'>{lang === 'ru' ? 'Нужна независимая оценка?' : lang === 'uk' ? 'Потрібна незалежна оцінка?' : t('Need an independent review?')}</h2><p className='my-4'>{lang === 'ru' ? 'Отправьте документы и расскажите, какая помощь вам нужна.' : lang === 'uk' ? 'Надішліть документи та розкажіть, яка допомога вам потрібна.' : t('Submit your documents and tell us how we can help.')}</p>{lang === 'ru' && <p className='mb-4'><a className='font-semibold text-[#1554D1] underline underline-offset-4' href='/ru/collision-estimates/'>Как переоценить авто после ДТП или аварии</a></p>}<a className='inline-block rounded-full bg-[#1554D1] px-6 py-3 font-semibold text-white' href={(lang === 'en' ? '' : '/'+lang)+'/estimate-review/'}>{lang === 'ru' ? 'Отправить заявку' : lang === 'uk' ? 'Надіслати заявку' : t('Request an Independent Review')}</a></section></Container>
                <div id='payment'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Request a consultation")}</h2><p>{t("Call")} <a href='tel:+19169997975'>916-999-7975</a> {t("or")} <a href='mailto:claims@collisionexperts.us'>{t("email Collision Experts")}</a>.</p></section>}><Suspense fallback={<p role='status'>{t("Loading contact form...")}</p>}><ContactForm /></Suspense></DeferredSection>
				</div>

				<div id='faq'>
					<Faq />

				</div>

				<div id='contact'>
					<Contacts />
				</div>

				
				
			</main>
			<Footer />
		</div>
	)
}

export default Home
