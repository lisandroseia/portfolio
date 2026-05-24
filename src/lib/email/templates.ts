import { site } from '@/lib/site'

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function splitName(name: string) {
  const parts = name.trim().split(/\s+/)

  return {
    firstName: parts[0] ?? name,
    lastName: parts.slice(1).join(' '),
  }
}

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? site.url
}

function formatMultiline(value: string) {
  return escapeHtml(value).replaceAll('\n', '<br/>')
}

function summaryRow(label: string, value: string, alignTop = false) {
  return `
    <tr>
      <td style="color:#888;padding:4px 0;${alignTop ? 'vertical-align:top' : ''}">${escapeHtml(label)}</td>
      <td style="text-align:right;font-weight:500;${alignTop ? 'vertical-align:top' : ''}">${formatMultiline(value)}</td>
    </tr>
  `
}

function emailShell({
  badge,
  badgeColor,
  badgeBackground,
  content,
  footer,
}: {
  badge: string
  badgeColor: string
  badgeBackground: string
  content: string
  footer: string
}) {
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#111">
      <div style="padding:32px 28px 0">
        <span style="font-size:11px;font-weight:500;padding:3px 10px;border-radius:6px;background:${badgeBackground};color:${badgeColor}">
          ${escapeHtml(badge)}
        </span>
      </div>
      <div style="padding:20px 28px 32px">
        ${content}
      </div>
      <div style="padding:14px 20px;font-size:11px;color:#aaa;text-align:center;border-top:1px solid #eee">
        ${footer}
      </div>
    </div>
  `
}

export function ownerNotificationEmail(data: {
  name: string
  email: string
  company?: string
  message: string
  serviceLabel: string
}) {
  const { firstName, lastName } = splitName(data.name)
  const fullName = lastName ? `${firstName} ${lastName}` : firstName
  const siteUrl = getSiteUrl()

  const rows = [
    summaryRow('Name', fullName),
    summaryRow('Email', data.email),
    summaryRow('Project type', data.serviceLabel),
    ...(data.company ? [summaryRow('Company', data.company)] : []),
    summaryRow('Message', data.message, true),
  ].join('')

  return {
    subject: `New lead: ${data.name} — ${data.serviceLabel}`,
    html: emailShell({
      badge: 'New lead',
      badgeColor: '#185FA5',
      badgeBackground: '#EBF3FD',
      content: `
        <h1 style="font-size:22px;font-weight:500;margin:0 0 16px">
          New inquiry from ${escapeHtml(fullName)}
        </h1>
        <p style="font-size:15px;line-height:1.7;color:#555;margin:0 0 24px">
          Someone submitted the contact form on your portfolio. Here are the details:
        </p>
        <div style="background:#f7f7f5;border-radius:8px;padding:16px 18px;margin:0 0 24px">
          <table style="width:100%;font-size:13px;border-collapse:collapse">
            ${rows}
          </table>
        </div>
        <a href="mailto:${escapeHtml(data.email)}"
           style="display:inline-block;background:#111;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none">
          Reply to ${escapeHtml(firstName)} →
        </a>
      `,
      footer: `
        Portfolio contact form · ${escapeHtml(siteUrl.replace(/^https?:\/\//, ''))}<br>
        © ${new Date().getFullYear()} ${escapeHtml(site.name)}
      `,
    }),
  }
}

export function visitorAutoReplyEmail(data: {
  name: string
  email: string
  message: string
  serviceLabel: string
}) {
  const { firstName, lastName } = splitName(data.name)
  const fullName = lastName ? `${firstName} ${lastName}` : firstName
  const siteUrl = getSiteUrl()

  const rows = [
    summaryRow('Name', fullName),
    summaryRow('Email', data.email),
    summaryRow('Project type', data.serviceLabel),
    summaryRow('Message', data.message, true),
  ].join('')

  return {
    subject: `Thanks for reaching out, ${firstName}`,
    html: emailShell({
      badge: 'New message received',
      badgeColor: '#185FA5',
      badgeBackground: '#EBF3FD',
      content: `
        <h1 style="font-size:22px;font-weight:500;margin:0 0 16px">
          Hey ${escapeHtml(firstName)},
        </h1>
        <p style="font-size:15px;line-height:1.7;color:#555;margin:0 0 14px">
          Thank you for getting in touch — I've received your message and I'm excited to learn more about what you're working on.
        </p>
        <p style="font-size:15px;line-height:1.7;color:#555;margin:0 0 24px">
          I typically respond within <strong style="color:#111">1–2 business days</strong>. In the meantime, if you'd like to skip the back-and-forth, feel free to book a call directly:
        </p>
        <a href="${site.calendarUrl}"
           style="display:inline-block;background:#111;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none">
          Book a meeting →
        </a>
        <hr style="border:none;border-top:1px solid #eee;margin:28px 0">
        <p style="font-size:13px;color:#888;margin:0 0 10px">Here's a summary of what you sent:</p>
        <div style="background:#f7f7f5;border-radius:8px;padding:16px 18px;margin:0 0 24px">
          <table style="width:100%;font-size:13px;border-collapse:collapse">
            ${rows}
          </table>
        </div>
        <p style="font-size:15px;line-height:1.7;color:#555;margin:0 0 14px">Looking forward to connecting!</p>
        <p style="font-size:15px;color:#555;margin:0">
          Cheers,<br>
          <strong style="color:#111">${escapeHtml(site.name)}</strong><br>
          <span style="font-size:13px">${escapeHtml(siteUrl.replace(/^https?:\/\//, ''))}</span>
        </p>
      `,
      footer: `
        You're receiving this because you submitted the contact form at ${escapeHtml(siteUrl.replace(/^https?:\/\//, ''))}.<br>
        © ${new Date().getFullYear()} ${escapeHtml(site.name)}
      `,
    }),
  }
}
