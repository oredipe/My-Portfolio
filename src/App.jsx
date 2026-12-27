import { lazy, Suspense } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import { independent, selected } from './data/catalogue.js'

const Work = lazy(() => import('./portfolio/Work.jsx'))
const About = lazy(() => import('./portfolio/Identity.jsx'))
const Resume = lazy(() => import('./pages/Resume.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const OneHealth = lazy(() => import('./portfolio/OneHealth.jsx'))
const Casha = lazy(() => import('./portfolio/Casha.jsx'))
const Story = lazy(() => import('./portfolio/ProjectStory.jsx'))
const ShortStudy = lazy(() => import('./portfolio/ShortStudy.jsx'))
const Product = lazy(() => import('./portfolio/founders/Product.jsx'))

const studies = { onehealthng: OneHealth, 'casha-business': Casha, reelcruit: Story, iwello: Story }
const aliases = import.meta.env.DEV && {
  '/pilot/home': '/', '/pilot/about': '/about', '/pilot/work': '/projects',
  ...Object.fromEntries(independent.map(slug => ['/pilot/' + slug, '/projects/' + slug])),
  ...Object.fromEntries(selected.map(({ slug }) => ['/projects/' + slug + '/pilot', '/projects/' + slug])),
}

export default function App() {
  const { pathname, search, hash } = useLocation()
  if (import.meta.env.DEV && Object.hasOwn(aliases, pathname)) {
    return <Navigate replace to={{ pathname: aliases[pathname], search, hash }} />
  }
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Work />} />
          {selected.map(({ slug }) => {
            const Study = studies[slug] || ShortStudy
            return <Route key={slug} path={'projects/' + slug} element={<Study slug={slug} />} />
          })}
          {independent.map(slug => <Route key={slug} path={'projects/' + slug} element={<Product view={slug} />} />)}
          {import.meta.env.DEV && <Route path="pilot/workflow" element={<Product view="workflow" />} />}
          <Route path="about" element={<About />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
