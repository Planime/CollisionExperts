import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Home from './screens/Home'

export function renderHome(path = '/') {
  const client = new QueryClient()
  return renderToString(<QueryClientProvider client={client}><MemoryRouter initialEntries={[path]}><Home /></MemoryRouter></QueryClientProvider>)
}
