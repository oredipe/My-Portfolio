import { InlineArrow } from '../components/Art.jsx'
import Ribbon from '../brand/Ribbon.jsx'
import { useEffect, useState } from 'react'
import Logo from '../components/Logo.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { caseStudies } from '../data/caseStudies.js'
import './preview.css'

document.title = 'Orelan V2 · Design system'
const sections = ['Colour', 'Typography', 'Layout', 'Controls', 'Projects', 'Motion']
const scale = [50,100,200,300,400,500,600,700,800,900,950]
const supporting = [
  ['midnight','Midnight'], ['porcelain','Porcelain'], ['lavender','Soft Lavender'],
  ['amethyst','Muted Amethyst'], ['secondary-light','Secondary on light'], ['secondary-dark','Secondary on dark'],
]
const type = [
  ['display','Display','64–96','Design leadership'],
  ['h1','Heading 1','48–64','Product strategy'],
  ['h2','Heading 2','36–48','Selected work'],
  ['h3','Heading 3','24–32','Research and discovery'],
  ['large','Body large','18–20','A closer look at the decisions behind the product.'],
  ['body','Body','16','Explore the project from early sketches to launch.'],
  ['small','Supporting','14','Product design · Lagos, Nigeria'],
  ['caption','Caption','13','Figure 01   /   Onboarding flow'],
  ['quote','Quotation','36–48','“What changed for the people using it?”'],
]
const tokens = getComputedStyle(document.documentElement)
const value = key => tokens.getPropertyValue('--' + key).trim()

function Section({ index, children }) {
  const label = sections[index]
  return (
    <section className="stack-section" id={label.toLowerCase()} aria-labelledby={label}>
      <div className="section-heading">
        <span>0{index + 1}</span><h2 className="type-h2" id={label}>{label}</h2>
      </div>
      {children}
    </section>
  )
}

function Palette() {
  return (
    <>
      <ul className="spec-ramp">
        {scale.map(step => {
          const colour = value('violet-' + step)
          return <li key={step}>
            <div style={{ background: colour }} aria-hidden="true">{step === 500 && '✳'}</div>
            <strong>{step}{step === 500 && <span className="spec-sr"> primary</span>}</strong>
            <span>{colour}</span>
          </li>
        })}
      </ul>
      <ul className="spec-support">
        {supporting.map(([key,label]) => <li key={key}>
          <i style={{ background: value(key) }} />
          <div>{label}<span>{value(key)}</span></div>
        </li>)}
      </ul>
      <div className="spec-pair">
        {['light','dark'].map(mode => <div key={mode} data-surface={mode} className="spec-surface">
          <h3 className="type-h3">{mode === 'light' ? 'Porcelain' : 'Midnight'}</h3>
          <p className="type-small">Secondary text · {value('secondary-' + mode)}</p>
          <a className="text-link" href="#controls">Explore controls <InlineArrow direction="down" /></a>
        </div>)}
      </div>
    </>
  )
}

function Controls() {
  const [state, setState] = useState('Default')
  return (
    <>
      <p className="type-large">Choose a state to compare the three buttons on both surfaces. Each button jumps to Projects.</p>
      <div className="spec-states" role="group" aria-label="Simulate button state">
        {['Default','Hover','Focus','Active','Disabled'].map(s =>
          <button type="button" key={s} aria-pressed={state === s} onClick={() => setState(s)}>{s}</button>)}
      </div>
      <div className="spec-pair">
        {['light','dark'].map(mode => <div key={mode} data-surface={mode} className="spec-surface">
          <div className="spec-buttons">
            {['Primary','Secondary','Tertiary'].map((label,i) =>
              <button key={label} type="button" className={['btn','btn btn-quiet','btn btn-text'][i]}
                data-state={state.toLowerCase()} disabled={state === 'Disabled'}
                onClick={() => { window.location.hash = 'projects' }}>{label} <InlineArrow direction="down" /></button>)}
          </div>
          <hr className="divider" />
          <div className="spec-buttons">
            <span className="availability">Available for work</span>
            <span className="availability" data-status="busy">Currently booked</span>
          </div>
        </div>)}
      </div>
    </>
  )
}

export default function DesignSystem() {
  // The dev specimen mounts after the browser first resolves the fragment.
  useEffect(() => {
    if (window.location.hash === '#motion') document.getElementById('motion')?.scrollIntoView()
  }, [])
  const [replay, setReplay] = useState(0)
  const [dark, setDark] = useState(false)
  return (
    <div className="spec" data-surface={dark ? 'dark' : 'light'} id="top">
      <a href="#main" className="skip">Skip to content</a>
      <div className="container">
        <header>
          <Logo />
          <span className="spec-version">Design system &nbsp; / &nbsp; V2</span>
          <button className="spec-toggle" type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor"/>
            </svg>
            Dark mode
          </button>
        </header>
        <hr className="divider" />
        <main id="main">
          <div className="spec-intro">
            <div>
              <p className="spec-kicker">Orelan &nbsp; / &nbsp; Visual foundations</p>
              <h1 className="type-display">Electric <em>Violet</em></h1>
              <p className="type-large">A visual language for Olanrewaju Oredipe’s portfolio.</p>
            </div>
            <Ribbon className="spec-ribbon" />
          </div>
          <nav aria-label="Design system sections">
            {sections.map((s,i) => <a key={s} href={'#'+s.toLowerCase()}><span>0{i+1}</span>{s}</a>)}
          </nav>
          <Section index={0}><Palette /></Section>
          <Section index={1}>
            <p className="type-large">Bricolage Grotesque for headings and interface text, Newsreader for narratives and Instrument Serif for expressive details. Sizes below show the desktop scale.</p>
            <ul>{type.map(([key,label,size,example]) =>
              <li className="spec-line" key={key}>
                <span>{label} · {size}px</span>
                <p className={'type-'+key}>{example}</p>
              </li>)}</ul>
          </Section>
          <Section index={2}>
            <p className="type-large">A 1,440px content limit with 12 columns on desktop, eight on tablet and four on mobile. Spacing follows a 4px rhythm.</p>
            <div className="grid" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i}>{i+1}</span>)}</div>
            <ul className="spec-spacing">
              {[1,2,3,4,5,6,8,10,12,16,20,24,30].map(n=>
                <li key={n}><div style={{height:value('space-'+n)}} />{value('space-'+n)}</li>)}
            </ul>
          </Section>
          <Section index={3}><Controls /></Section>
          <Section index={4}>
            <div className="spec-pair">{caseStudies.slice(0,2).map(project=><ProjectCard key={project.slug} project={project} />)}</div>
          </Section>
          <Section index={5}>
            <div key={replay} className="motion-sample">
              <p className="type-h3">A little movement, <em>then stillness.</em></p>
              <p className="type-large">160 ms feedback · 280 ms hover · 300 ms page · 460 ms reveal · 680 ms entrance</p>
              <p>55 ms between lines. With reduced motion, the final state appears immediately.</p>
            </div>
            <button className="btn" onClick={() => setReplay(n => n + 1)}>Replay entrance <span aria-hidden="true"><InlineArrow direction="up-right" /></span></button>
          </Section>
        </main>
        <footer><a href="/" className="text-link">View portfolio <InlineArrow direction="up-right" /></a><a href="#top" className="text-link">Back to top <InlineArrow direction="up" /></a></footer>
      </div>
    </div>
  )
}
