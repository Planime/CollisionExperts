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
				<section className='rounded-2xl border border-gray-200 bg-white p-5 md:p-8'>
                    <h2 className='mb-3 text-center text-2xl font-bold md:text-4xl'>{['Not All Accident Damage Is Visible','Не все повреждения после ДТП видны','Не всі пошкодження після ДТП видно'][offset]}</h2>
                    <p className='mx-auto mb-6 max-w-3xl text-center text-slate-600'>{['Disassembly, measurements and diagnostics can reveal damage that a photo estimate may miss.','Разборка, измерения и диагностика помогают выявить повреждения, которые не видны на фотографиях.','Розбирання, вимірювання та діагностика допомагають виявити пошкодження, яких не видно на фотографіях.'][offset]}</p>
                    <div className='mb-3 flex justify-between gap-3 text-sm font-semibold'><span>{['Before disassembly','До разборки','До розбирання'][offset]}</span><span>{['After disassembly','После разборки','Після розбирання'][offset]}</span></div>
                    <BeforeAfterSlider before='/inspection-before.webp' after='/inspection-after.webp' />
                    <p className='mt-3 text-center text-xs text-slate-500'>{['AI-generated illustration, not an actual customer vehicle.','Демонстрация, созданная ИИ, не автомобиль клиента.','Ілюстрація, створена ШІ, не автомобіль клієнта.'][offset]}</p>
                    <ul className='my-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3'>
                    {[
                    ['Frame rails and structural components','Лонжероны и силовые элементы','Лонжерони та силові елементи'],
                    ['Bumper reinforcement and brackets','Усилитель бампера и крепления','Підсилювач бампера та кріплення'],
                    ['Radiator and condenser','Радиатор и конденсер','Радіатор і конденсер'],
                    ['Wiring and sensors','Проводка и датчики','Проводка та датчики'],
                    ['Suspension and mounting points','Подвеска и точки крепления','Підвіска та точки кріплення'],
                    ['OEM repair procedures','Процедуры ремонта OEM','Процедури ремонту OEM']
                    ].map(item=><li key={item[0]} className='rounded-xl bg-gray-50 p-3'>{item[offset]}</li>)}
                    </ul>
                    <div className='text-center'><a href='#payment' className='inline-block rounded-full bg-[#1C68FF] px-6 py-3 font-semibold text-white'>{['Schedule a Detailed Inspection','Записаться на детальный осмотр','Записатися на детальний огляд'][offset]}</a></div>
                </section>
			</Container>
		</section>
	)
}

export default Steps
