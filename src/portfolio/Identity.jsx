import { InlineArrow } from '../components/Art.jsx'
import { Link } from 'react-router-dom'
import { Seal } from '../brand/Owl.jsx'
import { experience, founderPeriod, seniorEnded } from './experience.js'
import { quotes } from '../data/testimonials.js'
import { useTitle } from '../useTitle.js'
import IndependentPair from './IndependentPair.jsx'
import './identity.css'

const practices = [
  ['Product strategy and design', 'Casha Business', '/projects/casha-business', 'A one-page idea left the business rules open. I researched what owners needed, wrote requirements, mapped the flows and prototyped them for review with the product manager and client.', 'Figma, FigJam and Notion'],
  ['Design leadership and systems', 'OneHealthNG', '/projects/onehealthng', 'I adapted shared components for the pharmacy and operations teams. In reviews with a junior designer, I used the same standards to explain what to reuse and where the task called for a different pattern.', 'Figma libraries, design reviews and engineering handoff'],
  ['AI-assisted product development', 'Doova', '/projects/doova', 'I kept the payment rules in Claude’s project context. When a draft removed the creator’s ability to review work, I put it back. Four scheduled agents read operational reports and draft responses. I decide what needs action.', 'Claude, Claude Code, ChatGPT and OpenAI Codex'],
  ['Implementation and quality', 'Pendoya', '/projects/pendoya', 'I build sites in Webflow and work with HTML and CSS. On Pendoya I directed Codex through small changes, checked Home on my iPhone and kept the public sample separate from private records.', 'Git, GitHub, Webflow, Vercel and Cloudflare'],
]

function Experience() {
  return <section id="experience" className="container bio-section">
    <p className="bio-label">Experience</p>
    <h2 id="yby-title" className="type-h1">From individual flows <em>to leading design.</em></h2>
    <ol className="bio-jobs">
      {experience.map(({ company, role, dates, arrangement, story, slug }) => (
        <li key={company + role}>
          <div>{dates.map(period => <p key={period} className="bio-date">
            {slug === 'onehealthng' && !seniorEnded ? <>January 1, 2026 <span>Ends December 31, 2026</span></> : period}
          </p>)}
          </div>
          <div><h3 className="type-h3">{company}</h3><p>{role}</p><small>{arrangement}</small></div>
          <div><p>{story}</p>{slug && <Link to={'/projects/' + slug}>Explore {company} <InlineArrow /></Link>}</div>
        </li>
      ))}
    </ol>
  </section>
}

function Founder() {
  return <section id="founder" data-surface="dark" className="bio-section fp">
    <div className="container">
      <p className="bio-label">Founder &amp; Product Designer · {founderPeriod}</p>
      <h2 className="type-h1">Doova Labs <em>Limited</em></h2>
      <div className="bio-columns">
        <p className="bio-lead">Starting a company changed the questions I ask. If a task goes unpaid or a parcel goes missing, who can put it right?</p>
        <p>I set the vision and business strategy for Doova and Pendoya. I use UX research to shape requirements, then design the interfaces and shared patterns. Claude Code and Codex write substantial parts of the software. I choose the services, test integrations and decide what goes live.</p>
      </div>
      <IndependentPair />
    </div>
  </section>
}

function Practice() {
  return <section id="practice" className="bio-section container">
    <p className="bio-label">Capabilities &amp; tools</p>
    <h2 className="type-h1">How I work <em>in practice.</em></h2>
    <ol className="bio-practice">{practices.map(([title, label, url, story, tools], i) =>
      <li key={title}>
        <span className="bio-index" aria-hidden="true">0{i + 1}</span>
        <h3 className="type-h3">{title}</h3>
        <div><p>{story}</p><small>{tools}</small><Link to={url}>See the work at {label} <InlineArrow /></Link></div>
      </li>)}</ol>
    <details>
      <summary>What I configure and what AI helps me build</summary>
      <div className="bio-columns">
        <p><strong>My operating decisions</strong>I define the task, the context and what must stay unchanged. I manage release branches, staging and production on Vercel, DNS on Cloudflare and checks for email and phone verification.</p>
        <p><strong>Inside the products</strong>I direct AI-assisted implementation with Next.js, Expo and Supabase. I check the behaviour of service connections, database rules and authentication flows. Pendoya’s private records and authentication are still in development.</p>
      </div>
      <Link to="/projects/doova#workflow">Follow my AI workflow <InlineArrow /></Link>
    </details>
  </section>
}

export default function Identity() {
  useTitle('About Olanrewaju Oredipe')
  const quote = quotes.find(item => item.name === 'Tolu Araba')
  return <article className="bio">
    <header className="container bio-hero">
      <div>
        <p className="bio-label">About me &nbsp; / &nbsp; Lagos, Nigeria</p>
        <h1 className="type-display">Olanrewaju <em>Oredipe</em></h1>
        <p className="bio-role">Senior Product Designer <span>&amp; AI-Powered Product Builder</span></p>
        <p className="bio-lead">For over five years, I’ve designed products for people booking a doctor, running a business or looking for work. I lead design teams and build products of my own.</p>
        <nav aria-label="About me"><a href="#experience">Experience <InlineArrow direction="down" /></a><a href="#founder">Founder work <InlineArrow direction="down" /></a><a href="#practice">Capabilities <InlineArrow direction="down" /></a></nav>
      </div>
      <figure><img src="/images/olanrewaju-about-colour.webp" width="960" height="1200" alt="Olanrewaju Oredipe" /><Seal size={116} /></figure>
    </header>
    <section id="perspective" className="container bio-section bio-columns">
      <div><p className="bio-label">My approach</p>
        <h2 className="type-h1">What happens <em>after the tap?</em></h2>
      </div>
      <div>
        <p className="bio-lead">On a pharmacy screen, “refill” is a short word for a real commitment. When will I be charged? Can I pause it? What if my address changes?</p>
        <p>I studied computer engineering at the University of Lagos. I still like sitting down with engineers to trace a decision from the words on a button to the business rule behind it.</p>
        <p>Working with teams in Nigeria and Canada has taught me to start with what someone stands to lose. On a slow connection, even asking them to start over has a cost.</p>
      </div>
    </section>
    <Experience />
    <Founder />
    <Practice />
    <section className="bio-close bio-section" aria-label="Colleague feedback and contact">
      <div className="container">
        <figure><blockquote>“{quote.q}”</blockquote><figcaption>{quote.by}</figcaption></figure>
        <div><Link to="/contact" className="btn">Get in touch <InlineArrow /></Link><Link to="/resume">View résumé</Link></div>
      </div>
    </section>
  </article>
}
