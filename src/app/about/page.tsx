import { type Metadata } from 'next'
import Link from 'next/link'

import { Border } from '@/components/Border'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { PageIntro } from '@/components/PageIntro'
import { PageLinks } from '@/components/PageLinks'
import { SectionIntro } from '@/components/SectionIntro'
import { StatList, StatListItem } from '@/components/StatList'
import { loadCaseStudies } from '@/lib/mdx'
import { site } from '@/lib/site'
import { RootLayout } from '@/components/RootLayout'

const experience = [
  {
    company: 'Murmuratto',
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    summary:
      'Enterprise SaaS for regulated manufacturing — Remix, AI workflows, Azure AD SSO, ECharts dashboards, Pinecone, and AWS.',
    href: '/work/murmuratto',
  },
  {
    company: 'Metajive',
    role: 'Front-end Engineer, Contractor',
    period: 'Jan 2024 – Aug 2024',
    externalUrl: 'https://www.metajive.com/',
    summary:
      'Contract front-end delivery for an enterprise digital agency — Shopify Hydrogen, WordPress + React, and pixel-perfect marketing UI for SaaS and consumer brands. Shipped from Figma to production under tight timelines alongside Metajive’s design and strategy teams.',
    caseStudies: [
      { name: 'Outreach', href: '/work/outreach' },
      { name: 'Johnnie-O', href: '/work/johnnie-o' },
      { name: 'Personify Health', href: '/work/personify-health' },
    ],
  },
  {
    company: 'DAWG Motors',
    role: 'Front-end Engineer',
    period: 'Sep 2022 – Jan 2024',
    summary:
      'Fleet platform with WebSockets and Mapbox, plus a solo-built EV product launch site.',
    href: '/work/dawg-motors',
  },
  {
    company: 'Ergeon',
    role: 'Software Engineer Intern',
    period: 'Jun 2022',
    summary:
      'TypeScript, React, Jest, and Redux optimization on a national outdoor construction platform.',
    href: '/work/ergeon',
  },
] as const

function Experience() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <SectionIntro eyebrow="Experience" title="Where I've shipped real work." />
      <FadeInStagger className="mt-20 space-y-4">
        {experience.map((item) => (
          <FadeIn key={item.company}>
            <Border className="pt-16 sm:pt-20 first:pt-0 first:before:hidden first:after:hidden">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-neutral-950">
                    {'externalUrl' in item && item.externalUrl ? (
                      <Link
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
                      >
                        {item.company}
                      </Link>
                    ) : (
                      item.company
                    )}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-600">
                    {item.role}
                  </p>
                </div>
                <p className="text-sm text-neutral-500">{item.period}</p>
              </div>
              <p className="mt-6 text-base text-neutral-600">{item.summary}</p>
              {'caseStudies' in item && item.caseStudies ? (
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-neutral-950">
                  {item.caseStudies.map((project) => (
                    <li key={project.href}>
                      <Link
                        href={project.href}
                        className="transition hover:text-neutral-600"
                      >
                        {project.name} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                'href' in item &&
                item.href && (
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex text-sm font-semibold text-neutral-950 transition hover:text-neutral-600"
                  >
                    View case study <span aria-hidden="true">→</span>
                  </Link>
                )
              )}
            </Border>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Container>
  )
}

function HowIWork() {
  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-24 sm:mt-32 lg:mt-40 lg:py-32">
      <SectionIntro
        eyebrow="How I work"
        title="Strong fundamentals first. AI where it actually helps."
        invert
      >
        <p>
          I care about typed codebases, clear architecture, and software that
          teams can maintain after launch day.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <GridList>
          <GridListItem title="Ship with intent" invert>
            I scope work clearly, communicate early, and avoid building things
            that do not move the product forward.
          </GridListItem>
          <GridListItem title="Own the stack" invert>
            From UI to auth, APIs, caching, and deployment — I can take a feature
            from design input to production.
          </GridListItem>
          <GridListItem title="Use AI deliberately" invert>
            LLMs and agents are accelerators in my workflow, not replacements
            for system design, testing, or review.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'Full-stack engineer building enterprise SaaS, AI workflows, and real-time systems.',
}

export default async function About() {
  let caseStudies = (await loadCaseStudies()).slice(0, 3)

  return (
    <RootLayout>
      <PageIntro eyebrow="About" title="I build software that holds up in production.">
        <p>
          I&apos;m {site.name}, a full-stack software engineer focused on
          enterprise SaaS, AI-powered workflows, and complex business dashboards.
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>
            Most of my recent work sits at the intersection of React, TypeScript,
            and cloud infrastructure — integrating LLMs, vector search, SSO, and
            real-time data without treating any of it as magic. I have shipped
            executive dashboards, multi-tenant auth systems, fleet tracking
            platforms, and pixel-perfect client front ends.
          </p>
          <p>
            I work best with teams that value direct communication and clean
            engineering over buzzwords. If you need someone who can own a feature
            end to end — or help untangle an existing codebase — that is usually
            where I fit.
          </p>
          <p>
            I also work with CMS-backed sites — structured content and
            professional components so clients can update and reshape the site
            without needing constant developer hand-holding.
          </p>
        </div>
      </PageIntro>
      <Container className="mt-16">
        <StatList>
          <StatListItem value="5+" label="Years shipping production code" />
          <StatListItem value="SaaS" label="Enterprise platforms & dashboards" />
          <StatListItem value="AI" label="LLMs, vectors & voice workflows" />
        </StatList>
      </Container>

      <HowIWork />

      <Experience />

      <PageLinks
        className="mt-24 sm:mt-32 lg:mt-40"
        title="Selected case studies"
        intro="Deep dives into recent projects across SaaS, real-time systems, and front-end delivery."
        pages={caseStudies}
      />

      <ContactSection />
    </RootLayout>
  )
}
