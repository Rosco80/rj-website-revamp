import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { initPostHog } from './lib/posthog'

initPostHog()

// index.html ships homepage meta tags for crawlers that don't run JS. Under React 19,
// react-helmet-async renders tags natively and never replaces existing ones, so remove
// the static copies before <SEO> renders the per-page set.
document.querySelectorAll('[data-static-seo]').forEach((node) => node.remove())

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
    <Analytics />
    <SpeedInsights />
  </StrictMode>
)

// react-snap pre-renders pages as static HTML; hydrate if content already exists,
// otherwise do a normal client-side render (development / first load without pre-rendering)
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
