import { NextResponse } from 'next/server'

import { parseContactPayload } from '@/lib/contact'
import { sendContactEmails } from '@/lib/email/send-contact-emails'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const payload = parseContactPayload(body)

    if (!payload) {
      return NextResponse.json(
        { error: 'Missing or invalid fields' },
        { status: 400 },
      )
    }

    await sendContactEmails(payload)

    // Attio: uncomment when ATTIO_API_KEY is ready
    // await createAttioLead(payload)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('POST /api/contact failed:', error)

    const cause =
      error instanceof Error && 'cause' in error && error.cause instanceof Error
        ? error.cause.message
        : error instanceof Error
          ? error.message
          : ''

    const message =
      cause.includes('invalid_grant') ||
      cause.includes('Missing environment variable')
        ? 'Email service is not configured correctly. Check Gmail OAuth credentials.'
        : 'Internal server error'

    return NextResponse.json({ error: message }, { status: 500 })
  }
}
