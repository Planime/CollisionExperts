import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppRoutes } from './App'
import { StrictMode } from 'react'
import { Toaster } from 'react-hot-toast'

export function renderHome(path = '/') {
  const client = new QueryClient()
  return renderToString(<StrictMode><QueryClientProvider client={client}><MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter><Toaster position='top-right' reverseOrder={false} toastOptions={{className:'text-xs',duration:4000,style:{background:'#333',color:'#fff'}}} /></QueryClientProvider></StrictMode>)
}
