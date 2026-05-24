export const projectTypeLabels = {
  saas: 'SaaS / platform',
  landing: 'Landing page',
  audit: 'Performance / a11y audit',
  crm: 'CRM integration',
} as const

export type ProjectType = keyof typeof projectTypeLabels

export interface ContactFormPayload {
  name: string
  email: string
  company?: string
  message: string
  service: ProjectType
}

export function getServiceLabel(service: string): string {
  if (service in projectTypeLabels) {
    return projectTypeLabels[service as ProjectType]
  }

  return service
}

export function parseContactPayload(body: unknown): ContactFormPayload | null {
  if (!body || typeof body !== 'object') {
    return null
  }

  const data = body as Record<string, unknown>
  const name = typeof data.name === 'string' ? data.name.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const message = typeof data.message === 'string' ? data.message.trim() : ''
  const company =
    typeof data.company === 'string' ? data.company.trim() : undefined
  const serviceRaw =
    typeof data.service === 'string'
      ? data.service
      : typeof data.type === 'string'
        ? data.type
        : ''

  if (!name || !email || !message || !(serviceRaw in projectTypeLabels)) {
    return null
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return null
  }

  return {
    name,
    email,
    company: company || undefined,
    message,
    service: serviceRaw as ProjectType,
  }
}
