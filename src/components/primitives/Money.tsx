export type MoneySize = 'sm' | 'md' | 'lg' | 'xl'

export interface MoneyProps {
  value: number | string
  size?: MoneySize
  currency?: string
  color?: string
}

const SIZES: Record<MoneySize, number> = { sm: 16, md: 22, lg: 32, xl: 44 }

export default function Money({ value, size = 'md', currency = '¥', color }: MoneyProps) {
  const fs = SIZES[size]
  const str =
    typeof value === 'number'
      ? value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : value
  const [intP, decP] = String(str).split('.')
  return (
    <span
      className="kt-num"
      style={{ fontSize: fs, fontWeight: 600, color: color ?? 'inherit', lineHeight: 1.1 }}
    >
      <span style={{ fontSize: fs * 0.55, marginRight: 2 }}>{currency}</span>
      {intP}
      {decP && <span style={{ fontSize: fs * 0.6 }}>.{decP}</span>}
    </span>
  )
}
