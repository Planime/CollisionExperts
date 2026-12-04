import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function DeferredSection({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
 const ref = useRef<HTMLDivElement>(null)
 const [ready, setReady] = useState(false)
 useEffect(() => {
  const element = ref.current
  if (!element || !('IntersectionObserver' in window)) { setReady(true); return }
  const observer = new IntersectionObserver(entries => {
   if (entries.some(entry => entry.isIntersecting)) { setReady(true); observer.disconnect() }
  }, { rootMargin: '800px' })
  observer.observe(element)
  return () => observer.disconnect()
 }, [])
 return <div ref={ref} style={ready ? undefined : { minHeight: 360 }}>{ready ? children : fallback}</div>
}
