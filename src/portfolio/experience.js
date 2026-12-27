// The HTML résumé and About page share this history. The downloadable CV is separately versioned.
export const reelcruitContribution = 'Owned end-to-end product design as the sole Product Designer, collaborating directly with the Product Manager/Design Director, developers and CEO to deliver candidate, employer and administrative experiences for an AI-powered recruitment platform.'
export const seniorPeriod = 'January 1, 2026 – December 31, 2026'
export const founderPeriod = 'September 2026 – Present'
export const seniorEnded = Date.now() >= Date.parse('2027-01-01T00:00:00+01:00')

export const experience = [
  {
    id: 'senior', company: 'OneHealthNG', role: 'Senior Product Designer', arrangement: 'Remote, full-time',
    dates: [seniorPeriod], slug: 'onehealthng',
    story: seniorEnded
      ? 'I led design across the pharmacy, mobile app and PillFinda dashboards. I set standards for the shared system, reviewed a junior designer’s work and shaped priorities with product and engineering.'
      : 'I lead design across the pharmacy, mobile app and PillFinda dashboards. I set standards for the shared system, review a junior designer’s work and shape priorities with product and engineering.',
  },
  {
    id: 'contract', company: 'OneHealthNG', role: 'Product Designer', arrangement: 'Remote, contract',
    dates: ['April 2024 – December 2025'],
    story: 'I designed pharmacy and refill journeys, worked on OneWellness and built Webflow sites for the team and its partners.',
  },
  {
    id: 'commerce', company: 'C-Bit Industries', role: 'Product Designer', arrangement: 'Remote, full-time',
    dates: ['February 2022 – November 2023', 'January 2025 – May 2026'],
    story: 'I led interface design for a merchant commerce platform and worked with engineering and marketing to keep new features consistent.',
  },
  {
    id: 'reelcruit', company: 'Reelcruit', role: 'Product Designer', arrangement: 'Remote, contract · Montréal, Canada',
    dates: ['November 2022 – May 2024'], slug: 'reelcruit',
    story: 'As the sole product designer, I owned the experience from candidate search to admin tools. I worked directly with the Product Manager/Design Director, developers and CEO to shape product decisions and carry designs through handoff.',
  },
  {
    id: 'iwello', company: 'iWello', role: 'Product Designer', arrangement: 'Part-time',
    dates: ['November 2021 – March 2024'], slug: 'iwello',
    story: 'I designed booking and reminders for a telemedicine service, then worked on a subscription model for ongoing care. I returned as a consultant in 2025.',
  },
]
