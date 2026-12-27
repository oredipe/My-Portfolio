const figure = (name, alt, caption) => ({ image: [name, alt, caption] })
const passage = (heading, text, style) => ({ heading, text, style })

const reelcruit = {
  name: 'Reelcruit',
  category: 'Recruitment & AI   /   Quebec, Canada',
  title: 'What makes a match',
  emphasis: 'worth pursuing?',
  intro: 'I designed the experiences that connected tech candidates, hiring teams and the people running Reelcruit’s recruitment marketplace.',
  cover: 'Reelcruit job matches on a desktop monitor',
  chapters: [
    {
      id: 'marketplace', label: 'The marketplace', title: 'One match, three perspectives',
      intro: 'A candidate wanted to know whether a role fit their goals. A hiring team needed a credible shortlist. Behind both decisions, Reelcruit’s staff needed to see where a profile was missing information.',
      blocks: [
        { rows: [
          ['My role', 'Product Designer · Contract · Quebec, Canada'],
          ['Period', 'November 2022 – May 2024'],
          ['Scope', 'As the sole product designer, I owned design from the first user flows to engineering handoff across the public website, candidate experience, employer portal and two administrative consoles.'],
          ['Team', 'I worked directly with the Product Manager/Design Director, developers and CEO. Together we decided what information candidates and employers needed to judge a match.'],
        ] },
        passage('The design challenge', 'Reelcruit used AI to suggest matches. My work focused on the information people supplied and what they could see when deciding whether to act on a recommendation.', 'story-note'),
      ],
    },
    {
      id: 'entry', label: 'Entry points', title: 'A different invitation for each audience',
      intro: 'I separated the website’s opening message by intent. Candidates could explore IT opportunities. Employers could see how Reelcruit supported hiring before they started creating an account.',
      blocks: [
        figure('audiences', 'Candidate and employer website introductions', 'Two versions of the public homepage. The employer copy describes the product’s positioning, not a measured fairness result.'),
        passage('Carry the choice into sign-up', 'The first question asks whether someone wants to work or hire. That choice directs the next steps, so a candidate never has to work through an employer setup form.'),
        figure('join', 'Choice between finding work and hiring', 'The sign-up decision separates the two account types before profile setup.'),
      ],
    },
    {
      id: 'profiles', label: 'Candidate profiles', title: 'Ask for enough information, in stages',
      intro: 'Stakeholder reviews flagged the original onboarding as too long. I divided it into guided steps covering skills, goals and work preferences, then brought profile progress onto the candidate dashboard.',
      blocks: [
        figure('home', 'Candidate dashboard with profile progress and pending matches', 'A progress summary shows what is complete and what still needs attention alongside the matches.'),
        { pair: [
          ['Permanent roles', 'I prioritised career goals and preferences for people looking for a longer-term role.'],
          ['Contract work', 'Contractors also needed to describe availability, rates and company details. I gave them a separate dashboard variant.'],
        ] },
        figure('contract-profile', 'Contract profile with company and payment options', 'The contract profile includes company and payment details, with an option to change employment type.'),
      ],
    },
    {
      id: 'hiring', label: 'Matching & hiring', title: 'A score needs context',
      intro: 'A high match score means little if a role requires a commute the candidate cannot make. I placed location, pay and skills beside the score so people could weigh the recommendation themselves.',
      blocks: [
        figure('matches', 'Candidate job list with match scores, salary and work arrangements', 'Candidate view. Each row puts the role and its conditions next to the score.'),
        passage('Narrow the list from either side', 'After stakeholder review, I added candidate filters for remote work, salary and skills. Recruiters could sort by skill match or recency, depending on which candidates they needed to review first.'),
        { rows: [
          ['Employer setup', 'I designed onboarding, job management and analytics for hiring teams.'],
          ['Hiring decisions', 'The employer portal brought matches, interviews, offers and documents into the same workspace.'],
        ] },
      ],
    },
    {
      id: 'operations', label: 'Behind the match', title: 'Who can step in when a profile stalls?',
      intro: 'An incomplete profile could leave a recruiter with too little information to assess a match. I designed a way for staff to inspect what was missing and contact the candidate.',
      blocks: [
        figure('admin', 'Internal candidate list and the corresponding candidate profile', 'The internal console supports search and sorting across permanent and contract candidates. A profile opens a route to chat.'),
        { pair: [
          ['Reelcruit admin', 'Internal staff managed employers, candidates, jobs, recruiters and administrators.'],
          ['Reelcruiter admin', 'Recruiters working on Reelcruit’s behalf had a separate console for managing candidates and clients.'],
        ] },
        figure('professional', 'Administrative view of a candidate’s professional information', 'The professional record brings skills, experience, work culture and language ability together for review.'),
      ],
    },
    {
      id: 'results', label: 'Outcomes & reflection', title: 'What changed after the redesign',
      intro: 'The project reported changes in two different activities. Recruiters spent less time finding qualified candidates, while users spent longer exploring suggestions and profiles.',
      blocks: [
        { stats: [
          ['25%', 'less time for recruiters to find qualified candidates.'],
          ['30%', 'more time spent with job suggestions and profiles compared with the previous experience.'],
        ] },
        passage('Company-wide result', 'Reelcruit’s revenue grew by approximately 20% during my contract. I contributed to the wider product effort. The figures do not isolate the revenue effect of any individual UX change.', 'story-note'),
        passage('What I would test next', 'Stakeholder feedback helped me shorten onboarding. Next, I’d watch candidates complete a profile and ask which details they expect to change their recommendations. More time on a page alone cannot tell me whether the matches were useful.', 'story-close'),
      ],
    },
  ],
}

