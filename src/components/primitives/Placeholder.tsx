import type { CSSProperties } from 'react'

export interface PlaceholderProps {
  w?: number | string
  h?: number | string
  label?: string
  style?: CSSProperties
}

export default function Placeholder({ w = '100%', h = 80, label, style }: PlaceholderProps) {
  return (
    <div className="kt-placeholder" style={{ width: w, height: h, ...style }}>
      {label}
    </div>
  )
}
