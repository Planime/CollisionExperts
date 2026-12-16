import { useState } from 'react'
import { useTranslation } from '@hooks/useTranslation'

type FeedbackCardProps = {
 review: { description: string; name: string; rating: number; authorUrl?: string }
}

export default function FeedbackCard({ review }: FeedbackCardProps) {
 const { lang } = useTranslation()
 const [expanded, setExpanded] = useState(false)
 const long = review.description.length > 180
 const readMore = lang === 'ru' ? 'Читать далее' : lang === 'uk' ? 'Читати далі' : lang === 'es' ? 'Leer más' : 'Read more'
 const readLess = lang === 'ru' ? 'Свернуть' : lang === 'uk' ? 'Згорнути' : lang === 'es' ? 'Leer menos' : 'Read less'
 return (
  <article className='flex h-full flex-col gap-3 rounded-2xl border border-gray-100 bg-[#FAFAFA] p-5 shadow-sm'>
   <div className='flex items-center gap-3'>
    <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-bold text-[#4285F4]' aria-hidden='true'>G</span>
    <div className='min-w-0'>
     <div className='truncate text-sm font-semibold'>{review.authorUrl ? <a href={review.authorUrl} target='_blank' rel='noopener noreferrer'>{review.name}</a> : review.name}</div>
     <div className='flex items-center gap-2 text-xs'>
      <span aria-label={review.rating + '/5'}>{Array.from({length: 5}, (_, i) => <span key={i} aria-hidden='true' className={i < review.rating ? 'text-amber-500' : 'text-gray-300'}>★</span>)}</span>
      <span className='text-gray-500'>Google</span>
     </div>
    </div>
   </div>
   <p className={'text-sm leading-6 whitespace-pre-line break-words ' + (expanded ? '' : 'line-clamp-5 min-h-[120px]')}>{!expanded && long ? review.description.slice(0, 180).trimEnd() + '…' : review.description}</p>
   {long && <button type='button' aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className='mt-auto self-start text-sm font-medium text-[#1C68FF] underline'>{expanded ? readLess : readMore}</button>}
  </article>
 )
}

