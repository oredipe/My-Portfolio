import { seniorPeriod } from './experience.js'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import sizes from '../imageSizes.json'
import refills from '../assets/onehealth-refills.png'
import { caseStudies } from '../data/caseStudies.js'
import RichText from '../components/RichText.jsx'
import { useTitle } from '../useTitle.js'
import '../styles/portfolio.css'
import './pilot.css'

const chapters = [
  { label: 'Overview', id: 'overview' },
  { label: 'Challenge & strategy', id: 'strategy' },
  { label: 'My role & leadership', id: 'leadership' },
  { label: 'Design system', id: 'system' },
  { label: 'Product experiences', id: 'products' },
  { label: 'Impact & outcomes', id: 'impact' },
  { label: 'Reflections', id: 'reflections' },
]

function ChapterNav({ items }) {
  const [active, setActive] = useState(items[0])
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const links = items.map(item => ({ item, section: document.getElementById(item.id) }))
    const update = () => {
      const current = links.filter(({ section }) => section.getBoundingClientRect().top <= 165)
      setActive(current.at(-1)?.item || links[0])
    }
    const restore = () => {
      const target = document.getElementById(window.location.hash.slice(1))
      if (target?.closest('.pilot')) target.scrollIntoView()
      update()
    }
    restore()
    window.addEventListener('hashchange', restore)
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('hashchange', restore)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [items])

  return (
    <nav className="pilot-nav" aria-label="Case study chapters"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          toggle.current.focus()
        }
      }}>
      <button ref={toggle} aria-expanded={open} aria-controls="chapter-list" onClick={() => {
        if (!open) toggle.current.scrollIntoView({ block: 'start' })
        setOpen(!open)
      }}>
        <span>Chapters</span> {active.label} <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div id="chapter-list">
        <p className="pilot-tag">In this story</p>
        <ol>
          {items.map(({ id, label }, i) => (
            <li key={label}>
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

function Chapter({ id, label, title, children }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
      <p className="pilot-tag">{label}</p>
      <h2 className="type-h2" id={id + '-title'}>{title}</h2>
      {children}
    </section>
  )
}

function Details({ rows }) {
  return (
    <dl className="pilot-details">
      {rows.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
    </dl>
  )
}

function Exhibit({ name, alt, caption }) {
  const dialog = useRef(null)
  const [width, height] = name === 'refill' ? [780, 1688] : sizes['onehealth/' + name]
  const src = name === 'refill' ? refills : '/images/onehealth/' + name + '.webp'
  return (
    <figure>
      <button aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <img src={src} width={width} height={height} alt={alt} decoding="async" loading="lazy" />
        <span>Enlarge {caption} ↗</span>
      </button>
      <dialog ref={dialog} aria-label={alt} style={{ '--screen-width': width + 'px' }}>
        <button onClick={() => dialog.current.close()}>Close ×</button>
        <img src={src} width={width} height={height} loading="lazy" alt={alt} />
      </dialog>
    </figure>
  )
}

function Cover() {
  return (
    <header data-surface="dark">
      <div className="wrap pilot-hero">
        <div>
          <p className="pilot-tag">Healthtech &nbsp; / &nbsp; Nigeria</p>
          <h1>OneHealthNG</h1>
          <p className="pilot-deck">One design language for <em>connected care.</em></p>
          <p className="pilot-scope">As Senior Product Designer, I led web and mobile design across the online pharmacy, patient app and pharmacy tools. I also directed design for PillFinda mobile.</p>
          <a href="#overview">Explore the case study <span aria-hidden="true">↓</span></a>
        </div>
        <div className="folio-images" role="img" aria-label="OneHealthNG pharmacy dashboard and mobile refills">
          <div className="stage stage-green stage-combo stage-n1">
            <div className="dev-laptop">
              <div className="dev-screen"><img className="shot" src="/images/mock/onehealth-ops.webp" width="1728" height="1397" fetchPriority="high" alt="" /></div>
              <div className="dev-base" />
            </div>
            <div className="dev-phone dev-phone-0">
              <img className="shot refill-screen" src={refills} width="780" height="1688" alt="" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function Overview() {
  return (
    <Chapter id="overview" label="01   /   Overview" title="From the patient’s phone to the pharmacy counter">
      <p className="pilot-lead">A patient needs to know when their medicine will arrive. A pharmacy needs to know which orders to fulfil. At OneHealthNG, I designed for both sides of that exchange.</p>
      <Details rows={[
        ['Organisation', 'OneHealthNG, a Nigerian online pharmacy and pharmacy benefits manager.'],
        ['Project timeline', 'April 2024 – December 2026'],
        ['Platforms', 'Website, online store, mobile app and web dashboards.'],
      ]} />
      <div className="pilot-map">
        <p className="pilot-tag">Retrospective diagram &nbsp; / &nbsp; Three entry points</p>
        <h3>OneHealthNG</h3>
        <dl>
          <div><dt>Individuals</dt><dd>Buy medicines and manage repeat orders</dd></div>
          <div><dt>Insurers &amp; telemedicine teams</dt><dd>Arrange pharmacy benefits for members</dd></div>
          <div><dt>Pharmacies</dt><dd>Join the fulfilment network</dd></div>
        </dl>
      </div>
      <p className="pilot-text">Two sister products extended the ecosystem. Pillmova supported pharmaceutical logistics and PillFinda handled pharmacy procurement. My dashboard work focused on PillFinda.</p>
    </Chapter>
  )
}

function Strategy() {
  return (
    <Chapter id="strategy" label="02   /   Challenge & strategy" title="Different audiences, different starting points">
      <p className="pilot-lead">As new services appeared, the website, pharmacy and app began to look and behave differently. Every new feature meant starting again. The growing collection of products was also harder to explain to partners and investors.</p>
      <div className="pilot-pair">
        <div><h3>Make the first choice clear</h3><p>I gave patients, benefits managers and pharmacy owners separate routes from the homepage. Each route could explain the service in terms of the task that brought someone there.</p></div>
        <div><h3>Start with the repeat order</h3><p>A patient managing long-term medication has to plan beyond checkout. I made savings, remaining refills and delivery status part of the subscription experience.</p></div>
      </div>
      <p className="pilot-text">Product managers ran research and usability tests, then brought me their findings and change requests. With little planning time between requests, I used each change to check whether an existing pattern could carry the next feature.</p>
    </Chapter>
  )
}

function Leadership() {
  return (
    <Chapter id="leadership" label="03   /   My role & leadership" title="From designing screens to setting direction">
      <div className="pilot-career" data-surface="dark">
        <div><span>April 2024 – December 2025</span><h3>Product Designer</h3></div>
        <div><span>{seniorPeriod}</span><h3>Senior Product Designer</h3></div>
      </div>
      <p className="pilot-lead">I joined on contract in April 2024. When I became Senior Product Designer, my remit expanded to include the standards another designer used to make decisions.</p>
      <Details rows={[
        ['Product ownership', 'I designed the website, online store, auto-refills, The Method, the OneHealth app and PillFinda web dashboards. I also built five microsites in Webflow.'],
        ['Mentorship', 'A junior designer designed the PillFinda mobile app. I set the direction and reviewed their work against the shared system and the web experience.'],
        ['Collaboration', 'I translated product managers’ findings into interfaces and worked with engineering leadership on handoff. I collaborated with marketing and contributed pitch designs and the whitepaper.'],
      ]} />
    </Chapter>
  )
}

function System() {
  return (
    <Chapter id="system" label="04   /   Design system" title="A shared language for everyday decisions">
      <p className="pilot-lead">I adapted Untitled UI to OneHealth’s brand. Starting with an established library left room to decide how a button, a status or a table should behave across the products.</p>
      <div className="pilot-split">
        <Exhibit name="foundations" alt="OneHealth colour scales, Lato typography and logo guidelines" caption="foundations" />
        <div>
          <h3>Foundations in Figma</h3>
          <p>I defined ten shades each for brand green, secondary orange, supplementary green, grey and electric aqua. The scales covered default, hover and active states.</p>
          <p className="pilot-text">The Lato scale ran from Display 2xl to Text xs in four weights. Logo rules gave OneHealth and PillFinda distinct identities within the same library.</p>
        </div>
      </div>
      <div className="pilot-unit" id="variants">
        <h3>One action, several contexts</h3>
        <p>I re-themed primary, secondary and tertiary buttons in five sizes, with icon, hover and disabled variants. The same action could fit a dense dashboard or a mobile checkout.</p>
        <Exhibit name="buttons" alt="The original button library showing size, icon and interaction variants" caption="button variants" />
        <div className="pilot-split">
          <div><h3>Status and density</h3><p>Badges distinguished status, errors, warnings and success. For tables, I included empty states and kept name and status visible first on mobile. Other columns scrolled horizontally, with simpler pagination.</p>
          <h3>Keeping the library useful</h3><p>I used these patterns across the store, website, app and PillFinda. They gave me a reference for mobile design reviews and made handoff faster as features changed.</p></div>
          <Exhibit name="badges" alt="OneHealth badge variants for informational, warning, error and success states" caption="badge library" />
        </div>
      </div>
    </Chapter>
  )
}

function Refills() {
  return (
    <div id="refills" className="pilot-unit">
      <p className="pilot-tag">Customer experience &nbsp; / &nbsp; OneHealth mobile</p>
      <h3 className="pilot-sub">Managing Refills</h3>
      <div className="pilot-refill">
        <div>
          <p className="pilot-lead">For someone taking the same medicine every month, the question changes after the first order. <em>When will I be charged, and what can I still change?</em></p>
          <h4>Make the next charge visible</h4>
          <p>I put the next charge date and amount together for each medicine. A notice explains that the charge happens 72 hours before delivery, and a reminder marks the refill due soon.</p>
          <h4>Give each medicine its own controls</h4>
          <p>Someone can refill one prescription now and pause another. I kept delivery and payment changes alongside the medicine they apply to.</p>
        </div>
        <Exhibit name="refill" alt="Two active prescriptions with upcoming charge dates, amounts and refill controls" caption="refill screen" />
      </div>
    </div>
  )
}

function Products() {
  const sites = caseStudies.find(item => item.slug === 'onehealthng').sections
    .find(section => section.heading === 'Webflow microsites').blocks[0].rows
  return (
    <Chapter id="products" label="05   /   Product experiences" title="One front door, three ways in">
      <p className="pilot-lead">The website led with the pharmacy. Immediately below, I separated individual care from the two business offers so an insurer could find benefits and a pharmacy owner could join the network.</p>
      <Exhibit name="hero" alt="OneHealth pharmacy homepage with the store entry point" caption="website hero" />
      <div className="pilot-split" id="pharmacy">
        <Exhibit name="audiences" alt="Three paths for individuals, insurers and pharmacies" caption="audience paths" />
        <div><h3>From the online pharmacy to mobile</h3><p>The store supported repeat purchases through an auto-refill subscription. In the OneHealth app, the home screen brought services together. Uploading a prescription could populate the cart, and checkout let patients enable automated refills per item.</p></div>
      </div>
      <div className="pilot-flow">
        <p className="pilot-tag">Retrospective diagram &nbsp; / &nbsp; Prescription ordering</p>
        <ol><li>Upload a prescription</li><li>Review the populated cart</li><li>Choose auto-refill by item</li></ol>
      </div>
      <Refills />
      <div className="pilot-unit" id="method">
        <p className="pilot-tag">Programme design</p>
        <h3 className="pilot-sub">The Method</h3>
        <p className="pilot-lead">The first step in a doctor-led weight-loss programme was a medical assessment. I wanted people to understand what came after sharing clinical information.</p>
        <div className="pilot-split">
          <Exhibit name="method-how" alt="Consultation, verified medication and delivery, followed by continued support" caption="programme steps" />
          <div><h4>Explain the care behind the form</h4><p>I described the consultation, medication delivery and ongoing support in sequence. I then paired each feature with its practical benefit.</p>
          <Exhibit name="method-breakdown" alt="The Method feature and patient benefit comparison" caption="benefits" /></div>
        </div>
      </div>
      <div className="pilot-unit" id="operations">
        <p className="pilot-tag">Pharmacy operations</p>
        <h3 className="pilot-sub">Two levels of visibility</h3>
        <p className="pilot-lead">I designed the PillFinda admin dashboard to show orders, customers and revenue together. The operations view answered a narrower question about each prescription. Which pharmacy would fulfil it, and how far had it progressed?</p>
        <div className="pilot-pair">
          <Exhibit name="pillfinda-admin" alt="PillFinda analytics showing orders, customer breakdown and revenue" caption="analytics" />
          <Exhibit name="pharmacy-ops" alt="Prescription orders with assigned pharmacies and fulfilment status" caption="operations" />
        </div>
      </div>
      <div className="pilot-unit" id="webflow">
        <p className="pilot-tag">Design & development</p>
        <h3 className="pilot-sub">Five Webflow sites</h3>
        <p className="pilot-lead">I took these sites from design through implementation. The whitepaper translated company research into a web publication. Other briefs called for a purchase decision, a partnership introduction or an assessment.</p>
        <dl className="pilot-sites">
          {sites.map(([link, purpose]) => <div key={link}><dt><RichText text={link} /> ↗</dt><dd>{purpose}</dd></div>)}
        </dl>
      </div>
    </Chapter>
  )
}

function Impact() {
  return (
    <Chapter id="impact" label="06   /   Impact & outcomes" title="What changed across the products">
      <dl className="pilot-results">
        <div><dt>OneWellness engagement</dt><dd><strong>35%</strong>Engagement increased after I improved the OneWellness app experience.</dd></div>
        <div><dt>Website traffic</dt><dd><strong>10%</strong>Site traffic increased in connection with the whitepaper landing page I designed and built in Webflow.</dd></div>
      </dl>
      <div className="pilot-commercial" data-surface="dark">
        <h3>Company milestones</h3>
        <dl>
          <div><dt>Funding raised</dt><dd>$100,000</dd></div>
          <div><dt>Revenue surpassed</dt><dd>₦1 billion</dd></div>
        </dl>
        <p>OneHealthNG reached these milestones as a team during my time there. My contributions included pitch designs, the whitepaper and the store and refill experiences.</p>
      </div>
      <h3>What shipped</h3>
      <p>The redesign brought the website, OneHealth app and PillFinda into a shared visual language. The OneHealth mobile app launched on the App Store. The engagement figure above belongs to OneWellness.</p>
    </Chapter>
  )
}

function Closing() {
  return (
    <Chapter id="reflections" label="07   /   Reflections" title="What I’d carry forward">
      <p className="pilot-thought">The most useful part of the system was having a shared way to <em>review a decision.</em></p>
      <p className="pilot-text">When I designed a web dashboard, I could resolve a pattern directly. Directing work on PillFinda mobile meant explaining which parts should carry over and where a smaller screen needed a different treatment.</p>
      <h3>What I’d measure next</h3>
      <p>I’d track adoption of shared components and the time from design to handoff. For OneHealth mobile, I’d follow installs, first orders and refill sign-ups to understand how many people moved from trying the app to arranging repeat care.</p>
      <div className="pilot-links">
        <a href="https://www.onehealthng.com/">OneHealthNG ↗</a>
        <a href="https://apps.apple.com/ng/app/onehealthng-online-pharmacy/id6443616382">App Store ↗</a>
        <a href="https://onehealthng-whitepaper.webflow.io/">Whitepaper ↗</a>
        <a href="#overview">Back to overview ↑</a>
      </div>
    </Chapter>
  )
}

function NextProject() {
  return (
    <div className="wrap pilot-end">
      <Link to="/projects">← All projects</Link>
      <Link className="pilot-next" to="/projects/casha-business">
        <div>
          <p className="pilot-tag">Next project &nbsp; / &nbsp; Fintech</p>
          <h2 className="type-h2">Casha Business ↗</h2>
          <p className="pilot-lead">Banking, payroll and inventory for Nigerian businesses.</p>
        </div>
        <div className="folio-images">
          <div className="stage stage-lime stage-phones-only">
            {['/images/mock/casha-1.webp', '/images/mock/casha-2.webp'].map((src, i) => (
              <div key={src} className={'dev-phone dev-phone-' + i}>
                <img className="shot" loading="lazy" src={src} width={i ? 589 : 590} height="1279" alt="" />
              </div>
            ))}
          </div>
        </div>
      </Link>
    </div>
  )
}

export default function OneHealthPilot() {
  useTitle('OneHealthNG — Case study preview')
  return (
    <article className="pilot">
      <Cover />
      <div className="wrap pilot-body">
        <ChapterNav items={chapters} />
        <div>
          <Overview />
          <Strategy />
          <Leadership />
          <System />
          <Products />
          <Impact />
          <Closing />
        </div>
      </div>
      <NextProject />
    </article>
  )
}
