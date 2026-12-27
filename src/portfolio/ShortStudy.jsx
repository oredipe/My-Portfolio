import { Link } from 'react-router-dom'
import Devices from '../components/Devices.jsx'
import { caseStudies } from '../data/caseStudies.js'
import { useTitle } from '../useTitle.js'
import { Contents, Illustration } from './ProjectStory.jsx'
import { shortStudies } from './shortStudies.js'
import './shortStudies.css'

function Opening({ project, study }) {
  const { slug, industry, name, facts } = project
  const date = facts.find(([key]) => key === 'Date')[1]
  const dark = slug === 'naijafxrates' || slug === 'sociall-ai'
  return (
    <header data-surface={dark ? 'dark' : 'light'}>
      <div className="wrap brief-opening">
        <div className="brief-title">
          <p className="pilot-tag">{industry} &nbsp; / &nbsp; {date}</p>
          <h1>{name}</h1>
          <p className="story-deck">{study.title} <em>{study.emphasis}</em></p>
          <p className="story-intro">{study.intro}</p>
        </div>
        <div className="folio-images" role="img" aria-label={study.cover}>
          <Devices slug={slug} eager />
        </div>
      </div>
    </header>
  )
}

function Chapter({ chapter, index, study, blocks }) {
  const { id, label, title, intro, screens, reflection } = chapter
  const quote = chapter.quote && blocks.find(block => block.type === 'quote')
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-heading'}>
      <p className="pilot-tag">0{index + 1} &nbsp; / &nbsp; {label}</p>
      <h2 className="type-h2" id={id + '-heading'}>{title}</h2>
      <p className="pilot-lead">{intro}</p>
      {index === 0 && (
        <div className="brief-credit">
          <h3>{study.role}</h3>
          <p>{study.credit}</p>
        </div>
      )}
      {screens && (
        <div className="brief-boards">
          {screens.map(([name, caption]) => {
            const source = blocks.find(block => block.key?.endsWith('/' + name))
            return <Illustration key={name} slug={source.key.split('/')[0]} image={[name, source.alt, caption]} />
          })}
        </div>
      )}
      {quote && (
        <blockquote className="brief-quote">
          <p>“{quote.text}”</p>
          <footer>{quote.by}</footer>
        </blockquote>
      )}
      {reflection && (
        <div className="brief-reflection">
          <h3>What I’d do next</h3>
          <p>{reflection}</p>
        </div>
      )}
    </section>
  )
}

export default function ShortStudy({ slug }) {
  const study = shortStudies[slug]
  const index = caseStudies.findIndex(project => project.slug === slug)
  const project = caseStudies[index]
  const next = caseStudies[(index + 1) % caseStudies.length]
  const blocks = project.sections.flatMap(section => section.blocks)
  useTitle(project.name)
  return (
    <article className={'pilot story brief brief-' + slug}>
      <Opening project={project} study={study} />
      <div className="wrap pilot-body">
        <Contents chapters={study.chapters} />
        <div>
          {study.chapters.map((chapter, i) => (
            <Chapter key={chapter.id} chapter={chapter} index={i} study={study} blocks={blocks} />
          ))}
        </div>
      </div>
      <nav className="wrap pilot-end" aria-label="Project navigation">
        <div className="study-links">
          <Link to="/projects">← All work</Link>
          {project.site && <a href={project.site} rel="noreferrer" target="_blank">{project.name} {project.historicalSite ? 'historical URL (may be unavailable)' : 'website'} ↗</a>}
        </div>
        <Link className="pilot-next" to={'/projects/' + next.slug}>
          <div>
            <p className="pilot-tag">Next project &nbsp; / &nbsp; {next.industry}</p>
            <h2 className="type-h2">{next.name} →</h2>
          </div>
          <p className="pilot-lead">{next.title}</p>
        </Link>
      </nav>
    </article>
  )
}
