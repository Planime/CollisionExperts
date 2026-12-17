import { useTranslation } from '@hooks/useTranslation'
import cities from '../../../content/cities.json'
import bbb from '../../../content/bbb-accreditation.json'
import Container from '@components/container/Container'
import Logo from '@components/logo/Logo'
import SocialBtn from '@components/ui/social-btn/SocialBtn'

const Footer = () => {
 const {t, lang} = useTranslation()
 const prefix = lang === 'en' ? '' : '/' + lang
 const editorialPrefix = prefix
 const groups = [
 {title: t('Services'), links: [['Independent Vehicle Appraisals','independent-car-appraisal'],['Collision Damage Estimates','collision-estimates'],['Insurance Supplement Estimates','insurance-supplements'],['Total Loss Valuations','total-loss'],['Diminished Value','diminished-value'],['Appraisal Clause','appraisal-clause'],['Post-Accident Inspections','vehicle-inspections'],['Collision Repair','collision-repair'],['Commercial Truck Estimates','truck-estimates']].map(([name,slug])=>({name:t(name),href:prefix+'/'+slug+'/'}))},
 {title: lang === 'ru' ? 'Полезное' : lang === 'uk' ? 'Корисне' : t('Resources'), links: [{name:t('Vehicle insurance claim guides'),href:prefix+'/resources/'},{name:t('View our case studies'),href:editorialPrefix+'/case-studies/'},{name:t('Explore vehicle brands'),href:editorialPrefix+'/vehicle-brands/'},{name:t('Service areas'),href:editorialPrefix+'/service-areas/'},{name:t('FAQ'),href:prefix+'/#faq'},{name:lang==='ru'?'Карта сайта':lang==='uk'?'Карта сайту':lang==='es'?'Mapa del sitio':'Sitemap',href:editorialPrefix+'/sitemap/'}]},
 {title: lang === 'ru' ? 'Компания' : lang === 'uk' ? 'Компанія' : t('Company'), links: [{name:t('About Collision Experts'),href:editorialPrefix+'/about-us/'},{name:t('Customer reviews'),href:prefix+'/#feedback'},{name:t('Contact Us'),href:prefix+'/#payment'},{name:t('Privacy Policy'),href:editorialPrefix+'/privacy/'},{name:t('Terms & Conditions'),href:editorialPrefix+'/terms/'},{name:'Google Maps',href:'https://www.google.com/maps/search/?api=1&query=6315+Watt+Ave+%23117+North+Highlands+CA+95660'}]}
 ]
 return (
		<footer className='bg-[#0D1113]'>
			<Container>
				<div className='grid gap-8 py-8 text-white md:grid-cols-2 md:py-10 lg:grid-cols-4 lg:py-12'>
					<div className='flex flex-col gap-8 border-b border-white/5 pb-8 md:gap-11 md:border-none md:pb-0 lg:gap-14'>
						<div className='text-center md:text-start'>
							<Logo />
							<div className='mt-4 text-white/80'><p className='text-sm leading-normal'>{t("We speak English, Russian and Ukrainian.")}{lang!=='es'&&<><br /><span lang='ru'>Говорим по-русски</span> · <span lang='uk'>Розмовляємо українською</span></>}</p></div>
						</div>

						<div className='flex gap-8 md:flex-col'>
							<div className='text-lg font-semibold leading-[140%] md:text-xl lg:text-2xl'>
								{t("Free estimate?")} <br /> {t("We are in touch")}
							</div>

							<div className='ml-auto flex items-center gap-3 md:ml-0'>
								<a
									href={lang === 'en' || lang === 'es' ? 'https://www.instagram.com/collisionexperts.claims/' : 'https://www.instagram.com/collision_experts_/'}
								aria-label={t('Collision Experts on Instagram')}
									target='_blank'
									rel='noopener noreferrer'
								>
									<SocialBtn icon='instagram' theme='dark' />
								</a>

								<a
									href={lang === 'en' || lang === 'es' ? 'https://www.facebook.com/profile.php?id=61577860139495' : 'https://www.facebook.com/people/Collision-Experts/61577860139495/'}
								aria-label={t('Collision Experts on Facebook')}
									target='_blank'
									rel='noopener noreferrer'
								>
									<SocialBtn icon='facebook' theme='dark' />
								</a>
							</div>
						</div>
					</div>

					{groups.map(group => <nav key={group.title} aria-label={group.title} className='flex flex-col gap-3'><h2 className='font-semibold'>{group.title}</h2>{group.links.map(link=><a key={link.href} href={link.href} className='text-sm text-white/80 hover:text-white hover:underline'>{link.name}</a>)}</nav>)}
				</div>
			</Container>

			<Container><div className='border-t border-white/10 py-4 text-sm text-white/80'><p className='mb-2 font-semibold'>{t('Service areas')}</p><div className='flex flex-wrap gap-x-4 gap-y-2'>{cities.map(city=><a key={city.slug} href={editorialPrefix+'/service-areas/'+city.slug+'/'} className='hover:underline'>{city.name}</a>)}</div><p className='mt-3'>6315 Watt Ave #117, North Highlands, CA 95660</p></div></Container>
<Container><div className='border-t border-white/10 py-4 text-sm leading-normal text-white/80'>
  <p className='mb-2'><a data-bbb-profile='true' className='font-semibold underline hover:text-white' href={bbb.profile} target='_blank' rel='noopener noreferrer'>{bbb.locales[lang].title}</a></p>
  <p>Collision Experts LLC | {lang === 'ru' ? 'Регистрация BAR (Automotive Repair Dealer)' : lang === 'uk' ? 'Реєстрація BAR (Automotive Repair Dealer)' : t('California BAR Automotive Repair Dealer registration')} #313071</p>
  <p><a href='tel:+19169997975'>916-999-7975</a> | <a className='underline' href='https://search.dca.ca.gov/' target='_blank' rel='noopener noreferrer'>{lang === 'ru' ? 'Проверить регистрацию в реестре DCA' : lang === 'uk' ? 'Перевірити реєстрацію в реєстрі DCA' : t('Verify registration in the California DCA registry')}</a></p>
</div></Container>
<div className='bg-[#222223]'>
				<Container>
					<div className='flex flex-col items-center justify-between gap-3 py-4 max-md:text-center md:flex-row'>
						<div className='leading-normal text-white/70'>
							{t("© Collision Experts 2025 | All rights reserved").replace("2025", `2025-${new Date().getFullYear()}`)}
						</div>
						<a className='leading-normal text-white/70' href={editorialPrefix+'/privacy/'} target='_blank'>
							{t("Privacy Policy")}
						</a>
					</div>
				</Container>
			</div>
		</footer>
	)
}

export default Footer

