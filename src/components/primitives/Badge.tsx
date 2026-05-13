import type { ReactNode } from 'react'

export type BadgeKind = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

export interface BadgeProps {
  kind?: BadgeKind
  dot?: boolean
  children: ReactNode
}

export default function Badge({ kind = 'neutral', dot, children }: BadgeProps) {
  const cls = ['kt-badge', `kt-badge-${kind}`, dot ? 'kt-badge-dot' : ''].filter(Boolean).join(' ')
  return <span className={cls}>{children}</span>
}
