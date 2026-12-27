import { founderPeriod, seniorEnded } from '../experience.js'
import { Guide, Decisions, Research, Delivery, Release } from './Chapters.jsx'
import { useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Layout from '../../components/Layout.jsx'
import Home from '../../pages/Home.jsx'
import { useTitle } from '../../useTitle.js'
import { Brand, Showcase } from './Screens.jsx'
import './founders.css'

const products = {
  doova: {
    name: 'Doova', site: 'https://getdoova.com', tools: 'Claude & Claude Code',
    description: 'I designed Doova for Nigerian teams commissioning research and people looking for paid tasks on their phones.',
    status: 'Live website · Waitlist open', note: 'Revised payments tested on staging with simulated funds.',
    screens: ['feed', 'accepted'],
  },
  pendoya: {
    name: 'Pendoya', site: 'https://pendoya.com', demo: 'https://demo.pendoya.com', tools: 'ChatGPT & OpenAI Codex',
    description: 'I’m building a community for pet lovers alongside a private space for owners to organise care, appointments and deliveries.',
    status: 'Published website · Public sample app', note: 'Public discovery and partner enquiries. The sample uses fictional data.',
    screens: ['home', 'community'],
  },
}

function Destinations({ product, preview }) {
  return <div className="fp-links">
    {preview && <Link className="btn" to={'/pilot/' + preview} aria-label={'Preview ' + product.name + ' case study'}>View case study →</Link>}
    <a href={product.site} aria-label={product.name + ' website'}>Website ↗</a>
    {product.demo && <a href={product.demo}>Sample app ↗</a>}
  </div>
}

function Independent() {
  return <div className="container">
    <p className="fp-label">Independent Products</p>
    <h2 className="type-h1" id="founder-heading">From design <em>to deployment.</em></h2>
    <p className="fp-lead">I founded two products under Doova Labs Limited. I set the strategy, design the interfaces and direct AI-assisted development. I test each change and decide what’s ready to share.</p>
    <div className="fp-products">
      {Object.entries(products).map(([key, product]) => (
        <article key={key}>
          <Showcase variant={'pair ' + key} names={product.screens} />
          <div className="fp-lockup">
            <h3><Brand product={product.name} /></h3>
            <span>{product.status}</span>
          </div>
          <p className="type-large">{product.description}</p>
          <p className="fp-note">Founder &amp; Product Designer · {product.tools}<br />{product.note}</p>
          <Destinations product={product} preview={key} />
        </article>
      ))}
    </div>
    <Link className="text-link fp-more" to="/pilot/workflow">How I work with AI →</Link>
  </div>
}

// Only the separate preview mount receives the revised copy.
const previewFacts = [
  ['5+', 'Years of experience'],
  ['15', 'Projects showcased'],
  ['02', 'Products founded'],
]

function HomeStudy() {
  const [slot] = useState(() => {
    const section = document.createElement('section')
    section.id = 'independent'
    section.className = 'fp fp-independent'
    section.setAttribute('aria-labelledby', 'founder-heading')
    return section
  })
  useLayoutEffect(() => {
    const intro = document.querySelector('.folio-copy .type-large')
    const changes = new Map()
    function revise(node, text) {
      changes.set(node, node.textContent)
      node.textContent = text
    }
    document.querySelectorAll('.folio-facts li').forEach((item, index) => {
      const [value, label] = previewFacts[index]
      revise(item.querySelector('strong'), value)
      revise(item.lastChild, ' ' + label)
    })
    const reelcruit = document.querySelector('.folio-reelcruit')
    revise(reelcruit.querySelector('.folio-label'), 'Recruitment / AI · Product Designer')
    revise(reelcruit.querySelector('.type-large'), 'As the sole product designer, I designed the hiring experience for candidates, employers and administrators. After launch, recruiters found qualified candidates 25% faster.')
    const result = [...document.querySelectorAll('.folio-impact li')].find(item => item.querySelector('p').textContent === 'Reelcruit')
    revise(result.lastElementChild, 'Company-wide growth during my contract as Product Designer.')
    if (seniorEnded) {
      const story = document.querySelector('.folio-onehealthng .type-large')
      revise(story, story.textContent.replace('I lead design', 'I led design'))
    }
    revise(intro, 'Senior Product Designer & AI-Powered Product Builder with 5+ years of experience leading end-to-end product design, building scalable design systems and turning complex problems into intuitive digital experiences. As a founder, I leverage AI to bring products from concept to deployment.')
    intro.classList.add('fp-bio')
    document.getElementById('work').after(slot)
    return () => {
      slot.remove()
      changes.forEach((text, node) => { node.textContent = text })
      intro.classList.remove('fp-bio')
    }
  }, [slot])
  return <><Home />{createPortal(<Independent />, slot)}</>
}

const steps = [
  ['Frame the opportunity', 'I started with the risk of doing unpaid work. The task had to say who pays and when.', 'I asked how a buyer could follow one order when two shops would send separate parcels.'],
  ['Explore solutions', 'I used Claude to compare ways to price research and account for unused slots.', 'I used ChatGPT to explore what one basket would mean for two shops.'],
  ['Approve the direction', 'I reviewed the canvas and kept creator review when an AI draft removed it.', 'I chose separate parcel states on Home. The shop still needs the payment status.'],
  ['Build with AI', 'Claude Code implemented the revised flow and database checks from the decisions I recorded.', 'OpenAI Codex generated components and tests. I specified which screens could share sample data.'],
  ['Verify and control release', 'I tested with simulated funds. Live payments still need approval and validation.', 'I tested Home on my iPhone and approved an isolated web demo. Staff tools remain protected.'],
]

function Workflow({ initial = 'doova' }) {
  const [choice, choose] = useState(initial)
  return <section id="workflow" className="fp-flow" data-surface="dark" aria-labelledby="flow-title">
    <div className="container">
      <p className="fp-label">Founder workflow</p>
      <h2 tabIndex={-1} className="type-h1" id="flow-title">Where AI helps. <em>Where I decide.</em></h2>
      <p className="fp-lead">I own the product decisions, design and release approvals. AI does substantial drafting, coding and debugging. Choose a product to see how we worked.</p>
      <div className="fp-switch" role="group" aria-label="Workflow example">
        {Object.entries(products).map(([key, product]) => <button key={key} aria-pressed={choice === key} onClick={() => choose(key)}>{product.name}</button>)}
      </div>
      <ol aria-live="polite">
        {steps.map(([title, d, p], i) => <li key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{choice === 'doova' ? d : p}</p></li>)}
      </ol>
    </div>
  </section>
}

function Opening({ slug }) {
  const product = products[slug]
  const tasks = slug === 'doova'
  return <header className={'fp-hero fp-' + slug} data-surface={tasks ? 'dark' : 'light'}>
    <div className="container fp-split">
      <div>
        <p className="fp-label">Founder &amp; Product Designer · Doova Labs Limited · {founderPeriod}</p>
        <h1 className="type-display" aria-label={product.name}><Brand product={product.name} /></h1>
        <p className="fp-question">{tasks ? <>Who pays when <em>the work is done?</em></> : <>A place to talk. <em>A place to care.</em></>}</p>
        <p className="fp-lead">{product.description}</p>
        <p className="fp-note"><strong>{product.status}</strong><br />{product.note}</p>
        <Destinations product={product} />
      </div>
      {tasks
        ? <Showcase eager variant="combo doova" names={['summary', 'task']} caption="Creator results and a doer’s task · Staging examples" />
        : <Showcase eager variant="trio pendoya" names={['home', 'explore', 'thread']} caption="Home, Explore and a thread · Sample content" />}
    </div>
  </header>
}

function Doova() {
  return <>
    <section className="container fp-section fp-split" id="trust">
      <div>
        <p className="fp-label">The opportunity</p>
        <h2 tabIndex={-1} className="type-h2">A task costs time <em>and mobile data.</em></h2>
        <p className="fp-lead">Complaints about joining fees and unpaid rewards made me ask what someone needs to know before spending either. Creators had a different worry. Could they trust the answers?</p>
        <p>I defined the pay and review rules, approved the screens and connected the services. Claude helped draft the specification. Claude Code implemented the flows I tested on staging.</p>
      </div>
      <figure className="fp-count"><strong>130</strong><figcaption>Waitlist registrations by 25 December 2026</figcaption><p>Pre-launch interest. Public sign-up and live payments still await clearance.</p></figure>
    </section>
    <Decisions />
    <section className="container fp-section" id="roles">
      <p className="fp-label">One platform · Three responsibilities</p>
      <h2 tabIndex={-1} className="type-h2">Who gets to <em>make the call?</em></h2>
      <div className="fp-roles">
        <div><h3>Doer</h3><p>See the pay and time before starting. A rejected submission can go back for a second review.</p></div>
        <div><h3>Creator</h3><p>Set the audience and pay per slot. Choose automatic review for eligible tasks or review each response and flag concerns.</p></div>
        <div><h3>Administration</h3><p>Check tasks before payment, decide disputed responses and reconcile payouts. A flag alone cannot deny someone their pay.</p></div>
      </div>
      <p className="fp-lead">I gave one account two modes, Earn and Create. A creator can switch from answering a task to writing one, setting questions, choosing an audience and pricing each response.</p>
      <p>For manual review, I set a 72-hour limit. Unflagged work is then accepted. Staff decide flags, and a doer can request a second review within 48 hours of rejection.</p>
      <Showcase variant="board" names={['review']} caption="A creator can accept a response or flag it for Doova · Staging" />
    </section>
    <section className="fp-payment" id="payment"><div className="container fp-split">
      <div>
        <p className="fp-label">Payment redesign · Staging only</p>
        <h2 tabIndex={-1} className="type-h2">One project, <em>one payment.</em></h2>
        <p className="fp-lead">After our payment partner questioned the balance model, I chose to sell research per project. Doova takes responsibility for paying doers from its own funds.</p>
        <ol>
          <li><strong>Doova approves the brief.</strong> The creator pays for every slot plus a disclosed 15% service fee.</li>
          <li><strong>The task opens.</strong> Doers submit work. Checks and review determine acceptance.</li>
          <li><strong>Doova owes the advertised pay.</strong> The double-entry ledger records the obligation in kobo.</li>
          <li><strong>The doer requests a transfer.</strong> The flow shows the fee before confirmation and uses a bank account in their own name.</li>
        </ol>
        <p className="fp-note">Tested with simulated funds. Paystack approval, terms review and live validation remain outstanding.</p>
      </div>
      <Showcase variant="pair doova" names={['accepted', 'earnings']} caption="Simulated approval and earnings · No real transfers" />
    </div></section>
    <Research />
  </>
}

const surfaces = [
  ['website', 'Website', 'I designed the site to earn trust before asking someone to join. It explains the services, gives prospective customers a way to explore the sample and invites shops and clinics to discuss partnerships.'],
  ['home', 'Consumer', 'The public sample lets people explore conversations, manage a pet’s day and follow fictional orders.'],
  ['merchant', 'Merchant', 'Each shop sees its own items, payment status and pickup queue. One basket can lead to two parcels.'],
  ['clinic', 'Clinic', 'The team coordinates appointments across practitioners. A sample booking reserves no real slot.'],
  ['admin', 'Administration', 'An operator follows a delayed parcel to its shop and rider. Other deliveries keep their own status.'],
  ['vet', 'Veterinarian', 'The assigned practitioner sees the visit. Sharing selected private records requires separate permission.'],
]

function Pendoya() {
  const [selected, select] = useState('merchant')
  const [image, title, description] = surfaces.find(([key]) => key === selected)
  return <>
    <section className="container fp-section fp-split" id="community">
      <div>
        <p className="fp-label">The opportunity</p>
        <h2 tabIndex={-1} className="type-h2">A conversation <em>between visits.</em></h2>
        <p className="fp-lead">Could a pet lover join a conversation without owning a pet? Could an owner find tomorrow’s appointment without scrolling past every post?</p>
        <p>I chose a dedicated Home for reminders and put Community in the middle of the navigation. I prioritised public threads and kept private messaging for V2.</p>
        <p>I used ChatGPT to explore trade-offs and directed Codex to implement bounded prototypes. I approved a public sample that stays separate from private care records.</p>
      </div>
      <Showcase variant="pair pendoya" names={['community', 'thread']} caption="From a question to a follow-up · Fictional thread" />
    </section>
    <section className="container fp-section" id="ecosystem">
      <p className="fp-label">Experience map</p>
      <h2 tabIndex={-1} className="type-h2">Six experiences. <em>One connected ecosystem.</em></h2>
      <p className="fp-lead">I designed the website to help people discover Pendoya, understand how care and community fit together and decide whether to try the sample. The map follows a parcel or a visit across separate prototypes.</p>
      <div className="fp-map" role="group" aria-label="Explore the six experiences">
        {surfaces.map(([key, label]) => <button key={key} aria-controls="surface" aria-pressed={selected === key} onClick={() => select(key)}>{label}</button>)}
      </div>
      <div className="fp-split" id="surface">
        <div aria-live="polite">
          <p className="fp-label">{selected === 'website' ? 'Published website' : selected === 'home' ? 'Public sample app' : 'Protected prototype · Fictional data'}</p>
          <h3 className="type-h2">{title}</h3>
          <p className="fp-lead">{description}</p>
          <p>Private records and authentication are in development. Sample actions do not complete payments, bookings or delivery. Pet screening uses scripted examples and has no clinical validation.</p>
        </div>
        <Showcase key={image} variant={image === 'home' ? 'single pendoya' : 'board'} names={[image]} caption={title + ' experience'} />
      </div>
    </section>
    <Delivery />
    <section id="grove" className="fp-grove"><div className="container fp-split">
      <div><p className="fp-label">Grove · Visual language</p>
        <h2 tabIndex={-1} className="type-h2">One familiar <em>way around.</em></h2>
        <p className="fp-lead">I chose plum and peach after comparing coded previews. The paw carries the identity from a phone to the staff navigation rail.</p>
        <p>Plus Jakarta Sans and Inter carry the interface. Peach identifies the selected destination in Ripple navigation. Rust draws attention to creating a post. Text labels keep each action clear.</p>
        <ul>{['#593A62', '#FFAD8C', '#974024', '#F0E6F4'].map(colour => <li key={colour}><span style={{ backgroundColor: colour }} />{colour}</li>)}</ul>
      </div>
      <Showcase variant="board" names={['clinic']} caption="Grove applied to a clinic’s calendar · Sample appointments" />
    </div></section>
  </>
}

function PilotPage({ view }) {
  useTitle((products[view]?.name || 'Founder workflow') + ' — Independent products preview')
  return <article className="fp">
    {view === 'workflow' ? <h1 className="container fp-label fp-workflow-heading">Independent Products · Doova Labs Limited</h1> : (
      <><Opening slug={view} /><Guide product={view} />{view === 'doova' ? <Doova /> : <Pendoya />}</>
    )}
    <Workflow initial={products[view] ? view : 'doova'} />
    {products[view] && <Release product={view} />}
    <nav className="container fp-links fp-end" aria-label="Independent product pilots">
      <Link to="/pilot/home#independent">← Independent Products</Link>
      {Object.entries(products).filter(([key]) => key !== view).map(([key, { name }]) => <Link key={key} to={'/pilot/' + key}>{name} →</Link>)}
    </nav>
  </article>
}

export default function FounderPilot() {
  const { pathname, hash } = useLocation()
  const view = pathname.split('/').pop()
  const home = view === 'home'
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])
  // Use the original homepage shell, including the masthead and footer, inside the pilot only.
  return <Routes location={home ? '/' : pathname}>
    <Route element={<Layout />}>
      <Route path={home ? '/' : pathname} element={home ? <HomeStudy /> : <PilotPage view={view} />} />
    </Route>
  </Routes>
}
