import type { CSSProperties, ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  pad?: boolean | 'lg'
  elevated?: boolean
  style?: CSSProperties
}

export default function Card({ children, pad = true, elevated, style }: CardProps) {
  const padCls = pad === 'lg' ? 'kt-card-pad-lg' : pad ? 'kt-card-pad' : ''
  const cls = ['kt-card', padCls, elevated ? 'kt-card-elevated' : ''].filter(Boolean).join(' ')
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  )
}
