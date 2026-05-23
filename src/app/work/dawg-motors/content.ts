import logo from '@/images/clients/dawg-motors/logomark-dark.png'
import imageHero from '@/images/clients/dawg-motors/hero.jpg'

export const caseStudy = {
  client: 'DAWG Motors',
  title: 'Real-time fleet platform and EV product launch',
  description:
    'Micromobility fleet management with live vehicle tracking, in-app chat, and a product launch site for IoT-backed asset optimization.',
  summary: [
    'Delivered a fleet management platform in five months with WebSockets, Mapbox live tracking, and group and direct messaging.',
    'Optimized in-app chat for sub-millisecond response times across individual and group conversations.',
    'Solo-built the product launch site from Figma to production in under one month.',
  ],
  logo,
  image: {
    src: imageHero,
    alt: 'DAWG Motors EV fleet and telematics platform',
  },
  date: '2022-09',
  service: 'Full-stack platform',
  role: 'Front-end Engineer',
  url: 'https://journey.dawgmotors.com/',
  stack: [
    'React',
    'TypeScript',
    'WebSockets',
    'Mapbox',
    'Real-time systems',
    'IoT / Telematics',
  ],
}
