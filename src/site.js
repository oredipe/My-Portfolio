// Phase 9A migration candidate. This setting does not configure DNS or host redirects.
export const SITE_URL = 'https://oredipe.com'
export const siteLabel = new URL(SITE_URL).hostname.replace(/^www\./, '')
