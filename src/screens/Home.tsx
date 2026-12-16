import { useEffect } from 'react'
import { useTranslation } from '@hooks/useTranslation'
import locales from '../content/locales.json'
import spanishHome from '../content/spanish-home.json'
import articles from '../content/articles.json'
import Container from '@components/container/Container'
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
 const towingPath = (lang === 'en' ? '' : '/'+lang)+'/accident-towing/'
 const towing = lang==='ru' ? {
   title:'Эвакуатор после ДТП в Сакраменто 24/7',
   offer:'Бесплатная эвакуация для подходящих ДТП не по вашей вине.',
   text:'Поможем организовать доставку автомобиля в наш сервис North Highlands. Условия и наличие транспорта подтверждаем до выезда.',
   call:'Позвонить', more:'Условия эвакуации'
 } : lang==='uk' ? {
   title:'Евакуатор після ДТП у Сакраменто 24/7',
   offer:'Безкоштовна евакуація для відповідних ДТП не з вашої вини.',
   text:'Допоможемо організувати доставку авто до нашої майстерні North Highlands. Умови й наявність транспорту підтверджуємо до виїзду.',
   call:'Зателефонувати', more:'Умови евакуації'
 } : lang==='es' ? {
   title:'Grúa por accidente 24/7 en Sacramento',
   offer:'Traslado sin costo para casos elegibles en los que usted no tuvo la culpa.',
   text:'Coordinamos el traslado a Collision Experts en North Highlands. Confirmamos elegibilidad, cargos y disponibilidad antes del despacho.',
   call:'Llame ahora', more:'Ver condiciones de grúa'
 } : {
   title:'24/7 Accident Towing in Sacramento',
   offer:'Free towing for eligible not-at-fault drivers.',
   text:'We help coordinate transportation to Collision Experts in North Highlands. Eligibility and dispatch availability are confirmed before departure.',
   call:'Call now', more:'Towing details'
 }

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

                <Container className='my-6 md:my-8'>
                    <section aria-labelledby='accident-towing-heading' className='flex flex-col gap-5 rounded-2xl border border-[#dbe5ef] border-l-4 border-l-[#c92329] bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between md:p-8'>
                        <div className='max-w-2xl'>
                            <h2 id='accident-towing-heading' className='text-2xl font-bold leading-tight md:text-3xl'><a href={towingPath}>{towing.title}</a></h2>
                            <p className='mt-2 text-base font-semibold text-[#14532d] md:text-lg'>{towing.offer}</p>
                            <p className='mt-2 text-sm leading-relaxed text-slate-600 md:text-base'>{towing.text}</p>
                        </div>
                        <div className='flex shrink-0 flex-col gap-2'>
                            <a className='rounded-xl bg-[#187749] px-5 py-3 text-center font-semibold text-white hover:bg-[#105c36]' href='tel:+19169997975'>{towing.call}: 916-999-7975</a>
                            <a className='rounded-xl border border-[#1554D1] px-5 py-3 text-center font-semibold text-[#1554D1] hover:bg-blue-50' href={towingPath}>{towing.more}</a>
                        </div>
                    </section>
                </Container>
				<Container className='my-6 md:my-8'>
                    <section aria-label={lang === 'ru' ? 'Наш опыт' : lang === 'uk' ? 'Наш досвід' : t('Our expertise')} className='grid grid-cols-2 gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-center md:grid-cols-4 md:p-6'>
                        {[
                            ['1,000+', lang === 'ru' ? 'Кейсов в работе за годы опыта' : lang === 'uk' ? 'Кейсів за роки досвіду' : t('Cases handled')],
                            ['BAR #313071', lang === 'ru' ? 'Регистрация в Калифорнии' : lang === 'uk' ? 'Реєстрація в Каліфорнії' : t('California registration')],
                            ['OEM', lang === 'ru' ? 'Процедуры производителя' : lang === 'uk' ? 'Процедури виробника' : t('Manufacturer repair procedures')],
                            [lang === 'ru' ? 'Независимая' : lang === 'uk' ? 'Незалежна' : t('Independent'), lang === 'ru' ? 'Оценка повреждений' : lang === 'uk' ? 'Оцінка пошкоджень' : t('Damage assessments')]
                        ].map(([title,description]) => <div key={title} className='p-2'><p className='text-lg font-bold text-[#1C68FF] md:text-2xl'>{title}</p><p className='mt-1 text-xs text-slate-600 md:text-sm'>{description}</p></div>)}
                    </section>
                </Container>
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
