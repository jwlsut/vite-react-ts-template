import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import Btn from '../components/primitives/Btn'
import Checkbox from '../components/primitives/Checkbox'
import Field from '../components/primitives/Field'
import Icon from '../components/primitives/Icon'
import Placeholder from '../components/primitives/Placeholder'
import TextInput from '../components/primitives/TextInput'

type Tab = 'sms' | 'pwd'

export default function LoginScreen() {
  const nav = useNavigate()
  const [tab, setTab] = useState<Tab>('sms')
  const [phone, setPhone] = useState('138 0013 8000')
  const [agree, setAgree] = useState(true)

  return (
    <AuthLayout>
      <div
        style={{
          width: 880,
          background: 'var(--bg-surface)',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,.25)',
          display: 'flex',
        }}
      >
        {/* Left: marketing */}
        <div
          style={{
            width: 400,
            background: 'linear-gradient(160deg,#0F623B,#1F9E61)',
            color: '#fff',
            padding: 40,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em' }}>
            个人贷款
            <br />
            极速申请
          </div>
          <div style={{ fontSize: 14, opacity: 0.8, marginTop: 12, lineHeight: 1.6 }}>
            线上申请 · 最快 30 分钟出额度
            <br />
            持牌金融机构 · 资金安全合规
          </div>
          <Placeholder
            h={140}
            label="brand illustration"
            style={{
              background: 'rgba(255,255,255,.08)',
              backgroundImage:
                'repeating-linear-gradient(-45deg,rgba(255,255,255,.04) 0 6px,rgba(255,255,255,.0) 6px 12px)',
              color: 'rgba(255,255,255,.5)',
              marginTop: 32,
            }}
          />
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['最高额度', '500 万元'],
              ['最低利率', '3.2% 起'],
              ['最长期限', '36 期'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ opacity: 0.7 }}>{k}</span>
                <span className="kt-num" style={{ fontWeight: 600 }}>
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Right: form */}
        <div style={{ flex: 1, padding: '44px 48px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>欢迎登录</div>
          <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 28 }}>
            使用手机号登录开泰银行贷款服务
          </div>
          <div
            style={{ display: 'flex', gap: 4, marginBottom: 24, borderBottom: '1px solid var(--divider)' }}
          >
            {(
              [
                ['sms', '短信登录'],
                ['pwd', '密码登录'],
              ] as const
            ).map(([k, l]) => (
              <div
                key={k}
                onClick={() => setTab(k)}
                className={`kt-tab ${tab === k ? 'on' : ''}`}
                style={{ marginRight: 16 }}
              >
                {l}
              </div>
            ))}
          </div>
          <Field label="手机号" required>
            <TextInput value={phone} onChange={setPhone} prefix="+86" placeholder="请输入手机号" />
          </Field>
          <div style={{ height: 16 }} />
          {tab === 'sms' ? (
            <Field label="验证码" required>
              <TextInput
                placeholder="6 位数字验证码"
                suffix={<span className="kt-suffix-link">获取验证码</span>}
              />
            </Field>
          ) : (
            <Field label="密码" required>
              <TextInput
                type="password"
                placeholder="请输入密码"
                suffix={<Icon name="eye" size={16} color="var(--text-tertiary)" />}
              />
            </Field>
          )}
          <Checkbox checked={agree} onChange={setAgree} style={{ marginTop: 20, fontSize: 13 }}>
            我已阅读并同意 <a className="kt-link">《用户服务协议》</a> 与{' '}
            <a className="kt-link">《隐私政策》</a>
          </Checkbox>
          <Btn kind="primary" size="lg" block style={{ marginTop: 24 }} onClick={() => nav('/kyc/id')}>
            登录
          </Btn>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <a className="kt-link" onClick={() => nav('/register')}>
              注册新账号
            </a>
            <a className="kt-link">忘记密码</a>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
