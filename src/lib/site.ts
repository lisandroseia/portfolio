export const site = {
  name: 'Lisandro Seia',
  title: 'Full-Stack Software Engineer',
  email: 'lisandroseia11@gmail.com',
  github: 'https://github.com/lisandroseia',
  linkedin: 'https://www.linkedin.com/in/lisandroseia/',
  calendarUrl: 'https://calendar.app.google/x9iykbfvEvvb9afm8',
  url: 'https://lisandro-seia.vercel.app',
  description:
    'Full-stack engineer building enterprise SaaS, AI-powered workflows, and real-time systems with TypeScript, React, and cloud infrastructure.',
} as const

export const techStack = [
  'React',
  'Remix',
  'TypeScript',
  'Node.js',
  'Tailwind CSS',
  'MongoDB',
  'Redis',
  'AWS',
  'Docker',
  'FastAPI',
  'Pinecone',
  'Sanity',
] as const

export const services = [
  {
    title: 'Single Page Applications',
    description:
      'Modern, fast SPAs with React or Remix — from lean MVPs to enterprise platforms with SSR, data fetching, and polished UX.',
    icon: 'spa' as const,
  },
  {
    title: 'SaaS Development',
    description:
      'Multi-tenant architectures, executive dashboards, SSO, role-based access control, and real-time data systems built to scale.',
    icon: 'saas' as const,
  },
  {
    title: 'SEO, Accessibility & Performance',
    description:
      'Audits and fixes for existing sites: Core Web Vitals, WCAG compliance, Lighthouse scores, semantic HTML, and modern web standards.',
    icon: 'performance' as const,
  },
  {
    title: 'Landing Pages',
    description:
      'High-converting, pixel-perfect pages from Figma — shipped fast, with strong performance scores and clean handoff.',
    icon: 'landing' as const,
  },
  {
    title: 'CRM Integrations',
    description:
      'Connect HubSpot, Attio, and other CRMs to your site — automated lead capture, pipeline updates, and email flows.',
    icon: 'crm' as const,
  },
] as const
