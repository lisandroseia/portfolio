import type { ContactFormPayload } from '@/lib/contact'
import { getServiceLabel } from '@/lib/contact'

import { createMailTransporter } from './transporter'
import { ownerNotificationEmail, visitorAutoReplyEmail } from './templates'

function normalizeEnvValue(value: string) {
  const trimmed = value.trim()

  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }

  return trimmed
}

export async function sendContactEmails(data: ContactFormPayload) {
  const from = process.env.GMAIL_USER
    ? normalizeEnvValue(process.env.GMAIL_USER)
    : undefined

  if (!from) {
    throw new Error('Missing environment variable: GMAIL_USER')
  }

  const transporter = await createMailTransporter()
  const serviceLabel = getServiceLabel(data.service)
  const ownerEmail = ownerNotificationEmail({
    name: data.name,
    email: data.email,
    company: data.company,
    message: data.message,
    serviceLabel,
  })
  const visitorEmail = visitorAutoReplyEmail({
    name: data.name,
    email: data.email,
    message: data.message,
    serviceLabel,
  })

  await transporter.sendMail({
    from,
    to: from,
    replyTo: data.email,
    subject: ownerEmail.subject,
    html: ownerEmail.html,
  })

  await transporter.sendMail({
    from,
    to: data.email,
    subject: visitorEmail.subject,
    html: visitorEmail.html,
  })
}
