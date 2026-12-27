import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Devices from '../components/Devices.jsx'
import Shot from '../components/Shot.jsx'
import { useTitle } from '../useTitle.js'
import { caseStudies } from '../data/projects.js'
import { stories } from './stories.js'
import '../styles/portfolio.css'
import './pilot.css'
import './stories.css'

export function Contents({ chapters }) {
  const [active, setActive] = useState(chapters[0])
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const elements = chapters.map(({ id }) => document.getElementById(id))
    function update() {
      const index = elements.findLastIndex(el => el.getBoundingClientRect().top <= 165)
      setActive(chapters[Math.max(0, index)])
    }
    function restore() {
      elements.find(el => '#' + el.id === window.location.hash)?.scrollIntoView()
      update()
    }
    restore()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', restore)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', restore)
    }
  }, [chapters])

  return (
    <nav className="pilot-nav" aria-label="Case study chapters"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current.focus()
        }
      }}>
      <button ref={toggle} aria-controls="chapter-list" aria-expanded={open} onClick={() => {
        if (!open) toggle.current.scrollIntoView({ block: 'start' })
        setOpen(!open)
      }}>
        <span>Chapters</span>{active.label}<span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div id="chapter-list">
        <p className="pilot-tag">In this story</p>
        <ol>
          {chapters.map(({ id, label }, i) => (
            <li key={id}>
              <span aria-hidden="true">0{i + 1}</span>
              <a href={'#' + id} aria-current={active.id === id ? 'location' : undefined}
                onClick={() => {
                  setOpen(false)
                  document.getElementById(id).focus({ preventScroll: true })
                }}>{label}</a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

export function Illustration({ slug, image }) {
  const [name, alt, caption] = image
  const modal = useRef(null)
  const frame = useRef(null)
  const [zoom, setZoom] = useState(false)
  const source = slug + '/' + name
  return (
    <figure className="story-figure" data-screen={name}>
      <button aria-label={'Enlarge ' + alt} aria-haspopup="dialog" onClick={() => {
        setZoom(false)
        modal.current.showModal()
        frame.current.scrollTo(0, 0)
      }}>
        <Shot k={source} alt={alt} />
        <span>Enlarge image ↗</span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={modal} aria-label={alt}>
        <div className="story-tools">
          <button onClick={() => setZoom(!zoom)}>{zoom ? 'Fit image' : 'Actual size'}</button>
          <button onClick={() => modal.current.close()}>Close ×</button>
        </div>
        <div ref={frame} className="story-scroll" data-zoom={zoom} role="region" aria-label="Image detail" tabIndex={0}>
          <Shot k={source} alt={alt} />
        </div>
      </dialog>
    </figure>
  )
}

function Hero({ slug, story }) {
  const health = slug === 'iwello'
  return (
    <header data-surface={health ? 'light' : 'dark'}>
      <div className="wrap story-hero">
        <div>
          <p className="pilot-tag">{story.category}</p>
          <h1>{story.name}</h1>
          <p className="story-deck">{story.title} <em>{story.emphasis}</em></p>
          <p className="story-intro">{story.intro}</p>
        </div>
        <div className="folio-images" role="img" aria-label={story.cover}>
          {health ? (
            <div className="stage stage-lilac story-combo">
              <div className="dev-laptop">
                <div className="dev-screen"><Shot eager k="mock/iwello-web" alt="" /></div>
                <div className="dev-base" />
              </div>
              <div className="dev-phone">
                {/* The complete first panel of the original 2000 × 1173 board. */}
                <svg viewBox="60 60 484 1053" aria-hidden="true">
                  <image href="/images/iwello/app-2021.webp" width="2000" height="1173" />
                </svg>
              </div>
            </div>
          ) : <Devices slug={slug} />}
        </div>
      </div>
    </header>
  )
}

function Chapter({ chapter, index, slug }) {
  const { id, label, title, intro, blocks } = chapter
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-heading'}>
      <p className="pilot-tag">0{index + 1} &nbsp; / &nbsp; {label}</p>
      <h2 className="type-h2" id={id + '-heading'}>{title}</h2>
      <p className="pilot-lead">{intro}</p>
      {blocks.map((block, i) => {
        if (block.image) return <Illustration key={block.image[0]} image={block.image} slug={slug} />
        if (block.rows) return (
          <dl key={i} className="pilot-details">
            {block.rows.map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}
          </dl>
        )
        if (block.stats) return (
          <dl key={i} className="story-stats">
            {block.stats.map(([value, description]) => <div key={value}><dt>{value}</dt><dd>{description}</dd></div>)}
          </dl>
        )
        if (block.pair) return (
          <div className="story-pair" key={i}>
            {block.pair.map(([heading, text]) => <div key={heading}><h3>{heading}</h3><p>{text}</p></div>)}
          </div>
        )
        return (
          <div className={'story-copy ' + (block.style || '')} key={i}>
            <h3>{block.heading}</h3><p>{block.text}</p>
          </div>
        )
      })}
    </section>
  )
}

export default function ProjectStory({ slug }) {
  const story = stories[slug]
  const index = caseStudies.findIndex(item => item.slug === slug)
  const project = caseStudies[index]
  const next = caseStudies[index + 1]
  useTitle(story.name)
  return (
    <article className={'pilot story story-' + slug}>
      <Hero slug={slug} story={story} />
      <div className="wrap pilot-body">
        <Contents chapters={story.chapters} />
        <div>
          {story.chapters.map((chapter, i) => <Chapter key={chapter.id} chapter={chapter} index={i} slug={slug} />)}
        </div>
      </div>
      <div className="wrap pilot-end">
        <div className="study-links">
          <Link to="/projects">← All work</Link>
          {project.site && <a href={project.site} rel="noreferrer" target="_blank">{project.name} {project.historicalSite ? 'historical URL (may be unavailable)' : 'website'} ↗</a>}
        </div>
        <Link className="pilot-next" to={'/projects/' + next.slug}>
          <div>
            <p className="pilot-tag">Next project &nbsp; / &nbsp; {next.industry}</p>
            <h2 className="type-h2">{next.name} →</h2>
            <p className="pilot-lead">{next.title}</p>
          </div>
          <div className="folio-images" aria-hidden="true"><Devices slug={next.slug} /></div>
        </Link>
      </div>
    </article>
  )
}
