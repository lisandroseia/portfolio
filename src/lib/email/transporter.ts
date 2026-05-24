import nodemailer from 'nodemailer'
import { google } from 'googleapis'

const OAuth2 = google.auth.OAuth2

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

function getRequiredEnv(name: string): string {
  const value = process.env[name]

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`)
  }

  return normalizeEnvValue(value)
}

export async function createMailTransporter() {
  const user = getRequiredEnv('GMAIL_USER')
  const appPassword = process.env.GMAIL_APP_PASSWORD
    ? normalizeEnvValue(process.env.GMAIL_APP_PASSWORD)
    : undefined

  if (appPassword) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user,
        pass: appPassword,
      },
    })
  }

  const oauth2Client = new OAuth2(
    getRequiredEnv('GMAIL_CLIENT_ID'),
    getRequiredEnv('GMAIL_CLIENT_SECRET'),
    'https://developers.google.com/oauthplayground',
  )

  oauth2Client.setCredentials({
    refresh_token: getRequiredEnv('GMAIL_REFRESH_TOKEN'),
  })

  const accessToken = await oauth2Client.getAccessToken()

  if (!accessToken.token) {
    throw new Error('Failed to obtain Gmail access token')
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      type: 'OAuth2',
      user,
      clientId: getRequiredEnv('GMAIL_CLIENT_ID'),
      clientSecret: getRequiredEnv('GMAIL_CLIENT_SECRET'),
      refreshToken: getRequiredEnv('GMAIL_REFRESH_TOKEN'),
      accessToken: accessToken.token,
    },
  })
}
