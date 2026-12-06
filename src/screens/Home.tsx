import { useEffect } from 'react'
import { useTranslation } from '@hooks/useTranslation'
import locales from '../content/locales.json'
import articles from '../content/articles.json'
import ruArticles from '../content/articles-ru.json'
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
 const locale = locales.find(item => item.lang === lang)
 useEffect(() => { document.documentElement.lang = lang }, [lang])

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
                    <section aria-label={lang === 'ru' ? 'Наш опыт' : lang === 'uk' ? 'Наш досвід' : 'Our expertise'} className='grid grid-cols-2 gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-center md:grid-cols-4 md:p-6'>
                        {[
                            ['1,000+', lang === 'ru' ? 'Кейсов в работе за годы опыта' : lang === 'uk' ? 'Кейсів за роки досвіду' : 'Cases handled'],
                            ['BAR #313071', lang === 'ru' ? 'Регистрация в Калифорнии' : lang === 'uk' ? 'Реєстрація в Каліфорнії' : 'California registration'],
                            ['OEM', lang === 'ru' ? 'Процедуры производителя' : lang === 'uk' ? 'Процедури виробника' : 'Manufacturer repair procedures'],
                            [lang === 'ru' ? 'Независимая' : lang === 'uk' ? 'Незалежна' : 'Independent', lang === 'ru' ? 'Оценка повреждений' : lang === 'uk' ? 'Оцінка пошкоджень' : 'Damage assessments']
                        ].map(([title,description]) => <div key={title} className='p-2'><p className='text-lg font-bold text-[#1C68FF] md:text-2xl'>{title}</p><p className='mt-1 text-xs text-slate-600 md:text-sm'>{description}</p></div>)}
                    </section>
                </Container>
                {/* Next block for scroll animation anchor */}
				<div>
					<Services />

				</div>

				<Container className='my-12 md:my-16'><section aria-labelledby='specialty-services'><h2 id='specialty-services' className='mb-6 text-2xl font-semibold md:text-3xl'>{lang === 'ru' ? 'Специализированные услуги' : lang === 'uk' ? 'Спеціалізовані послуги' : 'Specialty Vehicle Services'}</h2><div className='grid gap-4 md:grid-cols-3'>{[{"slug":"classic-car-appraisals","en":["Classic & Collector Car Appraisals","Independent collision damage assessments and vehicle valuations for classic, vintage and collector cars."],"ru":["Оценка классических и коллекционных автомобилей","Оцениваем повреждения и стоимость ретроавтомобилей с учетом оригинальности, редкости, состояния и истории реставрации."],"uk":["Оцінка класичних і колекційних автомобілів","Оцінюємо пошкодження та вартість ретроавтомобілів з урахуванням оригінальності, рідкісності, стану та історії реставрації."]},{"slug":"exotic-car-appraisals","en":["Exotic & Luxury Vehicle Appraisals","Independent collision damage assessments for exotic, luxury and high-performance vehicles."],"ru":["Оценка экзотических и премиальных автомобилей","Независимая оценка повреждений дорогих, спортивных и экзотических автомобилей с учетом OEM-процедур и обоснованных оригинальных деталей."],"uk":["Оцінка екзотичних і преміальних автомобілів","Незалежна оцінка пошкоджень дорогих, спортивних та екзотичних автомобілів з урахуванням OEM-процедур і обґрунтованих оригінальних деталей."]},{"slug":"accident-towing","en":["Accident Towing Services","Towing assistance for Collision Experts customers who need vehicle transportation after an accident."],"ru":["Эвакуатор после ДТП","Помогаем клиентам организовать эвакуацию автомобиля после аварии для осмотра, оценки повреждений или ремонта."],"uk":["Евакуатор після ДТП","Допомагаємо клієнтам організувати евакуацію автомобіля після аварії для огляду, оцінки пошкоджень або ремонту."]}].map(item => <article key={item.slug} className='rounded-2xl border border-gray-200 bg-white p-6'><h3 className='text-lg font-semibold'><a href={(lang === 'en' ? '' : '/'+lang)+'/'+item.slug+'/'}>{item[lang][0]}</a></h3><p className='mt-3 text-sm leading-relaxed'>{item[lang][1]}</p><a className='mt-4 inline-block font-semibold text-[#1554D1] underline' href={(lang === 'en' ? '' : '/'+lang)+'/'+item.slug+'/'}>{lang === 'ru' ? 'Подробнее' : lang === 'uk' ? 'Докладніше' : 'Learn more'}</a></article>)}</div></section></Container>
