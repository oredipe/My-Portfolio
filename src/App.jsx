import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import About from './pages/About.jsx'
import Resume from './pages/Resume.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const Pilot = import.meta.env.DEV && lazy(() => import('./dev/OneHealthPilot.jsx'))

const CashaPilot = import.meta.env.DEV && lazy(() => import('./dev/CashaPilot.jsx'))

const Story = import.meta.env.DEV && lazy(() => import('./dev/ProjectStory.jsx'))
const ShortStudy = import.meta.env.DEV && lazy(() => import('./dev/ShortStudy.jsx'))
const WorkPilot = import.meta.env.DEV && lazy(() => import('./dev/WorkPilot.jsx'))
const Identity = import.meta.env.DEV && lazy(() => import('./dev/Identity.jsx'))
const FounderPilot = import.meta.env.DEV && lazy(() => import('./dev/founders/FounderPilot.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  if (import.meta.env.DEV && ['/pilot/home', '/pilot/doova', '/pilot/pendoya', '/pilot/workflow'].includes(pathname)) {
    return <Suspense fallback={null}><FounderPilot key={pathname} /></Suspense>
  }
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          {import.meta.env.DEV && (
            <Route path="pilot/work" element={<Suspense fallback={null}><WorkPilot /></Suspense>} />
          )}
          <Route path="projects" element={<Projects />} />
          {import.meta.env.DEV && (
            <Route path="projects/onehealthng/pilot" element={<Suspense fallback={null}><Pilot /></Suspense>} />
          )}
          {import.meta.env.DEV && (
            <Route path="projects/casha-business/pilot" element={<Suspense fallback={null}><CashaPilot /></Suspense>} />
          )}
          {import.meta.env.DEV && ['reelcruit', 'iwello'].map(slug => (
            <Route key={slug} path={`projects/${slug}/pilot`} element={
              <Suspense fallback={null}><Story key={slug} slug={slug} /></Suspense>
            } />
          ))}
          {import.meta.env.DEV && ['qshelter', 'naijafxrates', 'zygomed', 'sociall-ai'].map(slug => (
            <Route key={slug} path={`projects/${slug}/pilot`} element={
              <Suspense fallback={null}><ShortStudy key={slug} slug={slug} /></Suspense>
            } />
          ))}
          <Route path="projects/:slug" element={<CaseStudy />} />
          {import.meta.env.DEV && (
            <Route path="pilot/about" element={<Suspense fallback={null}><Identity /></Suspense>} />
          )}
          <Route path="about" element={<About />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
