import { InlineArrow } from '../components/Art.jsx'
import { useEffect, useRef, useState } from 'react'
import { BackToWork, ProjectNavigation } from './ProjectNavigation.jsx'
import Devices from '../components/Devices.jsx'
import Shot from '../components/Shot.jsx'
import { useTitle } from '../useTitle.js'
import '../styles/portfolio.css'
import './pilot.css'
import './casha.css'

const chapters = [
  { id: 'overview', label: 'Overview' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'structure', label: 'App structure' },
  { id: 'experiences', label: 'Product experiences' },
  { id: 'handoff', label: 'Review & handoff' },
  { id: 'reflection', label: 'Reflection' },
]

const screens = [
  ['mock/casha-0', 'Home', 'Business account, activity summary and recent transactions'],
  ['mock/casha-1', 'Payroll', 'Monthly payroll total, employee count, last run and employee list'],
  ['mock/casha-2', 'Inventory', 'Stock overview, low-stock alert and product list'],
  ['casha/payroll', 'Payroll sequence', 'Run payroll confirmation, payment sent and payroll details with individual payslips'],
  ['casha/inventory', 'stock controls', 'Low-stock list, new product form with a threshold, and stock update form'],
  ['casha/signup', 'business setup', 'Welcome, business profile with a product-sales question and optional document upload'],
  ['casha/roles', 'team and insights', 'Team members, manager permissions and business analytics with cash in and cash out'],
]

