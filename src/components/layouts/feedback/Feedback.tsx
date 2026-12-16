import { useTranslation } from '@hooks/useTranslation'
import Container from '@components/container/Container'
import Heading from '@components/heading/Heading'
import { Button } from '@components/ui/button/Button'
import { useEffect, useState } from 'react'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import 'swiper/css'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import FeedbackCard from './FeedbackCard'

type GoogleReview = {
	author_name: string
	rating: number
	text: string
 author_url?: string
}

const placeId = 'ChIJ_2qwTGPZmoARvSGLq6JmJN0'
const apiKey = 'AIzaSyAurRtrcdHw_uKBh8eispUA3B57D0lLLAw'

const Feedback = () => {
 const {t, lang} = useTranslation()
 const [summary, setSummary] = useState<{rating: number; count: number} | null>(null)
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const [reviews, setReviews] = useState<any[]>([])

	useEffect(() => {
		const loadScript = () => {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			if ((window as any).google) {
				init()
				return
			}

			const script = document.createElement('script')
			script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`
			script.async = true
			script.defer = true
			script.onload = init
			document.body.appendChild(script)
		}

		function init() {
			// Ensure google exists
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			if (!(window as any).google) return
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore
			const service = new google.maps.places.PlacesService(
				document.createElement('div')
			)

			service.getDetails(
				{
					placeId,
					fields: ['reviews', 'rating', 'user_ratings_total']
				},
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				(place: any, status: any) => {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-ignore
					if (status === google.maps.places.PlacesServiceStatus.OK) {
						const mapped = (place.reviews ?? []).map(
							(r: GoogleReview) => ({
								authorUrl: r.author_url,
								description: r.text,
								name: r.author_name,
								avatarColor: '#1C68FF',
								rating: r.rating
							})
						)
						setReviews(mapped)
 if (typeof place.rating === 'number' && typeof place.user_ratings_total === 'number') setSummary({rating: place.rating, count: place.user_ratings_total})
					}
				}
			)
		}

		loadScript()
	}, [])

	return (
		<section className='bg-white py-12 md:py-16'>
			<Container>
				<div className='mb-6 items-center justify-between gap-4 md:mb-8 md:flex lg:mb-10'>
					<Heading className='max-md:text-center'>{lang === "ru" ? "Отзывы клиентов" : lang === "uk" ? "Відгуки клієнтів" : t("Customer Reviews")}</Heading>

					 <a
                             href="https://maps.app.goo.gl/RAbmyLP1sFEEfxdMA"
                             target="_blank"
                             rel="noopener noreferrer"
                             className="inline-flex max-md:mt-4"
                         >
                             <Button variant='light' size='md'>
                                 {t("more reviews")}
                             </Button>
                         </a>
				</div>

				{summary && <div className='mb-5 flex flex-wrap items-center justify-center gap-3 text-sm md:justify-start'><span className='font-semibold'>Google</span><strong>{summary.rating.toFixed(1)} / 5</strong><span className='text-amber-500' aria-hidden='true'>★</span><span>{summary.count} {lang === 'ru' ? 'отзывов' : lang === 'uk' ? 'відгуків' : t('reviews')}</span></div>}
				<Swiper
					modules={[Pagination]}
					spaceBetween={16}
					slidesPerView={1}
					className='pb-9!'
					pagination={{ clickable: true }}
					breakpoints={{
						768: {
							slidesPerView: 2
						},
						1024: {
							slidesPerView: 3
						},
						1280: {
							slidesPerView: 5,
							spaceBetween: 12
						}
					}}
				>
					{reviews.map((review, index) => (
						<SwiperSlide key={index} className='h-auto!'>
							<FeedbackCard review={review} />
						</SwiperSlide>
					))}
				</Swiper>
			</Container>
		</section>
	)
}

export default Feedback

