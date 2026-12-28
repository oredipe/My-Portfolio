import { InlineArrow } from '../../components/Art.jsx'
import { Link } from 'react-router-dom'
import { products } from '../../data/catalogue.js'
import { Brand, Showcase } from './Screens.jsx'
import './founders.css'

export function Destinations({ product, slug }) {
  return <div className="fp-links">
    {slug && <Link className="btn" to={'/projects/' + slug} aria-label={'View ' + product.name + ' case study'}>View case study <InlineArrow /></Link>}
    <a href={product.site} aria-label={product.name + ' website'}>Website <InlineArrow direction="up-right" /></a>
    {product.demo && <a href={product.demo}>Sample app <InlineArrow direction="up-right" /></a>}
  </div>
}

export function Independent() {
  return <section id="independent" aria-labelledby="founder-heading" className="fp fp-independent"><div className="container">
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
          <Destinations product={product} slug={key} />
        </article>
      ))}
    </div>
    <Link className="text-link fp-more" to="/projects/doova#workflow">How I work with AI <InlineArrow /></Link>
  </div></section>
}
