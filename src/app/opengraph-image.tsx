import { ImageResponse } from 'next/og'

import { site } from '@/lib/site'

export const alt = `${site.name} — ${site.title}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#0a0a0a',
          color: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 18,
              backgroundColor: '#171717',
              border: '2px solid #fafafa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '-0.12em',
            }}
          >
            LS
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ fontSize: 52, fontWeight: 600, letterSpacing: '-0.02em' }}>
              {site.name}
            </div>
            <div style={{ fontSize: 24, color: '#a3a3a3' }}>{site.title}</div>
          </div>
        </div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 500,
            lineHeight: 1.35,
            maxWidth: 920,
            color: '#e5e5e5',
          }}
        >
          Full-stack engineer for SaaS, AI workflows, and real-time systems.
        </div>

        <div style={{ fontSize: 22, color: '#737373' }}>
          {site.url.replace(/^https?:\/\//, '')}
        </div>
      </div>
    ),
    { ...size },
  )
}
