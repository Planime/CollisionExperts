// Improved Block.tsx with smoother opacity/scale easing
import { useTranslation } from '@hooks/useTranslation'
import Container from '@components/container/Container'
import { type FC, useEffect, useRef } from 'react'


type BlockProps = {
	title: string
	imgUrl: string
	subtitle: string
	description: string
	imgUrl2x?: string
	id?: string
}

const Block: FC<BlockProps> = ({
	description,
	title,
	imgUrl,
	imgUrl2x,
	subtitle,
	id
}) => {
	const {t, lang}=useTranslation()
	const isEmergencyTowing = id === 'emergency-towing'
	const isIndependentAppraisal = id === 'independent'
	const isTotalLoss = id === 'total'
	const offerReviewPath = (lang === 'en' ? '' : '/' + lang) + '/total-loss-offer-review/'
	const appraisalPath = (lang === 'en' ? '' : '/' + lang) + '/independent-car-appraisal/'
	const towingPath = (lang === 'en' ? '' : '/' + lang) + '/accident-towing/'
	const sectionRef = useRef<HTMLDivElement | null>(null)
	const containerRef = useRef<HTMLDivElement | null>(null)

	const serviceTextRef = useRef<HTMLDivElement | null>(null)
	const titleRef = useRef<HTMLHeadingElement | null>(null)
	const subtitleRef = useRef<HTMLParagraphElement | null>(null)
	const textBlockRef = useRef<HTMLDivElement | null>(null)
	const imageBlockRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		if (!sectionRef.current) return


		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		let cancelled = false
		let cleanup: (() => void) | undefined
		void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{gsap}, {ScrollTrigger}]) => {
			if (cancelled) return
			gsap.registerPlugin(ScrollTrigger)
		const ctx = gsap.context(() => {
			const textTl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 85%',
					end: 'center 60%',
					toggleActions: 'play none none none'
				}
			})

			textTl
				.fromTo(
					serviceTextRef.current,
					{ x: 12 },
					{ x: 0, duration: 0.45, ease: 'power3.out' }
				)
				.fromTo(
					titleRef.current,
					{ x: 12 },
					{ x: 0, duration: 0.45, ease: 'power3.out' },
					'-=0.4'
				)
				.fromTo(
					subtitleRef.current,
					{ x: 12 },
					{ x: 0, duration: 0.45, ease: 'power3.out' },
					'-=0.8' // запускаем раньше
				)

			const contentTl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top 75%',
					end: 'center 40%',
					toggleActions: 'play none none none'
				}
			})

			contentTl
				.fromTo(
					textBlockRef.current,
					{ y: 12, scale: 0.99 },
					{
						y: 0,
						scale: 1,
						duration: 0.45,
						ease: 'power3.out'
					}
				)
				.fromTo(
					imageBlockRef.current,
					{ y: 12, scale: 0.99 },
					{
						y: 0,
						scale: 1,
						duration: 0.45,
						ease: 'power3.out'
					},
					'-=0.7'
				)
		}, sectionRef)

			cleanup = () => ctx.revert()
		}).catch(() => { /* Content remains visible without animation. */ })
		return () => { cancelled = true; cleanup?.() }
	}, [])

	return (
		<section
			id={id}
			className='service-section relative flex items-center py-10 md:py-12'
			ref={sectionRef}
		>
			<div
				ref={containerRef}
				className='parallax-content inset-0 flex h-full w-full items-center'
			>
				<Container className='flex h-full flex-col justify-center'>
					<div className='mb-6 md:mb-8 lg:mb-10'>
						<div className='flex flex-col gap-3 text-center md:gap-4 md:text-left'>
							<div className='flex flex-col gap-2 md:gap-3'>
								<div
									ref={serviceTextRef}
									className='text-sm leading-normal text-gray-600 uppercase md:text-base'
								>
									{t("our service")}
								</div>
								<h2
									ref={titleRef}
									className='text-2xl leading-tight font-semibold md:text-3xl lg:text-4xl xl:text-5xl'
								>
									{title}
								</h2>
							</div>
							<p
								ref={subtitleRef}
								className='mx-auto max-w-3xl text-base text-lg leading-relaxed md:mx-0 lg:text-xl'
							>
								{subtitle}
							</p>
						</div>
					</div>

					<div className='flex flex-col items-stretch gap-4 md:flex-row md:gap-6 lg:gap-8'>
						<div
							ref={textBlockRef}
							className={`flex-[0_0_44%] rounded-4xl bg-[#F0F1F3] p-8 text-center md:p-12 md:text-left lg:p-[72px] ${(isEmergencyTowing || isIndependentAppraisal || isTotalLoss) ? 'flex flex-col justify-center gap-5 md:min-h-[350px]' : 'md:aspect-square'}`}
						>
							<p className='leading-normal'>{description}</p>
							 {isTotalLoss && (
                                <a className='inline-flex min-h-[48px] items-center justify-center self-center rounded-2xl bg-[#1965ef] px-5 py-3 text-center font-semibold text-white hover:bg-[#174eaa] focus-visible:outline-2 focus-visible:outline-offset-2 md:self-start' href={offerReviewPath}>{lang === 'ru' ? 'Страховая занизила оценку Total Loss?' : lang === 'uk' ? 'Страхова занизила оцінку Total Loss?' : lang === 'es' ? '¿Oferta de pérdida total demasiado baja?' : 'Total loss offer too low?'}</a>
                            )}
                            {isIndependentAppraisal && (
								<a className='inline-flex min-h-[48px] items-center justify-center self-center rounded-2xl bg-[#1965ef] px-5 py-3 text-center font-semibold text-white hover:bg-[#174eaa] focus-visible:outline-2 focus-visible:outline-offset-2 md:self-start' href={appraisalPath}>{lang === 'ru' ? 'Независимая оценка авто в Сакраменто' : lang === 'uk' ? 'Незалежна оцінка авто в Сакраменто' : lang === 'es' ? 'Tasación de autos en Sacramento' : 'Car appraisal in Sacramento'}</a>
							)}
							{isEmergencyTowing && (
								<div className='flex flex-col items-stretch gap-3 md:items-start'>
									<a className='inline-flex min-h-[48px] flex-col items-center justify-center rounded-2xl bg-[#c92329] px-5 py-3 text-center font-semibold text-white hover:bg-[#aa2024] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c92329]' href='tel:+19169997975'>
										{t('Call for emergency towing')}
										<span className='text-sm font-medium'>916-999-7975</span>
									</a>
									<a className='inline-flex min-h-[48px] items-center justify-center rounded-2xl border border-[#17212e] px-5 py-3 text-center font-semibold text-[#17212e] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2' href={towingPath}>
										{t('View towing details')}
									</a>
								</div>
							)}
						</div>

						<div
							ref={imageBlockRef}
							className={`relative aspect-video min-w-0 flex-1 overflow-hidden rounded-3xl md:min-h-[350px] ${isEmergencyTowing ? 'md:aspect-[5/4]' : 'md:aspect-auto'}`}
						>
							<picture className='block h-full w-full'>
								<source media='(max-width: 767px)' srcSet={imgUrl} />
							<img
								className='h-full w-full object-cover'
								src={imgUrl}
								srcSet={
									imgUrl2x
										? `${imgUrl} 1x, ${imgUrl2x} 2x`
										: undefined
								}
								alt={isEmergencyTowing ? t('Damaged car secured on a flatbed tow truck') : title}
								loading='lazy'
								decoding='async'
							/>
							</picture>
							{isEmergencyTowing && <span className='absolute right-3 bottom-3 rounded-md bg-black/70 px-2 py-1 text-xs text-white'>{t('Illustrative image')}</span>}
						</div>
					</div>
				</Container>
			</div>
		</section>
	)
}

export default Block

