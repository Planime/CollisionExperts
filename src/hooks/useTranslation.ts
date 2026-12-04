import { useLocation } from 'react-router-dom'
import dictionary from '../content/ui-translations.json'
type Lang = 'en' | 'ru' | 'uk'
export function useTranslation() {
 const { pathname } = useLocation()
 const lang: Lang = pathname.startsWith('/ru/') || pathname === '/ru' ? 'ru' : pathname.startsWith('/uk/') || pathname === '/uk' ? 'uk' : 'en'
 const t = (value: string): string => lang === 'en' ? value : (dictionary as Record<string, {ru:string;uk:string}>)[value.replace(/\s+/g,' ').trim()]?.[lang] ?? value
 return {lang,t}
}
