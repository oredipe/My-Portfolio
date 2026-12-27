import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { caseStudies, gallery, typeOf } from '../data/caseStudies.js'
import Devices from '../components/Devices.jsx'
import Shot from '../components/Shot.jsx'
import refills from '../assets/onehealth-refills.png'
import { founderPeriod } from './experience.js'
import { useTitle } from '../useTitle.js'
import IndependentPair from './IndependentPair.jsx'
import './workPilot.css'

const order = ['onehealthng', 'casha-business', 'reelcruit', 'iwello']
const selected = [...order.map(slug => caseStudies.find(c => c.slug === slug)), ...caseStudies.filter(c => !order.includes(c.slug))]
const filters = ['All', 'Mobile apps', 'Websites', 'Web apps']

function Inspect({ image, original = false }) {
  const dialog = useRef(null)
  const [zoomed, setZoomed] = useState(false)
  return <>
    <button className={original ? 'wp-original' : 'wp-image'} aria-haspopup="dialog"
      aria-label={'Enlarge ' + image.alt} onClick={() => dialog.current.showModal()}>
      {original ? 'Original refill artwork ↗' : <><Shot k={image.key} alt={image.alt} /><span aria-hidden="true">↗</span></>}
    </button>
    <dialog aria-label={image.alt} ref={dialog} onClose={() => setZoomed(false)}>
      <form method="dialog">
        <button type="button" onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Fit image' : 'Actual size'}</button>
        <button>Close ×</button>
      </form>
      <div data-zoom={zoomed} tabIndex={0} role="region" aria-label="Image detail"><Shot k={image.key} alt={image.alt} /></div>
    </dialog>
  </>
}

function Study({ study }) {
  const { slug, name, cover, title, platforms, years, industry } = study
  const health = slug === 'onehealthng'
  return <li>
    <Link to={'/projects/' + slug + '/pilot'} aria-label={'View ' + name + ' case study'}>
      <Devices slug={slug} fallback={cover} phoneScreen={health && <img className="shot" src={refills} alt="" width="780" height="1688" />} />
      <h3 className="type-h3">{name} <span aria-hidden="true">↗</span></h3>
      <p className="type-large">{title}</p>
      <p className="wp-meta">{platforms.join(', ')}. {industry}, {health ? '2024 – 2026' : years}.</p>
    </Link>
    {health && <Inspect original image={{ key: 'mock/onehealth-refills', alt: 'OneHealthNG original refill artwork' }} />}
  </li>
}

export default function WorkPilot() {
  useTitle('Work — Portfolio preview')
  const [params, setParams] = useSearchParams()
  const type = filters.find(item => item === params.get('type')) || 'All'
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  const keep = item => type === 'All' || item.type === type || typeOf(item.platforms).includes(type)
  const studies = selected.filter(keep)
  const extras = gallery.filter(keep)
  const showDoova = type !== 'Mobile apps'
  return <div className="wp">
    <header className="container wp-head">
      <h1 className="type-display">Work<em>.</em></h1>
      <nav aria-label="Work sections">
        <a href="#selected">Selected Work ↓</a>
        <a href="#independent">Independent Products ↓</a>
        <a href="#more-work">More Work ↓</a>
      </nav>
    </header>
    <div className="container">
      <div className="wp-filter" role="group" aria-label="Filter projects by type">
        {filters.map(item => <button key={item} aria-pressed={type === item}
          onClick={() => setParams(item === 'All' ? {} : { type: item }, { replace: true, preventScrollReset: true })}>{item}</button>)}
      </div>
      <p className="wp-count" aria-live="polite">{studies.length} professional case studies · {showDoova ? '2 independent products' : '1 independent product'} · {extras.length} shorter projects</p>
    </div>
    <section id="selected" className="container wp-section">
      <h2 className="type-h1">Selected <em>Work</em></h2>
      <ul className="wp-studies">{studies.map(c => <Study key={c.slug} study={c} />)}</ul>
    </section>
    <section id="independent" className="fp wp-section" data-surface="dark">
      <div className="container">
        <p className="fp-label">Founder &amp; Product Designer · Doova Labs Limited · {founderPeriod}</p>
        <h2 className="type-h1">Independent <em>Products</em></h2>
        <p className="type-large">I founded both products, designed their interfaces and directed AI-assisted development from the first brief through testing and release decisions.</p>
        <IndependentPair showDoova={showDoova} />
      </div>
    </section>
    <section id="more-work" className="container wp-section">
      <h2 className="type-h1">More <em>Work</em></h2>
      <ul className="wp-extras">{extras.map(g => <li key={g.slug}>
        <div className="wp-board">{g.images.map(image => <Inspect key={image.key} image={image} />)}</div>
        <h3 className="type-h3">{g.name}</h3>
        <p className="wp-meta">{g.platforms.join(', ')}. {g.role}, {g.year}.</p>
        <p>{g.text}</p>
        {g.link && <a href={g.link} target="_blank" rel="noreferrer">Visit the live site ↗</a>}
      </li>)}</ul>
    </section>
  </div>
}
