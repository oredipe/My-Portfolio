import { Showcase } from './Screens.jsx'

const guides = {
  doova: {
    links: [['trust', 'Opportunity'], ['decisions', 'Design'], ['roles', 'Review'], ['payment', 'Payments'], ['research', 'Results']],
    scope: 'Paid research, from the first brief to a disputed answer.',
    brief: 'I set the price and review rules, designed both sides of the exchange and tested payouts.',
    build: 'Next.js and Supabase on Vercel. Claude Haiku summarises responses.',
    release: 'Public waitlist. Staging uses simulated payments.',
  },
  pendoya: {
    links: [['community', 'Community'], ['ecosystem', 'Map'], ['owner', 'Home'], ['orders', 'Orders'], ['care', 'Care'], ['grove', 'Grove']],
    scope: 'Pet conversations, private care and local services across six experiences.',
    brief: 'I defined the roles, designed the shared interface and chose what people could try publicly.',
    build: 'React Native with Expo, Next.js staff tools and a partial Supabase backend.',
    release: 'Public site and sample app. Staff prototypes stay private.',
  },
}

export function Guide({ product }) {
  const { links, scope, brief, build, release } = guides[product]
  const destinations = [['overview', 'Overview'], ...links, ['workflow', 'AI workflow'], ['release', 'Next steps']]
  return <>
    <nav className="fp-guide" aria-label="Case study chapters">
      <div className="container">
        {destinations.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        <label>Chapters
          <select value="" onChange={event => {
            const target = document.getElementById(event.target.value)
            if (target) {
              window.location.hash = target.id
              target.querySelector('h2').focus({ preventScroll: true })
            }
          }}>
            <option value="" disabled>Jump to section</option>
            {destinations.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
    </nav>
    <section id="overview" className="container fp-brief">
      <h2 className="fp-label" tabIndex={-1}>Project overview</h2>
      <dl>{[["Opportunity", scope], ["My role", brief], ["Technology", build], ["Status", release]].map(([label, text]) =>
        <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    </section>
  </>
}

export function Decisions() {
  return <section className="container fp-section fp-split" id="decisions">
    <div>
      <p className="fp-label">Requirements · Mobile design</p>
      <h2 tabIndex={-1} className="type-h2">Make the reward <em>easy to read.</em></h2>
      <p className="fp-lead">I started with a product specification, running costs and a pilot plan. With answers starting at ₦500, even the cost of loading a task matters.</p>
      <p>I kept pay and time visible in the feed, used ink for text and saved lime for actions and confirmation. For people on limited data, the decision to start should come before a heavy download.</p>
      <p>Testers found the five levels confusing. I hid them and renamed XP to points. When “paid in before you start” sounded like an advance, I rewrote the promise.</p>
      <blockquote>Do the task. Get approved. Get paid.</blockquote>
    </div>
    <div className="fp-comparison">
      <Showcase variant="board" names={['levels']} caption="Earlier design · Levels hidden after testing" />
      <Showcase variant="board" names={['viewer']} caption="Revised viewer · Tap to keep an image open" />
      <p className="fp-note">On my phone, lifting a finger dismissed the image I was trying to inspect. I changed the viewer to stay open until the person closes it.</p>
    </div>
  </section>
}

export function Research() {
  return <>
    <section className="container fp-section" id="research">
      <p className="fp-label">Creator results · Staging</p>
      <h2 tabIndex={-1} className="type-h2">Three answers <em>can’t establish a trend.</em></h2>
      <p className="fp-lead">I wanted creators to read the evidence behind a summary. In this test, Claude Haiku had just three responses. The useful detail is what each person said and how little we can infer.</p>
      <Showcase variant="board" names={['summary']} caption="Test responses · The creator can compare the summary with the answers" />
      <details><summary>What reaches Claude Haiku?</summary>
        <p>Only the answer text goes to the Claude API. I excluded account names and phone numbers, specified that responses must be treated as data and required a check against the source for every quotation. I also set a monthly spend limit.</p>
      </details>
    </section>
    <section className="container fp-section" id="agents">
      <p className="fp-label">Operational oversight · Pre-launch</p>
      <h2 tabIndex={-1} className="type-h2">Four agents read. <em>I act.</em></h2>
      <p className="fp-lead">I set these routines running before launch. The site emails its checks. The agents read those reports without site or database credentials. I decide whether to intervene.</p>
      <dl className="fp-routines">
        <div><dt>Money · Daily</dt><dd>Compare the morning figures with the previous week and bring unusual movement to my attention.</dd></div>
        <div><dt>Quality · Daily</dt><dd>Look for patterns such as multiple accounts or a creator who repeatedly flags work.</dd></div>
        <div><dt>Support · Twice daily</dt><dd>Draft replies and leave money or account decisions to me.</dd></div>
        <div><dt>Community · Twice weekly</dt><dd>Look for scam concerns and prepare posts for me to review.</dd></div>
      </dl>
    </section>
  </>
}

export function Delivery() {
  return <>
    <section className="container fp-section fp-split" id="owner">
      <div>
        <p className="fp-label">Consumer prototype · Onboarding</p>
        <h2 tabIndex={-1} className="type-h2">A pet profile <em>can wait.</em></h2>
        <p className="fp-lead">I wrote the product blueprint around what someone wants to do first. Reading a conversation shouldn’t require filling in a pet’s history. I made adding a pet optional.</p>
        <p>Home keeps the selected pet, reminders and visits together. In Community, I gave the composer a prominent plus button, used Explore for visual discovery and kept replies under the question that prompted them.</p>
        <p>The sample uses fictional posts. Some actions last only for the session. I prioritised a readable public conversation before groups and private chat.</p>
      </div>
      <Showcase variant="pair pendoya" names={['onboarding', 'home']} caption="Introduction and private care view · Sample content" />
    </section>
    <section id="orders" className="fp-grove"><div className="container fp-split">
      <div>
        <p className="fp-label">Marketplace · Simulated checkout</p>
        <h2 tabIndex={-1} className="type-h2">One basket. <em>Two parcels.</em></h2>
        <p className="fp-lead">A shopper can pay once and still need to answer two questions. Which shop has packed my order? Which rider is on the way?</p>
        <p>I separated delivery fees by shop and gave each parcel its own progress and handover code. The prototype lets someone find or add an address and follow milestones. Paystack payment and rider movement are simulated.</p>
        <blockquote>“Why is this paid showing here”</blockquote>
        <p className="fp-note">That question changed Home. I moved the emphasis to delivery progress and kept payment visible to the shop.</p>
      </div>
      <Showcase variant="trio pendoya" names={['store', 'parcels', 'tracking']} caption="Store, separate deliveries and tracking · Sample order" />
    </div></section>
    <section id="merchant" className="container fp-section">
      <p className="fp-label">Merchant · Protected prototype</p>
      <h2 tabIndex={-1} className="type-h2">A shop needs <em>its part of the order.</em></h2>
      <p className="fp-lead">I designed the merchant queue around payment, preparation and pickup. The second shop can keep packing even when the first needs help.</p>
      <Showcase variant="desktop pendoya" names={['merchant']} caption="Shop workspace · Fictional orders" />
    </section>
    <section id="operations" className="container fp-section fp-split">
      <div>
        <p className="fp-label">Administration · Protected prototype</p>
        <h2 tabIndex={-1} className="type-h2">Recover <em>one delivery.</em></h2>
        <p className="fp-lead">I wanted an operator to find the affected shop, rider and parcel without restarting the whole order.</p>
        <p>The queue demonstrates that decision. Connecting all the views to the same changing order, enforcing permissions and testing recovery remain engineering work.</p>
      </div>
      <Showcase variant="board" names={['admin']} caption="Delivery exceptions · Fictional operations data" />
    </section>
    <section id="care" className="container fp-section">
      <p className="fp-label">Professional care · Protected prototype</p>
      <h2 tabIndex={-1} className="type-h2">Who can see <em>the visit?</em></h2>
      <p className="fp-lead">A clinic needs a calendar across practitioners. I gave the veterinarian a narrower view of assigned visits. Sharing private history requires separate, time-limited permission from the owner.</p>
      <Showcase variant="desktop pendoya" names={['vet']} caption="Veterinarian workspace · Sample visits and intended permissions" />
    </section>
    <section id="screening" className="container fp-section fp-split">
      <div>
        <p className="fp-label">Screening · Scripted prototype</p>
        <h2 tabIndex={-1} className="type-h2">A route to help <em>before a scan.</em></h2>
        <p className="fp-lead">I put an urgency question before the camera. A “yes” or “unsure” takes priority over uploading a picture or shopping. The owner needs a way to reach a professional even if the camera fails.</p>
        <p>Clinic discovery leads to a choice of practitioner, service, pet and time. The sample reserves no appointment. The clinic calendar below coordinates visits in West Africa Time.</p>
        <details><summary>What would real AI screening require?</summary><p>This screen uses scripted results. It runs no diagnostic model and has no clinical validation. I would require veterinary review, consent checks, representative safety tests and a reliable route to human care when a result is uncertain or a service fails.</p></details>
      </div>
      <Showcase variant="pair pendoya" names={['scan', 'discovery']} caption="Urgency check and clinic search · Fictional examples" />
    </section>
  </>
}

function Money() {
  return <>
    <p className="fp-label">Claude &amp; Claude Code · Implementation</p>
    <h2 tabIndex={-1} className="type-h2">The rules I <em>wouldn’t remove.</em></h2>
    <p className="fp-lead">Claude’s first rewrite after Paystack’s review removed creator review and the ₦100 withdrawal fee. I restored both. The concern was who held the money.</p>
    <p>I kept the specification, language and financial rules in Claude’s project context and reviewed designs in one canvas. Claude Code wrote substantial code on branches. I checked the behaviour on staging before approving releases.</p>
    <details><summary>Ledger, refunds and reconciliation</summary>
      <p>I required every movement to balance in an append-only, double-entry ledger in Supabase PostgreSQL. Recording whole kobo and rejecting duplicate postings keeps retries from paying twice. Unused slots return a proportional share of the fee without reducing accepted pay.</p>
      <p>Each morning I check for drift, unbalanced entries and stuck withdrawals. The documented 18 database test suites include two people trying to claim the last slot.</p>
    </details>
    <details><summary>Deployment and service checks</summary>
      <p>I separated the Next.js staging and live sites on Vercel, configured Cloudflare DNS and used GitHub for database updates. I checked Resend emails on mobile, tested Termii verification on a real line and checked backup recovery. Sentry and UptimeRobot help me spot failures.</p>
    </details>
  </>
}

function Platform() {
  return <>
    <p className="fp-label">ChatGPT &amp; Codex · Implementation</p>
    <h2 tabIndex={-1} className="type-h2">What the public <em>can try.</em></h2>
    <p className="fp-lead">I replaced tabs with a grid so visitors could compare services before taking the next step. For customer acquisition, I gave pet lovers a path to explore the app. Shops and clinics have separate routes to enquire about joining. The separate web sample lets visitors explore without touching real care records.</p>
    <p>I explored the service with ChatGPT and gave Codex a blueprint, one experience at a time. My prompts named the role, allowed data and what should happen if a step failed. Codex wrote much of the implementation and tests. I checked the result against the brief.</p>
    <details><summary>Shared design and distribution</summary>
      <p>I used shared TypeScript design tokens across the Expo React Native app and Next.js staff tools. Expo Router supports a web export for the isolated sample on Vercel, with Cloudflare handling DNS. Authentication and private records in Supabase PostgreSQL are only partly implemented.</p>
    </details>
    <details><summary>What failed on a phone and a clean build?</summary>
      <p>An Expo Go account mismatch blocked my first iPhone test. After resolving it, I opened Home on the device. A fresh GitHub Actions build also exposed six image imports that depended on locally generated types. Explicit declarations fixed the gap.</p>
      <p>One recorded milestone passed 162 automated tests across 28 files. That describes a development build. Cross-role permissions and delivery recovery still need end-to-end testing.</p>
    </details>
  </>
}

export function Release({ product }) {
  const doova = product === 'doova'
  return <>
    <section className="container fp-section fp-split" id="build">
      <div>{doova ? <Money /> : <Platform />}</div>
      {doova
        ? <Showcase variant="pair doova" names={['feed', 'task']} caption="Task list and payment promise · Staging" />
        : <Showcase variant="board" names={['website']} caption="Published website · Separate from the sample app" />}
    </section>
    <section id="release" className="container fp-section fp-split">
      <div>
        <p className="fp-label">Lessons &amp; next steps</p>
        <h2 tabIndex={-1} className="type-h2">{doova ? <>Interest on <em>one side.</em></> : <>Follow one request <em>all the way.</em></>}</h2>
      </div>
      <div>
        {doova ? <>
          <p className="fp-lead">The website went live on 10 November 2026. Most of the 130 registrations by 25 December were prospective doers. I still need creators willing to commission research.</p>
          <p>I would settle who holds funds before designing another payment flow and test incentives earlier. Next I need to recruit creators, assess fairness in review and clear partner, legal and real-money checks before launch.</p>
        </> : <>
          <p className="fp-lead">I can distribute a working sample. The harder question is whether a pet owner gets a useful reply and can follow a request across roles when something goes wrong.</p>
          <p>I want to test that with a small community, add curated groups and moderation, and verify one order from checkout through a failed delivery. Private messaging stays in V2. Real payments and clinical use remain outside the sample.</p>
        </>}
      </div>
    </section>
  </>
}
