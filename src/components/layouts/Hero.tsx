import { FiArrowRight, FiMapPin, FiMessageCircle } from 'react-icons/fi'
import { useTranslation } from '@hooks/useTranslation'
import locales from '../../content/locales.json'
import spanishHome from '../../content/spanish-home.json'
import { Button } from '@components/ui/button/Button'
import { useScrollStore } from '@store/scroll.store'

const Hero = () => {
	const { t, lang } = useTranslation()
	const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)
	const { scrollToSection } = useScrollStore()

	return (
		<section className='ce-cover'>
			<div className='ce-hero-image-wrap'>
				<img
					className='ce-hero-image'
					src='/hero-bg.webp'
					srcSet='/hero-bg.webp 1206w, /hero-bg@2x.webp 2412w'
					sizes='(max-width: 767px) 623px, (max-width: 1279px) 100vw, 1206px'
					alt={t('Damaged car being inspected for a collision estimate')}
					fetchPriority='high'
					width={1206}
					height={897}
				/>
			</div>
			<div className='ce-cover-panel'>
				<div className='ce-hero-title'>
					<p className='ce-location'><FiMapPin aria-hidden='true' /> North Highlands, CA</p>
					<h1>{locale?.heroHeading ?? t("Independent Auto Damage Appraisals & Collision Estimates in Sacramento")}</h1>
				</div>
				<p className='ce-hero-copy'>
					{locale?.heroBody ?? 'We prepare repair estimates, document hidden damage, and work with your insurer on supplements and total loss claims.'}
				</p>
				<div className='ce-hero-actions'>
					<Button className='ce-hero-cta' onClick={() => scrollToSection('payment')}>
						{t('Contact us')} <FiArrowRight aria-hidden='true' />
					</Button>
					<a className='ce-tow' href={(lang === 'en' ? '' : '/' + lang) + '/accident-towing/'}>
						<svg width='23' height='23' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.55' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
							<path d='M2 16V13H14V6h4l4 6v4h-2M8 16h8M2 16h2M14 12h8M12 13 5 4H3v4m0 0a1.5 1.5 0 1 1-1.5 1.5' />
							<circle cx='6' cy='17' r='2' /><circle cx='18' cy='17' r='2' />
						</svg>
						{lang === 'ru' ? 'Нужен эвакуатор после ДТП? 24/7' : lang === 'uk' ? 'Потрібен евакуатор після ДТП? 24/7' : t('Need accident towing? 24/7')}
					</a>
					<div className='ce-languages'>
						<FiMessageCircle aria-hidden='true' />
						<p>{t("We speak English, Russian and Ukrainian.")}
							{lang !== 'es' && <><br /><span lang='ru'>Говорим по-русски</span> · <span lang='uk'>Розмовляємо українською</span></>}
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Hero
