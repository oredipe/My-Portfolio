import { InlineArrow } from '../components/Art.jsx'
import { Independent } from '../portfolio/founders/Independent.jsx'
import { seniorEnded } from '../portfolio/experience.js'
import { independent, projectCount } from '../data/catalogue.js'
import { Link } from 'react-router-dom'
import Ribbon from '../brand/Ribbon.jsx'
import Devices from '../components/Devices.jsx'
import { caseStudies, gallery } from '../data/projects.js'
import { quotes } from '../data/testimonials.js'
import { PDF } from '../data/downloads.js'
import '../styles/portfolio.css'

const features = [
  {
    slug: 'onehealthng',
    role: 'Senior Product Designer',
    story: (seniorEnded ? 'I led' : 'I lead') + ' design across the online pharmacy, mobile app and procurement dashboards. A shared design system connects the patient experience with the tools pharmacy teams use every day.',
    alt: 'OneHealthNG pharmacy operations dashboard and mobile prescription refills',
  },
  {
    slug: 'casha-business',
    role: 'Sole Product Designer',
    story: 'I designed a banking app for Nigerian businesses, bringing payroll, inventory and team permissions together in two weeks. The app has yet to launch.',
    alt: 'Casha Business mobile dashboard, payroll and inventory screens',
  },
  {
    slug: 'reelcruit',
    role: 'Product Designer',
    story: 'As the sole product designer, I designed the hiring experience for candidates, employers and administrators. After launch, recruiters found qualified candidates 25% faster.',
    alt: 'Reelcruit job matches dashboard on desktop',
  },
  {
    slug: 'iwello',
    role: 'Product Designer & Consultant',
    story: 'I designed iWello from its first telemedicine marketplace through to a health subscription for low-income Nigerians. Automated booking helped cut no-shows by 10%.',
    alt: 'iWello patient dashboard with appointments, health records and consultation calendar',
  },
]

const outcomes = [
  ['35%', 'higher engagement', 'OneWellness', 'Engagement rose after I improved the app’s user experience.'],
  ['20%', 'revenue growth', 'Reelcruit', 'Company-wide growth during my contract as Product Designer.'],
  ['+40', 'bookings per week', 'iWello', 'Patients booked 40 more appointments a week after the 2021 launch.'],
  ['10%', 'more site traffic', 'OneHealthNG', 'Traffic grew with the whitepaper site I designed and built in Webflow.'],
]

const skills = [
  ['Product strategy', 'Translating complex business requirements into intuitive, user-centred experiences.'],
  ['Design systems', 'Building consistent, scalable foundations across products and platforms.'],
  ['Design leadership', 'Mentoring designers, establishing standards and leading end-to-end delivery.'],
  ['Design engineering', 'Bridging design and development through Figma, Webflow and frontend technologies.'],
]

function Intro() {
  return (
    <section className="folio-intro" aria-labelledby="intro-title">
      <div className="container">
        <div className="folio-split">
          <div className="folio-copy">
            <p className="availability">Available for new opportunities</p>
            <p className="folio-name">Hi, I'm Olanrewaju Oredipe.</p>
            <h1 id="intro-title" className="type-display">I design for the moments people <em>can’t afford to get wrong.</em></h1>
            <p className="type-large fp-bio">Senior Product Designer &amp; AI-Powered Product Builder with 5+ years of experience leading end-to-end product design, building scalable design systems and turning complex problems into intuitive digital experiences. As a founder, I leverage AI to bring products from concept to deployment.</p>
            <div className="folio-actions">
              <a className="btn" href="#work">Explore my work <span aria-hidden="true"><InlineArrow direction="down" /></span></a>
              <a className="btn btn-quiet" href={PDF} download>Download CV
                <svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" fill="none" strokeWidth="1.6" aria-hidden="true">
                  <path d="M10 2v10m-4-4 4 4 4-4M3 12v5h14v-5" />
                </svg>
              </a>
            </div>
          </div>
          <div className="folio-photo">
            <Ribbon className="folio-ribbon" />
            <img src={`${import.meta.env.BASE_URL}images/olanrewaju-dark.webp`} alt="Olanrewaju Oredipe" width="600" height="943" fetchPriority="high" />
          </div>
        </div>
        <ul className="folio-facts">
          <li><strong>5+</strong> Years of experience</li>
          <li><strong>{projectCount}</strong> Projects showcased</li>
          <li><strong>{String(independent.length).padStart(2, '0')}</strong> Products founded</li>
        </ul>
      </div>
    </section>
  )
}

function Showcase({ feature }) {
  const { slug, story, role, alt } = feature
  const project = caseStudies.find(item => item.slug === slug)
  return (
    <li className={`folio-project folio-reveal folio-${slug}`}>
      <Link to={`/projects/${slug}`} aria-label={`View ${project.name} case study`}>
        <div className="folio-images" role="img" aria-label={alt}>
          <Devices slug={slug} fallback={project.cover} />
        </div>
        <div className="folio-caption">
          <p className="folio-label">{project.industry} · {role}</p>
          <h3 className="type-h2">{project.name}</h3>
          <p className="type-large">{story}</p>
          <span className="text-link">View case study <InlineArrow direction="up-right" /></span>
        </div>
      </Link>
    </li>
  )
}

export default function PortfolioHome({ children }) {
  return (
    <>
      <Intro />
      {children}
      <section className="container stack-section" id="work" tabIndex={-1}>
        <h2 className="type-h1">Selected work</h2>
        <ol className="folio-work">
          {features.map(feature => <Showcase key={feature.slug} feature={feature} />)}
        </ol>
        <Link className="btn btn-quiet" to="/projects">Explore all projects <InlineArrow direction="up-right" /></Link>
      </section>

      <Independent />
      <section className="folio-impact">
        <div className="container">
          <h2 className="type-h2">Product impact</h2>
          <ul>
            {outcomes.map(([value, label, company, detail]) => (
              <li key={company} className="folio-reveal">
                <strong>{value}</strong>
                <h3>{label}</h3>
                <p>{company}</p>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container stack-section folio-expertise">
        <h2 className="type-h1">Beyond the <em>interface.</em></h2>
        <ol>
          {skills.map(([skill, detail], index) => (
            <li key={skill} className="folio-reveal">
              <span aria-hidden="true">0{index+1}</span>
              <div><h3 className="type-h3">{skill}</h3><p className="type-large">{detail}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="folio-voices" aria-label="Testimonials">
        <div className="container">
          <h2 className="folio-label">In their words</h2>
          {quotes.map(({ name, role, q }) => (
            <figure className="folio-reveal" key={name}>
              <blockquote className="type-quote">“{q}”</blockquote>
              <figcaption><strong>{name}</strong>{role}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container stack-section folio-more">
        <h2 className="type-h2">More work</h2>
        <ul>
          {caseStudies.filter(p => !features.some(f => f.slug === p.slug)).map(p => (
            <li key={p.slug}>
              <Link to={`/projects/${p.slug}`}><span className="type-h3">{p.name}</span><span>{p.industry}</span><span aria-hidden="true"><InlineArrow direction="up-right" /></span></Link>
            </li>
          ))}
        </ul>
        <Link className="text-link" to="/projects#more-work">Browse {gallery.length} shorter projects <InlineArrow direction="up-right" /></Link>
      </section>
    </>
  )
}
