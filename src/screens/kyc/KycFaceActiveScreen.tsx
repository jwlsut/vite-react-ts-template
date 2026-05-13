import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../../components/primitives/Logo'

export default function KycFaceActiveScreen() {
  const nav = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => nav('/kyc/done'), 3200)
    return () => clearTimeout(t)
  }, [nav])

  return (
    <div className="kt-root kt-screen" style={{ background: '#1a1f2c' }}>
      <div
        style={{
          padding: '24px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Logo monochrome />
        <div style={{ color: 'rgba(255,255,255,.7)', fontSize: 13 }}>验证中 · 请勿退出</div>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ position: 'relative', width: 320, height: 320, margin: '0 auto' }}>
            <svg width="320" height="320" style={{ position: 'absolute', inset: 0 }}>
              <circle cx="160" cy="160" r="148" fill="none" stroke="rgba(43,182,115,.2)" strokeWidth="3" />
              <circle
                cx="160"
                cy="160"
                r="148"
                fill="none"
                stroke="var(--color-primary-500)"
                strokeWidth="3"
                strokeDasharray="200 730"
                strokeLinecap="round"
                style={{ animation: 'kt-rot 2.4s linear infinite', transformOrigin: 'center' }}
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 28,
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#3D4554',
                filter: 'blur(8px)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 28,
                borderRadius: '50%',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <svg width="200" height="220" viewBox="0 0 120 140" style={{ opacity: 0.35 }}>
                <circle cx="60" cy="50" r="28" fill="#fff" />
                <path d="M20 140 C20 105, 35 90, 60 90 S100 105, 100 140 Z" fill="#fff" />
              </svg>
            </div>
          </div>
          <div style={{ marginTop: 32, color: '#fff', fontSize: 20, fontWeight: 500 }}>请缓慢眨眼</div>
          <div style={{ marginTop: 8, color: 'rgba(255,255,255,.5)', fontSize: 14 }}>正在识别面部特征...</div>
          <style>{`@keyframes kt-rot { from { transform: rotate(0); } to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    </div>
  )
}
