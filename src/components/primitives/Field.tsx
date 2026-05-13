import type { CSSProperties, ReactNode } from 'react'

export interface FieldProps {
  label?: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
  style?: CSSProperties
}

export default function Field({ label, required, hint, error, children, style }: FieldProps) {
  return (
    <div className="kt-field" style={style}>
      {label && <label className={`kt-label ${required ? 'kt-label-req' : ''}`}>{label}</label>}
      {children}
      {hint && !error && <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{hint}</span>}
      {error && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{error}</span>}
    </div>
  )
}
