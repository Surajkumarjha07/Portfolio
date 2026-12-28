import { ImageResponse } from 'next/og'
import { profile } from './data/content'

// the preview card shown when the link is shared on LinkedIn, X, Slack or WhatsApp
export const alt = `${profile.name}, ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, background: '#07090b', color: '#e8eef2' }}>
        <svg width="200" height="70" viewBox="0 0 400 140">
          <path d="M200 6 L397 108 L383 121 L268 93 L233 122 L200 105 L167 122 L132 93 L17 121 L3 108 Z" fill="#7cf7c4" />
        </svg>
        <div style={{ display: 'flex', fontSize: 92, marginTop: 40 }}>{profile.name}</div>
        <div style={{ display: 'flex', fontSize: 38, marginTop: 16, color: '#7cf7c4' }}>{profile.role}</div>
        <div style={{ display: 'flex', fontSize: 30, marginTop: 44, color: '#aebac5' }}>Java · Spring Boot · Node.js · AWS · Creator of Seokdo</div>
      </div>
    ),
    size,
  )
}
