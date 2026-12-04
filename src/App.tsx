import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@screens/Home'
import { lazy, Suspense } from 'react'
const Privacy = lazy(() => import('@screens/Privacy'))

export function AppRoutes() {
	return (
			<Routes>
				<Route path="/" element={<Home />} />
<Route path="/ru/" element={<Home />} />
<Route path="/uk/" element={<Home />} />
				<Route path="/privacy" element={<Suspense fallback={<p role="status">Loading privacy policy...</p>}><Privacy /></Suspense>} />
			</Routes>
	)
}

export default function App() {
 return <BrowserRouter><AppRoutes /></BrowserRouter>
}