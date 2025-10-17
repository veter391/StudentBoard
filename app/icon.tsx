import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 32,
  height: 32,
}

export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: 'absolute',
            width: '70%',
            height: '70%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
            borderRadius: '50%',
            top: '5%',
            left: '15%',
          }}
        />

        {/* Icon content */}
        <div
          style={{
            fontSize: 18,
            fontWeight: 900,
            color: 'white',
            display: 'flex',
            letterSpacing: '-1px',
            textShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }}
        >
          SB
        </div>

        {/* Accent dot */}
        <div
          style={{
            position: 'absolute',
            width: '5px',
            height: '5px',
            background: '#fbbf24',
            borderRadius: '50%',
            bottom: '6px',
            right: '6px',
            boxShadow: '0 0 4px rgba(251, 191, 36, 0.6)',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
