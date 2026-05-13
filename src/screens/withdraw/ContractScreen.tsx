import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Checkbox from '../../components/primitives/Checkbox'
import PageHeader from '../../components/primitives/PageHeader'

interface KeyTerm {
  k: string
  v: string
  hi?: boolean
}

const KEY_TERMS: KeyTerm[] = [
  { k: '借款金额', v: '¥50,000.00' },
  { k: '年利率', v: '4.50%' },
  { k: '期限', v: '12 期 / 等额本息' },
  { k: '月供', v: '¥4,265.27', hi: true },
  { k: '到账卡', v: '开泰 *6234' },
  { k: '首期还款日', v: '2026.06.13' },
]

export default function ContractScreen() {
  const nav = useNavigate()
  const codeDigits = [3, 8, 1]
  return (
    <FlowLayout step={3}>
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto' }}>
          <PageHeader title="签署借款合同" crumb={['首页', '我的贷款', '提现', '签署合同']} />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 320px',
              gap: 24,
              alignItems: 'flex-start',
            }}
          >
            <Card style={{ padding: 0 }}>
              <div
                style={{
                  padding: '20px 28px',
                  borderBottom: '1px solid var(--divider)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>个人借款合同</h3>
                <span className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                  编号 KT-CB-202605130001
                </span>
              </div>
              <div
                style={{
                  padding: 28,
                  maxHeight: 520,
                  overflow: 'auto',
                  fontSize: 13,
                  lineHeight: 1.9,
                  color: 'var(--text-secondary)',
                }}
                className="kt-scroll"
              >
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: 18,
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: 8,
                  }}
                >
                  个人借款合同
                </div>
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: 12,
                    color: 'var(--text-tertiary)',
                    marginBottom: 20,
                  }}
                >
                  合同编号：KT-CB-202605130001
                </div>
                <p>
                  <strong style={{ color: 'var(--text-primary)' }}>贷款人 (甲方)：</strong>
                  开泰银行股份有限公司 上海分行
                </p>
                <p>
                  <strong style={{ color: 'var(--text-primary)' }}>借款人 (乙方)：</strong>
                  张明 · 身份证号 310115********0123
                </p>
                <p style={{ marginTop: 16 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>第一条 借款金额、利率与期限</strong>
                </p>
                <p>
                  1.1 借款本金：人民币{' '}
                  <strong style={{ color: 'var(--color-primary-700)' }}>伍万元整 (¥50,000.00)</strong>。
                </p>
                <p>
                  1.2 年利率：
                  <strong className="kt-num" style={{ color: 'var(--color-primary-700)' }}>
                    4.50%
                  </strong>
                  ，年化综合费率 (APR) <strong className="kt-num">4.62%</strong>。
                </p>
                <p>
                  1.3 借款期限：自首次放款日起 <strong className="kt-num">12 个月</strong>，到期日
                  2027.05.13。
                </p>
                <p style={{ marginTop: 16 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>第二条 还款方式</strong>
                </p>
                <p>
                  2.1 还款方式：等额本息。乙方应于每月 <strong className="kt-num">13 日</strong>
                  偿还本期应还本金及利息，金额为 <strong className="kt-num">¥4,265.27</strong>。
                </p>
                <p>2.2 自动还款授权：乙方授权甲方于每期还款日从指定还款账户中自动扣划应还款项。</p>
                <p style={{ marginTop: 16 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>第三条 提前还款</strong>
                </p>
                <p>3.1 乙方可随时申请部分或全额提前还款，提前还款不收取违约金。</p>
                <p>3.2 提前还款金额优先冲抵未到期本金，已发生利息按实际占用天数计收。</p>
                <p style={{ marginTop: 16 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>第四条 违约责任</strong>
                </p>
                <p>
                  4.1 乙方未按约定按期足额偿还本金或利息的，自逾期之日起按合同约定利率的{' '}
                  <strong className="kt-num">1.5 倍</strong>计收逾期利息。
                </p>
                <p>4.2 连续逾期 90 日以上的，甲方有权宣布全部贷款本息提前到期，并提起诉讼或仲裁。</p>
                <p style={{ marginTop: 16 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>第五条 其他</strong>
                </p>
                <p>5.1 本合同自双方电子签署之日起生效。</p>
                <p>5.2 因履行本合同发生争议的，由甲方所在地有管辖权的人民法院管辖。</p>
                <p>5.3 本合同未尽事宜，按中华人民共和国相关法律法规及甲方业务规则执行。</p>
                <div
                  style={{
                    marginTop: 24,
                    padding: 16,
                    background: 'var(--color-warning-bg)',
                    borderRadius: 8,
                  }}
                >
                  <strong style={{ color: '#B57300' }}>⚠ 风险提示：</strong>
                  请您审慎评估自身还款能力，避免过度负债。逾期还款将影响您的个人征信记录。
                </div>
              </div>
            </Card>
            <Card style={{ position: 'sticky', top: 24, padding: 24 }}>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  margin: '0 0 16px',
                  color: 'var(--text-secondary)',
                }}
              >
                关键条款
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
                {KEY_TERMS.map(({ k, v, hi }) => (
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
                    <span
                      className="kt-num"
                      style={{ fontWeight: 600, color: hi ? 'var(--color-primary-700)' : 'inherit' }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 20,
                  padding: 12,
                  background: 'var(--bg-subtle)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              >
                <div style={{ fontWeight: 500, marginBottom: 4 }}>短信验证签署</div>
                <div style={{ color: 'var(--text-tertiary)', marginBottom: 8 }}>
                  验证码已发送至 138****8000
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 38,
                        border: '1px solid var(--border-default)',
                        borderRadius: 6,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 600,
                      }}
                      className="kt-num"
                    >
                      {i < codeDigits.length ? codeDigits[i] : ''}
                    </div>
                  ))}
                </div>
                <a className="kt-link" style={{ fontSize: 12, marginTop: 8, display: 'inline-block' }}>
                  56s 后重新发送
                </a>
              </div>
              <Checkbox checked style={{ marginTop: 16, fontSize: 12, alignItems: 'flex-start' }}>
                <span style={{ lineHeight: 1.5 }}>我已认真阅读并完全理解上述合同条款</span>
              </Checkbox>
              <Btn
                kind="primary"
                size="lg"
                block
                style={{ marginTop: 16 }}
                onClick={() => nav('/withdraw/done')}
              >
                确认签署合同
              </Btn>
              <Btn kind="ghost" block style={{ marginTop: 8 }}>
                下载合同 PDF
              </Btn>
            </Card>
          </div>
        </div>
      </div>
    </FlowLayout>
  )
}
