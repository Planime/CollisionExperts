import { create } from 'zustand'

interface ScrollStore {
	activeSection: string | null
	setActiveSection: (section: string) => void
	scrollToSection: (id: string) => void
}

export const useScrollStore = create<ScrollStore>(set => ({
	activeSection: null,
	setActiveSection: section => set({ activeSection: section }),
	scrollToSection: id => {
		const element = document.getElementById(id)
		const header = document.querySelector('header') // предполагается, что твоя шапка — <header>
		const headerHeight = header ? header.clientHeight : 0

		if (element) {
			const top =
				element.getBoundingClientRect().top +
				window.scrollY -
				headerHeight
			const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			window.scrollTo({ top, behavior: reduceMotion ? 'instant' : 'smooth' })
			set({ activeSection: id })
		}
	}
}))
