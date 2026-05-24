#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { google } from 'googleapis'

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing ${filePath}`)
  }

  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#') || !line.includes('=')) {
      continue
    }

    const index = line.indexOf('=')
    const key = line.slice(0, index)
    let value = line.slice(index + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    process.env[key] = value
  }
}

loadEnv(path.join(process.cwd(), '.env'))

const user = process.env.GMAIL_USER
const appPassword = process.env.GMAIL_APP_PASSWORD

if (appPassword && user) {
  console.log('GMAIL_APP_PASSWORD is set — SMTP auth will be used instead of OAuth2.')
  process.exit(0)
}

const clientId = process.env.GMAIL_CLIENT_ID
const clientSecret = process.env.GMAIL_CLIENT_SECRET
const refreshToken = process.env.GMAIL_REFRESH_TOKEN

if (!clientId || !clientSecret || !refreshToken || !user) {
  console.error('Missing one or more Gmail OAuth env vars.')
  process.exit(1)
}

const oauth2Client = new google.auth.OAuth2(
  clientId,
  clientSecret,
  'https://developers.google.com/oauthplayground',
)

oauth2Client.setCredentials({ refresh_token: refreshToken })

try {
  const token = await oauth2Client.getAccessToken()

  if (!token.token) {
    throw new Error('No access token returned')
  }

  console.log('Gmail OAuth2 OK — access token received.')
} catch (error) {
  console.error('Gmail OAuth2 FAILED.')
  console.error(
    'Most common cause: refresh token was generated with different OAuth credentials.',
  )
  console.error(
    'Regenerate it at https://developers.google.com/oauthplayground with "Use your own OAuth credentials" enabled.',
  )
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