<div className='overlap-next'>
					<Steps />
				</div>

				<div id='feedback' className='overlap-next'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Customer reviews")}</h2><p>{t("Read customer feedback when this section loads.")}</p></section>}><Suspense fallback={<p role='status'>{t("Loading reviews...")}</p>}><Feedback /></Suspense></DeferredSection>
					
				</div>

                <Container className='my-12 md:my-16'>
                    <section aria-labelledby='articles-heading'>
                        <div className='mb-6 flex flex-wrap items-center justify-between gap-4'>
                            <h2 id='articles-heading' className='text-2xl font-semibold md:text-3xl'>{lang === 'ru' ? 'Полезные статьи' : lang === 'uk' ? 'Корисні статті' : 'Featured Articles'}</h2>
                            <a className='rounded-full border border-[#1C68FF] px-5 py-2 text-sm font-semibold text-[#1C68FF]' href={lang === 'ru' ? '/ru/resources/' : '/resources/'}>{lang === 'ru' ? 'Все статьи' : lang === 'uk' ? 'Усі статті' : 'All articles'}</a>
                        </div>
                        <div className='grid gap-4 md:grid-cols-3'>
                            {(lang === 'ru' ? ruArticles : articles).slice(0,3).map(article => <article key={article.slug} lang={lang === 'ru' ? 'ru' : 'en'} className='flex flex-col gap-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] p-6'>
                                <span className='text-xs font-semibold uppercase tracking-wide text-[#1C68FF]'>{lang === 'ru' ? 'Экспертная статья' : 'Claim guide'}</span>
                                <h3 className='text-lg font-semibold'><a href={(lang === 'ru' ? '/ru/resources/' : '/resources/')+article.slug+'/'}>{article.title}</a></h3>
                                <p className='text-sm leading-relaxed'>{article.description}</p>
                                <a className='mt-auto text-sm font-semibold text-[#1C68FF] underline' href={(lang === 'ru' ? '/ru/resources/' : '/resources/')+article.slug+'/'}>{lang === 'ru' ? 'Читать статью' : 'Read article →'}</a>
                            </article>)}
                        </div>
                    </section>
                </Container>
				<Container className='my-12'><section className='rounded-2xl border border-gray-200 bg-white p-6 md:p-10'><h2 className='text-2xl font-semibold'>{lang === 'ru' ? 'Страховая занизила эстимейт?' : lang === 'uk' ? 'Страхова занизила кошторис?' : 'Insurance estimate too low?'}</h2><p className='my-4'>{lang === 'ru' ? 'Отправьте страховой эстимейт на рассмотрение.' : lang === 'uk' ? 'Надішліть страховий кошторис на розгляд.' : 'Submit your insurance estimate for review.'}</p><a className='inline-block rounded-full bg-[#1554D1] px-6 py-3 font-semibold text-white' href={(lang === 'en' ? '' : '/'+lang)+'/estimate-review/'}>{lang === 'ru' ? 'Отправить эстимейт' : lang === 'uk' ? 'Надіслати кошторис' : 'Submit estimate for review'}</a></section></Container>
                <div id='payment'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Request a consultation")}</h2><p>{t("Call")} <a href='tel:+19169997975'>916-999-7975</a> {t("or")} <a href='mailto:collisionexperts.claims@gmail.com'>{t("email Collision Experts")}</a>.</p></section>}><Suspense fallback={<p role='status'>{t("Loading contact form...")}</p>}><ContactForm /></Suspense></DeferredSection>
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
