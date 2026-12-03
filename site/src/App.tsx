import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { routeFor } from './routes'

// Each URL is prerendered to static HTML at build time, so the page is already
// on screen before this runs. The route's chunk is fetched first and React
// mounts after it arrives: the copy stays readable while the chunk downloads
// instead of being replaced by a loading state, and if the chunk never loads
// the prerendered page still works as plain HTML.
export async function mountApp() {
  const element = await routeFor(window.location.pathname)().catch((error: unknown) => {
    console.error('Could not load this page', error)
    return null
  })
  if (!element) return

  createRoot(document.getElementById('root')!).render(<StrictMode>{element}</StrictMode>)
}
