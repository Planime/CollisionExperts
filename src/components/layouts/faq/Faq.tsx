import { useTranslation } from '@hooks/useTranslation'
import { faq } from '@assets/faq.data'
import Container from '@components/container/Container'
import Heading from '@components/heading/Heading'
import guidance from '../../../content/claim-guidance.json'
import locales from '../../../content/locales.json'
import spanishHome from '../../../content/spanish-home.json'

const Faq = () => {
 const { t, lang } = useTranslation()
 const locale = lang === 'es' ? spanishHome : locales.find(item => item.lang === lang)
 const items = [
  ...faq.map(item => ({q:t(item.title), a:t(item.description)})),
  ...guidance.faq.filter((_,i)=>!locale || [3,4].includes(i)).map(item=>({q:t(item.q),a:t(item.a)})),
  ...(locale?.faq.filter((_,i)=>![7,8,11].includes(i)).map(([q,a])=>({q,a})) ?? [])
 ]
 return (
  <section className='my-12 md:my-16'>
   <Container maxWidth={980}>
    <Heading className='mb-6 text-center'>{t("FAQ")}</Heading>
    <div className='divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-5 md:px-8'>
     {items.map(item=><details key={item.q} className='py-4'><summary className='cursor-pointer font-medium'>{item.q}</summary><p className='mt-3 text-sm leading-relaxed text-slate-600'>{item.a}</p></details>)}
    </div>
    {locale && <p className='mt-4 text-sm text-slate-600'>{locale.note}</p>}
   </Container>
  </section>
 )
}
export default Faq

