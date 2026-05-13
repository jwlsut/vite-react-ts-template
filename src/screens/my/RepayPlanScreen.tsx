import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import PageHeader from '../../components/primitives/PageHeader'

interface Installment {
  n: number
  date: string
  principal: number
  interest: number
  total: number
  paid: boolean
}

const PRINCIPAL = 50000
const MONTHLY = 4265.27

function buildInstallments(): Installment[] {
  const items: Installment[] = []
  let remaining = PRINCIPAL
  for (let i = 0; i < 12; i++) {
    const interest = (remaining * 0.045) / 12
    const principal = MONTHLY - interest
    remaining -= principal
    const month = (5 + i) % 12 // 6 月开始 (5+1)
    const year = i + 1 >= 8 ? 2027 : 2026
    items.push({
      n: i + 1,
      date: `${year}-${String(((month + 1 - 1) % 12) + 1).padStart(2, '0')}-13`,
      principal,
      interest,
      total: MONTHLY,
      paid: i < 1,
    })
  }
  return items
}

const HEADER_META: [string, string][] = [
  ['借款金额', '¥50,000.00'],
  ['年利率', '4.50%'],
  ['期限', '12 期'],
  ['月供', '¥4,265.27'],
  ['已还期数', '1 / 12'],
  ['到期日', '2027-05-13'],
]

export default function RepayPlanScreen() {
  const nav = useNavigate()
  const items = buildInstallments()
  return (
    <DashboardLayout sideActive="plan">
      <PageHeader title="还款计划" crumb={['个人中心', '还款计划']} />
      <div style={{ padding: '0 32px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <Badge kind="success">闪电贷</Badge>
            <span className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
              合同 KT-CB-202605130001 · 等额本息
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 24 }}>
            {HEADER_META.map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                <div className="kt-num" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>
                  {v}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
            <Btn kind="primary">立即还款</Btn>
            <Btn kind="secondary" onClick={() => nav('/my/settle')}>
              提前结清
            </Btn>
            <Btn kind="ghost">下载明细</Btn>
          </div>
        </Card>
        <Card pad={false}>
          <div className="kt-card-header">
            <div className="kt-card-title">还款明细</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn kind="ghost" size="sm">
                全部
              </Btn>
              <Btn kind="ghost" size="sm">
                未还
              </Btn>
              <Btn kind="ghost" size="sm">
                已还
              </Btn>
            </div>
          </div>
          <table className="kt-table">
            <thead>
              <tr>
                <th>期数</th>
                <th>应还日期</th>
                <th className="kt-table-num">本金 (¥)</th>
                <th className="kt-table-num">利息 (¥)</th>
                <th className="kt-table-num">应还总额 (¥)</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.n}>
                  <td className="kt-num" style={{ fontWeight: 500 }}>
                    {String(it.n).padStart(2, '0')}
                  </td>
                  <td className="kt-num">{it.date}</td>
                  <td className="kt-table-num kt-num">{it.principal.toFixed(2)}</td>
                  <td className="kt-table-num kt-num" style={{ color: 'var(--text-secondary)' }}>
                    {it.interest.toFixed(2)}
                  </td>
                  <td className="kt-table-num kt-num" style={{ fontWeight: 600 }}>
                    {it.total.toFixed(2)}
                  </td>
                  <td>
                    {it.paid ? (
                      <Badge kind="success" dot>
                        已还
                      </Badge>
                    ) : it.n === 2 ? (
                      <Badge kind="warning" dot>
                        待还
                      </Badge>
                    ) : (
                      <Badge kind="neutral">未到期</Badge>
                    )}
                  </td>
                  <td>
                    {!it.paid && it.n === 2 ? (
                      <a className="kt-link" style={{ fontSize: 13 }}>
                        还款
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardLayout>
  )
}
