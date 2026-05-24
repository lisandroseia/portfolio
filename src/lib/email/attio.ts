import type { ContactFormPayload } from '@/lib/contact'
import { getServiceLabel } from '@/lib/contact'

/**
 * Attio CRM integration — ready to enable when ATTIO_API_KEY is configured.
 * Call from the contact API route once your Attio workspace is set up.
 */
export async function createAttioLead(data: ContactFormPayload) {
  const apiKey = process.env.ATTIO_API_KEY

  if (!apiKey) {
    throw new Error('ATTIO_API_KEY is not configured')
  }

  const serviceLabel = getServiceLabel(data.service)
  const [firstName, ...rest] = data.name.split(' ')
  const lastName = rest.join(' ')

  const contactRes = await fetch(
    'https://api.attio.com/v2/objects/people/records',
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          values: {
            name: [{ first_name: firstName, last_name: lastName }],
            email_addresses: [{ email_address: data.email }],
          },
        },
      }),
    },
  )

  if (!contactRes.ok) {
    throw new Error(`Attio contact sync failed: ${contactRes.status}`)
  }

  const contact = await contactRes.json()
  const contactId = contact.data?.id?.record_id as string | undefined

  if (!contactId) {
    return
  }

  const noteRes = await fetch('https://api.attio.com/v2/notes', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      data: {
        parent_object: 'people',
        parent_record_id: contactId,
        title: `New lead — ${serviceLabel}`,
        content: [
          `Service: ${serviceLabel}`,
          data.company ? `Company: ${data.company}` : null,
          '',
          'Message:',
          data.message,
        ]
          .filter(Boolean)
          .join('\n'),
      },
    }),
  })

  if (!noteRes.ok) {
    throw new Error(`Attio note creation failed: ${noteRes.status}`)
  }
}
