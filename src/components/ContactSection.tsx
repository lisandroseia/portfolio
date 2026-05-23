import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { site } from '@/lib/site'

export function ContactSection() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn className="-mx-6 rounded-4xl bg-neutral-950 px-6 py-20 sm:mx-0 sm:py-32 md:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium text-balance text-white sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-base text-neutral-300">
              Tell me what you are building — SaaS, landing page, audit, or CRM
              integration. I will get back to you within one business day.
            </p>
            <div className="mt-6 flex">
              <Button href="/contact" invert>
                Get in touch
              </Button>
            </div>
            <div className="mt-10 border-t border-white/10 pt-10">
              <h3 className="font-display text-base font-semibold text-white">
                Direct contact
              </h3>
              <Link
                href={`mailto:${site.email}`}
                className="mt-4 inline-block text-neutral-300 transition hover:text-white"
              >
                {site.email}
              </Link>
              <Link
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-neutral-300 transition hover:text-white"
              >
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}
