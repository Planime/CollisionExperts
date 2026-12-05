import { useTranslation } from '@hooks/useTranslation'
import { Link, useNavigate } from 'react-router-dom'
import { FiGlobe, FiChevronDown } from 'react-icons/fi'
import Container from '@components/container/Container'
import Logo from '@components/logo/Logo'
import { useScrollStore } from '@store/scroll.store'
import HeaderMenu from './HeaderMenu'

const Header = () => {
 const { t, lang } = useTranslation()
 const navigate = useNavigate()
	const { scrollToSection } = useScrollStore()

	const handleScrollToBlock = (id: string) => {
		scrollToSection(id)
	}

	return (
		<header className="fixed top-0 left-0 z-50 isolate w-full px-2 md:px-[52px] bg-white opacity-100">
			<Container>
				<div className="relative z-1 flex h-14 items-center gap-1 py-1.5 md:h-20 md:gap-8 md:py-3">

					{/* Background shape */}
					<span className="clip-custom absolute top-0 left-1/2 -z-10 h-full w-[calc(100%+48px)] -translate-x-1/2 md:w-[calc(100%+104px)]" />

					{/* LOGO */}
					<Logo />

					{/* DESKTOP MENU */}
					<div className="hidden lg:flex lg:ml-8 lg:mr-auto">
						<HeaderMenu />
					</div>

					{/* RIGHT SIDE BUTTONS */}
					<div className="ml-auto flex items-center gap-1 md:gap-2">

						<nav className="hidden md:flex gap-2 text-xs font-medium whitespace-nowrap" aria-label="Languages">{(['en','ru','uk'] as const).map(code => <Link key={code} to={code === 'en' ? '/' : '/'+code+'/'} lang={code} hrefLang={code} aria-current={lang === code ? 'page' : undefined} className={lang === code ? 'font-bold underline' : ''}>{code === 'uk' ? 'UA' : code.toUpperCase()}</Link>)}</nav>
						<div className="relative flex h-10 shrink-0 items-center rounded-full border border-gray-300 px-2 md:hidden">
							<FiGlobe aria-hidden="true" className="h-4 w-4" />
							<span aria-hidden="true" className="mx-1 text-xs font-semibold">{lang === 'uk' ? 'UA' : lang.toUpperCase()}</span>
							<FiChevronDown aria-hidden="true" className="h-3 w-3" />
							<select aria-label={lang === 'ru' ? 'Язык' : lang === 'uk' ? 'Мова' : 'Language'} value={lang} onChange={event => navigate(event.target.value === 'en' ? '/' : '/' + event.target.value + '/')} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
								<option value="en">English</option>
								<option value="ru">Русский</option>
								<option value="uk">Українська</option>
							</select>
						</div>
						{/* CONTACT US (icon only on mobile) */}
						<button
							type="button"
							aria-label={t("Contact Us")}
							onClick={() => handleScrollToBlock('payment')}
							className="
								inline-flex items-center gap-2
								rounded-full border border-[#1F4FFF]
								bg-white px-4 py-2
								text-sm font-semibold text-[#1F4FFF]
								hover:bg-[#1F4FFF] hover:text-white
								transition
								max-md:h-10 max-md:w-10 max-md:justify-center max-md:px-0
							"
						>
							{/* Chat Icon */}
							<svg
								viewBox="0 0 24 24"
								className="h-5 w-5"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
							</svg>

							{/* TEXT HIDDEN ON MOBILE */}
							<span className="max-md:hidden">{t("Contact Us")}</span>
						</button>

						{/* CALL US BUTTON (optional to remove text also) */}
						<a
							href="tel:9169997975"
							aria-label={t("Call Us")}
							className="
								inline-flex items-center gap-2
								rounded-full bg-[#2FB45A] px-4 py-2
								text-sm font-semibold text-white
								hover:bg-[#28A24F]
								transition
								max-md:h-10 max-md:w-10 max-md:justify-center max-md:px-0
							"
						>
							<svg
								viewBox="0 0 24 24"
								className="h-5 w-5"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.81.37 1.6.72 2.34a2 2 0 0 1-.45 2.18L9 11a16 16 0 0 0 6 6l1.76-1.27a2 2 0 0 1 2.18-.45 17.3 17.3 0 0 1 2.34.72A2 2 0 0 1 22 16.92Z" />
							</svg>

							<span className="max-md:hidden">{t("Call Us")}</span>
						</a>

						{/* MOBILE MENU */}
						<div className="lg:hidden">
							<HeaderMenu />
						</div>
					</div>
				</div>
			</Container>
		</header>
	)
}

export default Header
