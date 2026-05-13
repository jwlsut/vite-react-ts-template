import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Checkbox from '../../components/primitives/Checkbox'
import Field from '../../components/primitives/Field'
import Icon from '../../components/primitives/Icon'
import Money from '../../components/primitives/Money'
import PageHeader from '../../components/primitives/PageHeader'
import Select from '../../components/primitives/Select'

type Repay = 'aps' | 'apr' | 'eor'

const REPAY_OPTIONS: { k: Repay; name: string; hint: string }[] = [
  { k: 'aps', name: '等额本息', hint: '每月还款金额相同' },
  { k: 'apr', name: '等额本金', hint: '每月本金相同，利息递减' },
  { k: 'eor', name: '先息后本', hint: '每月还利息，到期还本金' },
]

const QUICK_AMOUNTS = [10000, 30000, 50000, 100000]
const PERIOD_OPTIONS = [3, 6, 12, 24, 36]

export default function WithdrawAmountScreen() {
  const nav = useNavigate()
  const [amt, setAmt] = useState(50000)
  const [period, setPeriod] = useState(12)
  const [repay, setRepay] = useState<Repay>('aps')

  const totalInterest = (amt * 0.045 * period) / 12
  const totalRepay = amt + totalInterest
  const monthly = totalRepay / period

  const summary: [string, string][] = [
    ['借款本金', `¥${amt.toLocaleString()}.00`],
    ['借款期限', `${period} 期`],
    ['年利率', '4.50%'],
    ['年化综合费率', '4.62% (APR)'],
    ['利息总额', `¥${totalInterest.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`],
    ['应还总额', `¥${totalRepay.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`],
  ]

  return (
    <FlowLayout step={3}>
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <PageHeader title="申请提现" crumb={['首页', '我的贷款', '提现']} />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 360px',
              gap: 24,
              alignItems: 'flex-start',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Amount card */}
              <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>可用额度</div>
                    <Money value={100000} size="lg" color="var(--color-primary-600)" />
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>已用 / 总额度</div>
                    <div className="kt-num" style={{ fontSize: 16, fontWeight: 500, marginTop: 6 }}>
                      ¥ 0.00 / ¥ 100,000
                    </div>
                  </div>
                </div>
                <div className="kt-progress">
                  <div className="kt-progress-fill" style={{ width: `${(amt / 100000) * 100}%` }} />
                </div>
                <Field label="提现金额" required style={{ marginTop: 24 }}>
                  <div className="kt-input-affix" style={{ height: 56, fontSize: 24 }}>
                    <span style={{ fontSize: 20, fontWeight: 500 }}>¥</span>
                    <input
                      type="number"
                      value={amt}
                      onChange={(e) => setAmt(+e.target.value || 0)}
                      style={{ fontSize: 24, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
                      className="kt-num"
                    />
                  </div>
                </Field>
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-tertiary)' }}>
                  最小可提 ¥1,000，最大可提 <span className="kt-num">¥100,000</span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  {QUICK_AMOUNTS.map((v) => {
                    const active = amt === v
                    return (
                      <div
                        key={v}
                        onClick={() => setAmt(v)}
                        style={{
                          padding: '6px 12px',
                          border: `1px solid ${active ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                          borderRadius: 16,
                          fontSize: 13,
                          cursor: 'pointer',
                          background: active ? 'var(--color-primary-50)' : '#fff',
                          color: active ? 'var(--color-primary-700)' : 'var(--text-secondary)',
                        }}
                        className="kt-num"
                      >
                        ¥{v / 10000}万
                      </div>
                    )
                  })}
                </div>
              </Card>
              {/* Period + repay method */}
              <Card>
                <Field label="借款期限" required>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
                    {PERIOD_OPTIONS.map((p) => {
                      const active = period === p
                      return (
                        <div
                          key={p}
                          onClick={() => setPeriod(p)}
                          style={{
                            padding: '12px 0',
                            textAlign: 'center',
                            borderRadius: 8,
                            cursor: 'pointer',
                            border: `1px solid ${active ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                            background: active ? 'var(--color-primary-50)' : '#fff',
                            color: active ? 'var(--color-primary-700)' : 'var(--text-primary)',
                            fontWeight: 500,
                          }}
                        >
                          <div className="kt-num" style={{ fontSize: 16, fontWeight: 600 }}>
                            {p}
                          </div>
                          <div style={{ fontSize: 11, marginTop: 2, color: 'var(--text-tertiary)' }}>
                            期 / 月
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </Field>
                <Field label="还款方式" required style={{ marginTop: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {REPAY_OPTIONS.map(({ k, name, hint }) => {
                      const active = repay === k
                      return (
                        <label
                          key={k}
                          onClick={() => setRepay(k)}
                          style={{
                            padding: '14px 16px',
                            border: `1px solid ${active ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            cursor: 'pointer',
                            background: active ? 'var(--color-primary-50)' : '#fff',
                          }}
                        >
                          <span className={`kt-radio ${active ? 'on' : ''}`} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 500 }}>{name}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{hint}</div>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </Field>
              </Card>
              {/* Bank card + purpose */}
              <Card>
                <Field label="收款银行卡" required>
                  <div
                    style={{
                      padding: 16,
                      border: '1px solid var(--color-primary-300)',
                      background: 'linear-gradient(120deg,#E9F8F1,#fff)',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        background: '#1F9E61',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                      }}
                    >
                      <Icon name="bank" size={20} color="#fff" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>开泰银行 · 储蓄卡</div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">
                        **** **** **** 6234
                      </div>
                    </div>
                    <Badge kind="success">默认</Badge>
                    <a className="kt-link" style={{ fontSize: 13 }}>
                      更换
                    </a>
                  </div>
                </Field>
                <Field label="借款用途" required style={{ marginTop: 16 }}>
                  <Select value="日常消费" />
                </Field>
              </Card>
            </div>
            {/* Summary card */}
            <Card style={{ position: 'sticky', top: 24, padding: 24 }}>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  margin: '0 0 16px',
                  color: 'var(--text-secondary)',
                }}
              >
                借款摘要
              </h3>
              <div
                style={{
                  padding: 16,
                  background: 'var(--color-primary-50)',
                  borderRadius: 8,
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>预估月供</div>
                <div style={{ marginTop: 4 }}>
                  <Money value={monthly} size="lg" color="var(--color-primary-700)" />
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>
                  仅为预估，最终以合同为准
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                {summary.map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                    <span className="kt-num" style={{ fontWeight: 500 }}>
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <Checkbox checked style={{ marginTop: 20, fontSize: 12, alignItems: 'flex-start' }}>
                <span style={{ lineHeight: 1.5 }}>
                  我已阅读并同意 <a className="kt-link">《借款合同》</a> 与{' '}
                  <a className="kt-link">《放款协议》</a>
                </span>
              </Checkbox>
              <Btn
                kind="primary"
                size="lg"
                block
                style={{ marginTop: 16 }}
                onClick={() => nav('/withdraw/contract')}
              >
                下一步：签署合同
              </Btn>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 11,
                  color: 'var(--text-tertiary)',
                  textAlign: 'center',
                }}
              >
                资金 24 小时内到账
              </div>
            </Card>
          </div>
        </div>
      </div>
    </FlowLayout>
  )
}
