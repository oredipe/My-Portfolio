import { InlineArrow } from '../components/Art.jsx'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { caseStudies } from '../data/projects.js'
import { independent, products } from '../data/catalogue.js'
import './projectNavigation.css'

// Keep the approved professional reading order, then continue through the founder work.
const projects = [...caseStudies, ...independent.map(slug => ({ slug, ...products[slug] }))]

export function StudyLink({ slug, ...props }) {
  const { pathname, search, key } = useLocation()
  const navigate = useNavigate()
  const to = '/projects/' + slug

  function open(event) {
    // Sample at activation, not render. Modified clicks retain native link behaviour.
    if (pathname !== '/projects' || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.altKey || event.shiftKey || event.defaultPrevented) return
    event.preventDefault()
    const work = { key, search, slug, y: window.scrollY, width: window.innerWidth }
    navigate(to, { state: { work } })
  }

  return <Link {...props} to={to} onClick={open} />
}

// Native chapter anchors create history entries without React Router state.
// Layout keys the article by pathname, so the origin lasts through hash changes.
function useWorkOrigin() {
  const { state } = useLocation()
  const [work] = useState(() => state?.work)
  return work
}

export function BackToWork() {
  const work = useWorkOrigin()
  return <div className="wrap study-return no-print">
    <Link className="study-direction" to={{ pathname: '/projects', search: work?.search }}
      state={work ? { restoreWork: work } : null}>
      <span aria-hidden="true"><InlineArrow direction="left" /></span> Back to work
    </Link>
  </div>
}

export function ProjectNavigation({ slug, children, site }) {
  const work = useWorkOrigin()
  const index = projects.findIndex(project => project.slug === slug)
  const previous = projects.at(index - 1)
  const next = projects[(index + 1) % projects.length]
  const origin = work ? { work } : null

  return <nav aria-label="Project navigation" className={'wrap no-print ' + (children ? 'pilot-end' : 'study-end')}>
    <div className="study-directions">
      <Link className="study-direction" to={'/projects/' + previous.slug} state={origin}
        aria-label={'Previous project: ' + previous.name}>
        <span aria-hidden="true"><InlineArrow direction="left" /></span> Previous project
      </Link>
      <Link className="study-direction" to="/projects">All work</Link>
      {!children && <Link className="study-direction" to={'/projects/' + next.slug} state={origin}
        aria-label={'Next project: ' + next.name}>
        Next project <span aria-hidden="true"><InlineArrow /></span>
      </Link>}
    </div>
    {site?.historicalSite
      ? <span className="study-site">{site.name} · Historical website (unavailable)</span>
      : site && <a className="study-site" href={site.site} rel="noreferrer" target="_blank">
          {site.name} website <InlineArrow direction="up-right" />
        </a>}
    {children && <Link className="pilot-next" to={'/projects/' + next.slug} state={origin}>
      {children(next)}
    </Link>}
  </nav>
}
