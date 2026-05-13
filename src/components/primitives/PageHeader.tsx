import type { ReactNode } from 'react'

export interface PageHeaderProps {
  crumb?: string[]
  title: string
  extra?: ReactNode
}

export default function PageHeader({ crumb, title, extra }: PageHeaderProps) {
  return (
    <div style={{ padding: '24px 32px 16px', background: 'transparent' }}>
      {crumb && (
        <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 6 }}>
          {crumb.join(' / ')}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>{title}</h1>
        {extra}
      </div>
    </div>
  )
}
