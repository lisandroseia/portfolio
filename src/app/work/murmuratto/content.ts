import logo from '@/images/clients/murmuratto/logomark-dark.png'
import imageHero from '@/images/clients/murmuratto/hero.png'

export const caseStudy = {
  client: 'Murmuratto',
  title: 'AI platform for regulated manufacturing leaders',
  description:
    'Enterprise SaaS that captures frontline insights, drives compliance, and surfaces decision-ready intelligence for engineering leaders in life sciences and advanced manufacturing.',
  summary: [
    'Built executive dashboards with ECharts for financial, time, and waste savings metrics across multi-tenant environments.',
    'Shipped AI workflows: voice transcription, executive summaries, and semantic duplicate detection with Pinecone vector embeddings.',
    'Implemented Azure AD SSO, JWT multi-tenant access with CASL, and secure file pipelines with ClamAV and AWS S3.',
  ],
  logo,
  image: {
    src: imageHero,
    alt: 'Murmuratto AI platform for manufacturing leaders',
  },
  date: '2024-10',
  service: 'Full-stack SaaS',
  role: 'Full-stack Developer',
  url: 'https://murmuratto.com/',
  stack: [
    'Remix',
    'React',
    'TypeScript',
    'TanStack Query',
    'ECharts',
    'Parse Server',
    'MongoDB',
    'Redis',
    'Azure AD SSO',
    'CASL',
    'AWS Bedrock',
    'Pinecone',
    'FastAPI',
    'Docker',
    'Sentry',
  ],
}
