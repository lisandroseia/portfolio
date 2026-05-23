import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes on engineering, SaaS, and front-end craft — powered by Sanity CMS soon.',
}

export default function Blog() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Blog" title="Writing is on the way.">
        <p>
          I am wiring this section to Sanity CMS next. For now, the case studies
          and about page cover most of what I would write about — shipping SaaS,
          real-time systems, and front-end craft without the fluff.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <div className="max-w-2xl rounded-3xl bg-neutral-50 p-8 ring-1 ring-neutral-950/5">
            <p className="text-base text-neutral-600">
              Sanity integration is planned as the next step for this portfolio.
              Articles on architecture decisions, AI integration patterns, and
              performance work will land here.
            </p>
          </div>
        </FadeIn>
      </Container>

      <ContactSection />
    </RootLayout>
  )
}
