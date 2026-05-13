import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/primitives/Badge'
import type { BadgeKind } from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'
import Money from '../../components/primitives/Money'
import PageHeader from '../../components/primitives/PageHeader'

interface Kpi {
  label: string
  value: number
  kind: BadgeKind
  hint: string
}

const KPIS: Kpi[] = [
  { label: '总授信额度', value: 100000, kind: 'success', hint: '可用 ¥50,000' },
  { label: '在贷本金', value: 45734.73, kind: 'info', hint: '1 笔进行中' },
  { label: '本月应还', value: 4265.27, kind: 'warning', hint: '5/31 到期' },
  { label: '已还总额', value: 4265.27, kind: 'neutral', hint: '本月已还 1 期' },
]

export default function OverviewScreen() {
  const nav = useNavigate()
  return (
    <DashboardLayout sideActive="overview">
      <PageHeader
        title="个人贷款概览"
        extra={
          <Btn kind="primary" onClick={() => nav('/apply/products')}>
            申请新贷款
          </Btn>
        }
      />
      <div style={{ padding: '0 32px 32px' }}>
        {/* KPI cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4,1fr)',
            gap: 16,
            marginBottom: 24,
          }}
        >
          {KPIS.map((k) => (
            <Card key={k.label} style={{ padding: 20 }}>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k.label}</div>
              <div style={{ marginTop: 8 }}>
                <Money value={k.value} size="md" />
              </div>
              <div style={{ marginTop: 8 }}>
                <Badge kind={k.kind}>{k.hint}</Badge>
              </div>
            </Card>
          ))}
        </div>
        {/* Main */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
          <Card pad={false}>
            <div className="kt-card-header">
              <div className="kt-card-title">当前在贷</div>
              <a className="kt-link" style={{ fontSize: 13 }}>
                查看全部 ›
              </a>
            </div>
            <div style={{ padding: 20 }}>
              <div
                style={{
                  padding: 20,
                  borderRadius: 10,
                  border: '1px solid var(--color-primary-200)',
                  background: 'linear-gradient(120deg,#E9F8F1 0%,#fff 100%)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <Badge kind="success">闪电贷</Badge>
                      <Badge kind="neutral">等额本息</Badge>
                    </div>
                    <div className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      合同 KT-CB-202605130001
                    </div>
                  </div>
                  <Btn kind="ghost" size="sm">
                    详情 ›
                  </Btn>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>剩余本金</div>
                    <div style={{ marginTop: 4 }}>
                      <Money value={45734.73} size="md" color="var(--color-primary-700)" />
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>下期应还</div>
                    <div style={{ marginTop: 4 }}>
                      <Money value={4265.27} size="md" />
                    </div>
                    <div
                      style={{ fontSize: 11, color: 'var(--color-warning)', marginTop: 2 }}
                      className="kt-num"
                    >
                      2026-06-13 还款日
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>已还期数</div>
                    <div className="kt-num" style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>
                      1 <span style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>/ 12</span>
                    </div>
                  </div>
                </div>
                <div className="kt-progress" style={{ marginTop: 16 }}>
                  <div className="kt-progress-fill" style={{ width: '8.3%' }} />
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                  <Btn kind="primary" size="sm" onClick={() => nav('/my/plan')}>
                    立即还款
                  </Btn>
                  <Btn kind="secondary" size="sm" onClick={() => nav('/my/plan')}>
                    还款计划
                  </Btn>
                  <Btn kind="ghost" size="sm" onClick={() => nav('/my/settle')}>
                    提前结清
                  </Btn>
                </div>
              </div>
              {/* Settled */}
              <div
                style={{
                  marginTop: 12,
                  padding: 16,
                  borderRadius: 10,
                  border: '1px solid var(--divider)',
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    background: 'var(--color-neutral-200)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="check" size={18} color="var(--text-tertiary)" stroke={2.5} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>闪电贷 · ¥30,000</div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">
                    已于 2025.12.13 全部结清
                  </div>
                </div>
                <Badge kind="neutral">已结清</Badge>
              </div>
            </div>
          </Card>
          <Card pad={false}>
            <div className="kt-card-header">
              <div className="kt-card-title">下次还款</div>
              <Badge kind="warning" dot>
                5 日后
              </Badge>
            </div>
            <div style={{ padding: 24, textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>应还金额</div>
              <div style={{ marginTop: 8 }}>
                <Money value={4265.27} size="lg" />
              </div>
              <div className="kt-num" style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
                2026-06-13
              </div>
              <Btn kind="primary" block style={{ marginTop: 20 }} onClick={() => nav('/my/plan')}>
                立即还款
              </Btn>
              <Btn kind="ghost" block style={{ marginTop: 8 }}>
                设置自动扣款
              </Btn>
              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  background: 'var(--color-info-bg)',
                  borderRadius: 6,
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  textAlign: 'left',
                }}
              >
                <Icon name="info" size={14} color="var(--color-info)" /> 已开启短信提醒，将于还款日前 3 天发送
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
