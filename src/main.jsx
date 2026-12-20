import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './index.css'
import './paint-details.css'
import App from './App.jsx'

// Zacht scrollen over de hele site. Ankerlinks (#offerte, #diensten) lopen
// via Lenis, met ruimte voor de vaste navigatie (via scroll-padding-top). Uit bij "minder beweging".
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.09, anchors: true, autoRaf: true })
  window.lenis = lenis
}

const root = document.getElementById('root')
const page = (
  <StrictMode>
    <App />
    {import.meta.env.BASE_URL === '/' && <><Analytics /><SpeedInsights /></>}
  </StrictMode>
)
// In productie staat de HTML al klaar (zie scripts/prerender.mjs): die wordt dan alleen tot leven gewekt.
// Pas na de eerste weergave hydrateren: zo staat de hero-foto meteen in beeld en
// wacht hij niet tot al het JavaScript klaar is (snellere LCP op mobiel).
if (root.hasChildNodes()) {
  const start = () => hydrateRoot(root, page)
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1200 })
  else setTimeout(start, 1)
} else createRoot(root).render(page)
