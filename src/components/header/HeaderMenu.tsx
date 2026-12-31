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
 const trigger = useRef<HTMLButtonElement>(null)
 const panel = useRef<HTMLDivElement>(null)
 const label = (en: string, ru: string, uk: string) => lang === 'ru' ? ru : lang === 'uk' ? uk : lang === 'es' ? t(en) : en
 const prefix = lang === 'en' ? '' : '/' + lang
 const groups: { key: string; label: string; entries: Entry[] }[] = [
  { key: 'services', label: t('Services'), entries: [
   { label: t('Collision Damage Estimates'), href: prefix + '/collision-estimates/' },
   { label: t('Insurance Supplement Estimates'), href: prefix + '/insurance-supplements/' },
   { label: t('Diminished Value'), href: prefix + '/diminished-value/' },
   { label: t('Collision Repair'), href: prefix + '/collision-repair/' },
   { label: label('Accident Towing', 'Эвакуатор после ДТП', 'Евакуатор після ДТП'), href: prefix + '/accident-towing/' },
   { label: t('Auto Property Damage Claim Handling'), href: prefix + '/property-damage-claims/' },
  ] },
  { key: 'valuation', label: label('Total Loss & ACV', 'Total Loss и ACV', 'Total Loss та ACV'), entries: [
   { label: t('Independent Vehicle Appraisals'), href: prefix + '/independent-car-appraisal/' },
   { label: label('Total Loss & Independent ACV Reports', 'Total Loss и независимая оценка ACV', 'Total Loss та незалежна оцінка ACV'), href: prefix + '/total-loss/' },
   { label: t('Appraisal Clause'), href: prefix + '/appraisal-clause/' },
   { label: lang === 'es' ? 'Oferta de pérdida total baja' : label('Low Total Loss Offer Review','Заниженная оценка Total Loss','Занижена оцінка Total Loss'), href: prefix + '/total-loss-offer-review/' },
  ] },
  { key: 'resources', label: label('Resources', 'Полезное', 'Корисне'), entries: [
   { label: label('Articles & Guides', 'Статьи и руководства', 'Статті та посібники'), href: prefix + '/resources/' },
   { label: label('Case Studies', 'Наши кейсы', 'Наші кейси'), href: prefix + '/case-studies/' },
   { label: label('Vehicle Brands', 'Марки автомобилей', 'Марки автомобілів'), href: prefix + '/vehicle-brands/' },
   { label: t('FAQ'), id: 'faq' }
  ] },
  { key: 'about', label: label('About Us', 'О нас', 'Про нас'), entries: [
   { label: label('About Collision Experts', 'О компании', 'Про компанію'), href: prefix + '/about-us/' },
   { label: label('Customer Reviews', 'Отзывы клиентов', 'Відгуки клієнтів'), id: 'feedback' },
   { label: t('Service areas'), href: prefix + '/service-areas/' },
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
   if (event.key !== 'Escape') return
   const expanded = panel.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')
   if (open) trigger.current?.focus()
   else expanded?.focus()
   setActive(null)
   setOpen(false)
  }
  document.addEventListener('pointerdown', outside)
  document.addEventListener('keydown', escape)
  return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
 }, [open])
 useEffect(() => {
  if (!open) return
  const drawer = panel.current
  const desktop = window.matchMedia('(min-width: 64rem)')
  const reset = () => { setOpen(false); setActive(null) }
  const trapTab = (event: KeyboardEvent) => {
   if (event.key !== 'Tab' || !drawer) return
   const items = drawer.querySelectorAll<HTMLElement>('button, a[href]')
   const first = items[0]
   const last = items[items.length - 1]
   if (document.activeElement === (event.shiftKey ? first : last)) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next.focus()
   }
  }
  drawer?.querySelector('button')?.focus()
  document.addEventListener('keydown', trapTab)
  desktop.addEventListener('change', reset)
  return () => {
   document.removeEventListener('keydown', trapTab)
   desktop.removeEventListener('change', reset)
  }
 }, [open])
 return (
  <nav ref={root} aria-label={label('Main navigation', 'Главное меню', 'Головне меню')}>
   <button ref={trigger} type="button" aria-haspopup="dialog" aria-label={label('Open menu', 'Открыть меню', 'Відкрити меню')} aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 lg:hidden"><FiMenu size={24}/></button>
   {open && <button tabIndex={-1} type="button" aria-label={label('Close menu', 'Закрыть меню', 'Закрити меню')} className="fixed inset-0 bg-black/40 lg:hidden" onClick={close}/>}
   <div ref={panel} role={open ? 'dialog' : undefined} aria-modal={open || undefined}
    aria-label={open ? label('Main navigation', 'Главное меню', 'Головне меню') : undefined}
    className={(open ? 'flex' : 'hidden') + ' fixed top-0 right-0 h-dvh w-[85%] max-w-sm flex-col gap-5 overflow-y-auto bg-white p-5 shadow-xl lg:static lg:flex lg:h-auto lg:w-auto lg:max-w-none lg:flex-row lg:items-center lg:gap-4 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-7'}>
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
