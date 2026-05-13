import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'

export default function ProcessingScreen() {
  const nav = useNavigate()
  return (
    <FlowLayout step={2}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Card style={{ width: 560, padding: 40, textAlign: 'center' }}>
          <div
            style={{
              width: 100,
              height: 100,
              margin: '0 auto',
              borderRadius: 50,
              background: 'var(--color-primary-50)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <svg width="100" height="100" style={{ position: 'absolute', inset: 0 }}>
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="var(--color-primary-200)"
                strokeWidth="3"
                strokeDasharray="40 240"
                strokeLinecap="round"
                style={{ animation: 'kt-rot 1.6s linear infinite', transformOrigin: 'center' }}
              />
            </svg>
            <Icon name="doc" size={36} color="var(--color-primary-600)" />
          </div>
          <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600 }}>申请已提交</div>
          <div style={{ marginTop: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
            正在审核您的贷款申请，预计{' '}
            <span style={{ color: 'var(--color-primary-700)', fontWeight: 600 }} className="kt-num">
              1-3
            </span>{' '}
            个工作日内出具结果
          </div>
          <div
            style={{
              marginTop: 28,
              padding: 20,
              background: 'var(--bg-subtle)',
              borderRadius: 8,
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  background: 'var(--color-primary-500)',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="check" size={12} stroke={3} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>资料已提交</div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">
                  2026.05.13 14:35
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  background: 'var(--color-primary-500)',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="check" size={12} stroke={3} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>系统初审通过</div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">
                  2026.05.13 14:36
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  background: 'var(--color-primary-500)',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'kt-pulse 1.6s ease-out infinite',
                }}
              >
                <Icon name="refresh" size={12} stroke={2.5} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-primary-700)' }}>
                  人工复核中
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>由专员核查您的资料</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: 0.5 }}>
              <span
                style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--color-neutral-200)' }}
              />
              <div style={{ flex: 1, fontSize: 13 }}>结果通知</div>
            </div>
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Btn kind="secondary" onClick={() => nav('/login')}>
              返回首页
            </Btn>
            <Btn kind="primary" onClick={() => nav('/apply/approved')}>
              查看申请进度
            </Btn>
          </div>
          <style>{`
            @keyframes kt-rot { from { transform: rotate(0); } to { transform: rotate(360deg); } }
            @keyframes kt-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(43,182,115,.4); } 50% { box-shadow: 0 0 0 8px rgba(43,182,115,0); } }
          `}</style>
        </Card>
      </div>
    </FlowLayout>
  )
}
