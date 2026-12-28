import { InlineArrow } from '../components/Art.jsx'
import { useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { StudyLink } from './ProjectNavigation.jsx'
import { products, selected, independent } from '../data/catalogue.js'
import { gallery, typeOf } from '../data/projects.js'
import Devices from '../components/Devices.jsx'
import Shot from '../components/Shot.jsx'
import refills from '../assets/onehealth-refills.png'
import { founderPeriod } from './experience.js'
import { useTitle } from '../useTitle.js'
import IndependentPair from './IndependentPair.jsx'
import './workPilot.css'

const filters = ['All', 'Mobile apps', 'Websites', 'Web apps']

function Inspect({ image, original = false }) {
  const dialog = useRef(null)
  const [zoomed, setZoomed] = useState(false)
  return <>
    <button className={original ? 'wp-original' : 'wp-image'} aria-haspopup="dialog"
      aria-label={'Enlarge ' + image.alt} onClick={() => dialog.current.showModal()}>
      {original ? <>Original refill artwork <InlineArrow direction="up-right" /></> : <><Shot k={image.key} alt={image.alt} /><span aria-hidden="true"><InlineArrow direction="up-right" /></span></>}
    </button>
    <dialog aria-label={image.alt} ref={dialog} onClose={() => setZoomed(false)}>
      <form method="dialog">
        <button type="button" onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Fit image' : 'Actual size'}</button>
        <button>Close ×</button>
      </form>
      <div data-zoom={zoomed} tabIndex={0} role="region" aria-label="Image detail">{original
        ? <img className="shot" src={refills} loading="lazy" width="780" height="1688" alt={image.alt} />
        : <Shot k={image.key} alt={image.alt} />}</div>
    </dialog>
  </>
}

// Keep native lazy loading and the reserved composition. Reveal each frame
// independently so a slow phone never holds up a ready laptop.
function prepareScreens(card) {
  const controller = new AbortController()
  for (const image of card.querySelectorAll('.stage img')) {
    const frame = image.closest('.dev-laptop, .dev-phone')
    if (!frame) continue
    const reveal = () => frame.classList.remove('wp-pending')
    const ready = () => {
      if (!image.decode) return reveal()
      image.decode().then(reveal, () => {
        // A responsive source change can interrupt decoding.
        if (image.complete && image.naturalWidth) reveal()
      })
    }
    frame.classList.add('wp-pending')
    image.addEventListener('load', ready, { signal: controller.signal })
    if (image.complete && image.naturalWidth) ready()
  }
  return () => controller.abort()
}

function Study({ study, eager }) {
  const { slug, name, cover, title, platforms, years, industry } = study
  const health = slug === 'onehealthng'
  return <li ref={prepareScreens}>
    <StudyLink slug={slug} aria-label={'View ' + name + ' case study'}>
      <Devices slug={slug} eager={eager} fallback={cover} />
      <h3 className="type-h3">{name} <span aria-hidden="true"><InlineArrow direction="up-right" /></span></h3>
      <p className="type-large">{title}</p>
      <p className="wp-meta">{platforms.join(', ')}. {industry}, {health ? '2024 – 2026' : years}.</p>
    </StudyLink>
    {health && <Inspect original image={{ alt: 'OneHealthNG original refill artwork' }} />}
  </li>
}

export default function WorkPilot() {
  useTitle('Work')
  const [params, setParams] = useSearchParams()
  const type = filters.find(item => item === params.get('type')) || 'All'
  // Capture positions only on deliberate filter changes. Reuse the keyed cards
  // and animate their offsets after React has applied the new grid.
  const grid = useRef(null)
  const previous = useRef(null)
  const cards = () => grid.current.querySelectorAll('.wp-studies > li, .bio-products > article, .wp-extras > li')
  useLayoutEffect(() => {
    const before = previous.current
    previous.current = null
    if (!before) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return
    const styles = getComputedStyle(grid.current)
    const duration = parseFloat(styles.getPropertyValue('--motion-page'))
    const easing = styles.getPropertyValue('--motion-in').trim()
    const animations = []
    for (const card of cards()) {
      const old = before.get(card)
      const box = card.getBoundingClientRect()
      if (box.top > window.innerHeight || box.bottom < 0) continue
      const x = old ? old.left - box.left : 0
      const y = old ? old.top - box.top : 0
      if (old && !x && !y) continue
      const start = old && Math.abs(y) < window.innerHeight
        ? { translate: x + 'px ' + y + 'px' }
        : { opacity: .65, translate: '0 var(--motion-travel)' }
      animations.push(card.animate([start, { translate: '0 0', opacity: 1 }], { duration, easing }))
    }
    const cancel = () => animations.forEach(animation => animation.cancel())
    preference.addEventListener('change', cancel)
    return () => {
      preference.removeEventListener('change', cancel)
      cancel()
    }
  }, [type])
  const keep = item => type === 'All' || item.type === type || typeOf(item.platforms).includes(type)
  const studies = selected.filter(keep)
  const extras = gallery.filter(keep)
  const visible = independent.filter(slug => keep(products[slug]))
  return <div ref={grid} className="wp">
    <header className="container wp-head">
      <h1 className="type-display">Work<em>.</em></h1>
      <nav aria-label="Work sections">
        <a href="#selected">Selected Work <InlineArrow direction="down" /></a>
        <a href="#independent">Independent Products <InlineArrow direction="down" /></a>
        <a href="#more-work">More Work <InlineArrow direction="down" /></a>
      </nav>
    </header>
    <div className="container">
      <div className="wp-filter" role="group" aria-label="Filter projects by type">
        {filters.map(item => <button key={item} aria-pressed={type === item}
          onClick={() => {
            if (type === item) return
            if (grid.current.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              previous.current = new Map(Array.from(cards(), card => [card, card.getBoundingClientRect()]))
            }
            const next = new URLSearchParams(params)
            if (item === 'All') next.delete('type')
            else next.set('type', item)
            setParams(next, { preventScrollReset: true })
          }}>{item}</button>)}
      </div>
      <p className="wp-count" aria-live="polite">{studies.length} professional case studies · {visible.length} independent {visible.length === 1 ? 'product' : 'products'} · {extras.length} shorter projects</p>
    </div>
    <section id="selected" className="container wp-section">
      <h2 id="cs-title" className="type-h1">Selected <em>Work</em></h2>
      <ul className="wp-studies">{studies.map((c, index) => <Study eager={index === 0} key={c.slug} study={c} />)}</ul>
    </section>
    <section id="independent" className="fp wp-section" data-surface="dark">
      <div className="container">
        <p className="fp-label">Founder &amp; Product Designer · Doova Labs Limited · {founderPeriod}</p>
        <h2 className="type-h1">Independent <em>Products</em></h2>
        <p className="type-large">I founded both products, designed their interfaces and directed AI-assisted development from the first brief through testing and release decisions.</p>
        <IndependentPair visible={visible} />
      </div>
    </section>
    <section id="more-work" className="container wp-section">
      <h2 id="mw-title" className="type-h1">More <em>Work</em></h2>
      <ul className="wp-extras">{extras.map(g => <li key={g.slug}>
        <div className="wp-board">{g.images.map(image => <Inspect key={image.key} image={image} />)}</div>
        <h3 className="type-h3">{g.name}</h3>
        <p className="wp-meta">{g.platforms.join(', ')}. {g.role}, {g.year}.</p>
        <p>{g.text}</p>
        {g.link && <a href={g.link} target="_blank" rel="noreferrer">Visit the live site <InlineArrow direction="up-right" /></a>}
      </li>)}</ul>
    </section>
  </div>
}
