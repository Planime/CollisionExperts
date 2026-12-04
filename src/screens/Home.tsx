import { useEffect } from 'react'
import { useTranslation } from '@hooks/useTranslation'
import locales from '../content/locales.json'
import cities from '../content/cities.json'
import Container from '@components/container/Container'
import Header from '@components/header/Header'
import Hero from '@components/layouts/Hero'
import Banner from '@components/layouts/banner/Banner'
import Contacts from '@components/layouts/contacts/Contacts'
import Faq from '@components/layouts/faq/Faq'
import Footer from '@components/layouts/footer/Footer'
import Services from '@components/layouts/services/Services'
import Steps from '@components/layouts/steps/Steps'
import useLenis from '@hooks/useLenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import usePageMeta from '@hooks/usePageMeta'
import guidance from '../content/claim-guidance.json'
import DeferredSection from '@components/DeferredSection'

const ContactForm = lazy(() => import('@components/layouts/contact-form/ContactForm'))
const Feedback = lazy(() => import('@components/layouts/feedback/Feedback'))


function Home() {
 const {lang,t} = useTranslation()
 const locale = locales.find(item => item.lang === lang)
 useEffect(() => { document.documentElement.lang = lang }, [lang])
	const heroRef = useRef(null)
	const nextRef = useRef(null)

	usePageMeta({
		title: locale ? locale.title + ' | Collision Experts' : 'Collision Experts | Auto Damage Estimates & Insurance Claim Help in Sacramento',
		description: locale?.description ??
			'Collision Experts in North Highlands & Sacramento, CA: independent auto damage estimates, supplements, total loss reviews, diminished value and insurance claim handling. Call 916-999-7975.',
		path: lang === 'en' ? '/' : '/'+lang+'/'
	})

	useLenis()

	useLayoutEffect(() => {
		gsap.registerPlugin(ScrollTrigger)
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		const ctx = gsap.context(() => {
			// Параллакс только для hero
			gsap.to('#hero .parallax-bg', {
				y: '-20%',
				scrollTrigger: {
					trigger: heroRef.current,
					start: 'top top',
					end: 'bottom top',
					scrub: true
				}
			})

			gsap.to('#hero .hero-content', {
				y: '-10%',
				opacity: 0.7,
				scrollTrigger: {
					trigger: heroRef.current,
					start: 'top top',
					end: 'bottom top',
					scrub: true
				}
			})

			// Next block reveal
			gsap.from(nextRef.current, {
				y: 100,
				opacity: 1,
				scrollTrigger: {
					trigger: nextRef.current,
					start: 'top 80%',
					end: 'top 50%',
					scrub: true
				}
			})

			// Параллакс для остальных секций отключен
		})

		return () => ctx.revert()
	}, [])

	return (
		<div className='wrapper overflow-x-hidden'>
			<Header />
			<main>
				<div id='hero' ref={heroRef}>
					<Hero />

				</div>

				{/* Next block for scroll animation anchor */}
				<div ref={nextRef}>
					<Services />
				</div>

				<div className='overlap-next'>
					<Steps />
				</div>

				<div id='feedback' className='overlap-next'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Customer reviews")}</h2><p>{t("Read customer feedback when this section loads.")}</p></section>}><Suspense fallback={<p role='status'>{t("Loading reviews...")}</p>}><Feedback /></Suspense></DeferredSection>
				</div>

				<div id='payment'>
					<DeferredSection fallback={<section className='p-6'><h2 className='text-2xl font-semibold'>{t("Request a consultation")}</h2><p>{t("Call")} <a href='tel:+19169997975'>916-999-7975</a> {t("or")} <a href='mailto:collisionexperts.claims@gmail.com'>{t("email Collision Experts")}</a>.</p></section>}><Suspense fallback={<p role='status'>{t("Loading contact form...")}</p>}><ContactForm /></Suspense></DeferredSection>
				</div>

				<div id='faq'>
					<Faq />
                <Container className='my-12'>
                    <section aria-labelledby='claim-guidance-heading'>
                        <h2 id='claim-guidance-heading' className='text-2xl font-semibold mb-4'>{t("Vehicle insurance claim questions")}</h2>
                        {guidance.faq.map(item => <details key={item.q} className='border-b border-gray-200 py-4'><summary className='font-semibold cursor-pointer'>{t(item.q)}</summary><p className='mt-3'>{t(item.a)}</p></details>)}
                    </section>
                    <section className='my-10' aria-labelledby='case-study-heading'>
                        <h2 id='case-study-heading' className='text-2xl font-semibold mb-4'>{t('Case study:')} {t(guidance.story.title)}</h2>
                        <p>{t(guidance.story.body)}</p>
                        <p className='mt-3'><a className='text-accent underline' href='/case-studies/'>{t("View our case studies")}</a></p>
                        <p className='mt-3'><a className='text-accent underline' href='/total-loss/'>{t("Total loss valuations")}</a>{' | '}<a className='text-accent underline' href='/appraisal-clause/'>{t("Appraisal clause services")}</a></p>
                    </section>
                </Container>
				</div>

				<div id='contact'>
					<Contacts />
				</div>

				<Container className='my-28'>
					<Banner />
				</Container>
				<Container className='my-12'>
					<section aria-labelledby='service-area-heading' className='mb-10'>
						<h2 id='service-area-heading' className='text-2xl font-semibold mb-4'>{t("Auto damage assessments in Greater Sacramento")}</h2>
						<p className='mb-3'>{t("Visit our North Highlands facility for independent collision estimates, insurance supplements, diminished value assessments, total loss reviews, appraisal clause services and collision repair. We welcome customers from Sacramento, Roseville, Citrus Heights, Rancho Cordova, Folsom, Elk Grove, Rocklin and Antelope.")}</p>
						<address className='not-italic mb-3'>6315 Watt Ave #117, North Highlands, CA 95660</address>
						<a className='text-accent underline' href='https://www.google.com/maps/search/?api=1&query=6315+Watt+Ave+%23117+North+Highlands+CA+95660'>{t("Get directions")}</a>{' | '}
						<a className='text-accent underline' href='tel:+19169997975'>{t("Call 916-999-7975")}</a>
					</section>
					<p className='mb-6'><a className='text-accent underline' href='/about-us/'>{t("About Collision Experts")}</a> - {t("learn about our independent assessments and repair facility.")}</p>
					<p className='mb-6'><a className='text-accent underline' href='/resources/'>{t("Vehicle insurance claim guides")}</a> - {t("practical information about estimates and valuation disputes.")}</p>
					<p className='mb-6'><a className='text-accent underline' href='/vehicle-brands/'>{t("Explore vehicle brands")}</a> - {t("vehicle-specific assessment and valuation considerations.")}</p>
					<nav className='mb-10' aria-label={t('Service areas')}><h2 className='text-2xl font-semibold mb-4'>{t('Service areas')}</h2><ul className='grid gap-3 sm:grid-cols-2'>{cities.map(city => <li key={city.slug}><a className='text-accent underline' href={'/service-areas/'+city.slug+'/'} hrefLang='en'>{city.name}</a></li>)}</ul><p className='mt-3'><a className='text-accent underline' href='/service-areas/' hrefLang='en'>{t('All service areas')}</a>{lang !== 'en' && ' (EN)'}</p></nav>
					<nav aria-label='Explore our services'>
						<h2 className='text-2xl font-semibold mb-4'>{t("Explore our services")}</h2>
						<ul className='grid gap-3 sm:grid-cols-2'>
							<li><a className='text-accent underline' href='/collision-estimates/'>{t("Collision Damage Estimates")}</a></li>
							<li><a className='text-accent underline' href='/insurance-supplements/'>{t("Insurance Supplement Estimates")}</a></li>
							<li><a className='text-accent underline' href='/diminished-value/'>{t("Diminished Value")}</a></li>
							<li><a className='text-accent underline' href='/total-loss/'>{t("Total Loss Valuations")}</a></li>
							<li><a className='text-accent underline' href='/appraisal-clause/'>{t("Appraisal Clause")}</a></li>
							<li><a className='text-accent underline' href='/vehicle-inspections/'>{t("Post-Accident Inspections")}</a></li>
							<li><a className='text-accent underline' href='/collision-repair/'>{t("Collision Repair")}</a></li>
							<li><a className='text-accent underline' href='/truck-estimates/'>{t("Commercial Truck Estimates")}</a></li>
						</ul>
					</nav>
				</Container>
			</main>
			<Footer />
		</div>
	)
}

export default Home
