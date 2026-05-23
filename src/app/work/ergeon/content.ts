import logo from '@/images/clients/ergeon/logomark-dark.png'
import imageHero from '@/images/laptop.jpg'

export const caseStudy = {
  client: 'Ergeon',
  title: 'Outdoor construction quoting at national scale',
  description:
    'Contributed to a production platform with 3D fence quoting, live video estimates, and thousands of verified customer reviews across the US.',
  summary: [
    'Onboarded to TypeScript and a large React codebase within two weeks, shipping pixel-perfect UI with animations.',
    'Wrote Jest unit tests that prevented 50+ bugs and improved suite execution speed by 3 seconds.',
    'Optimized Redux data fetching patterns, reducing API requests and cutting download time by 5%.',
  ],
  logo,
  image: {
    src: imageHero,
    alt: 'Ergeon outdoor construction quoting platform',
  },
  date: '2022-06',
  service: 'Product engineering',
  role: 'Software Engineer Intern',
  url: 'https://www.ergeon.com/',
  stack: ['React', 'TypeScript', 'Redux', 'Jest', '3D UI', 'Performance optimization'],
}
