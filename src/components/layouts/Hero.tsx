import { useTranslation } from '@hooks/useTranslation'
import locales from '../../content/locales.json'
import spanishHome from '../../content/spanish-home.json'
import Container from '@components/container/Container'
import { Button } from '@components/ui/button/Button'
import { useScrollStore } from '@store/scroll.store'

const Hero = () => {
 const { t, lang } = useTranslation()
 const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)
	const { scrollToSection } = useScrollStore()

	const handleScrollToBlock = (id: string) => {
		scrollToSection(id)
	}

	return (
		<Container className='relative' isRight>
			<section className='flex h-screen max-h-[897px] max-w-[682px] flex-col items-start justify-end gap-8 py-[50px] md:justify-center md:gap-10 lg:gap-12'>
				{/* Обёртка с последовательной анимацией */}
				<div



					className='flex flex-col gap-8 md:gap-10 lg:gap-12'
				>
					<h1




						className='ce-hero-title text-[30px] font-semibold md:text-[48px] lg:text-[56px]'
					>
						{locale?.heroHeading ?? t("Independent Auto Damage Appraisals & Collision Estimates in Sacramento")}
					</h1>

					<div




						className='ce-hero-copy flex flex-col gap-3 md:gap-6'
					>
						<p




							className='text-lg leading-normal font-medium md:text-xl lg:text-2xl'
						>
							{t("Accident damage?")}
						</p>

						<p




							className='text-sm leading-normal md:text-base'
						>
							{locale?.heroBody ?? t("We handle everything from independent estimates, supplements, total loss evaluations, diminished value, and loss of use claims. Our team works directly with your insurance company to fight for the true value of your claim")}
						</p>
					</div>

					<div className='ce-hero-actions'>
						<Button className='ce-hero-cta' onClick={() => handleScrollToBlock('payment')}>
							{t("Contact us")}
						</Button>
                        <a className='mt-3 block w-fit font-semibold text-[#1554D1] underline' href={(lang === 'en' ? '' : '/'+lang)+'/accident-towing/'}>
                            {lang === 'ru' ? 'Нужен эвакуатор после ДТП? 24/7' : lang === 'uk' ? 'Потрібен евакуатор після ДТП? 24/7' : t('Need accident towing? 24/7')}
                        </a>
						<div className='mt-3'><p className='text-sm leading-normal'>{t("We speak English, Russian and Ukrainian.")}{lang!=='es'&&<><br /><span lang='ru'>Говорим по-русски</span> · <span lang='uk'>Розмовляємо українською</span></>}</p></div>
					</div>
				</div>

				<div className='ce-hero-image-wrap pointer-events-none absolute top-0 -z-1 aspect-1206/897 max-xl:left-0 max-xl:w-full max-md:h-[463px] xl:right-0 xl:h-full'>
					<span className='absolute inset-0 bg-[linear-gradient(180deg,rgba(250,250,250,0)_62.88%,#FAFAFA_100%),linear-gradient(250.13deg,rgba(255,255,255,0)_19.11%,#FAFAFA_79.15%)]' />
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
