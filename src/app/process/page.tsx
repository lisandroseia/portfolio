import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { GridPattern } from '@/components/GridPattern'
import { List, ListItem } from '@/components/List'
import { PageIntro } from '@/components/PageIntro'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { TagList, TagListItem } from '@/components/TagList'
import imageLaptop from '@/images/laptop.jpg'
import imageMeeting from '@/images/meeting.jpg'
import imageWhiteboard from '@/images/whiteboard.jpg'
import { RootLayout } from '@/components/RootLayout'

function Section({
  title,
  image,
  children,
}: {
  title: string
  image: React.ComponentPropsWithoutRef<typeof StylizedImage>
  children: React.ReactNode
}) {
  return (
    <Container className="group/section [counter-increment:section]">
      <div className="lg:flex lg:items-center lg:justify-end lg:gap-x-8 lg:group-even/section:justify-start xl:gap-x-20">
        <div className="flex justify-center">
          <FadeIn className="w-135 flex-none lg:w-180">
            <StylizedImage
              {...image}
              sizes="(min-width: 1024px) 41rem, 31rem"
              className="justify-center lg:justify-end lg:group-even/section:justify-start"
            />
          </FadeIn>
        </div>
        <div className="mt-12 lg:mt-0 lg:w-148 lg:flex-none lg:group-even/section:order-first">
          <FadeIn>
            <div
              className="font-display text-base font-semibold before:text-neutral-300 before:content-['/_'] after:text-neutral-950 after:content-[counter(section,decimal-leading-zero)]"
              aria-hidden="true"
            />
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl">
              {title}
            </h2>
            <div className="mt-6">{children}</div>
          </FadeIn>
        </div>
      </div>
    </Container>
  )
}

function Discover() {
  return (
    <Section title="Align" image={{ src: imageWhiteboard, alt: 'Planning session on a whiteboard' }}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>
          Every project starts with understanding the actual problem — not the
          feature wishlist. I map business goals, technical constraints, and
          existing systems before writing code.
        </p>
        <p>
          For SaaS work that means auth models, tenant boundaries, and data flow.
          For landing pages it means conversion goals and performance targets. For
          audits it means baseline metrics and the highest-impact fixes first.
        </p>
        <p>
          You get a clear scope, trade-offs spelled out, and a plan that matches
          how much you actually need built right now.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-neutral-950">
        Typical outputs
      </h3>
      <TagList className="mt-4">
        <TagListItem>Scope & architecture notes</TagListItem>
        <TagListItem>Technical recommendations</TagListItem>
        <TagListItem>Performance baseline</TagListItem>
        <TagListItem>Auth & data model review</TagListItem>
        <TagListItem>Delivery milestones</TagListItem>
      </TagList>
    </Section>
  )
}

function Build() {
  return (
    <Section title="Build" image={{ src: imageLaptop, shape: 1, alt: 'Developer working on a laptop' }}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>
          I work in focused iterations — shipping vertical slices instead of
          disappearing for weeks. TypeScript, tests where they matter, and CI/CD
          from early on, not as an afterthought.
        </p>
        <p>
          Front-end work stays close to the design. Backend work stays explicit
          about permissions, caching, and failure modes. AI features get the same
          scrutiny as any other integration: observability, cost, and fallbacks.
        </p>
        <p>
          You see progress regularly, with room to adjust priorities as we learn
          more from real usage or staging feedback.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-neutral-950">
        How I stay predictable
      </h3>
      <List className="mt-8">
        <ListItem title="Typed codebases">
          TypeScript end to end where it makes sense, with shared types between
          UI and API layers.
        </ListItem>
        <ListItem title="Observable systems">
          Sentry, structured logging, and staging environments before production
          cutovers.
        </ListItem>
        <ListItem title="Automated checks">
          Linting, builds, and targeted E2E coverage on critical user flows.
        </ListItem>
      </List>
    </Section>
  )
}

function Deliver() {
  return (
    <Section title="Ship" image={{ src: imageMeeting, shape: 2, alt: 'Team review meeting' }}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>
          Launch means documentation, handoff, and a production config that
          someone else can operate — not a zip file and good luck.
        </p>
        <p>
          I deploy through Docker and CI/CD pipelines, verify Core Web Vitals
          and accessibility on public-facing work, and leave README-level context
          for the next person touching the code.
        </p>
        <p>
          For freelance engagements I am happy to stay on for iteration after
          launch, or cleanly hand off if your team is taking over.
        </p>
      </div>

      <h3 className="mt-12 font-display text-base font-semibold text-neutral-950">
        Included at delivery
      </h3>
      <List className="mt-8">
        <ListItem title="Deployment">
          Production-ready configs, environment notes, and rollback awareness.
        </ListItem>
        <ListItem title="Handoff">
          Architecture overview, key decisions, and where to change what.
        </ListItem>
        <ListItem title="Quality bar">
          Performance, accessibility, and security checks on the work delivered.
        </ListItem>
      </List>
    </Section>
  )
}

function Values() {
  return (
    <div className="relative mt-24 pt-24 sm:mt-32 sm:pt-32 lg:mt-40 lg:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[884px] overflow-hidden rounded-t-4xl bg-linear-to-b from-neutral-50">
        <GridPattern
          className="absolute inset-0 h-full w-full mask-[linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-neutral-100 stroke-neutral-950/5"
          yOffset={-270}
        />
      </div>

      <SectionIntro eyebrow="Principles" title="What you can expect working with me">
        <p>
          Direct communication, honest scoping, and code you do not have to be
          afraid to open six months later.
        </p>
      </SectionIntro>

      <Container className="mt-24">
        <GridList>
          <GridListItem title="Clarity">
            I say what is in scope, what is not, and what I would do differently
            with more time or budget.
          </GridListItem>
          <GridListItem title="Craft">
            Strong typing, sensible abstractions, and UI details that match the
            design — not close enough.
          </GridListItem>
          <GridListItem title="Pragmatism">
            The right tool for the job, even when it is boring. Shipped beats
            clever.
          </GridListItem>
          <GridListItem title="Ownership">
            If I touch it, I care whether it works in production — not just in
            the demo.
          </GridListItem>
          <GridListItem title="Security-aware">
            Auth, permissions, and file handling treated as first-class concerns,
            especially in SaaS work.
          </GridListItem>
          <GridListItem title="Maintainability">
            Code structured so the next developer — including future you — can
            extend it without archaeology.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How I align on scope, build in iterations, and ship production-ready work.',
}

export default function Process() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Process" title="From brief to production without the black box.">
        <p>
          A straightforward workflow for freelance and contract work — scoped
          early, built in the open, shipped with documentation.
        </p>
      </PageIntro>

      <div className="mt-24 space-y-24 [counter-reset:section] sm:mt-32 sm:space-y-32 lg:mt-40 lg:space-y-40">
        <Discover />
        <Build />
        <Deliver />
      </div>

      <Values />

      <ContactSection />
    </RootLayout>
  )
}
