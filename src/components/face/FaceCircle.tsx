import Icon from '../primitives/Icon'

export type FaceCircleState = 'idle' | 'verifying' | 'success'

export interface FaceCircleProps {
  state: FaceCircleState
  ring?: boolean
}

export default function FaceCircle({ state, ring = true }: FaceCircleProps) {
  const ringColor =
    state === 'verifying'
      ? 'var(--color-primary-500)'
      : state === 'success'
        ? 'var(--color-primary-500)'
        : 'var(--border-strong)'
  return (
    <div style={{ position: 'relative', width: 200, height: 200, margin: '0 auto' }}>
      {ring && (
        <svg width="200" height="200" style={{ position: 'absolute', inset: 0 }}>
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke={ringColor}
            strokeWidth="4"
            strokeDasharray={state === 'verifying' ? '20 12' : '0'}
            style={{
              animation: state === 'verifying' ? 'kt-spin 2s linear infinite' : 'none',
              transformOrigin: 'center',
            }}
          />
        </svg>
      )}
      <div
        style={{
          position: 'absolute',
          inset: 16,
          borderRadius: '50%',
          overflow: 'hidden',
          background: 'linear-gradient(160deg,#E9F8F1,#C7EEDC)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        <svg width="120" height="140" viewBox="0 0 120 140" style={{ marginBottom: -10 }}>
          <circle cx="60" cy="50" r="28" fill="var(--color-primary-600)" opacity=".55" />
          <path
            d="M20 140 C20 105, 35 90, 60 90 S100 105, 100 140 Z"
            fill="var(--color-primary-600)"
            opacity=".55"
          />
          <path d="M52 100 L60 105 L68 100 L66 110 L54 110 Z" fill="var(--color-primary-700)" />
        </svg>
      </div>
      {state === 'success' && (
        <div
          style={{
            position: 'absolute',
            right: -4,
            bottom: -4,
            width: 48,
            height: 48,
            borderRadius: 24,
            background: 'var(--color-primary-500)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <Icon name="check" size={24} color="#fff" stroke={3} />
        </div>
      )}
      <style>{`@keyframes kt-spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
