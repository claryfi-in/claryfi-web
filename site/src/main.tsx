import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import { flushPendingLeads } from './lib/leads'
import { installAnalytics } from './lib/analytics'
import './styles.css'

// Page view plus one delegated listener for every CTA on the page.
installAnalytics()
// Retry any lead that could not reach the endpoint last time.
void flushPendingLeads()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
