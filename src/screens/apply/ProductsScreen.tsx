import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Icon from '../../components/primitives/Icon'
import PageHeader from '../../components/primitives/PageHeader'

interface Product {
  tag: string
  name: string
  range: string
  rate: string
  period: string
  desc: string
  features: string[]
  color: string
  tone: string
}

const PRODUCTS: Product[] = [
  {
    tag: '小额信贷',
    name: '闪电贷',
    range: '1 万 - 30 万',
    rate: '4.50%',
    period: '12-36 期',
    desc: '凭信用即可申请，无需抵押',
    features: ['纯线上申请', '最快 30 分钟放款', '随借随还'],
    color: '#2BB673',
    tone: '#E9F8F1',
  },
  {
    tag: '中额经营贷',
    name: '业主贷',
    range: '30 万 - 100 万',
    rate: '3.80%',
    period: '12-36 期',
    desc: '面向个体工商户与小微企业主',
    features: ['线上 + 线下', '需提供经营证明', '当面核保'],
    color: '#1F9E61',
    tone: '#C7EEDC',
  },
  {
    tag: '大额抵押贷',
    name: '安居贷',
    range: '100 万 - 500 万',
    rate: '3.20%',
    period: '12-36 期',
    desc: '以房产作为抵押，额度高利率优',
    features: ['线下面核', '需提供房产证', '专属客户经理'],
    color: '#16804E',
    tone: '#8FDDB9',
  },
]

export default function ProductsScreen() {
  const nav = useNavigate()
  return (
    <FlowLayout step={1}>
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <PageHeader title="选择贷款产品" crumb={['首页', '贷款申请', '选择产品']} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {PRODUCTS.map((p, i) => (
              <div
                key={p.name}
                style={{
                  background: '#fff',
                  border: '1px solid var(--divider)',
                  borderRadius: 12,
                  padding: 24,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 6,
                    background: p.color,
                  }}
                />
                <Badge kind="success">{p.tag}</Badge>
                <div style={{ marginTop: 12, fontSize: 22, fontWeight: 600 }}>{p.name}</div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text-secondary)',
                    marginTop: 4,
                    marginBottom: 20,
                  }}
                >
                  {p.desc}
                </div>
                <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>额度范围</div>
                    <div className="kt-num" style={{ fontSize: 17, fontWeight: 600, marginTop: 2 }}>
                      {p.range}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>年利率</div>
                    <div
                      className="kt-num"
                      style={{ fontSize: 17, fontWeight: 600, color: p.color, marginTop: 2 }}
                    >
                      {p.rate} 起
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    padding: 12,
                    background: p.tone,
                    borderRadius: 8,
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                    marginBottom: 16,
                  }}
                >
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 4 }}>还款期限</div>
                  <span
                    className="kt-num"
                    style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: 14 }}
                  >
                    {p.period}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                  {p.features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 13,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <Icon name="check" size={14} color={p.color} stroke={2.5} /> {f}
                    </div>
                  ))}
                </div>
                <Btn kind={i === 0 ? 'primary' : 'secondary'} block onClick={() => nav('/apply/form')}>
                  立即申请
                </Btn>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 24,
              padding: 20,
              background: 'var(--color-warning-bg)',
              borderRadius: 12,
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
            }}
          >
            <Icon name="info" size={18} color="var(--color-warning)" />
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--text-primary)' }}>温馨提示：</strong>
              具体利率、额度与期限以银行审批结果为准。本平台贷款均由开泰银行股份有限公司直接发放，所有费用透明公开，无前置费用。
            </div>
          </div>
        </div>
      </div>
    </FlowLayout>
  )
}
