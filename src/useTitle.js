import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { DEFAULT_DESCRIPTION, SITE_URL, pages } from './seo.js'

export function useTitle(title, description) {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const page = pages[path]
    const t = page?.title || (title ? title + ' | Olanrewaju Oredipe' : pages['/'].title)
    const d = page?.description || description || DEFAULT_DESCRIPTION
    const url = SITE_URL + path
    const image = SITE_URL + (page?.image || '/og-image.png')
    document.title = t
    document.querySelector('meta[name="description"]').content = d
    for (const [key, value] of Object.entries({ title: t, description: d, image, url })) {
      document.querySelector('meta[property="og:' + key + '"]').content = value
      if (key !== 'url') document.querySelector('meta[name="twitter:' + key + '"]').content = value
    }
    if (page) {
      const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = url
      if (!canonical.isConnected) document.head.appendChild(canonical)
      document.querySelector('meta[name="robots"][content="noindex"]')?.remove()
    }
  }, [title, description, pathname])
}
