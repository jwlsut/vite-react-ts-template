import type { CSSProperties, ReactNode } from 'react'

export interface RadioProps {
  checked?: boolean
  onChange?: (v: boolean) => void
  children: ReactNode
  style?: CSSProperties
}

export default function Radio({ checked, onChange, children, style }: RadioProps) {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
        fontSize: 14,
        ...style,
      }}
      onClick={() => onChange?.(true)}
    >
      <span className={`kt-radio ${checked ? 'on' : ''}`} />
      <span>{children}</span>
    </label>
  )
}
