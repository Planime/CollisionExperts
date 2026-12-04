import { useTranslation } from '@hooks/useTranslation'
import { footerNavs } from '@assets/footer-nav.data'
import Container from '@components/container/Container'
import Logo from '@components/logo/Logo'
import SocialBtn from '@components/ui/social-btn/SocialBtn'
import { useScrollStore } from '@store/scroll.store'
import clsx from 'clsx'

const Footer = () => {
 const {t, lang} = useTranslation()
	const { scrollToSection } = useScrollStore()

	const handleScrollClick = (id?: string) => {
		if (!id) return
		scrollToSection(id)
	}

	return (
		<footer className='bg-[#0D1113]'>
			<Container>
				<div className='grid gap-8 py-8 text-white md:grid-cols-2 md:py-10 lg:grid-cols-4 lg:py-12'>
					<div className='flex flex-col gap-8 border-b border-white/5 pb-8 md:gap-11 md:border-none md:pb-0 lg:gap-14'>
						<div className='text-center md:text-start'>
							<Logo />
							<div className='mt-4 text-white/80'><p className='text-sm leading-normal'>{t("We speak English, Russian and Ukrainian.")}<br /><span lang='ru'>Говорим по-русски</span> · <span lang='uk'>Розмовляємо українською</span></p></div>
						</div>

						<div className='flex gap-8 md:flex-col'>
							<div className='text-lg font-semibold leading-[140%] md:text-xl lg:text-2xl'>
								{t("Free estimate?")} <br /> {t("We are in touch")}
							</div>

							<div className='ml-auto flex items-center gap-3 md:ml-0'>
								<a
									href='https://www.instagram.com/collision_experts_/'
								aria-label='Collision Experts on Instagram'
									target='_blank'
									rel='noopener noreferrer'
								>
									<SocialBtn icon='instagram' theme='dark' />
								</a>

								<a
									href='https://www.facebook.com/profile.php?id=61577860139495'
								aria-label='Collision Experts on Facebook'
									target='_blank'
									rel='noopener noreferrer'
								>
									<SocialBtn icon='facebook' theme='dark' />
								</a>
							</div>
						</div>
					</div>

					{footerNavs.map((item, index) => (
						<div
							key={index}
							className='group flex flex-col gap-6 not-last:border-b not-last:border-white/5 not-last:pb-8 md:gap-8 md:border-none md:pb-0 md:last:col-span-2'
						>
							<div className={clsx('text-white', !item.title && 'opacity-0')}>
								<b>{t(item.title ?? 'Other')}</b>
							</div>

							<div className='flex flex-col gap-3 group-last:grid group-last:grid-cols-2 md:gap-4'>
								{item.list.map((link, i) =>
									link.id ? (
										<button
											key={i}
											type='button'
											className='text-left cursor-pointer hover:text-white/80 transition'
											onClick={() => handleScrollClick(link.id)}
										>
											{t(link.title)}
										</button>
									) : (
										<span
											key={i}
											className='text-left text-white/60 cursor-default'
										>
											{t(link.title)}
										</span>
									)
								)}
							</div>
						</div>
					))}
				</div>
			</Container>

			<Container><div className='border-t border-white/10 py-4 text-sm leading-normal text-white/80'>
  <p>Collision Experts LLC | {lang === 'ru' ? 'Регистрация BAR (Automotive Repair Dealer)' : lang === 'uk' ? 'Реєстрація BAR (Automotive Repair Dealer)' : 'California BAR Automotive Repair Dealer registration'} #313071</p>
  <p><a href='tel:+19169997975'>916-999-7975</a> | <a className='underline' href='https://search.dca.ca.gov/' target='_blank' rel='noopener noreferrer'>{lang === 'ru' ? 'Проверить регистрацию в реестре DCA' : lang === 'uk' ? 'Перевірити реєстрацію в реєстрі DCA' : 'Verify registration in the California DCA registry'}</a></p>
</div></Container>
<div className='bg-[#222223]'>
				<Container>
					<div className='flex flex-col items-center justify-between gap-3 py-4 max-md:text-center md:flex-row'>
						<div className='leading-normal text-white/70'>
							{t("© Collision Experts 2025 | All rights reserved").replace("2025", `2025-${new Date().getFullYear()}`)}
						</div>
						<a className='leading-normal text-white/70' href='/privacy' target='_blank'>
							{t("Privacy Policy")}
						</a>
					</div>
				</Container>
			</div>
		</footer>
	)
}

export default Footer
