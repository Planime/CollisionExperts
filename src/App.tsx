import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@screens/Home'
import Header from '@components/header/Header'
import Footer from '@components/layouts/footer/Footer'
import { lazy, Suspense } from 'react'
const Privacy = lazy(() => import('@screens/Privacy'))

export function AppRoutes() {
	return (
			<Routes>
				<Route path="/" element={<Home />} />
<Route path="/ru/" element={<Home />} />
<Route path="/uk/" element={<Home />} />
<Route path="/es/" element={<Home />} />
				<Route path="/privacy" element={<Suspense fallback={<p role="status">Loading privacy policy...</p>}><Header /><Privacy /><Footer /></Suspense>} />
			</Routes>
	)
}

export default function App() {
 return <BrowserRouter><AppRoutes /></BrowserRouter>
}
