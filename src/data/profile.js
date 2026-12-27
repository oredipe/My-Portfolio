import { experience, founderPeriod, reelcruitContribution, seniorEnded } from '../portfolio/experience.js'
export { profile } from './contact.js'

// Share the dates and roles with About, but keep the detailed evidence here.
const during = (present, past) => seniorEnded ? past : present
const responsibilities = {
  senior: [
    'Promoted from Product Designer to Senior Product Designer in January 2026.',
    'Led design initiatives across OneHealthNG’s product ecosystem, including the website redesign, mobile app modernisation and improvements to online pharmacy and prescription refill journeys.',
    during('Lead', 'Led') + ' design for auto-refill and weight-loss programmes from product planning to engineering handoff, connecting prescription requests, orders and recurring deliveries.',
    'Built and scaled a centralised design system for web and mobile. Standardised colour, typography and reusable Untitled UI components to speed up handoff.',
    during('Design', 'Designed') + ' PillFinda’s web dashboards and ' + during('supervise', 'supervised') + ' a junior designer on the mobile app through design reviews, component standards and feedback.',
    during('Partner', 'Partnered') + ' with product and engineering leads to shape the roadmap, prioritise features and resolve implementation questions.',
  ],
  contract: [
    'Designed investor materials during a period when OneHealthNG raised approximately $100,000 and reported about ₦1 billion in company revenue.',
    'Designed online pharmacy and refill journeys so patients could manage recurring prescriptions, delivery details and payments.',
    'Designed and built the whitepaper website in Webflow. The team reported a 10% increase in website traffic.',
    'Developed four additional Webflow microsites, including initiatives with Kuda and Imani.',
    'Improved the OneWellness app experience. Reported engagement rose 35% following the changes.',
  ],
  commerce: [
    'Led end-to-end UX and interface design for a merchant-focused e-commerce platform.',
    'Built reusable component libraries and design systems to keep merchant workflows consistent across platforms.',
    'Worked with marketing and engineering to translate merchant needs into product features and carry designs through implementation.',
  ],
  reelcruit: [
    reelcruitContribution,
    'Designed five connected experiences across the public website, candidate and employer dashboards and two administration consoles.',
    'Researched recruitment workflows, prototyped search and matching interactions and prepared designs for engineering handoff.',
    'Reported results included 25% faster discovery of qualified candidates and a 30% increase in time users spent reviewing job matches and profiles.',
    'Company revenue grew approximately 20% during my contract, reflecting the wider team’s work.',
  ],
  iwello: [
    'Designed a telemedicine marketplace for low-income Nigerians, with separate experiences for patients, doctors and pharmacists.',
    'Redesigned appointment scheduling with automated booking and reminders. After the 2021 launch, the service reported 40 additional bookings per week and 10% fewer no-shows.',
    'Designed the subscription experience for plans starting at ₦2,000 per month, including online and assisted enrolment and a dashboard for ongoing care.',
    'Returned to iWello as a consultant in 2025.',
  ],
}

export const resume = {
  summary: 'Senior Product Designer with 5+ years of experience delivering end-to-end digital products across healthcare, fintech, e-commerce and AI-powered recruitment in Nigeria and Canada. Experienced in product strategy, design leadership, scalable design systems and cross-functional collaboration. As a founder and AI-powered product builder, I bridge design and development, taking products from discovery and concept through implementation, validation and release.',
  experience: [
    {
      company: 'Doova Labs Limited', role: 'Founder & Product Designer',
      dates: [founderPeriod], place: 'Independent products',
      points: [
        'Founded Doova and Pendoya under Doova Labs Limited. Set product strategy for both and turn market research and user needs into requirements, roadmaps and release plans.',
        'Design end-to-end workflows, interactive prototypes and reusable design systems in Figma. Define technical requirements and review implementation decisions.',
        'Defined Doova’s research pricing and payment workflows with Claude. Directed AI-assisted implementation and database checks with Claude Code, then validated revised payments with simulated funds in staging. The public website collects waitlist registrations.',
        'Designed six interconnected Pendoya experiences: the public website, consumer application, merchant portal, clinic portal, administration platform and veterinarian experience. The website helps visitors understand pet care services, try the sample app and explore partnerships.',
        'Prototyped how to split a single basket into multiple deliveries, exploring alternatives with ChatGPT and directing Codex to build and test the flow. The published sample uses fictional data and processes no real payments or bookings.',
        'Oversee technical planning, quality assurance, deployment and releases across Next.js, TypeScript, Supabase and Vercel, plus React Native and Expo for Pendoya. Review changes in GitHub, test services and prioritise fixes.',
      ],
    },
    ...experience.map(job => ({
      ...job,
      place: job.slug === 'reelcruit' ? job.arrangement : 'Lagos, Nigeria · ' + job.arrangement,
      points: responsibilities[job.id],
    })),
  ],
  freelance: [
    ['Casha Business', 'Business banking app with payroll and inventory, sole designer through engineering handoff, 2026'],
    ['QShelter', 'Mortgage platform, web design co-lead, 2023'],
    ['NaijaFXRates', 'FX rates redesign, 2023. In reported feedback, 75% of traders said the alerts helped them make better-informed decisions.'],
    ['Zygomed', 'E-commerce store and mobile app, sole designer, 2023'],
  ],
  skills: [
    ['Design', 'Product and UX/UI design, design systems, wireframing and prototyping, accessibility, UX writing, branding, developer handoff'],
    ['Leadership', 'Product thinking, roadmap input, mentoring and design reviews'],
    ['Tools', 'Figma, FigJam, Webflow, Notion, Miro, HTML/CSS, GitHub and AWS Amplify'],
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
