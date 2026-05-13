import type { CSSProperties, ReactNode } from 'react'

export type BtnKind = 'primary' | 'secondary' | 'ghost' | 'link' | 'danger'
export type BtnSize = 'sm' | 'md' | 'lg'

export interface BtnProps {
  kind?: BtnKind
  size?: BtnSize
  block?: boolean
  disabled?: boolean
  children: ReactNode
  onClick?: () => void
  style?: CSSProperties
  type?: 'button' | 'submit' | 'reset'
}

export default function Btn({
  kind = 'primary',
  size = 'md',
  block,
  disabled,
  children,
  onClick,
  style,
  type = 'button',
}: BtnProps) {
  const sizeCls = size === 'sm' ? 'kt-btn-sm' : size === 'lg' ? 'kt-btn-lg' : ''
  const cls = ['kt-btn', `kt-btn-${kind}`, sizeCls, block ? 'kt-btn-block' : ''].filter(Boolean).join(' ')
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cls} style={style}>
      {children}
    </button>
  )
}
