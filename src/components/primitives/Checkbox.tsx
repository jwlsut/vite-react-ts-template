import type { CSSProperties, MouseEvent, ReactNode } from 'react'

export interface CheckboxProps {
  checked?: boolean
  onChange?: (v: boolean) => void
  children: ReactNode
  style?: CSSProperties
}

export default function Checkbox({ checked, onChange, children, style }: CheckboxProps) {
  const handle = (e: MouseEvent) => {
    e.preventDefault()
    onChange?.(!checked)
  }
  return (
    <label className={`kt-check ${checked ? 'kt-check-on' : ''}`} style={style} onClick={handle}>
      <span className="kt-check-box" />
      <span>{children}</span>
    </label>
  )
}
