import { useTranslation } from '@hooks/useTranslation'
import { useNavigate } from 'react-router-dom'
import { FiChevronDown } from 'react-icons/fi'
import Container from '@components/container/Container'
import Logo from '@components/logo/Logo'
import HeaderMenu from './HeaderMenu'

const Header = () => {
 const { t, lang } = useTranslation()
 const navigate = useNavigate()
	return (
		<header className="fixed top-0 left-0 z-50 isolate w-full px-2 md:px-[52px] bg-white opacity-100">
			<Container>
				<div className="relative z-1 flex h-14 items-center gap-1 py-1.5 md:h-20 md:gap-4 md:py-3">

					{/* Background shape */}
					<span className="clip-custom absolute top-0 left-1/2 -z-10 h-full w-[calc(100%+48px)] -translate-x-1/2 md:w-[calc(100%+104px)]" />

					{/* LOGO */}
					<Logo />

					{/* DESKTOP MENU */}
					<div className="hidden lg:flex lg:ml-2 lg:mr-auto">
						<HeaderMenu />
					</div>

					{/* RIGHT SIDE BUTTONS */}
					<div className="ml-auto flex items-center gap-1 md:gap-2">

						<div className="relative flex h-10 shrink-0 items-center rounded-full border border-gray-300 px-2 focus-within:ring-2 focus-within:ring-blue-500">
							<svg aria-hidden="true" viewBox="0 0 20 14" className="h-[14px] w-5 shrink-0 rounded-[2px] ring-1 ring-black/10">
								{lang === 'uk' ? <><path fill="#0057B7" d="M0 0h20v7H0z"/><path fill="#FFD700" d="M0 7h20v7H0z"/></> : lang === 'ru' ? <><path fill="#fff" d="M0 0h20v14H0z"/><path fill="#0039A6" d="M0 4.67h20v4.66H0z"/><path fill="#D52B1E" d="M0 9.33h20V14H0z"/></> : <><path fill="#fff" d="M0 0h20v14H0z"/>{Array.from({length:7},(_,i)=><rect key={i} x="0" y={i*28/13} width="20" height={14/13} fill="#B22234"/>)}<rect width="8" height={98/13} fill="#3C3B6E"/>{Array.from({length:9},(_,r)=>Array.from({length:r%2?5:6},(_,c)=><circle key={r+'-'+c} cx={0.7+c*1.3+(r%2?0.65:0)} cy={0.55+r*0.8} r="0.23" fill="white"/>))}</>}
							</svg>
							<span aria-hidden="true" className="mx-1 text-xs font-semibold">{lang === 'uk' ? 'UA' : lang.toUpperCase()}</span>
							<FiChevronDown aria-hidden="true" className="h-3 w-3" />
							<select aria-label={lang === 'ru' ? 'Язык' : lang === 'uk' ? 'Мова' : 'Language'} value={lang} onChange={event => { if (event.target.value === 'es') window.location.assign('/es/'); else navigate(event.target.value === 'en' ? '/' : '/' + event.target.value + '/') }} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
								<option value="en">🇺🇸 English</option>
								<option value="ru">🇷🇺 Русский</option>
								<option value="uk">🇺🇦 Українська</option>
								<option value="es">🇺🇸 Español (US)</option>
							</select>
						</div>
						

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
