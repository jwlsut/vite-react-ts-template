import type { CSSProperties, ReactNode } from 'react'

export interface TextInputProps {
  value?: string | number
  onChange?: (v: string) => void
  placeholder?: string
  prefix?: ReactNode
  suffix?: ReactNode
  type?: 'text' | 'password' | 'number' | 'email' | 'tel'
  readOnly?: boolean
  style?: CSSProperties
}

export default function TextInput({
  value,
  onChange,
  placeholder,
  prefix,
  suffix,
  type = 'text',
  readOnly,
  style,
}: TextInputProps) {
  return (
    <div className="kt-input-affix" style={style}>
      {prefix && <span style={{ color: 'var(--text-tertiary)' }}>{prefix}</span>}
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
      />
      {suffix && <span className="kt-suffix">{suffix}</span>}
    </div>
  )
}
