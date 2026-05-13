import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Field from '../../components/primitives/Field'
import Icon from '../../components/primitives/Icon'
import Modal from '../../components/primitives/Modal'
import Money from '../../components/primitives/Money'
import PageHeader from '../../components/primitives/PageHeader'
import TextInput from '../../components/primitives/TextInput'

const HEADER: [string, string][] = [
  ['原借款金额', '¥50,000.00'],
  ['剩余期数', '11 / 12'],
  ['剩余本金', '¥45,734.73'],
]

const DETAIL: [string, string][] = [
  ['剩余本金', '¥45,734.73'],
  ['当期未还利息', '¥171.50'],
  ['违约金', '¥0.00 (免)'],
  ['其他费用', '¥0.00'],
]

export default function SettleScreen() {
  const nav = useNavigate()
  const location = useLocation()
  const [confirming, setConfirming] = useState(location.pathname.endsWith('/confirm'))
  return (
    <DashboardLayout sideActive="loans">
      <PageHeader title="提前结清" crumb={['个人中心', '我的贷款', '提前结清']} />
      <div style={{ padding: '0 32px 32px', maxWidth: 880 }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <Badge kind="success">闪电贷</Badge>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>合同 KT-CB-202605130001</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 24,
              padding: 20,
              background: 'var(--bg-subtle)',
              borderRadius: 8,
            }}
          >
            {HEADER.map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                <div className="kt-num" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>
                  {v}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px' }}>结清明细</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
            {DETAIL.map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px dashed var(--divider)',
                }}
              >
                <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                <span className="kt-num" style={{ fontWeight: 500 }}>
                  {v}
                </span>
              </div>
            ))}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '16px 0 0',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 600 }}>需还款总额</span>
              <Money value={45906.23} size="md" color="var(--color-primary-700)" />
            </div>
          </div>
          <div
            style={{
              marginTop: 24,
              padding: 16,
              background: 'var(--color-info-bg)',
              borderRadius: 8,
              fontSize: 13,
              color: 'var(--text-secondary)',
              display: 'flex',
              gap: 10,
            }}
          >
            <Icon name="info" size={16} color="var(--color-info)" />
            <div>提前结清将一次性扣划上述金额，扣款成功后本笔贷款自动结清，不再产生后续费用。</div>
          </div>
          <Field label="扣款银行卡" style={{ marginTop: 20 }}>
            <div
              style={{
                padding: 14,
                border: '1px solid var(--border-default)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  background: 'var(--color-primary-500)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="bank" size={16} color="#fff" />
              </div>
              <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>
                开泰银行 储蓄卡 <span className="kt-num">**** 6234</span>
              </span>
              <a className="kt-link" style={{ fontSize: 13 }}>
                更换
              </a>
            </div>
          </Field>
          <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
            <Btn kind="secondary" onClick={() => nav('/my/plan')}>
              返回
            </Btn>
            <Btn kind="primary" onClick={() => setConfirming(true)}>
              确认结清
            </Btn>
          </div>
        </Card>
      </div>
      <Modal
        open={confirming}
        title="确认提前结清"
        width={420}
        onClose={() => setConfirming(false)}
        footer={
          <>
            <Btn kind="secondary" onClick={() => setConfirming(false)}>
              再想想
            </Btn>
            <Btn kind="primary" onClick={() => nav('/my/history')}>
              确认结清
            </Btn>
          </>
        }
      >
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
          您确认要提前结清本笔贷款吗？将从{' '}
          <strong style={{ color: 'var(--text-primary)' }} className="kt-num">
            开泰 *6234
          </strong>{' '}
          一次性扣划 <strong style={{ color: 'var(--color-primary-700)' }}>¥45,906.23</strong>。
        </p>
        <Field label="短信验证码" required style={{ marginTop: 16 }}>
          <TextInput placeholder="请输入 6 位验证码" suffix={<span className="kt-suffix-link">获取</span>} />
        </Field>
      </Modal>
    </DashboardLayout>
  )
}
