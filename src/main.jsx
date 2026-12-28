import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/opsz-italic.css'
import '@fontsource/instrument-serif/latin-400.css'
import './index.css'
import './styles/print.css'
import App from './App.jsx'
import { seniorEnded } from './portfolio/experience.js'

// Hash routing is only for the single-file preview build; the live site uses normal URLs.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter

const root = document.getElementById('root')

if (import.meta.env.DEV && window.location.pathname === '/design-system') {
  import('./dev/DesignSystem.jsx').then(({ default: DesignSystem }) => {
    createRoot(root).render(<StrictMode><DesignSystem /></StrictMode>)
  })
} else {
  const app = (
    <StrictMode>
      <Router>
        <App />
      </Router>
    </StrictMode>
  )
  // A filtered Work URL or a change of year/role needs fresh client markup.
  const stamp = `${new Date().getFullYear()}-${seniorEnded}`
  const filtered = location.pathname === '/projects' && new URLSearchParams(location.search).has('type')
  if (root.dataset.snapshot === stamp && !filtered) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}
