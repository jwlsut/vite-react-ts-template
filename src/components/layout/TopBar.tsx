import { Link } from 'react-router-dom'
import Icon from '../primitives/Icon'
import Logo from '../primitives/Logo'

export type TopBarKey = 'home' | 'apply' | 'my' | 'help'

export interface TopBarProps {
  active?: TopBarKey
  user?: string
  mono?: boolean
}

const NAV: { id: TopBarKey; label: string; to: string }[] = [
  { id: 'home', label: '首页', to: '/my/overview' },
  { id: 'apply', label: '贷款申请', to: '/apply/products' },
  { id: 'my', label: '我的贷款', to: '/my/overview' },
  { id: 'help', label: '帮助中心', to: '/my/overview' },
]

export default function TopBar({ active = 'apply', user = '张先生', mono }: TopBarProps) {
  return (
    <header
      style={{
        height: 64,
        background: mono ? 'var(--color-primary-500)' : 'var(--bg-surface)',
        borderBottom: mono ? 'none' : '1px solid var(--divider)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 32px',
        color: mono ? '#fff' : 'inherit',
        flexShrink: 0,
      }}
    >
      <Logo monochrome={mono} />
      <nav style={{ display: 'flex', gap: 4, marginLeft: 48 }}>
        {NAV.map((n) => {
          const isActive = active === n.id
          const color = isActive
            ? mono
              ? '#fff'
              : 'var(--color-primary-600)'
            : mono
              ? 'rgba(255,255,255,.85)'
              : 'var(--text-secondary)'
          const bg = isActive ? (mono ? 'rgba(255,255,255,.12)' : 'var(--color-primary-50)') : 'transparent'
          return (
            <Link
              key={n.id}
              to={n.to}
              style={{
                padding: '8px 16px',
                borderRadius: 6,
                fontSize: 14,
                fontWeight: 500,
                cursor: 'pointer',
                textDecoration: 'none',
                color,
                background: bg,
              }}
            >
              {n.label}
            </Link>
          )
        })}
      </nav>
      <div style={{ flex: 1 }} />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          color: mono ? '#fff' : 'var(--text-secondary)',
        }}
      >
        <Icon name="bell" size={18} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            className="kt-avatar"
            style={{
              background: mono ? 'rgba(255,255,255,.2)' : 'var(--color-primary-100)',
              color: mono ? '#fff' : 'var(--color-primary-700)',
            }}
          >
            张
          </div>
          <span
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: mono ? '#fff' : 'var(--text-primary)',
            }}
          >
            {user}
          </span>
          <Icon name="chevronD" size={12} />
        </div>
      </div>
    </header>
  )
}
