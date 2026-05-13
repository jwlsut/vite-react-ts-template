import type { CSSProperties } from 'react'
import Icon from './Icon'

export interface SelectProps {
  value?: string
  placeholder?: string
  onClick?: () => void
  style?: CSSProperties
}

export default function Select({ value, placeholder, onClick, style }: SelectProps) {
  return (
    <div className="kt-input-affix" style={{ cursor: 'pointer', ...style }} onClick={onClick}>
      <span style={{ flex: 1, color: value ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>
        {value ?? placeholder}
      </span>
      <Icon name="chevronD" size={14} color="var(--text-tertiary)" />
    </div>
  )
}
