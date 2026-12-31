import { useTranslation } from '@hooks/useTranslation'
import locales from '../../content/locales.json'
import spanishHome from '../../content/spanish-home.json'
import Container from '@components/container/Container'
import InspectionBooking from './InspectionBooking'
import { Button } from '@components/ui/button/Button'
import { useScrollStore } from '@store/scroll.store'

const Hero = () => {
	const { t, lang } = useTranslation()
	const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)
	const { scrollToSection } = useScrollStore()

	return (
		<Container className='relative' isRight>
			<section className='flex min-h-[min(100svh,660px)] max-w-[682px] flex-col items-start justify-end pt-24 pb-9 md:min-h-[min(100svh,760px)] md:justify-center md:pt-28 md:pb-12'>
				<div className='flex flex-col gap-6 md:gap-8'>
					<h1 className='ce-hero-title text-[30px] max-[360px]:text-[26px] leading-[1.16] font-semibold text-balance md:text-[48px] lg:text-[56px]'>
						{locale?.heroHeading ?? t("Independent Auto Damage Appraisals & Collision Estimates in Sacramento")}
					</h1>

					<p className='ce-hero-copy max-w-[60ch] text-base leading-relaxed md:text-lg'>
						{locale?.heroBody ?? 'We prepare repair estimates, document hidden damage, and work with your insurer on supplements and total loss claims.'}
					</p>

					<div className='ce-hero-actions'>
						<div className='flex flex-wrap items-center gap-3'>
							<Button className='ce-hero-cta' onClick={() => scrollToSection('payment')}>
								{t('Contact us')}
							</Button>
							<InspectionBooking />
						</div>
						<a className='mt-3 block w-fit font-semibold text-[#1554D1] underline' href={(lang === 'en' ? '' : '/' + lang) + '/accident-towing/'}>
							{lang === 'ru' ? 'Нужен эвакуатор после ДТП? 24/7' : lang === 'uk' ? 'Потрібен евакуатор після ДТП? 24/7' : t('Need accident towing? 24/7')}
						</a>
						<p className='mt-3 text-sm leading-normal'>
							{t("We speak English, Russian and Ukrainian.")}
							{lang !== 'es' && <><br /><span lang='ru'>Говорим по-русски</span> · <span lang='uk'>Розмовляємо українською</span></>}
						</p>
					</div>
				</div>

				<div className='ce-hero-image-wrap pointer-events-none absolute top-0 -z-1 aspect-1206/897 max-xl:left-0 max-xl:w-full max-md:h-[463px] xl:right-0 xl:h-full'>
					<span className='absolute inset-0 z-10 bg-white/15 max-md:bg-white/30 bg-[linear-gradient(180deg,rgba(250,250,250,0)_62.88%,#FAFAFA_100%),linear-gradient(250.13deg,rgba(255,255,255,0)_19.11%,#FAFAFA_79.15%)]' />
					<img
						className='ce-hero-image h-[454px] w-full object-cover md:h-full'
						src='/hero-bg.webp'
						srcSet='/hero-bg.webp 1206w, /hero-bg@2x.webp 2412w'
						sizes='(max-width: 767px) 623px, (max-width: 1279px) 100vw, 1206px'
						alt={t('Damaged car being inspected for a collision estimate')}
						fetchPriority='high'
						width={1206}
						height={897}
					/>
				</div>
			</section>
		</Container>
	)
}

export default Hero
