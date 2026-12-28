import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../data/contact.js'
import { ArtCluster, InlineArrow } from './Art.jsx'
import Logo from './Logo.jsx'
import { Seal } from '../brand/Owl.jsx'

const nav = [
  ['/projects', 'Work'],
  ['/about', 'About'],
  ['/resume', 'Resume'],
  ['/contact', 'Contact'],
]

// Cycle through the native dialog controls and the keyboard-scrollable image region.
function cycleImageFocus(event) {
  if (event.key !== 'Tab' || event.defaultPrevented) return
  const dialog = event.target.closest('dialog[open]')
  if (!dialog) return
  const stops = Array.from(dialog.querySelectorAll('button:enabled, a[href], [tabindex="0"]'))
    .filter(element => element.getClientRects().length)
  const first = stops[0]
  const last = stops.at(-1)
  if (first && event.target === (event.shiftKey ? first : last)) {
    event.preventDefault()
    const destination = event.shiftKey ? last : first
    destination.focus()
  }
}

const year = new Date().getFullYear()

function Masthead() {
  const [open, setOpen] = useState(false)

  return (
    <header className="masthead" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        event.currentTarget.querySelector('.menu-btn').focus()
      }
    }} onBlur={event => {
      if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap masthead-row">
        <Link to="/" onClick={() => setOpen(false)} className="wordmark" aria-label="Orelan, Olanrewaju Oredipe's portfolio, home">
          <Logo />
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => [to === '/contact' ? 'nav-contact-m' : '', isActive ? 'is-active' : ''].join(' ').trim() || undefined}>
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/contact" className={({ isActive }) => `contact-pill${isActive ? ' is-active' : ''}`}>Contact<InlineArrow direction="up-right" /></NavLink>
      </div>
    </header>
  )
}

export default function Layout() {
  const { pathname, hash, key, state } = useLocation()
  const lastWork = useRef(null)
  const lastPath = useRef(pathname)
  useLayoutEffect(() => {
    // The explicit return link carries the origin. Browser Back reuses the
    // original Work history key instead, even after a chapter or project change.
    if (state?.work) lastWork.current = state.work
    const saved = lastWork.current?.key === key ? lastWork.current : state?.restoreWork
    if (pathname === '/projects' && saved && lastPath.current !== pathname) {
      const card = document.querySelector(`.wp a[href="/projects/${CSS.escape(saved.slug)}"]`)
      if (card) {
        lastPath.current = pathname
        card.focus({ preventScroll: true })
        window.scrollTo({ top: saved.y, behavior: 'instant' })
        const rect = card.getBoundingClientRect()
        if (saved.width !== window.innerWidth || rect.bottom <= 80 || rect.top >= window.innerHeight) {
          card.scrollIntoView({ block: 'center', behavior: 'instant' })
        }
        return
      }
    }
    if (lastPath.current === pathname && pathname === '/projects' && !hash) return
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (lastPath.current !== pathname) document.getElementById('main').focus({ preventScroll: true })
    }
    lastPath.current = pathname
  }, [pathname, hash, key, state])

  // Gentle reveal as blocks scroll into view. Runs per page; skipped when people prefer less motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const sel = '.folio-reveal, .folio-close, .folio-more, .pilot-next, .pilot section h2, .fp section h2, .contact, .page figure, .la-item, .kw-list > li, .w1 > li, .w2-list li, .w3 > li, .w4 > li, .row-list li, .card-grid li, .gallery-item, .figure, .principle, .quotes .quote, .r-job, .next, .about-photo, .timeline li'
    const els = document.querySelectorAll(sel)
    const belowFold = new WeakSet()
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          if (belowFold.has(e.target)) e.target.classList.add('rv')
          io.unobserve(e.target)
        } else if (e.boundingClientRect.top > 0) belowFold.add(e.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el, i) => {
      el.style.setProperty('--rv', i % 3)
      io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname])

  const portfolio = pathname === '/' && !import.meta.env.VITE_HASH_ROUTER
  return (
    <div className={portfolio ? 'site folio' : 'site'}>
      <a className="skip" href="#main">Skip to content</a>
      <Masthead key={'header-' + pathname} />
      <main onKeyDown={cycleImageFocus} id="main" tabIndex={-1} key={pathname} className="page">
        <Outlet />
      </main>

      <footer className="footer">
        <ArtCluster className="art-footer" variant="a" />
        <div className="wrap footer-row">
          {portfolio ? (
            <div className="folio-close">
              <h2 className="type-h1">Have something <em>meaningful</em> to build?</h2>
              <p className="type-large">I'm open to senior product design opportunities and meaningful collaborations.</p>
              <Link className="btn" to="/contact">Get in touch <span aria-hidden="true"><InlineArrow direction="up-right" /></span></Link>
            </div>
          ) : <p className="footer-lead">
            Hiring a product designer, or have a product that needs one?{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>}
          <ul className="footer-links">
            {portfolio && <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>}
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><Link to="/resume">Resume</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
          <div className="footer-sign">
            <Seal size={72} className="footer-seal" />
            <p className="footer-small">Designed and built by Olanrewaju Oredipe in Lagos, {year}.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
