import { useEffect, useRef } from 'react'
import { useTranslation } from '@hooks/useTranslation'
import BeforeAfterSlider from '@components/before-after-slider/BeforeAfterSlider'
import Container from '@components/container/Container'
import Heading from '@components/heading/Heading'


const Steps = () => {
 const { t, lang } = useTranslation()
 const processRef = useRef<HTMLDivElement>(null)
 useEffect(() => {
   const grid = processRef.current
   if (!grid || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
   const observer = new IntersectionObserver(entries => {
     if (entries.some(entry => entry.isIntersecting)) {
       grid.classList.add('ce-process-animate')
       observer.disconnect()
     }
   }, { threshold: 0.15 })
   observer.observe(grid)
   return () => observer.disconnect()
 }, [])
 const items = [
 ['Vehicle damage inspection','Осмотр автомобиля','Огляд автомобіля','Inspect accident damage and review the initial insurance estimate.','Осматриваем повреждения и изучаем первоначальную смету страховой.','Оглядаємо пошкодження та вивчаємо початковий кошторис страхової.'],
 ['Disassembly & hidden damage','Разборка и дефектовка','Розбирання та дефектування','When needed and authorized, disassemble affected areas, measure and diagnose hidden damage.','При необходимости и с согласия клиента разбираем поврежденные зоны, выполняем измерения и диагностику.','За потреби та зі згоди клієнта розбираємо пошкоджені зони, виконуємо вимірювання й діагностику.'],
 ['Detailed OEM-based estimate','Подробный эстимейт','Детальний кошторис','Document parts, labor and applicable manufacturer repair procedures.','Учитываем детали, работы и применимые процедуры производителя.','Враховуємо деталі, роботи та застосовні процедури виробника.'],
 ['Insurance supplement support','Работа со страховой','Робота зі страховою','Submit documented findings for insurance review and discuss the next steps.','Предоставляем обоснованную оценку страховой и обсуждаем дальнейшие действия.','Надаємо обґрунтовану оцінку страховій та обговорюємо подальші дії.']
 ]
 const local=(row:string[],description=false)=>lang==='es'?t(row[description?3:0]):row[offset+(description?3:0)]
 const offset = lang === 'ru' ? 1 : lang === 'uk' ? 2 : 0
	return (
		<section className='my-12 md:my-16'>
			<Container>
				<Heading className='mb-8 lg:text-center'>
					{t("How it works")} <span className='text-accent'>{lang === "ru" ? "4 этапа" : lang === "uk" ? "4 етапи" : t("4 steps")}</span>
				</Heading>
				<div ref={processRef} className='mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {items.map((item,index) => <article key={item[0]} className='ce-process-item rounded-2xl border border-gray-200 bg-white p-5'><span className='text-2xl font-bold text-[#1C68FF]'>0{index+1}</span><h3 className='my-3 text-lg font-semibold'>{local(item)}</h3><p className='text-sm leading-relaxed text-slate-600'>{local(item,true)}</p></article>)}
                </div>
				<section className='rounded-2xl border border-gray-200 bg-white p-5 md:p-8'>
                    <h2 className='mb-3 text-center text-2xl font-bold md:text-4xl'>{local(['Not All Accident Damage Is Visible','Не все повреждения после ДТП видны','Не всі пошкодження після ДТП видно'])}</h2>
                    <p className='mx-auto mb-6 max-w-3xl text-center text-slate-600'>{local(['Disassembly, measurements and diagnostics can reveal damage that a photo estimate may miss.','Разборка, измерения и диагностика помогают выявить повреждения, которые не видны на фотографиях.','Розбирання, вимірювання та діагностика допомагають виявити пошкодження, яких не видно на фотографіях.'])}</p>
                    <div className='mb-3 flex justify-between gap-3 text-sm font-semibold'><span>{local(['Before disassembly','До разборки','До розбирання'])}</span><span>{local(['After disassembly','После разборки','Після розбирання'])}</span></div>
                    <BeforeAfterSlider before='/inspection-before.webp' after='/inspection-after.webp' animateReveal />
                    <p className='mt-3 text-center text-xs text-slate-500'>{local(['AI-generated illustration, not an actual customer vehicle.','Демонстрация, созданная ИИ, не автомобиль клиента.','Ілюстрація, створена ШІ, не автомобіль клієнта.'])}</p>
                    <section id='hidden-damage-checklist' aria-labelledby='hidden-damage-checklist-heading' className='mt-5 hidden border-t border-gray-200 pt-4 md:block'>
                    <h3 id='hidden-damage-checklist-heading' className='text-lg font-bold'>{local(['Hidden damage to check after disassembly','Скрытые повреждения, выявляемые при разборке','Приховані пошкодження, які виявляють після розбирання'])}</h3>
<p className='mt-1 text-sm leading-snug text-slate-600'>{local(['Examples of potential findings; actual damage must be verified by inspection and measurements.','Примеры возможных повреждений. Фактические повреждения подтверждаются осмотром и измерениями.','Приклади можливих пошкоджень. Фактичні пошкодження підтверджуються оглядом та вимірюваннями.'])}</p>
<ul className='my-3 grid grid-cols-2 gap-2 lg:grid-cols-3'>{[["Frame rails","Лонжероны","Лонжерони","Possible deformation and changes in structural geometry.","Возможная деформация и нарушение геометрии кузова.","Можлива деформація та порушення геометрії кузова."],["Impact bar & crash boxes","Усилитель бампера и краш-боксы","Підсилювач бампера та краш-бокси","Bent reinforcement and crushed energy absorbers.","Деформация усилителя и смятие энергопоглощающих элементов.","Деформація підсилювача та зминання енергопоглинальних елементів."],["Radiator & condenser","Радиатор и конденсер","Радіатор і конденсер","Crushed cooling fins, damaged mounts or leaks.","Замятые соты, поврежденные крепления или утечки.","Зім'яті соти, пошкоджені кріплення або витоки."],["Radiator support","Панель радиатора","Панель радіатора","Distorted supports and broken mounting points.","Деформация панели и разрушение креплений.","Деформація панелі та руйнування кріплень."],["Headlight brackets","Крепления фар","Кріплення фар","Cracked tabs and hidden housing damage.","Сломанные крепления и скрытые повреждения корпуса.","Зламані кріплення та приховані пошкодження корпусу."],["Wiring & connectors","Проводка и разъемы","Проводка та роз'єми","Pinched harnesses and damaged connectors.","Пережатые жгуты и поврежденные разъемы.","Перетиснуті джгути та пошкоджені роз'єми."],["ADAS sensors","Датчики ADAS","Датчики ADAS","Potential sensor or bracket damage; calibration may be required.","Возможные повреждения датчиков и креплений; может потребоваться калибровка.","Можливі пошкодження датчиків і кріплень; може знадобитися калібрування."],["Suspension & steering","Подвеска и рулевое управление","Підвіска та кермове керування","Possible bent components or shifted mounting points.","Возможная деформация деталей и смещение точек крепления.","Можлива деформація деталей та зміщення точок кріплення."],["Inner fender & apron","Внутреннее крыло и брызговик","Внутрішнє крило та бризковик","Hidden folds, cracks and distorted sheet metal.","Скрытые заломы, трещины и деформация металла.","Приховані заломи, тріщини та деформація металу."]].map(item=><li key={item[0]} className='rounded-lg border border-gray-200 bg-gray-50 p-2.5'><h4 className='mb-1 text-sm leading-snug font-semibold'>{local(item)}</h4><p className='text-sm leading-snug text-slate-600'>{local(item,true)}</p></li>)}</ul>
                    <div className='text-center'><a href='#payment' className='inline-flex min-h-[44px] items-center rounded-full bg-[#1C68FF] px-5 py-2 text-sm font-semibold text-white'>{local(['Schedule a Detailed Inspection','Записаться на детальный осмотр','Записатися на детальний огляд'])}</a></div>
                    </section>
                </section>
			</Container>
		</section>
	)
}

export default Steps

