import { type Metadata } from 'next'
import Link from 'next/link'

import { Border } from '@/components/Border'
import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { SocialMedia } from '@/components/SocialMedia'
import { site } from '@/lib/site'
import { RootLayout } from '@/components/RootLayout'

function ContactDetails() {
  return (
    <FadeIn>
      <h2 className="font-display text-base font-semibold text-neutral-950">
        Availability
      </h2>
      <p className="mt-6 text-base text-neutral-600">
        I work remotely with teams across time zones. For new freelance projects,
        the fastest way to reach me is this form — I usually reply within one
        business day.
      </p>
      <p className="mt-4 text-base text-neutral-600">
        Prefer to book directly?{' '}
        <Link
          href={site.calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
        >
          Schedule a call
        </Link>
      </p>

      <Border className="mt-16 pt-16">
        <h2 className="font-display text-base font-semibold text-neutral-950">
          Email
        </h2>
        <dl className="mt-6 grid grid-cols-1 gap-8 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-neutral-950">Work inquiries</dt>
            <dd>
              <Link
                href={`mailto:${site.email}`}
                className="text-neutral-600 hover:text-neutral-950"
              >
                {site.email}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-neutral-950">GitHub</dt>
            <dd>
              <Link
                href={site.github}
                className="text-neutral-600 hover:text-neutral-950"
              >
                github.com/lisandroseia
              </Link>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-neutral-950">LinkedIn</dt>
            <dd>
              <Link
                href={site.linkedin}
                className="text-neutral-600 hover:text-neutral-950"
              >
                linkedin.com/in/lisandroseia
              </Link>
            </dd>
          </div>
        </dl>
      </Border>

      <Border className="mt-16 pt-16">
        <h2 className="font-display text-base font-semibold text-neutral-950">
          Connect
        </h2>
        <SocialMedia className="mt-6" />
      </Border>
    </FadeIn>
  )
}

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch about SaaS builds, audits, landing pages, or CRM integrations.',
}

export default function Contact() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Contact" title="Tell me what you're building.">
        <p>
          Whether it is a new platform, a performance pass on an existing site, or
          a CRM hookup for your lead flow — send a short brief and we can figure
          out fit.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid grid-cols-1 gap-x-8 gap-y-24 lg:grid-cols-2">
          <ContactForm />
          <ContactDetails />
        </div>
      </Container>
    </RootLayout>
  )
}
