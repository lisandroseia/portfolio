import CaseStudyLayout from '@/app/work/wrapper'
import { caseStudy } from './content'

export const metadata = {
  title: `${caseStudy.client} Case Study`,
  description: caseStudy.description,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <CaseStudyLayout caseStudy={caseStudy}>{children}</CaseStudyLayout>
}
