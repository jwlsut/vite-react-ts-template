import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Checkbox from '../../components/primitives/Checkbox'
import Icon from '../../components/primitives/Icon'
import PageHeader from '../../components/primitives/PageHeader'

interface Auth {
  name: string
  desc: string
  required: boolean
}

const AUTHS: Auth[] = [
  { name: '个人征信查询授权书', desc: '查询、保存、使用您的个人征信信息', required: true },
  { name: '个人信息收集与使用授权书', desc: '收集您的身份、联系、职业、资产等信息', required: true },
  { name: '运营商数据授权书', desc: '获取近 6 个月通话与基础消费数据', required: true },
  { name: '银行流水查询授权书', desc: '获取您本人名下银行账户近 12 个月流水', required: false },
  { name: '公积金 / 社保数据授权书', desc: '获取您本人公积金与社保缴纳记录', required: false },
]

export default function AuthorizeScreen() {
  const nav = useNavigate()
  return (
    <FlowLayout step={1}>
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <PageHeader title="信息授权" crumb={['首页', '贷款申请', '信息授权']} />
          <Card>
            <div
              style={{
                display: 'flex',
                gap: 10,
                padding: 16,
                background: 'var(--color-info-bg)',
                borderRadius: 8,
                marginBottom: 24,
                fontSize: 13,
              }}
            >
              <Icon name="info" size={16} color="var(--color-info)" />
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                为完成贷款审核，需获取您的相关授权。
                <strong style={{ color: 'var(--text-primary)' }}>带星号 (*) 项为必选</strong>
                ，其余为选填（提供后可显著提升通过率与额度）。
              </div>
            </div>
            {AUTHS.map((a, i) => (
              <div
                key={a.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '16px 0',
                  borderBottom: i < AUTHS.length - 1 ? '1px solid var(--divider)' : 'none',
                }}
              >
                <Checkbox checked={a.required || i === 3} onChange={() => {}}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <a className="kt-link" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                      《{a.name}》
                    </a>
                    {a.required && <Badge kind="danger">必选</Badge>}
                  </span>
                </Checkbox>
                <div style={{ flex: 1, fontSize: 13, color: 'var(--text-tertiary)' }}>{a.desc}</div>
                <Icon name="chevron" size={14} color="var(--text-tertiary)" />
              </div>
            ))}
            <div
              style={{
                marginTop: 28,
                padding: 20,
                background: 'var(--bg-subtle)',
                borderRadius: 8,
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                maxHeight: 160,
                overflow: 'auto',
              }}
              className="kt-scroll"
            >
              <strong style={{ color: 'var(--text-primary)' }}>授权声明摘要</strong>
              <br />
              本人理解并同意，开泰银行股份有限公司（以下简称"开泰银行"）为评估本人的信用状况、决定是否提供本次贷款服务及确定贷款条件，需要查询、收集、使用、加工、传输、提供、公开本人的个人信息。本授权自本人签署之日起生效，至本次贷款合同项下全部债务清偿完毕之日终止。本人理解，撤回授权将导致开泰银行无法继续提供本次贷款服务，已发生的法律关系不受影响。本人保证所提供信息真实、准确、完整，如有变化将及时告知开泰银行。本授权适用《中华人民共和国民法典》《中华人民共和国个人信息保护法》《征信业管理条例》等相关法律法规。
            </div>
            <Checkbox checked style={{ marginTop: 20, fontSize: 14, color: 'var(--text-primary)' }}>
              我已逐项阅读、理解并同意上述全部授权内容
            </Checkbox>
            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between' }}>
              <Btn kind="secondary" onClick={() => nav('/apply/form')}>
                上一步
              </Btn>
              <Btn kind="primary" onClick={() => nav('/apply/processing')}>
                同意并继续
              </Btn>
            </div>
          </Card>
        </div>
      </div>
    </FlowLayout>
  )
}
