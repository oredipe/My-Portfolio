import { Link } from 'react-router-dom'
import { Brand, Showcase } from './founders/Screens.jsx'
import './founders/founders.css'
import './independentPair.css'

export default function IndependentPair({ showDoova = true }) {
  return (
    <div className="bio-products">
      {showDoova && <article>
        <Showcase names={['feed', 'accepted']} variant="pair doova" />
        <h3><Brand product="Doova" /></h3>
        <p>I chose a per-project research fee so creators could see what they were buying and doers could see what they would earn.</p>
        <small>Public waitlist · Simulated payments on staging</small>
        <div><Link to="/pilot/doova">Doova case study →</Link><a href="https://getdoova.com">getdoova.com ↗</a></div>
      </article>}
      <article>
        <Showcase names={['community', 'home']} variant="pair pendoya" />
        <h3><Brand product="Pendoya" /></h3>
        <p>I connected community, shopping and care across six experiences. The website helps owners explore care options and gives shops and clinics a route to partnership.</p>
        <small>Public site and sample app · Protected staff prototypes</small>
        <div><Link to="/pilot/pendoya">Pendoya case study →</Link><a href="https://pendoya.com">pendoya.com ↗</a></div>
      </article>
    </div>
  )
}
