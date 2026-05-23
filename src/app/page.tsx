import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { ServiceIcon } from '@/components/ServiceIcons'
import { StylizedImage } from '@/components/StylizedImage'
import { TagList, TagListItem } from '@/components/TagList'
import { TechStack } from '@/components/TechStack'
import { Testimonial } from '@/components/Testimonial'
import imageLaptop from '@/images/laptop.jpg'
import { type CaseStudy, type MDXEntry, loadCaseStudies } from '@/lib/mdx'
import { services, site } from '@/lib/site'
import { RootLayout } from '@/components/RootLayout'

function CaseStudies({
  caseStudies,
}: {
  caseStudies: Array<MDXEntry<CaseStudy>>
}) {
  return (
    <>
      <SectionIntro
        title="Selected work across SaaS, real-time systems, and front-end delivery"
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          Recent projects where I owned architecture, implementation, or
          end-to-end delivery — from enterprise platforms to fleet management
          and client-facing front-end work.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <FadeIn key={caseStudy.href} className="flex">
              <article className="relative flex w-full flex-col rounded-3xl p-6 ring-1 ring-neutral-950/5 transition hover:bg-neutral-50 sm:p-8">
                <h3>
                  <Link href={caseStudy.href}>
                    <span className="absolute inset-0 rounded-3xl" />
                    <Image
                      src={caseStudy.logo}
                      alt={caseStudy.client}
                      className="h-16 w-auto max-w-[180px] object-contain"
                      unoptimized
                    />
                  </Link>
                </h3>
                <p className="mt-6 flex gap-x-2 text-sm text-neutral-950">
                  <time
                    dateTime={caseStudy.date.split('-')[0]}
                    className="font-semibold"
                  >
                    {caseStudy.date.split('-')[0]}
                  </time>
                  <span className="text-neutral-300" aria-hidden="true">
                    /
                  </span>
                  <span>Case study</span>
                </p>
                <p className="mt-6 font-display text-2xl font-semibold text-neutral-950">
                  {caseStudy.title}
                </p>
                <p className="mt-4 text-base text-neutral-600">
                  {caseStudy.description}
                </p>
                <TagList className="mt-4">
                  {caseStudy.stack.slice(0, 4).map((item) => (
                    <TagListItem key={item} className="text-sm">
                      {item}
                    </TagListItem>
                  ))}
                </TagList>
              </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </>
  )
}

function Services() {
  return (
    <>
      <SectionIntro
        eyebrow="Services"
        title="Full-stack engineering for products that need to ship and scale."
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          I work with founders and teams who need someone who can own the stack
          — from UI polish to auth, APIs, AI integrations, and deployment.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-135 flex-none lg:w-180">
              <StylizedImage
                src={imageLaptop}
                alt="Laptop showing a web application interface"
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-132 lg:pl-4">
            {services.map((service) => (
              <ListItem
                key={service.title}
                title={service.title}
                icon={<ServiceIcon name={service.icon} className="h-6 w-6" />}
              >
                {service.description}
              </ListItem>
            ))}
          </List>
        </div>
      </Container>
    </>
  )
}

export const metadata: Metadata = {
  description: site.description,
}

export default async function Home() {
  let caseStudies = await loadCaseStudies()

  return (
    <RootLayout>
      <Container className="mt-24 sm:mt-32 md:mt-56">
        <FadeIn className="max-w-3xl">
          <p className="font-display text-sm font-semibold tracking-wider text-neutral-600 uppercase">
            Available for freelance work
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-balance text-neutral-950 sm:text-7xl">
            Full-stack engineer for SaaS, AI workflows, and real-time systems.
          </h1>
          <p className="mt-6 text-xl text-neutral-600">
            I build enterprise-grade platforms with TypeScript, React, and
            cloud infrastructure — integrating LLMs, vector search, and SSO
            without sacrificing code quality or system design.
          </p>
        </FadeIn>
      </Container>

      <TechStack />

      <CaseStudies caseStudies={caseStudies} />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        author={{
          name: site.name,
          role: 'Full-Stack Software Engineer',
        }}
      >
        I use AI as a development accelerator — not a shortcut around engineering
        fundamentals. The goal is always software that holds up in production:
        typed, tested, observable, and built for the team that maintains it.
      </Testimonial>

      <Services />

      <ContactSection />
    </RootLayout>
  )
}
