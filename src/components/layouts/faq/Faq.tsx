import { useTranslation } from '@hooks/useTranslation'
import { faq } from '@assets/faq.data'
import Container from '@components/container/Container'
import Heading from '@components/heading/Heading'
import Accordion from '@components/ui/accordion/Accordion'

const Faq = () => {
 const { t } = useTranslation()
	return (
		<section className='my-20 md:my-28'>
			<Container maxWidth={980}>
				<Heading className='mb-6 text-center md:mb-8 lg:mb-10'>
					{t("FAQ")}
				</Heading>
				<div>
					<Accordion items={faq.map(item => ({...item,title:t(item.title),description:t(item.description)}))} />
				</div>
			</Container>
		</section>
	)
}

export default Faq
