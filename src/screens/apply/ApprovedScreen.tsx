import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'
import Money from '../../components/primitives/Money'

export default function ApprovedScreen() {
  const nav = useNavigate()
  const meta: [string, string][] = [
    ['年利率', '4.50%'],
    ['可选期限', '12-36 期'],
    ['授信有效期', '12 个月'],
  ]
  const details: [string, string][] = [
    ['授信产品', '闪电贷'],
    ['授信编号', 'KT202605130001'],
    ['授信时间', '2026.05.13 15:20'],
    ['到期时间', '2027.05.13'],
    ['还款方式', '等额本息 / 等额本金'],
    ['提前还款', '免违约金'],
  ]
  return (
    <FlowLayout step={2}>
      <div style={{ flex: 1, padding: '32px 40px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 720 }}>
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <div
              style={{
                padding: 36,
                background: 'linear-gradient(135deg,#1F9E61,#2BB673)',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  right: -40,
                  top: -40,
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.08)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 40,
                  bottom: -60,
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.06)',
                }}
              />
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,.2)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="check" size={14} color="#fff" stroke={3} />
                  </div>
                  <span style={{ fontSize: 14, opacity: 0.9 }}>恭喜，授信审核已通过</span>
                </div>
                <div style={{ fontSize: 14, opacity: 0.85, marginTop: 12 }}>您的可借额度</div>
                <div style={{ marginTop: 4 }}>
                  <Money value={100000} size="xl" color="#fff" />
                </div>
                <div style={{ display: 'flex', gap: 32, marginTop: 24 }}>
                  {meta.map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: 12, opacity: 0.7 }}>{k}</div>
                      <div className="kt-num" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ padding: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px' }}>授信详情</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2,1fr)',
                  gap: '12px 32px',
                  fontSize: 14,
                }}
              >
                {details.map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      borderBottom: '1px dashed var(--divider)',
                      paddingBottom: 8,
                    }}
                  >
                    <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                    <span className="kt-num" style={{ fontWeight: 500 }}>
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 24,
                  padding: 16,
                  background: 'var(--color-warning-bg)',
                  borderRadius: 8,
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  gap: 10,
                }}
              >
                <Icon name="info" size={16} color="var(--color-warning)" />
                <div>授信额度可分多次提现，请合理规划。每次提现需签署相应借款合同与放款协议。</div>
              </div>
              <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
                <Btn kind="secondary" block onClick={() => nav('/my/overview')}>
                  稍后再说
                </Btn>
                <Btn kind="primary" block onClick={() => nav('/withdraw/amount')}>
                  立即提现
                </Btn>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </FlowLayout>
  )
}
