import { useLocation } from 'react-router-dom'
import dictionary from '../content/ui-translations.json'
import spanish from '../content/ui-translations.es.json'
type Lang = 'en' | 'ru' | 'uk' | 'es'
export function useTranslation() {
 const { pathname } = useLocation()
 const lang: Lang = pathname.startsWith('/ru/') || pathname === '/ru' ? 'ru' : pathname.startsWith('/uk/') || pathname === '/uk' ? 'uk' : pathname.startsWith('/es/') || pathname === '/es' ? 'es' : 'en'
 const t = (value: string): string => lang === 'en' ? value : lang === 'es' ? (spanish as Record<string,string>)[value.replace(/\s+/g,' ').trim()] ?? value : (dictionary as Record<string, {ru:string;uk:string}>)[value.replace(/\s+/g,' ').trim()]?.[lang] ?? value
 return {lang,t}
}

