import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'
import PageHeader from '../../components/primitives/PageHeader'
import Select from '../../components/primitives/Select'

interface Record {
  date: string
  amount: number
  type: '正常还款' | '首期还款' | '提前结清'
  method: '自动扣款' | '手动还款'
  cardNo: string
  status: '已结算'
}

const RECORDS: Record[] = [
  {
    date: '2026-05-13',
    amount: 4265.27,
    type: '首期还款',
    method: '自动扣款',
    cardNo: '*6234',
    status: '已结算',
  },
  {
    date: '2025-12-13',
    amount: 30171.5,
    type: '提前结清',
    method: '手动还款',
    cardNo: '*6234',
    status: '已结算',
  },
  {
    date: '2025-11-13',
    amount: 2543.78,
    type: '正常还款',
    method: '自动扣款',
    cardNo: '*6234',
    status: '已结算',
  },
  {
    date: '2025-10-13',
    amount: 2543.78,
    type: '正常还款',
    method: '自动扣款',
    cardNo: '*6234',
    status: '已结算',
  },
  {
    date: '2025-09-13',
    amount: 2543.78,
    type: '正常还款',
    method: '自动扣款',
    cardNo: '*6234',
    status: '已结算',
  },
  {
    date: '2025-08-13',
    amount: 2543.78,
    type: '正常还款',
    method: '手动还款',
    cardNo: '*6234',
    status: '已结算',
  },
  {
    date: '2025-07-13',
    amount: 2543.78,
    type: '正常还款',
    method: '自动扣款',
    cardNo: '*6234',
    status: '已结算',
  },
]

const STATS: [string, string][] = [
  ['累计还款次数', '8 次'],
  ['累计还款金额', '¥47,155.67'],
  ['累计本金', '¥45,000.00'],
  ['累计利息', '¥2,155.67'],
]

export default function RepayHistoryScreen() {
  return (
    <DashboardLayout sideActive="history">
      <PageHeader title="还款记录" crumb={['个人中心', '还款记录']} />
      <div style={{ padding: '0 32px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {STATS.map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                <div className="kt-num" style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}>
                  {v}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card pad={false}>
          <div className="kt-card-header">
            <div className="kt-card-title">还款明细</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Select value="近 1 年" style={{ width: 120, height: 32 }} />
              <Btn kind="ghost" size="sm">
                <Icon name="download" size={14} /> 导出
              </Btn>
            </div>
          </div>
          <table className="kt-table">
            <thead>
              <tr>
                <th>还款日期</th>
                <th>类型</th>
                <th>扣款方式</th>
                <th>扣款卡</th>
                <th className="kt-table-num">还款金额 (¥)</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {RECORDS.map((r, i) => (
                <tr key={i}>
                  <td className="kt-num">{r.date}</td>
                  <td>{r.type === '提前结清' ? <Badge kind="info">{r.type}</Badge> : r.type}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{r.method}</td>
                  <td className="kt-num">开泰 {r.cardNo}</td>
                  <td className="kt-table-num kt-num" style={{ fontWeight: 600 }}>
                    {r.amount.toFixed(2)}
                  </td>
                  <td>
                    <Badge kind="success" dot>
                      {r.status}
                    </Badge>
                  </td>
                  <td>
                    <a className="kt-link" style={{ fontSize: 13 }}>
                      查看回单
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div
            style={{
              padding: 16,
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: 12,
              fontSize: 13,
              color: 'var(--text-tertiary)',
            }}
          >
            <span>共 8 条</span>
            <div style={{ display: 'flex', gap: 4 }}>
              <button className="kt-btn kt-btn-secondary kt-btn-sm" style={{ width: 32, padding: 0 }}>
                ‹
              </button>
              <button className="kt-btn kt-btn-primary kt-btn-sm" style={{ width: 32, padding: 0 }}>
                1
              </button>
              <button className="kt-btn kt-btn-secondary kt-btn-sm" style={{ width: 32, padding: 0 }}>
                ›
              </button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
