import { useTranslation } from '@hooks/useTranslation'
import { useScrollStore } from '@store/scroll.store'
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'

type Entry = { label: string; href?: string; id?: string }

export default function HeaderMenu() {
 const { lang, t } = useTranslation()
 const { scrollToSection } = useScrollStore()
 const [open, setOpen] = useState(false)
 const [active, setActive] = useState<string | null>(null)
 const root = useRef<HTMLElement>(null)
 const label = (en: string, ru: string, uk: string) => lang === 'ru' ? ru : lang === 'uk' ? uk : en
 const prefix = lang === 'en' ? '' : '/' + lang
 const groups: { key: string; label: string; entries: Entry[] }[] = [
  { key: 'services', label: t('Services'), entries: [
   { label: t('Collision Damage Estimates'), href: prefix + '/collision-estimates/' },
   { label: t('Insurance Supplement Estimates'), href: prefix + '/insurance-supplements/' },
   { label: t('Total Loss Valuations'), href: prefix + '/total-loss/' },
   { label: t('Diminished Value'), href: prefix + '/diminished-value/' },
   { label: t('Appraisal Clause'), href: prefix + '/appraisal-clause/' },
   { label: t('Post-Accident Inspections'), href: prefix + '/vehicle-inspections/' },
   { label: t('Collision Repair'), href: prefix + '/collision-repair/' },
   { label: t('Commercial Truck Estimates'), href: prefix + '/truck-estimates/' },
   { label: label("Classic & Collector Car Appraisals", "Оценка классических и коллекционных автомобилей", "Оцінка класичних і колекційних автомобілів"), href: prefix + '/classic-car-appraisals/' },
   { label: label("Exotic & Luxury Vehicle Appraisals", "Оценка экзотических и премиальных автомобилей", "Оцінка екзотичних і преміальних автомобілів"), href: prefix + '/exotic-car-appraisals/' },
   { label: label("Accident Towing Services", "Эвакуатор после ДТП", "Евакуатор після ДТП"), href: prefix + '/accident-towing/' },
   { label: t('Auto Property Damage Claim Handling'), id: 'damage' },
   { label: t('Rental Reimbursement Support'), id: 'rental' }
  ] },
  { key: 'resources', label: label('Resources', 'Полезное', 'Корисне'), entries: [
   { label: label('Articles & Guides', 'Статьи и руководства', 'Статті та посібники'), href: lang === 'ru' ? '/ru/resources/' : '/resources/' },
   { label: label('Case Studies', 'Наши кейсы', 'Наші кейси'), href: '/case-studies/' },
   { label: label('Vehicle Brands', 'Марки автомобилей', 'Марки автомобілів'), href: '/vehicle-brands/' },
   { label: t('FAQ'), id: 'faq' }
  ] },
  { key: 'about', label: label('About Us', 'О нас', 'Про нас'), entries: [
   { label: label('About Collision Experts', 'О компании', 'Про компанію'), href: '/about-us/' },
   { label: label('Customer Reviews', 'Отзывы клиентов', 'Відгуки клієнтів'), id: 'feedback' },
   { label: t('Service areas'), href: '/service-areas/' },
   { label: t('Contacts'), id: 'contact' },
   { label: t('Contact Us'), id: 'payment' }
  ] }
 ]
 const close = () => { setOpen(false); setActive(null) }
 useEffect(() => {
  const outside = (event: PointerEvent) => {
   if (event.target instanceof Node && !root.current?.contains(event.target)) { setActive(null); setOpen(false) }
  }
  const escape = (event: KeyboardEvent) => {
   if (event.key === 'Escape') { setActive(null); setOpen(false) }
  }
  document.addEventListener('pointerdown', outside)
  document.addEventListener('keydown', escape)
  return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
 }, [])
 return (
  <nav ref={root} aria-label={label('Main navigation', 'Главное меню', 'Головне меню')}>
   <button type="button" aria-label={label('Open menu', 'Открыть меню', 'Відкрити меню')} aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 lg:hidden"><FiMenu size={24}/></button>
   {open && <button type="button" aria-label={label('Close menu', 'Закрыть меню', 'Закрити меню')} className="fixed inset-0 bg-black/40 lg:hidden" onClick={close}/>}
   <div className={(open ? 'flex' : 'hidden') + ' fixed top-0 right-0 h-dvh w-[85%] max-w-sm flex-col gap-5 overflow-y-auto bg-white p-5 shadow-xl lg:static lg:flex lg:h-auto lg:w-auto lg:max-w-none lg:flex-row lg:items-center lg:gap-4 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-7'}>
    <button type="button" aria-label={label('Close menu', 'Закрыть меню', 'Закрити меню')} onClick={close} className="self-end p-2 lg:hidden"><FiX size={24}/></button>
    {groups.map(group => (
     <div key={group.key} className="relative">
      <button type="button" aria-expanded={active === group.key} onClick={() => setActive(active === group.key ? null : group.key)} className="flex w-full items-center justify-between gap-1 whitespace-nowrap py-2 text-base font-medium hover:text-accent">{group.label}<FiChevronDown aria-hidden="true" className={active === group.key ? 'rotate-180' : ''}/></button>
      {active === group.key && <ul className="rounded-xl border border-gray-200 bg-white p-2 lg:absolute lg:top-full lg:left-0 lg:z-50 lg:w-72 lg:shadow-lg">
       {group.entries.map(entry => <li key={entry.href ?? entry.id}>
        {entry.href ? <a href={entry.href} onClick={close} className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-100">{entry.label}</a> : <button type="button" onClick={() => { close(); if (entry.id) scrollToSection(entry.id) }} className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-100">{entry.label}</button>}
       </li>)}
      </ul>}
     </div>
    ))}
   </div>
  </nav>
 )
}
