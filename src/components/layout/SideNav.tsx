import { Link } from 'react-router-dom'
import Icon from '../primitives/Icon'
import type { IconName } from '../primitives/Icon'

export type SideNavKey =
  | 'overview'
  | 'loans'
  | 'apply'
  | 'plan'
  | 'history'
  | 'contract'
  | 'cards'
  | 'profile'

export interface SideNavProps {
  active?: SideNavKey
}

const ITEMS: { id: SideNavKey; label: string; icon: IconName; to: string }[] = [
  { id: 'overview', label: '概览', icon: 'home', to: '/my/overview' },
  { id: 'loans', label: '我的贷款', icon: 'coin', to: '/my/settle' },
  { id: 'apply', label: '申请记录', icon: 'list', to: '/my/overview' },
  { id: 'plan', label: '还款计划', icon: 'calendar', to: '/my/plan' },
  { id: 'history', label: '还款记录', icon: 'history', to: '/my/history' },
  { id: 'contract', label: '合同管理', icon: 'doc', to: '/my/overview' },
  { id: 'cards', label: '银行卡', icon: 'card', to: '/my/overview' },
  { id: 'profile', label: '个人资料', icon: 'user', to: '/my/overview' },
]

export default function SideNav({ active = 'loans' }: SideNavProps) {
  return (
    <aside
      style={{
        width: 220,
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--divider)',
        padding: '24px 12px',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: 'var(--text-tertiary)',
          padding: '0 12px 8px',
          textTransform: 'uppercase',
          letterSpacing: '.08em',
        }}
      >
        个人中心
      </div>
      {ITEMS.map((it) => {
        const isActive = active === it.id
        return (
          <Link
            key={it.id}
            to={it.to}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 6,
              marginBottom: 2,
              fontSize: 14,
              fontWeight: isActive ? 600 : 500,
              color: isActive ? 'var(--color-primary-600)' : 'var(--text-secondary)',
              background: isActive ? 'var(--color-primary-50)' : 'transparent',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            <Icon name={it.icon} size={16} />
            {it.label}
          </Link>
        )
      })}
    </aside>
  )
}
