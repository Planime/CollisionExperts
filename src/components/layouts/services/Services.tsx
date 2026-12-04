import { useTranslation } from '@hooks/useTranslation'
// Updated Services.tsx with overlapping stack scroll
import { servicesList } from '@assets/services.data'
import { type FC, useEffect, useRef } from 'react'

import Block from '../Block'

import type { ServicesProps } from './services.types'


const Services: FC<ServicesProps> = ({ isMobileSlider }) => {
 const { t } = useTranslation()
	const servicesContainerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (isMobileSlider || !servicesContainerRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		const blocks =
			servicesContainerRef.current.querySelectorAll('.service-block')


		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		let cancelled = false
		let cleanup: (() => void) | undefined
		void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{gsap}, {ScrollTrigger}]) => {
			if (cancelled) return
			gsap.registerPlugin(ScrollTrigger)
		const ctx = gsap.context(() => {
			// Parallax + overlap stacking

			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			blocks.forEach((block: any, index: number) => {
				// Base parallax
				gsap.to(block.querySelector('.parallax-content'), {
					yPercent: -20,
					ease: 'none',
					scrollTrigger: {
						trigger: block,
						start: 'top bottom',
						end: 'bottom top',
						scrub: 1.2
					}
				})

				// Overlap stack effect
				if (index > 0) {
					gsap.fromTo(
						block,
						{ y: -60, opacity: 0.85, scale: 0.98 },
						{
							y: 0,
							opacity: 1,
							scale: 1,
							scrollTrigger: {
								trigger: block,
								start: 'top 85%',
								end: 'top 50%',
								scrub: true
							}
						}
					)
				}

				// Fade/scale when leaving
				if (index < blocks.length - 1) {
					gsap.fromTo(
						block,
						{
							opacity: 1,
							scale: 1
						},
						{
							opacity: 0.75,
							scale: 0.97,
							ease: 'none',
							scrollTrigger: {
								trigger: block,
								start: 'bottom 85%',
								end: 'bottom 60%',
								scrub: 1.2
							}
						}
					)
				}
			})
		}, servicesContainerRef)

			cleanup = () => ctx.revert()
		}).catch(() => { /* Content remains visible without animation. */ })
		return () => { cancelled = true; cleanup?.() }
	}, [isMobileSlider])

	return (
		<div id='service' className='relative' ref={servicesContainerRef}>
			<div className={isMobileSlider ? 'flex overflow-x-auto snap-x snap-mandatory md:flex-col' : 'flex flex-col'}>
					{servicesList.map(service => (
						<div
							key={service.id}
							className={isMobileSlider ? 'service-block relative z-10 min-w-full snap-start' : 'service-block relative z-10'}
						>
							<Block
								id={service.id}
								title={t(service.title)}
								imgUrl={service.imgUrl}
								imgUrl2x={service.imgUrl2x}
								subtitle={t(service.subtitle)}
								description={t(service.description)}
							/>
						</div>
					))}
				</div>
		</div>
	)
}

export default Services
