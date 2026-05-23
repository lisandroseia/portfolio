import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Border } from '@/components/Border'
import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { TagList, TagListItem } from '@/components/TagList'
import { TechStack } from '@/components/TechStack'
import { formatDate } from '@/lib/formatDate'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'
import { RootLayout } from '@/components/RootLayout'

function CaseStudies({
  caseStudies,
}: {
  caseStudies: Array<MDXEntry<CaseStudy>>
}) {
  return (
    <Container className="mt-40">
      <FadeIn>
        <h2 className="font-display text-2xl font-semibold text-neutral-950">
          Case studies
        </h2>
      </FadeIn>
      <div className="mt-10 space-y-20 sm:space-y-24 lg:space-y-32">
        {caseStudies.map((caseStudy) => (
          <FadeIn key={caseStudy.client}>
            <article>
              <Border className="grid grid-cols-3 gap-x-8 gap-y-8 pt-16">
                <div className="col-span-full sm:flex sm:items-center sm:justify-between sm:gap-x-8 lg:col-span-1 lg:block">
                  <div className="sm:flex sm:items-center sm:gap-x-6 lg:block">
                    <Image
                      src={caseStudy.logo}
                      alt=""
                      className="h-16 w-auto max-w-[180px] flex-none object-contain"
                      unoptimized
                    />
                    <h3 className="mt-6 text-sm font-semibold text-neutral-950 sm:mt-0 lg:mt-8">
                      {caseStudy.client}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600">
                      {caseStudy.role}
                    </p>
                  </div>
                  <div className="mt-1 flex gap-x-4 sm:mt-0 lg:block">
                    <p className="text-sm tracking-tight text-neutral-950 after:ml-4 after:font-semibold after:text-neutral-300 after:content-['/'] lg:mt-2 lg:after:hidden">
                      {caseStudy.service}
                    </p>
                    <p className="text-sm text-neutral-950 lg:mt-2">
                      <time dateTime={caseStudy.date}>
                        {formatDate(caseStudy.date)}
                      </time>
                    </p>
                    {caseStudy.employer && (
                      <p className="mt-2 text-sm text-neutral-600 lg:mt-3">
                        via{' '}
                        {caseStudy.employerUrl ? (
                          <Link
                            href={caseStudy.employerUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-neutral-950 hover:text-neutral-600"
                          >
                            {caseStudy.employer}
                          </Link>
                        ) : (
                          caseStudy.employer
                        )}
                      </p>
                    )}
                  </div>
                </div>
                <div className="col-span-full lg:col-span-2 lg:max-w-2xl">
                  <p className="font-display text-4xl font-medium text-neutral-950">
                    <Link href={caseStudy.href}>{caseStudy.title}</Link>
                  </p>
                  <div className="mt-6 space-y-6 text-base text-neutral-600">
                    {caseStudy.summary.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <TagList className="mt-8">
                    {caseStudy.stack.map((item) => (
                      <TagListItem key={item}>{item}</TagListItem>
                    ))}
                  </TagList>
                  <div className="mt-8 flex gap-4">
                    <Button
                      href={caseStudy.href}
                      aria-label={`Read case study: ${caseStudy.client}`}
                    >
                      Read case study
                    </Button>
                    {caseStudy.url && (
                      <Button
                        href={caseStudy.url}
                        invert
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit site
                      </Button>
                    )}
                  </div>
                </div>
              </Border>
            </article>
          </FadeIn>
        ))}
      </div>
    </Container>
  )
}

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Case studies across enterprise SaaS, real-time fleet management, and front-end delivery.',
}

export default async function Work() {
  let caseStudies = await loadCaseStudies()

  return (
    <RootLayout>
      <PageIntro
        eyebrow="Work"
        title="Projects where architecture, speed, and polish all mattered."
      >
        <p>
          From AI-powered SaaS dashboards to real-time fleet tracking and
          pixel-perfect client delivery — here is a closer look at recent work.
        </p>
      </PageIntro>

      <CaseStudies caseStudies={caseStudies} />

      <TechStack />

      <ContactSection />
    </RootLayout>
  )
}
