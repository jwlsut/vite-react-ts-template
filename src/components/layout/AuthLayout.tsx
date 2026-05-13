import type { ReactNode } from 'react'
import Logo from '../primitives/Logo'

export interface AuthLayoutProps {
  children: ReactNode
  topRight?: ReactNode
  showFooter?: boolean
}

export default function AuthLayout({ children, topRight, showFooter = true }: AuthLayoutProps) {
  return (
    <div
      className="kt-root kt-screen"
      style={{
        background: 'linear-gradient(135deg,#1F9E61 0%,#2BB673 60%,#57CC96 100%)',
      }}
    >
      <div
        style={{
          padding: '24px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Logo monochrome size="md" />
        {topRight ?? (
          <div style={{ color: '#fff', opacity: 0.85, fontSize: 13 }}>
            客服热线{' '}
            <span className="kt-num" style={{ fontWeight: 600 }}>
              400-880-9999
            </span>
          </div>
        )}
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 40,
        }}
      >
        {children}
      </div>
      {showFooter && (
        <div
          style={{
            textAlign: 'center',
            color: 'rgba(255,255,255,.7)',
            fontSize: 12,
            padding: '0 0 24px',
          }}
        >
          © 2026 开泰银行股份有限公司 · 沪 ICP 备 00000000 号
        </div>
      )}
    </div>
  )
}
