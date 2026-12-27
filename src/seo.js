import { selected, products } from './data/catalogue.js'

export const SITE_URL = 'https://www.orelan.xyz'
export const DEFAULT_DESCRIPTION = 'Olanrewaju Oredipe is a Senior Product Designer & AI-Powered Product Builder in Lagos. Explore his work in healthcare, fintech, commerce and recruitment.'

export const pages = {
  '/': {
    title: 'Olanrewaju Oredipe | Senior Product Designer & AI-Powered Product Builder',
    description: DEFAULT_DESCRIPTION,
  },
  '/projects': {
    title: 'Selected work and independent products | Olanrewaju Oredipe',
    description: 'Explore 15 projects by Olanrewaju Oredipe, including eight professional design case studies, Doova, Pendoya and five shorter projects.',
  },
  '/about': {
    title: 'About Olanrewaju Oredipe | Design leadership and founder experience',
    description: 'Meet Olanrewaju, a Lagos-based product designer with over five years of design experience in Nigeria and Canada and founder of Doova and Pendoya.',
  },
  '/resume': {
    title: 'Résumé | Olanrewaju Oredipe',
    description: 'Professional experience, design leadership, skills, education and downloadable CV for Olanrewaju Oredipe, Senior Product Designer.',
  },
  '/contact': {
    title: 'Contact | Olanrewaju Oredipe',
    description: 'Contact Olanrewaju Oredipe in Lagos about senior product design roles, freelance work and collaborations.',
  },
}

for (const project of selected) {
  pages['/projects/' + project.slug] = {
    title: project.name + ': ' + project.title + ' | Olanrewaju Oredipe',
    description: project.card,
    image: '/images/' + project.cover + '.webp',
  }
}
for (const [slug, product] of Object.entries(products)) {
  pages['/projects/' + slug] = {
    title: product.name + ' | Founder and product design case study by Olanrewaju Oredipe',
    description: product.description + ' ' + product.note,
  }
}
