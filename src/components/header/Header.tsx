import { useTranslation } from '@hooks/useTranslation'
import { FiChevronDown, FiGlobe, FiPhone } from 'react-icons/fi'
import Container from '@components/container/Container'
import Logo from '@components/logo/Logo'
import HeaderMenu from './HeaderMenu'

const Header = () => {
 const { t, lang } = useTranslation()
	return (
		<header className="ce-masthead fixed top-0 left-0 z-50 isolate w-full bg-white">
			<Container>
				<div className="ce-head-row flex items-center">
					{/* LOGO */}
					<Logo />

					{/* DESKTOP MENU */}
					<div className="ce-main-menu hidden lg:flex">
						<HeaderMenu />
					</div>

					{/* RIGHT SIDE BUTTONS */}
					<div className="ce-tools flex items-center">

						<div className="ce-locale relative flex shrink-0 items-center">
							<FiGlobe aria-hidden="true" />
							<span aria-hidden="true" className="mx-1 text-xs font-semibold">{lang === 'uk' ? 'UA' : lang.toUpperCase()}</span>
							<FiChevronDown aria-hidden="true" className="h-3 w-3" />
							<select aria-label={lang === 'ru' ? 'Язык' : lang === 'uk' ? 'Мова' : lang === 'es' ? 'Idioma' : 'Language'} value={lang} onChange={event => { window.location.assign(event.target.value === 'en' ? '/' : '/' + event.target.value + '/') }} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
								<option value="en">🇺🇸 English</option>
								<option value="ru">🇷🇺 Русский</option>
								<option value="uk">🇺🇦 Українська</option>
								<option value="es">🇺🇸 Español (US)</option>
							</select>
						</div>

						<a className="ce-phone" href="tel:9169997975" aria-label={t("Call Us") + ' 916-999-7975'}>
							<span><FiPhone aria-hidden="true" /></span>
							<span className="max-md:hidden">916-999-7975</span>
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
