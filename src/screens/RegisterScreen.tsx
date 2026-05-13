import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import Btn from '../components/primitives/Btn'
import Checkbox from '../components/primitives/Checkbox'
import Field from '../components/primitives/Field'
import TextInput from '../components/primitives/TextInput'

export default function RegisterScreen() {
  const nav = useNavigate()
  return (
    <AuthLayout
      topRight={
        <div style={{ color: '#fff', fontSize: 13, opacity: 0.85 }}>
          已有账号？
          <a
            style={{ color: '#fff', textDecoration: 'underline', cursor: 'pointer' }}
            onClick={() => nav('/login')}
          >
            立即登录
          </a>
        </div>
      }
    >
      <div
        style={{
          width: 480,
          background: '#fff',
          borderRadius: 16,
          padding: 40,
          boxShadow: '0 20px 60px rgba(0,0,0,.25)',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>注册账号</div>
        <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24 }}>
          创建您的开泰银行贷款账户
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Field label="手机号" required>
            <TextInput placeholder="请输入手机号" prefix="+86" />
          </Field>
          <Field label="短信验证码" required>
            <TextInput placeholder="6 位数字" suffix={<span className="kt-suffix-link">获取验证码</span>} />
          </Field>
          <Field label="设置登录密码" required hint="8-20 位，需包含数字与字母">
            <TextInput type="password" placeholder="字母+数字组合" />
          </Field>
          <Field label="确认密码" required>
            <TextInput type="password" placeholder="再次输入密码" />
          </Field>
        </div>
        <Checkbox checked style={{ marginTop: 16, fontSize: 13 }}>
          我已阅读并同意 <a className="kt-link">《用户协议》《隐私政策》</a>
        </Checkbox>
        <Btn kind="primary" size="lg" block style={{ marginTop: 24 }} onClick={() => nav('/login')}>
          注册
        </Btn>
      </div>
    </AuthLayout>
  )
}