function ChapterNav() {
  const [active, setActive] = useState(chapters[0])
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const targets = chapters.map(c => [c, document.getElementById(c.id)])
    function update() {
      const current = targets.filter(([, el]) => el.getBoundingClientRect().top <= 165)
      setActive(current.at(-1)?.[0] || chapters[0])
    }
    const initial = targets.find(([c]) => '#' + c.id === window.location.hash)
    initial?.[1].scrollIntoView()
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav className="pilot-nav" aria-label="Case study chapters"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') {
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

function Chapter({ number, title, children }) {
  const { id, label } = chapters[number - 1]
  return (
    <section id={id} aria-labelledby={id + '-heading'} tabIndex={-1}>
      <p className="pilot-tag">0{number} &nbsp; / &nbsp; {label}</p>
      <h2 className="type-h2" id={id + '-heading'}>{title}</h2>
      {children}
    </section>
  )
}

function Viewer({ start, children }) {
  const dialog = useRef(null)
  const panel = useRef(null)
  const [index, setIndex] = useState(start)
  const [zoom, setZoom] = useState(false)
  const [key, name, alt] = screens[index]
  function select(i) {
    setIndex(i)
    setZoom(false)
    panel.current.scrollTo(0, 0)
  }
  return (
    <>
      <button className="casha-view" aria-haspopup="dialog" onClick={() => {
        select(start)
        dialog.current.showModal()
      }}>{children}</button>
      <dialog className="casha-dialog" ref={dialog} aria-label="Casha Business screens">
        <div className="casha-tools">
          <button onClick={() => select((index + screens.length - 1) % screens.length)} aria-label="Previous screen"><InlineArrow direction="left" /></button>
          <span aria-live="polite">{name}</span>
          <button onClick={() => select((index + 1) % screens.length)} aria-label="Next screen"><InlineArrow /></button>
          <button onClick={() => setZoom(!zoom)}>{zoom ? 'Fit' : 'Zoom'}</button>
          <button onClick={() => dialog.current.close()}>Close ×</button>
        </div>
        <div className="casha-scroll" ref={panel} tabIndex={0} role="region" aria-label="Image detail" data-zoom={zoom}>
          <Shot k={key} alt={alt} />
        </div>
      </dialog>
    </>
  )
}

function Cover() {
  return (
    <header className="wrap casha-cover">
      <BackToWork />
      <div className="casha-title">
        <div>
          <p className="pilot-tag">Fintech &nbsp; / &nbsp; Nigeria &nbsp; / &nbsp; 2026</p>
          <h1>Casha Business</h1>
          <p className="casha-deck">From a one-page idea to <em>engineering handoff.</em></p>
        </div>
        <p className="casha-intro">I researched owners’ needs, wrote product requirements and user documentation, then designed and prototyped the app. I incorporated feedback from the product manager and client before handing it to engineering.</p>
      </div>
      <div className="folio-images" role="img" aria-label="Casha Business mobile screens with payroll and inventory tools">
        <Devices slug="casha-business" />
      </div>
      <div className="casha-actions">
        <a href="#overview">Read the story <InlineArrow direction="down" /></a>
        <Viewer start={1}>Explore screens <InlineArrow direction="up-right" /></Viewer>
      </div>
    </header>
  )
}

function TaskMap() {
  return (
    <Chapter number={4} title="Five tabs for the working day">
      <p className="pilot-lead">I gave Payroll and Inventory their own tabs alongside everyday banking. An owner could go straight to a pay run or a stock warning without opening a general tools menu.</p>
      <div className="casha-split">
        <figure>
          <Viewer start={0}><Shot k="mock/casha-0" alt={screens[0][2]} /><span>Enlarge Home <InlineArrow direction="up-right" /></span></Viewer>
        </figure>
        <div>
          <p className="pilot-tag">Retrospective task map</p>
          <dl className="casha-map">
            {[
              ['Home', 'Check the balance, switch accounts or send money.'],
              ['Payments', 'Find a transaction by income, expenses or payroll.'],
              ['Payroll', 'Manage employees, run payroll and retrieve payslips.'],
              ['Inventory', 'Check stock levels and update quantities.'],
              ['More', 'Manage team permissions, reports, settings and support.'],
            ].map(([tab, task]) => <div key={tab}><dt>{tab}</dt><dd>{task}</dd></div>)}
          </dl>
        </div>
      </div>
    </Chapter>
  )
}

function ScreenBoard({ index }) {
  const [key, title, alt] = screens[index]
  return (
    <figure className="casha-board">
      <Viewer start={index}><Shot k={key} alt={alt} /><span>Enlarge {title} <InlineArrow direction="up-right" /></span></Viewer>
    </figure>
  )
}

function Inventory() {
  return (
    <div className="casha-feature" id="inventory">
      <p className="pilot-tag">Inventory &nbsp; / &nbsp; Stock management</p>
      <h3 className="casha-sub">From a stock warning to an update</h3>
      <div className="casha-split">
        <figure>
          <Viewer start={2}><Shot k="mock/casha-2" alt={screens[2][2]} /><span>Enlarge Inventory <InlineArrow direction="up-right" /></span></Viewer>
        </figure>
        <div>
          <p className="casha-question">What needs <em>restocking?</em></p>
          <p className="pilot-text">An owner looking through a long product list could easily miss a shortage. I placed a low-stock alert above the list with a direct route to the products that need attention.</p>
          <p className="pilot-text">I kept the quantity and margin alongside each product so the owner could weigh what was left against what each sale earned.</p>
        </div>
      </div>
      <div id="stock">
        <h4>Set a threshold once. Update stock as it arrives.</h4>
        <p>I included a stock threshold in the new-product form. For existing items, each low-stock entry has its own “Update Stock” action. An owner can record a delivery without adding the product again.</p>
        <ScreenBoard index={4} />
      </div>
    </div>
  )
}

function Operations() {
  return (
    <>
      <div className="casha-feature" id="onboarding">
        <p className="pilot-tag">Business onboarding</p>
        <h3 className="casha-sub">Does this business sell products?</h3>
        <p className="pilot-lead">That question helped me decide when to introduce inventory during setup. A service business has different needs from a shop carrying physical stock.</p>
        <ScreenBoard index={5} />
        <p className="pilot-text">I grouped the business name, type and employee count together and made document upload optional at this stage of the design. Another designer handled the subsequent identity verification flows.</p>
      </div>
      <div className="casha-feature" id="banking">
        <p className="pilot-tag">Banking &amp; payments</p>
        <h3 className="casha-sub">Where did the money go?</h3>
        <div className="casha-banking">
          <div>
            <h4>Start with the right account</h4>
            <p>For owners managing more than one business, I placed the account switcher above the balance. They could choose the business before adding or sending money.</p>
            <h4>Trace a payment</h4>
            <p>Home shows recent activity at a glance. In Payments, I separated income, expenses and payroll filters to help owners narrow a longer list. The transfer flow included confirmation and a receipt.</p>
          </div>
          <ScreenBoard index={0} />
        </div>
      </div>
      <div className="casha-feature" id="team">
        <p className="pilot-tag">Team access &amp; analytics</p>
        <h3 className="casha-sub">Sharing work without sharing every permission</h3>
        <p className="pilot-text">An owner might want someone to manage stock without giving them payroll access. I separated team invitations from role editing so an owner could decide what each role could do.</p>
        <ScreenBoard index={6} />
        <div className="pilot-pair">
          <div><h4>Reading the business</h4><p>A transaction list answers questions about individual payments. The analytics view puts cash in and cash out side by side so an owner can compare them for the month.</p></div>
          <div><h4>A consistent action language</h4><p>I paired lime primary buttons with specific verbs. “Update Stock” changes a quantity. “Save Changes” applies a role edit. Across the app, the label tells the owner what the next tap will do.</p></div>
        </div>
      </div>
    </>
  )
}

function Handoff() {
  return (
    <Chapter number={6} title="Taking the idea through review">
      <p className="pilot-lead">I started with a one-page product idea. By the time I presented the work, the product manager and client could explore the decisions in an interactive prototype.</p>
      <div className="casha-process">
        <p className="pilot-tag">Retrospective summary of my work</p>
        <ol>
          <li><InlineArrow />Research owners’ needs</li>
          <li><InlineArrow />Write requirements and user documentation</li>
          <li><InlineArrow />Design the flows and prototype the interface</li>
          <li><InlineArrow />Present, revise and hand off</li>
        </ol>
      </div>
      <h3>Review with the product manager and client</h3>
      <p>I presented the designs to Tolu Araba, the product manager, and the client. I reviewed their feedback, revised the experience and prepared the final designs for engineering.</p>
      <div className="casha-outcome" data-surface="dark">
        <p className="pilot-tag">Project outcome</p>
        <p className="casha-question">I handed the <em>mobile app designs</em> to engineering.</p>
        <p>The scope connected business setup and banking with payroll, inventory, team permissions and reporting.</p>
      </div>
    </Chapter>
  )
}

function Reflection() {
  return (
    <Chapter number={7} title="What I’d test with business owners">
      <p className="pilot-lead">The design question I’d return to is whether an owner can tell what will change before they commit to an action. I’d start with payroll, where one decision affects a whole team.</p>
      <dl className="pilot-details">
        <div><dt>Payroll</dt><dd>Before confirming, can owners identify everyone being paid, spot an incorrect amount and explain the total?</dd></div>
        <div><dt>Inventory</dt><dd>Can they find an item from the warning, record a delivery and check the new quantity?</dd></div>
        <div><dt>Permissions</dt><dd>Can they give a colleague stock access and predict which financial actions remain unavailable?</dd></div>
        <div><dt>Onboarding</dt><dd>Do shop owners and service providers understand why the app asks about products and which documents can wait?</dd></div>
      </dl>
      <p className="pilot-thought">My work began with a one-page idea and ended with a design for <em>how the parts fit together.</em></p>
      <p className="pilot-text">A payroll run becomes an expense. A colleague’s role determines whether they can make that payment. Defining those connections was as much a part of my job as designing each screen.</p>
    </Chapter>
  )
}

function NextProject() {
  return (
    <ProjectNavigation slug="casha-business">
      {() => <>
        <div>
          <p className="pilot-tag">Next project &nbsp; / &nbsp; Healthtech</p>
          <h2 className="type-h2">iWello <InlineArrow /></h2>
          <p className="pilot-lead">From telemedicine appointments to a health subscription for low-income Nigerians.</p>
        </div>
        <div className="folio-images" aria-hidden="true"><Devices slug="iwello" /></div>
      </>}
    </ProjectNavigation>
  )
}

function Experiences() {
  return (
    <Chapter number={5} title="Review the payroll before paying">
      <div className="casha-split casha-pay">
        <div>
          <p className="casha-question">Who am I paying, and <em>how much?</em></p>
          <p className="pilot-text">I put the monthly total, employee count and last run date above the employee list. “Run Payroll” opens a review step where the owner can check the recipients and amounts before money moves.</p>
        </div>
        <figure>
          <Viewer start={1}><Shot k="mock/casha-1" alt={screens[1][2]} /><span>Enlarge Payroll <InlineArrow direction="up-right" /></span></Viewer>
        </figure>
      </div>
      <div className="casha-sequence">
        <h3>From confirmation to payslips</h3>
        <p className="pilot-text">I used different action labels at each step. “Confirm and Pay” names the commitment. After payment, “Download All Payslips” gives the owner a record of the run.</p>
        <figure>
          <Viewer start={3}><Shot k="casha/payroll" alt={screens[3][2]} /><span>Enlarge payroll sequence <InlineArrow direction="up-right" /></span></Viewer>
        </figure>
        <ol>
          <li><strong>01 &nbsp; Confirm</strong>Check the total and individual amounts. Pay or cancel.</li>
          <li><strong>02 &nbsp; Review the result</strong>See the payment status, download payslips or open payroll history.</li>
          <li><strong>03 &nbsp; Retrieve a record</strong>Inspect the breakdown and view a payslip for one employee.</li>
        </ol>
      </div>
      <Inventory />
      <Operations />
    </Chapter>
  )
}

export default function CashaPilot() {
  useTitle('Casha Business')
  return (
    <article className="pilot casha">
      <Cover />
      <div className="wrap pilot-body">
        <ChapterNav />
        <div>
          <Chapter number={1} title="Banking, pay and stock in one app">
            <p className="pilot-lead">Casha Microfinance Bank gave me a one-page idea for a mobile app that would help Nigerian business owners manage their money and daily operations together.</p>
            <dl className="pilot-details">
              <div><dt>Client</dt><dd>Casha Microfinance Bank</dd></div>
              <div><dt>My role</dt><dd>Sole Product Designer</dd></div>
              <div><dt>Product manager</dt><dd>Tolu Araba</dd></div>
              <div><dt>Tools</dt><dd>Figma for design and prototyping. ChatGPT for initial UX copy drafts, which I edited.</dd></div>
              <div><dt>Deliverables</dt><dd>Product requirements, user documentation, mobile flows, interface designs and interactive prototypes.</dd></div>
              <div><dt>Outcome</dt><dd>Final designs handed to engineering.</dd></div>
              <div><dt>Scope boundary</dt><dd>Another designer handled identity verification after my handoff.</dd></div>
            </dl>
          </Chapter>
          <Chapter number={2} title="Where banking meets daily operations">
            <p className="pilot-lead">I researched business owners’ needs to understand where a banking app could help with the work around a transaction.</p>
            <div className="pilot-pair">
              <div><h3>Paying a team</h3><p>A transfer moves money. A payroll run also asks an owner to review several amounts together and keep a record for each employee.</p></div>
              <div><h3>Managing stock</h3><p>A purchase appears in the account, but the transaction alone can’t tell an owner what is left on the shelf. I wanted stock levels to be easy to reach from the same app.</p></div>
            </div>
            <div className="casha-trace">
              <p className="pilot-tag">Retrospective map &nbsp; / &nbsp; Need <InlineArrow /> requirement <InlineArrow /> design</p>
              <ol><li>Pay the team</li><li><InlineArrow />Check amounts before paying</li><li><InlineArrow />Recipient list and total</li></ol>
              <ol><li>Replenish stock</li><li><InlineArrow />Find items needing attention</li><li><InlineArrow />Alert and item-level update</li></ol>
            </div>
          </Chapter>
          <Chapter number={3} title="Turning the brief into requirements">
            <p className="pilot-lead">I wrote the product requirements and user documentation. For payroll, I had to define what an owner could check before paying and what they could retrieve afterwards.</p>
            <div className="casha-example" data-surface="dark">
              <p className="pilot-tag">Retrospective example &nbsp; / &nbsp; Payroll</p>
              <p className="casha-question">Give the owner a chance to <em>check every payment.</em></p>
              <p>Before authorisation, show the recipient count, total and individual amounts together. After payment, offer both a batch download and access to individual payslips.</p>
              <small>Reconstructed from the designs for this case study.</small>
            </div>
          </Chapter>
          <TaskMap />
          <Experiences />
          <Handoff />
          <Reflection />
        </div>
      </div>
      <NextProject />
    </article>
  )
}
