import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'

const REASONS = [
  '当前征信报告中未结清账户数量较多',
  '近 3 个月有多次硬查询记录',
  '申请收入与缴税记录差异较大',
]

export default function RejectedScreen() {
  const nav = useNavigate()
  return (
    <FlowLayout step={2}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Card style={{ width: 560, padding: 40, textAlign: 'center' }}>
          <div
            style={{
              width: 80,
              height: 80,
              margin: '0 auto',
              borderRadius: 40,
              background: 'var(--color-danger-bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="close" size={36} color="var(--color-danger)" stroke={2.5} />
          </div>
          <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600 }}>很抱歉，本次审核未通过</div>
          <div style={{ marginTop: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
            您可以在{' '}
            <span className="kt-num" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              30 天
            </span>{' '}
            后再次申请
          </div>
          <div
            style={{
              marginTop: 28,
              padding: 20,
              background: 'var(--color-danger-bg)',
              borderRadius: 8,
              textAlign: 'left',
              fontSize: 13,
              lineHeight: 1.8,
            }}
          >
            <div style={{ fontWeight: 600, color: '#B23838', marginBottom: 6 }}>主要原因</div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)' }}>
              {REASONS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: 'var(--text-tertiary)' }}>
            具体原因请咨询客户经理，热线 <span className="kt-num">400-880-9999</span>
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Btn kind="secondary" onClick={() => nav('/login')}>
              返回首页
            </Btn>
            <Btn kind="primary">联系客服</Btn>
          </div>
        </Card>
      </div>
    </FlowLayout>
  )
}
