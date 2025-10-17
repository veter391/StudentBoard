import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 180,
  height: 180,
}

export const contentType = 'image/png'

export default function AppleIcon() {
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
          borderRadius: '36px',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            top: '20px',
            left: '30px',
          }}
        />

        {/* Icon content with shadow */}
        <div
          style={{
            fontSize: 100,
            fontWeight: 900,
            color: 'white',
            display: 'flex',
            letterSpacing: '-4px',
            textShadow: '0 4px 12px rgba(0,0,0,0.3)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          SB
        </div>

        {/* Accent dot */}
        <div
          style={{
            position: 'absolute',
            width: '20px',
            height: '20px',
            background: '#fbbf24',
            borderRadius: '50%',
            bottom: '30px',
            right: '30px',
            boxShadow: '0 0 16px rgba(251, 191, 36, 0.8)',
            zIndex: 2,
          }}
        />

        {/* Subtle corner highlights */}
        <div
          style={{
            position: 'absolute',
            width: '40px',
            height: '40px',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '50%',
            top: '10px',
            right: '10px',
            filter: 'blur(8px)',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
