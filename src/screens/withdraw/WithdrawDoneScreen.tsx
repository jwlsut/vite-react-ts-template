import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'
import Money from '../../components/primitives/Money'

export default function WithdrawDoneScreen() {
  const nav = useNavigate()
  const details: [string, string][] = [
    ['交易单号', 'KT202605131534001'],
    ['到账银行卡', '开泰银行 储蓄卡 *6234'],
    ['借款金额', '¥50,000.00'],
    ['借款期限', '12 期'],
    ['首期还款日', '2026.06.13'],
    ['月还款额', '¥4,265.27'],
  ]
  return (
    <FlowLayout step={4}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Card style={{ width: 560, padding: 0, overflow: 'hidden' }}>
          <div
            style={{
              padding: 32,
              background: 'linear-gradient(160deg,#E9F8F1 0%,#fff 60%)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                margin: '0 auto',
                borderRadius: 32,
                background: 'var(--color-primary-500)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(43,182,115,.3)',
              }}
            >
              <Icon name="check" size={36} color="#fff" stroke={3} />
            </div>
            <div style={{ marginTop: 16, fontSize: 22, fontWeight: 600 }}>提现申请已提交</div>
            <div style={{ marginTop: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
              资金将在 <strong style={{ color: 'var(--color-primary-700)' }}>2 小时内</strong>
              到达您的银行卡
            </div>
            <div style={{ marginTop: 20 }}>
              <Money value={50000} size="xl" color="var(--text-primary)" />
            </div>
          </div>
          <div style={{ padding: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
              {details.map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                  <span className="kt-num" style={{ fontWeight: 500 }}>
                    {v}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <Btn kind="secondary" block>
                查看合同
              </Btn>
              <Btn kind="primary" block onClick={() => nav('/my/overview')}>
                查看还款计划
              </Btn>
            </div>
          </div>
        </Card>
      </div>
    </FlowLayout>
  )
}
