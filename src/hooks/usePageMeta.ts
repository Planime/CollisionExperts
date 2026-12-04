import { useEffect } from 'react'

const SITE_URL = 'https://collisionexperts.us'

type PageMeta = {
	title: string
	description: string
	path: string
}

const setMeta = (selector: string, attr: string, value: string) => {
	const el = document.head.querySelector<HTMLElement>(selector)
	if (el) el.setAttribute(attr, value)
}

/** Updates the document title, description, canonical and social tags for the current route. */
const usePageMeta = ({ title, description, path }: PageMeta) => {
	useEffect(() => {
		const url = `${SITE_URL}${path}`
		document.title = title
		setMeta('meta[name="description"]', 'content', description)
		setMeta('link[rel="canonical"]', 'href', url)
		setMeta('meta[property="og:url"]', 'content', url)
		setMeta('meta[property="og:title"]', 'content', title)
		setMeta('meta[property="og:description"]', 'content', description)
		setMeta('meta[name="twitter:title"]', 'content', title)
		setMeta('meta[name="twitter:description"]', 'content', description)
	}, [title, description, path])
}

export default usePageMeta
