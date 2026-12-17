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
 const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)

 useEffect(() => { document.documentElement.lang = lang === 'es' ? 'es-US' : lang }, [lang])

	usePageMeta({
		title: locale ? locale.title + ' | Collision Experts' : 'Collision Experts | Auto Damage Estimates & Insurance Claim Help in Sacramento',
		description: locale?.description ??
			'Collision Experts in North Highlands & Sacramento, CA: independent auto damage estimates, supplements, total loss reviews, diminished value and insurance claim handling. Call 916-999-7975.',
		path: lang === 'en' ? '/' : '/'+lang+'/'
	})


	return (
		<div className='wrapper overflow-x-hidden'>
			<Header />
			<main>
				<div id='hero'>
					<Hero />

				</div>

				<Container className='pt-6 pb-6 md:pt-10 md:pb-10'>
                    <section aria-label={lang === 'ru' ? 'Наш опыт' : lang === 'uk' ? 'Наш досвід' : t('Our expertise')} className='grid grid-cols-2 gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-center md:grid-cols-4 md:p-6'>
                        {[
                            ['1,000+', lang === 'ru' ? 'Кейсов в работе за годы опыта' : lang === 'uk' ? 'Кейсів за роки досвіду' : t('Cases handled')],
                            ['BAR #313071', lang === 'ru' ? 'Регистрация в Калифорнии' : lang === 'uk' ? 'Реєстрація в Каліфорнії' : t('California registration')],
                            ['OEM', lang === 'ru' ? 'Процедуры производителя' : lang === 'uk' ? 'Процедури виробника' : t('Manufacturer repair procedures')],
                            [lang === 'ru' ? 'Независимая' : lang === 'uk' ? 'Незалежна' : t('Independent'), lang === 'ru' ? 'Оценка повреждений' : lang === 'uk' ? 'Оцінка пошкоджень' : t('Damage assessments')]
                        ].map(([title,description]) => <div key={title} className='p-2'><p className='text-lg font-bold text-[#1C68FF] md:text-2xl'>{title}</p><p className='mt-1 text-xs text-slate-600 md:text-sm'>{description}</p></div>)}
                    </section>
                </Container>
                <Container className='pb-8 md:pb-12'>
                    <aside id='bbb-accreditation' className='flex flex-col gap-4 rounded-xl border border-[#D8E5FB] border-l-4 border-l-[#1554D1] bg-[#F0F5FF] px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6 md:py-5' aria-labelledby='bbb-accreditation-title'>
                        <div className='min-w-0'>
                            <h2 id='bbb-accreditation-title' className='text-lg font-semibold text-[#173D84]'>{bbb.locales[lang].title}</h2>
                            <p className='mt-1 text-sm leading-normal text-slate-600'>{bbb.locales[lang].announcement}</p>
                        </div>
                        <a className='inline-flex min-h-11 w-fit max-w-full shrink-0 items-center justify-center rounded-lg border border-[#A8C2EF] bg-white px-4 py-2 text-center text-sm font-semibold text-[#1554D1] transition-colors hover:bg-[#E4EDFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554D1] sm:max-w-[40%]' href={bbb.profile} target='_blank' rel='noopener noreferrer'>{bbb.locales[lang].link}</a>
                    </aside>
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
<div className='overlap-next'>
					<Steps />
				</div>

				<div id='feedback' className='overlap-next'>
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
				<Container className='my-12'><section className='rounded-2xl border border-gray-200 bg-white p-6 md:p-10'><h2 className='text-2xl font-semibold'>{lang === 'ru' ? 'Нужна независимая оценка?' : lang === 'uk' ? 'Потрібна незалежна оцінка?' : t('Need an independent review?')}</h2><p className='my-4'>{lang === 'ru' ? 'Отправьте документы и расскажите, какая помощь вам нужна.' : lang === 'uk' ? 'Надішліть документи та розкажіть, яка допомога вам потрібна.' : t('Submit your documents and tell us how we can help.')}</p><a className='inline-block rounded-full bg-[#1554D1] px-6 py-3 font-semibold text-white' href={(lang === 'en' ? '' : '/'+lang)+'/estimate-review/'}>{lang === 'ru' ? 'Отправить заявку' : lang === 'uk' ? 'Надіслати заявку' : t('Request an Independent Review')}</a></section></Container>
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
