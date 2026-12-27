import { experience, founderPeriod, reelcruitContribution } from '../portfolio/experience.js'

export const profile = {
  name: 'Olanrewaju Oredipe',
  short: 'Olanrewaju Oredipe',
  role: 'Senior Product Designer & AI-Powered Product Builder',
  location: 'Lagos, Nigeria',
  email: 'orelan95@gmail.com',
  phone: '+234 701 235 0133',
  phone2: '+234 808 019 0180',
  linkedin: 'https://linkedin.com/in/olanrewaju-oredipe',
  site: 'https://www.orelan.xyz',
}

export const resume = {
  summary: 'I’m a senior product designer with over five years of experience in healthcare, fintech, commerce and recruitment in Nigeria and Canada. I lead product design from discovery to delivery, build shared design systems and mentor designers. At Doova Labs Limited I direct AI-assisted implementation, testing and releases.',
  experience: [
    ...experience.map(job => ({
      ...job,
      place: job.arrangement,
      points: [job.slug === 'reelcruit' ? reelcruitContribution : job.story],
    })),
    {
      company: 'Doova Labs Limited', role: 'Founder & Product Designer',
      dates: [founderPeriod], place: 'Independent products',
      points: [
        'Founded Doova and Pendoya. I set product strategy, research user needs, write requirements, design interfaces and direct AI-assisted development with Claude Code and Codex.',
        'Doova’s public website collects waitlist registrations. I tested revised payments with simulated funds on staging. Pendoya has a published site and an isolated sample app. Staff tools remain protected.',
      ],
    },
  ],
  freelance: [
    ['Casha Business', 'Business banking app with payroll and inventory, product design through handoff, 2026'],
    ['QShelter', 'Mortgage platform, web design, 2023'],
    ['NaijaFXRates', 'FX rates site and alerts redesign, 2023'],
    ['Zygomed', 'E-commerce store and mobile app, sole designer, 2023'],
  ],
  skills: [
    ['Design', 'Product and UX/UI design, design systems, wireframing and prototyping, accessibility, UX writing, branding, developer handoff'],
    ['Leadership', 'Product thinking, roadmap input, mentoring and design reviews'],
    ['Tools', 'Figma, FigJam, Webflow, Notion, Miro, HTML/CSS and GitHub'],
    ['AI-assisted delivery', 'Prompt and context design, ChatGPT, Codex, Claude, Claude Code, service checks and deployment oversight'],
  ],
  education: ['University of Lagos (UNILAG)', 'B.Sc. (Hons) Computer Engineering', '2015 – 2019'],
  certifications: [
    ['Aha! Product Management Professional Certificate', 'Aha! & LinkedIn', 'Nov 2025'],
    ['Design Thinking: Customer Experience', 'LinkedIn', 'Oct 2025'],
    ['Learning Design Research', 'LinkedIn', 'Oct 2025'],
    ['Foundations of User Experience (UX) Design', 'Google', 'Mar 2022'],
  ],
}
