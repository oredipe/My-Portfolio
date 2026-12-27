import { caseStudies, gallery } from './projects.js'

export const products = {
  doova: {
    name: 'Doova', platforms: ['Website', 'Web app'], site: 'https://getdoova.com', tools: 'Claude & Claude Code',
    description: 'I designed Doova for Nigerian teams commissioning research and people looking for paid tasks on their phones.',
    status: 'Live website · Waitlist open', note: 'Revised payments tested on staging with simulated funds.',
    screens: ['feed', 'accepted'],
  },
  pendoya: {
    name: 'Pendoya', platforms: ['Website', 'Mobile app', 'Web app'], site: 'https://pendoya.com', demo: 'https://demo.pendoya.com', tools: 'ChatGPT & OpenAI Codex',
    description: 'I’m building a community for pet lovers alongside a private space for owners to organise care, appointments and deliveries.',
    status: 'Published website · Public sample app', note: 'Public discovery and partner enquiries. The sample uses fictional data.',
    screens: ['home', 'community'],
  },
}

const order = ['onehealthng', 'casha-business', 'reelcruit', 'iwello']
export const selected = [
  ...order.map(slug => caseStudies.find(project => project.slug === slug)),
  ...caseStudies.filter(project => !order.includes(project.slug)),
]
export const independent = Object.keys(products)
export const projectCount = selected.length + independent.length + gallery.length
