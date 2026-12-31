import { FiCalendar } from 'react-icons/fi'
import { useTranslation } from '@hooks/useTranslation'

const labels = {
	en: 'Book a free inspection',
	ru: 'Записаться на бесплатный осмотр',
	uk: 'Записатися на безкоштовний огляд',
	es: 'Reservar una inspección gratis',
}

export default function InspectionBooking() {
	const { lang } = useTranslation()
	return (
		<a
			href='https://calendar.app.google/DKejWQakopzvJmKK6'
			target='_blank'
			rel='noopener noreferrer'
			className='inline-flex min-h-14 max-w-full items-center justify-center gap-2 rounded-xl border border-accent bg-white px-4 py-3 text-center text-xs font-semibold uppercase text-accent transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:min-h-[72px] md:px-6 md:text-sm'
		>
			<FiCalendar aria-hidden='true' className='size-5 shrink-0' />
			{labels[lang]}
		</a>
	)
}
