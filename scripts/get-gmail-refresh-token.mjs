#!/usr/bin/env node
/**
 * Generate a Gmail refresh token using YOUR OAuth client credentials.
 *
 * Before running:
 * 1. Enable Gmail API in Google Cloud Console
 * 2. Create OAuth 2.0 Client ID (Web application)
 * 3. Add this redirect URI:
 *    http://localhost:53682/oauth2callback
 * 4. Set GMAIL_CLIENT_ID and GMAIL_CLIENT_SECRET in .env
 *
 * Run: npm run gmail:setup
 */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { google } from 'googleapis'

const PORT = 53682
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`
const SCOPES = ['https://mail.google.com/']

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

function upsertEnvValue(filePath, key, value) {
  const lines = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, 'utf8').split('\n')
    : []
  let found = false

  const next = lines.map((line) => {
    if (line.startsWith(`${key}=`)) {
      found = true
      return `${key}=${value}`
    }

    return line
  })

  if (!found) {
    next.push(`${key}=${value}`)
  }

  const output = next.join('\n').replace(/\n+$/, '') + '\n'
  fs.writeFileSync(filePath, output)
}

loadEnv(path.join(process.cwd(), '.env'))

const clientId = process.env.GMAIL_CLIENT_ID
const clientSecret = process.env.GMAIL_CLIENT_SECRET

if (!clientId || !clientSecret) {
  console.error('Set GMAIL_CLIENT_ID and GMAIL_CLIENT_SECRET in .env first.')
  process.exit(1)
}

const oauth2Client = new google.auth.OAuth2(
  clientId,
  clientSecret,
  REDIRECT_URI,
)

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  scope: SCOPES,
})

console.log('\nGmail OAuth setup\n')
console.log('1. In Google Cloud Console, add this redirect URI to your OAuth client:')
console.log(`   ${REDIRECT_URI}`)
console.log('\n2. Open this URL in your browser and sign in with the Gmail account that will send mail:\n')
console.log(authUrl)
console.log('\nWaiting for authorization...\n')

const server = http.createServer(async (req, res) => {
  if (!req.url?.startsWith('/oauth2callback')) {
    res.writeHead(404)
    res.end('Not found')
    return
  }

  const url = new URL(req.url, `http://localhost:${PORT}`)
  const code = url.searchParams.get('code')
  const error = url.searchParams.get('error')

  if (error) {
    res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(`<h1>Authorization failed</h1><p>${error}</p>`)
    console.error(`Authorization failed: ${error}`)
    server.close()
    process.exit(1)
    return
  }

  if (!code) {
    res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end('<h1>Missing authorization code</h1>')
    return
  }

  try {
    const { tokens } = await oauth2Client.getToken(code)

    if (!tokens.refresh_token) {
      throw new Error(
        'No refresh token returned. Revoke app access at https://myaccount.google.com/permissions and run this script again.',
      )
    }

    const envPath = path.join(process.cwd(), '.env')
    upsertEnvValue(envPath, 'GMAIL_REFRESH_TOKEN', tokens.refresh_token)

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(
      '<h1>Gmail connected</h1><p>Refresh token saved to .env. You can close this tab and return to the terminal.</p>',
    )

    console.log('Success — refresh token saved to .env')
    console.log('\nNext steps:')
    console.log('  npm run verify:gmail')
    console.log('  npm run dev')
  } catch (tokenError) {
    res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end('<h1>Token exchange failed</h1><p>Check the terminal for details.</p>')
    console.error('Token exchange failed:', tokenError)
    process.exitCode = 1
  } finally {
    server.close()
  }
})

server.listen(PORT, () => {
  console.log(`Local callback server listening on ${REDIRECT_URI}`)
})

server.on('error', (serverError) => {
  console.error('Could not start local server:', serverError.message)
  process.exit(1)
})