const iwello = {
  name: 'iWello',
  category: 'Digital health   /   Lagos, Nigeria',
  title: 'Making the first step into care',
  emphasis: 'feel possible.',
  intro: 'I designed a way for people on low incomes to find a doctor, arrange a consultation and understand what ongoing care would cost.',
  cover: 'iWello patient dashboard on a laptop alongside the original mobile welcome screen',
  chapters: [
    {
      id: 'access', label: 'Access to care', title: 'The journey starts before the appointment',
      intro: 'For someone weighing a long trip against an uncertain bill, finding a doctor is only part of the problem. The design also needed to explain what care was available and how to get started.',
      blocks: [
        { rows: [
          ['My role', 'Product Designer · Part-time · Lagos, Nigeria'],
          ['Period', 'November 2021 – March 2024'],
          ['My work', 'I designed the website, mobile app and web dashboards for patients, doctors and pharmacists in Figma.'],
          ['Team', 'Chidinma, product manager. Tayo Akosile, frontend. Ben, backend. Ismail, founder.'],
        ] },
        passage('Designing for a first visit', 'I used short instructions and concrete labels for people who might be opening a health app for the first time. Some of the copy used Nigerian Pidgin to explain unfamiliar terms.', 'story-note'),
      ],
    },
    {
      id: 'consultation', label: 'Finding a doctor', title: 'From a first visit to a conversation',
      intro: 'The 2021 mobile experience introduced one idea at a time. A patient could see which doctors were available, start a call and find medicine from a nearby pharmacy.',
      blocks: [
        figure('app-2021', 'Mobile welcome, doctor availability, voice call and medicine catalogue', 'The original mobile screens show the journey from onboarding to a consultation and a pharmacy search.'),
        passage('Making the appointment easier to keep', 'Missed appointments left doctors waiting and patients without their planned consultation. I redesigned booking around automated scheduling and reminders.'),
        figure('web-2021', 'Original patient web dashboard with a doctor directory and wallet', 'The web experience brought the doctor directory to a larger screen. The wallet and medicine authenticity check also shipped in this version.'),
      ],
    },
    {
      id: 'roles', label: 'Care dashboards', title: 'The same consultation looks different on each side',
      intro: 'Patients needed to find help. Doctors needed to review consultations and patient records. Pharmacists needed to see orders and stock. I kept the menu structure familiar while changing the information each person saw first.',
      blocks: [
        figure('roles-2021', 'Mobile menus for a patient, a doctor and a pharmacist', 'One navigation pattern, three priorities. The leading figures show wallet balance, patients seen and items sold.'),
        passage('A clearer list for doctors', 'On the doctor dashboard, I paired each patient’s triage label with colour. The labels let a clinician read the category directly without having to remember what a colour means.'),
        figure('doctor-today', 'Doctor dashboard with named triage categories next to patients', 'The doctor view places the triage category beside the patient record.'),
      ],
    },
    {
      id: 'subscription', label: 'Ongoing care', title: 'From a single consultation to a monthly plan',
      intro: 'The subscription design introduced plans from ₦2,000 a month. I designed the site before my part-time role ended. The team launched it later, when it had the resources to build it.',
      blocks: [
        figure('hero-then-now', 'Early consultation homepage and later health subscription homepage', 'The first homepage led with the cost of speaking to a doctor. The later version introduced ongoing cover and rewards.'),
        { pair: [
          ['More than one way in', 'I designed for online sign-up and assisted enrolment through WhatsApp or a community outreach. People could ask for help along the way.'],
          ['Explain the wait', 'I broke the surgery-cover journey into steps, including a 90-day wait before a request. The design also warned readers about promises of instant cover.'],
        ] },
        passage('What comes after sign-up?', 'I brought recent results and appointments together on the patient dashboard. The subscription experience also connected weekly blood pressure and blood sugar logs to rewards such as airtime.'),
        figure('patient-today', 'Patient dashboard with recent results, consultation history, eligibility and calendar', 'Results, appointments and grant eligibility share one view, giving members a place to return between visits.'),
      ],
    },
    {
      id: 'outcomes', label: 'Outcomes & reflection', title: 'Returning to the booking problem',
      intro: 'The clearest evidence from the 2021 launch concerns booking and attendance. These measures belong to the telemedicine experience, before the later subscription offer.',
      blocks: [
        { stats: [
          ['+40', 'appointment bookings per week after the 2021 launch.'],
          ['10%', 'fewer missed appointments with the automated booking tool.'],
        ] },
        passage('What I’d look for at an outreach', 'I’d watch someone sign up at a community event and ask them to explain the monthly cost and when cover begins. The moments when they turn to a helper would show me which parts still need clearer language.', 'story-close'),
      ],
    },
  ],
}

export const stories = { reelcruit, iwello }
