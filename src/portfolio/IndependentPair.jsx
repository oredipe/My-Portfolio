import { InlineArrow } from '../components/Art.jsx'
import { products, independent } from '../data/catalogue.js'
import { StudyLink } from './ProjectNavigation.jsx'
import { Brand, Showcase } from './founders/Screens.jsx'
import './founders/founders.css'
import './independentPair.css'

export default function IndependentPair({ visible = independent }) {
  return (
    <div className="bio-products">
      {visible.includes('doova') && <article>
        <Showcase names={['feed', 'accepted']} variant="pair doova" />
        <h3><Brand product="Doova" /></h3>
        <p>I chose a per-project research fee so creators could see what they were buying and doers could see what they would earn.</p>
        <small>Public waitlist · Simulated payments on staging</small>
        <div><StudyLink slug="doova">Doova case study <InlineArrow /></StudyLink><a href={products.doova.site}>getdoova.com <InlineArrow direction="up-right" /></a></div>
      </article>}
      {visible.includes('pendoya') && <article>
        <Showcase names={['community', 'home']} variant="pair pendoya" />
        <h3><Brand product="Pendoya" /></h3>
        <p>I connected community, shopping and care across six experiences. The website helps owners explore care options and gives shops and clinics a route to partnership.</p>
        <small>Public site and sample app · Protected staff prototypes</small>
        <div><StudyLink slug="pendoya">Pendoya case study <InlineArrow /></StudyLink><a href={products.pendoya.site}>pendoya.com <InlineArrow direction="up-right" /></a></div>
      </article>}
    </div>
  )
}
