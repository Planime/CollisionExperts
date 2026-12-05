import { useTranslation } from '@hooks/useTranslation'
import BeforeAfterSlider from '@components/before-after-slider/BeforeAfterSlider'
import Container from '@components/container/Container'
import Heading from '@components/heading/Heading'


const Steps = () => {
 const { t, lang } = useTranslation()
 const items = [
 ['Vehicle damage inspection','Осмотр автомобиля','Огляд автомобіля','Inspect accident damage and review the initial insurance estimate.','Осматриваем повреждения и изучаем первоначальную смету страховой.','Оглядаємо пошкодження та вивчаємо початковий кошторис страхової.'],
 ['Disassembly & hidden damage','Разборка и дефектовка','Розбирання та дефектування','When needed and authorized, disassemble affected areas, measure and diagnose hidden damage.','При необходимости и с согласия клиента разбираем поврежденные зоны, выполняем измерения и диагностику.','За потреби та зі згоди клієнта розбираємо пошкоджені зони, виконуємо вимірювання й діагностику.'],
 ['Detailed OEM-based estimate','Подробный эстимейт','Детальний кошторис','Document parts, labor and applicable manufacturer repair procedures.','Учитываем детали, работы и применимые процедуры производителя.','Враховуємо деталі, роботи та застосовні процедури виробника.'],
 ['Insurance supplement support','Работа со страховой','Робота зі страховою','Submit documented findings for insurance review and discuss the next steps.','Предоставляем обоснованную оценку страховой и обсуждаем дальнейшие действия.','Надаємо обґрунтовану оцінку страховій та обговорюємо подальші дії.']
 ]
 const offset = lang === 'ru' ? 1 : lang === 'uk' ? 2 : 0
	return (
		<section className='my-12 md:my-16'>
			<Container>
				<Heading className='mb-8 lg:text-center'>
					{t("How it works")} <span className='text-accent'>{lang === "ru" ? "4 этапа" : lang === "uk" ? "4 етапи" : "4 steps"}</span>
				</Heading>
				<div className='mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {items.map((item,index) => <article key={item[0]} className='rounded-2xl border border-gray-200 bg-white p-5'><span className='text-2xl font-bold text-[#1C68FF]'>0{index+1}</span><h3 className='my-3 text-lg font-semibold'>{item[offset]}</h3><p className='text-sm leading-relaxed text-slate-600'>{item[offset+3]}</p></article>)}
                </div>
				<BeforeAfterSlider before='/before.webp' after='/after.webp' />
			</Container>
		</section>
	)
}

export default Steps
