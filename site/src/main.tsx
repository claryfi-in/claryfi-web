import { mountApp } from './App'
import { flushPendingLeads } from './lib/leads'
import { installAnalytics } from './lib/analytics'
import './styles.css'

// Page view plus one delegated listener for every CTA on the page.
installAnalytics()
// Retry any lead that could not reach the endpoint last time.
void flushPendingLeads()
// Fetch the current route's chunk, then take over the prerendered markup.
void mountApp()
