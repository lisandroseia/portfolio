import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Logo } from '@/components/Logo'
import { socialMediaProfiles } from '@/components/SocialMedia'
import { site } from '@/lib/site'

const navigation = [
  {
    title: 'Work',
    links: [
      { title: 'Murmuratto', href: '/work/murmuratto' },
      { title: 'DAWG Motors', href: '/work/dawg-motors' },
      { title: 'Outreach', href: '/work/outreach' },
      { title: 'Johnnie-O', href: '/work/johnnie-o' },
      { title: 'Personify Health', href: '/work/personify-health' },
      { title: 'Ergeon', href: '/work/ergeon' },
      {
        title: (
          <>
            See all <span aria-hidden="true">&rarr;</span>
          </>
        ),
        href: '/work',
      },
    ],
  },
  {
    title: 'Site',
    links: [
      { title: 'About', href: '/about' },
      { title: 'Process', href: '/process' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Connect',
    links: socialMediaProfiles,
  },
]

function Navigation() {
  return (
    <nav>
      <ul role="list" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        {navigation.map((section, sectionIndex) => (
          <li key={sectionIndex}>
            <div className="font-display text-sm font-semibold tracking-wider text-neutral-950">
              {section.title}
            </div>
            <ul role="list" className="mt-4 text-sm text-neutral-700">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex} className="mt-4">
                  <Link
                    href={link.href}
                    className="transition hover:text-neutral-950"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function AvailabilityCard() {
  return (
    <div className="max-w-sm">
      <h2 className="font-display text-sm font-semibold tracking-wider text-neutral-950">
        Available for freelance
      </h2>
      <p className="mt-4 text-sm text-neutral-700">
        SaaS builds, landing pages, performance audits, and CRM integrations.
        Based remote, working with teams worldwide.
      </p>
      <Link
        href="/contact"
        className="mt-6 inline-flex text-sm font-semibold text-neutral-950 transition hover:text-neutral-600"
      >
        Start a project <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  )
}

export function Footer() {
  return (
    <Container as="footer" className="mt-24 w-full sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          <Navigation />
          <div className="flex lg:justify-end">
            <AvailabilityCard />
          </div>
        </div>
        <div className="mt-24 mb-20 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-neutral-950/10 pt-12">
          <Link href="/" aria-label="Home">
            <Logo className="h-8" fillOnHover />
          </Link>
          <p className="text-sm text-neutral-700">
            © {site.name} {new Date().getFullYear()}
          </p>
        </div>
      </FadeIn>
    </Container>
  )
}
