import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'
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
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
    <Analytics />
    <SpeedInsights />
  </StrictMode>
)

// scripts/prerender.mjs stamps #root with the path it rendered. Hydrate only when that
// matches the current URL; otherwise (the SPA shell, 404.html, or a page served for a
// different path) render from scratch.
if (container.dataset.prerendered === window.location.pathname) {
  hydrateRoot(container, app, {
    onRecoverableError: (error) => console.warn('[hydration]', error),
  })
} else {
  createRoot(container).render(app)
}
