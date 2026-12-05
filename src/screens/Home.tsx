import { useEffect } from 'react'
import { useTranslation } from '@hooks/useTranslation'
import locales from '../content/locales.json'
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
import guidance from '../content/claim-guidance.json'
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

				{/* Next block for scroll animation anchor */}
				<div>
					<Services />

				</div>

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
                            <a className='rounded-full border border-[#1C68FF] px-5 py-2 text-sm font-semibold text-[#1C68FF]' href='/resources/'>{lang === 'ru' ? 'Все статьи' : lang === 'uk' ? 'Усі статті' : 'All articles'}</a>
                        </div>
                        <div className='grid gap-4 md:grid-cols-3'>
                            {articles.slice(0,3).map(article => <article key={article.slug} lang='en' className='flex flex-col gap-3 rounded-2xl border border-gray-200 bg-[#FAFAFA] p-6'>
                                <span className='text-xs font-semibold uppercase tracking-wide text-[#1C68FF]'>Claim guide</span>
                                <h3 className='text-lg font-semibold'><a href={'/resources/'+article.slug+'/'}>{article.title}</a></h3>
                                <p className='text-sm leading-relaxed'>{article.description}</p>
                                <a className='mt-auto text-sm font-semibold text-[#1C68FF] underline' href={'/resources/'+article.slug+'/'}>Read article →</a>
                            </article>)}
                        </div>
                    </section>
                </Container>
				<div id='payment'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Request a consultation")}</h2><p>{t("Call")} <a href='tel:+19169997975'>916-999-7975</a> {t("or")} <a href='mailto:collisionexperts.claims@gmail.com'>{t("email Collision Experts")}</a>.</p></section>}><Suspense fallback={<p role='status'>{t("Loading contact form...")}</p>}><ContactForm /></Suspense></DeferredSection>
				</div>

				<div id='faq'>
					<Faq />
                <Container className='my-6'>
                    <section aria-labelledby='claim-guidance-heading' className='rounded-2xl border border-gray-200 bg-white p-5 md:p-8'>
                        <h2 id='claim-guidance-heading' className='text-2xl font-semibold mb-4'>{t("Vehicle insurance claim questions")}</h2>
                        {guidance.faq.map(item => <details key={item.q} className='border-b border-gray-200 py-4'><summary className='font-semibold cursor-pointer'>{t(item.q)}</summary><p className='mt-3'>{t(item.a)}</p></details>)}
                    </section>
                    {locale && <section className='my-6 rounded-2xl border border-gray-200 bg-white p-5 md:p-8' aria-labelledby='local-faq-heading'><h2 id='local-faq-heading' className='text-2xl font-semibold mb-4'>{locale.faqHeading}</h2>{locale.faq.map(([q,a]) => <details key={q} className='border-b border-gray-200 py-4'><summary className='font-semibold cursor-pointer'>{q}</summary><p className='mt-3'>{a}</p></details>)}<p className='mt-4'>{locale.note}</p></section>}
                    
                </Container>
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
