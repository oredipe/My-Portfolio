import { siteLabel } from '../site.js'
import { profile, resume } from '../data/profile.js'
import { useTitle } from '../useTitle.js'
import { Seal } from '../brand/Owl.jsx'

import { PDF } from '../data/downloads.js'

export default function Resume() {
  useTitle('Resume')
  return (
    <div className="wrap">
      <div className="resume-bar no-print">
        <h1 className="page-title">Resume</h1>
        <div className="actions">
          <a className="btn" href={PDF} download>Download recruitment CV</a>
          <button className="btn btn-quiet" onClick={() => window.print()}>Print</button>
        </div>
      </div>

      <article className="resume" aria-label="Resume">
        <header className="r-head">
          <div className="r-id">
            <Seal size={64} className="r-seal" />
            <div>
            <h2 className="r-name">{profile.name}</h2>
            <p className="r-role">{profile.role}</p>
            </div>
          </div>
          <ul className="r-contact">
            <li>{profile.location}</li>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li>{profile.phone}, {profile.phone2}</li>
            <li><a href={profile.site}>{siteLabel}</a></li>
            <li><a href={profile.linkedin}>linkedin.com/in/olanrewaju-oredipe</a></li>
          </ul>
        </header>

        <section className="r-sec">
          <h3 className="r-h">Summary</h3>
          <p className="r-summary">{resume.summary}</p>
        </section>

        <section className="r-sec">
          <h3 className="r-h">Experience</h3>
          {resume.experience.map((e) => (
            <div className="r-job" key={e.role + e.company}>
              <div className="r-job-head">
                <h4>{e.role}, <span>{e.company}</span></h4>
                <p className="r-dates">{e.dates.map(date => <span key={date} style={{ display: 'block' }}>{date}</span>)}</p>
              </div>
              <p className="r-place">{e.place}</p>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className="r-sec">
          <h3 className="r-h">Selected freelance work</h3>
          <ul className="r-pairs">
            {resume.freelance.map(([n, d]) => <li key={n}><strong>{n}:</strong> {d}</li>)}
          </ul>
        </section>

        <div className="r-cols">
          <section className="r-sec">
            <h3 className="r-h">Skills</h3>
            <ul className="r-pairs">
              {resume.skills.map(([n, d]) => <li key={n}><strong>{n}:</strong> {d}</li>)}
            </ul>
          </section>
          <section className="r-sec">
            <h3 className="r-h">Education</h3>
            <p><strong>{resume.education[0]}</strong><br />{resume.education[1]}, {resume.education[2]}</p>
            <h3 className="r-h r-h-gap">Certifications</h3>
            <ul className="r-pairs">
              {resume.certifications.map(([n, by, d]) => <li key={n}><strong>{n}</strong>, {by}, {d}</li>)}
            </ul>
          </section>
        </div>
      </article>
    </div>
  )
}
