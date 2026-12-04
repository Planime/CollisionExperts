// /src/libs/useLenis.ts
import Lenis from '@studio-freight/lenis'
import { useEffect } from 'react'

export default function useLenis() {
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		const lenis = new Lenis({
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore
			smooth: true,
			duration: 0.7,
			easing: t => t
		})

		let frame = 0
		function raf(time: number) {
			lenis.raf(time)
			frame = requestAnimationFrame(raf)
		}
		frame = requestAnimationFrame(raf)

		return () => {
			cancelAnimationFrame(frame)
			lenis.destroy()
		}
	}, [])
}
