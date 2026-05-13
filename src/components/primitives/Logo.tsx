export interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  color?: string
  monochrome?: boolean
}

const SIZES = {
  sm: { h: 24, fs: 14, sw: 4 },
  md: { h: 32, fs: 18, sw: 5 },
  lg: { h: 40, fs: 22, sw: 6 },
}

export default function Logo({ size = 'md', color, monochrome }: LogoProps) {
  const s = SIZES[size]
  const c = color ?? (monochrome ? '#fff' : 'var(--color-primary-500)')
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={s.h} height={s.h} viewBox="0 0 40 40" style={{ flexShrink: 0 }}>
        <rect x="2" y="2" width="36" height="36" rx="8" fill={c} />
        <path
          d="M14 12 L14 28 M14 20 L26 12 M14 20 L26 28"
          stroke="#fff"
          strokeWidth={s.sw}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          fontSize: s.fs,
          fontWeight: 600,
          color: monochrome ? '#fff' : 'var(--text-primary)',
          letterSpacing: '.05em',
        }}
      >
        开泰银行
      </span>
    </div>
  )
}
