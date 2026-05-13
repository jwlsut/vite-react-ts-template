/* 流程屏 1/3: 登录 / 注册 / 身份认证 / 授信申请 / 结果 / 提现 / 合同 */

// ═══════════════════════════════════════════════════════════
// 通用流程头部（步骤条 + 顶栏）
// ═══════════════════════════════════════════════════════════
const FlowHeader = ({ step, mono }) => (
  <>
    <TopBar active="apply" mono={mono} />
    <div style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--divider)', padding: '20px 32px', display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
      <Steps steps={["身份认证", "填写资料", "授信审核", "签署合同", "放款提现"]} current={step} />
    </div>
  </>
);

// ═══════════════════════════════════════════════════════════
// 登录页
// ═══════════════════════════════════════════════════════════
const ScreenLogin = () => {
  const [tab, setTab] = React.useState('sms');
  const [phone, setPhone] = React.useState('138 0013 8000');
  const [agree, setAgree] = React.useState(true);

  return (
    <div className="kt-root kt-screen" style={{ background: 'linear-gradient(135deg,#1F9E61 0%,#2BB673 60%,#57CC96 100%)' }}>
      {/* 顶部品牌条 */}
      <div style={{ padding: '24px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Logo monochrome size="md" />
        <div style={{ color: '#fff', opacity: .85, fontSize: 13 }}>
          客服热线 <span className="kt-num" style={{ fontWeight: 600 }}>400-880-9999</span>
        </div>
      </div>
      {/* 中心内容 */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div style={{ width: 880, background: 'var(--bg-surface)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,.25)', display: 'flex' }}>
          {/* 左：营销 */}
          <div style={{ width: 400, background: 'linear-gradient(160deg,#0F623B,#1F9E61)', color: '#fff', padding: 40, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em' }}>个人贷款<br/>极速申请</div>
            <div style={{ fontSize: 14, opacity: .8, marginTop: 12, lineHeight: 1.6 }}>线上申请 · 最快 30 分钟出额度<br/>持牌金融机构 · 资金安全合规</div>
            <Placeholder h={140} label="brand illustration" style={{ background: 'rgba(255,255,255,.08)', backgroundImage: 'repeating-linear-gradient(-45deg,rgba(255,255,255,.04) 0 6px,rgba(255,255,255,.0) 6px 12px)', color: 'rgba(255,255,255,.5)', marginTop: 32 }} />
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['最高额度', '500 万元'],
                ['最低利率', '3.2% 起'],
                ['最长期限', '36 期'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ opacity: .7 }}>{k}</span>
                  <span className="kt-num" style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          {/* 右：登录 */}
          <div style={{ flex: 1, padding: '44px 48px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>欢迎登录</div>
            <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 28 }}>使用手机号登录开泰银行贷款服务</div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 24, borderBottom: '1px solid var(--divider)' }}>
              {[['sms', '短信登录'], ['pwd', '密码登录']].map(([k, l]) => (
                <div key={k} onClick={() => setTab(k)} className={`kt-tab ${tab === k ? 'on' : ''}`} style={{ marginRight: 16 }}>{l}</div>
              ))}
            </div>
            <Field label="手机号" required>
              <TextInput value={phone} onChange={setPhone} prefix="+86" placeholder="请输入手机号" />
            </Field>
            <div style={{ height: 16 }} />
            {tab === 'sms' ? (
              <Field label="验证码" required>
                <TextInput placeholder="6 位数字验证码" suffix={<span className="kt-suffix-link">获取验证码</span>} />
              </Field>
            ) : (
              <Field label="密码" required>
                <TextInput type="password" placeholder="请输入密码" suffix={<Icon name="eye" size={16} color="var(--text-tertiary)"/>} />
              </Field>
            )}
            <Checkbox checked={agree} onChange={setAgree} style={{ marginTop: 20, fontSize: 13 }}>
              我已阅读并同意 <a className="kt-link">《用户服务协议》</a> 与 <a className="kt-link">《隐私政策》</a>
            </Checkbox>
            <Btn kind="primary" size="lg" block style={{ marginTop: 24 }}>登录</Btn>
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <a className="kt-link">注册新账号</a>
              <a className="kt-link">忘记密码</a>
            </div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,.7)', fontSize: 12, padding: '0 0 24px' }}>© 2026 开泰银行股份有限公司 · 沪 ICP 备 00000000 号</div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// 注册页
// ═══════════════════════════════════════════════════════════
const ScreenRegister = () => (
  <div className="kt-root kt-screen" style={{ background: 'linear-gradient(135deg,#1F9E61 0%,#2BB673 60%,#57CC96 100%)' }}>
    <div style={{ padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Logo monochrome />
      <div style={{ color: '#fff', fontSize: 13, opacity: .85 }}>已有账号？<a style={{ color: '#fff', textDecoration: 'underline', cursor: 'pointer' }}>立即登录</a></div>
    </div>
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: 480, background: '#fff', borderRadius: 16, padding: 40, boxShadow: '0 20px 60px rgba(0,0,0,.25)' }}>
        <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>注册账号</div>
        <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24 }}>创建您的开泰银行贷款账户</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Field label="手机号" required><TextInput placeholder="请输入手机号" prefix="+86" /></Field>
          <Field label="短信验证码" required><TextInput placeholder="6 位数字" suffix={<span className="kt-suffix-link">获取验证码</span>} /></Field>
          <Field label="设置登录密码" required hint="8-20 位，需包含数字与字母"><TextInput type="password" placeholder="字母+数字组合" /></Field>
          <Field label="确认密码" required><TextInput type="password" placeholder="再次输入密码" /></Field>
        </div>
        <Checkbox checked style={{ marginTop: 16, fontSize: 13 }}>我已阅读并同意 <a className="kt-link">《用户协议》《隐私政策》</a></Checkbox>
        <Btn kind="primary" size="lg" block style={{ marginTop: 24 }}>注册</Btn>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// KYC 1 - 身份证上传
// ═══════════════════════════════════════════════════════════
const ScreenKycId = () => {
  const [frontUp, setFront] = React.useState(true);
  const [backUp, setBack] = React.useState(false);
  return (
    <div className="kt-root kt-screen">
      <FlowHeader step={0} />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 880 }}>
          <PageHeader crumb={["首页", "贷款申请", "身份认证"]} title="身份证实名认证" />
          <Card style={{ padding: 32 }}>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>请上传清晰的身份证原件正反面照片，确保信息可读且四角完整</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {[
                ['人像面', 'front', frontUp, setFront],
                ['国徽面', 'back', backUp, setBack],
              ].map(([label, key, up, setUp]) => (
                <div key={key} onClick={() => setUp(!up)} style={{
                  height: 220, borderRadius: 12, border: `2px ${up ? 'solid var(--color-primary-300)' : 'dashed var(--border-strong)'}`,
                  background: up ? 'linear-gradient(135deg,#E9F8F1,#fff)' : 'var(--bg-subtle)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  position: 'relative', overflow: 'hidden',
                }}>
                  {up ? (
                    <div style={{ width: '85%', height: '78%', background: '#fff', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,.08)', padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {key === 'front' ? (
                            <>
                              <div style={{ display: 'flex', gap: 8 }}><span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>姓名</span><span style={{ fontSize: 13, fontWeight: 500 }}>张 明</span></div>
                              <div style={{ display: 'flex', gap: 8 }}><span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>性别</span><span style={{ fontSize: 12 }}>男 · 汉族</span></div>
                              <div style={{ display: 'flex', gap: 8 }}><span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>出生</span><span style={{ fontSize: 12 }} className="kt-num">1990.06.15</span></div>
                              <div style={{ display: 'flex', gap: 8 }}><span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>住址</span><span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>上海市浦东新区张江路 88 号</span></div>
                            </>
                          ) : (
                            <>
                              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-primary-700)' }}>中华人民共和国</div>
                              <div style={{ fontSize: 12 }}>居民身份证</div>
                              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 16 }}>签发机关 · 上海市公安局</div>
                              <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>有效期 <span className="kt-num">2020.01.01-2040.01.01</span></div>
                            </>
                          )}
                        </div>
                        {key === 'front' && <div style={{ width: 50, height: 64, background: 'var(--color-neutral-200)', borderRadius: 4 }} />}
                      </div>
                      {key === 'front' && <div style={{ fontSize: 10, fontFamily: 'ui-monospace,monospace', color: 'var(--text-secondary)' }} className="kt-num">公民身份号码 310115199006150123</div>}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', color: 'var(--text-tertiary)' }}>
                      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--bg-surface)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                        <Icon name="upload" size={20} color="var(--color-primary-500)" />
                      </div>
                      <div style={{ marginTop: 12, fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>点击上传{label}</div>
                      <div style={{ fontSize: 12, marginTop: 4 }}>支持 JPG / PNG · 5MB 以内</div>
                    </div>
                  )}
                  <div style={{ position: 'absolute', top: 12, left: 12, fontSize: 12, color: up ? 'var(--color-primary-600)' : 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {up ? <Icon name="check" size={14} color="var(--color-primary-500)" stroke={2.5}/> : <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--color-neutral-400)' }} />}
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, padding: 16, background: 'var(--color-info-bg)', borderRadius: 8, display: 'flex', gap: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
              <Icon name="info" size={16} color="var(--color-info)" />
              系统将自动识别身份证信息。识别完成后请核对，错误信息可手动修正后提交。
            </div>
            <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="姓名"><TextInput value="张 明" readOnly /></Field>
              <Field label="身份证号"><TextInput value="3101 1519 9006 1501 23" readOnly /></Field>
              <Field label="出生日期"><TextInput value="1990-06-15" readOnly /></Field>
              <Field label="证件有效期"><TextInput value="2020.01 - 2040.01" readOnly /></Field>
            </div>
            <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between' }}>
              <Btn kind="secondary">上一步</Btn>
              <Btn kind="primary" disabled={!(frontUp && backUp)}>下一步：人脸识别</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// KYC 2 - 人脸识别准备
// ═══════════════════════════════════════════════════════════
const ScreenKycFaceReady = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={0} />
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <Card style={{ width: 560, padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>人脸识别验证</div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 32 }}>请正对屏幕，确保光线充足，按提示完成动作验证</div>
        <FaceCircle state="idle" />
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
          {[
            ['确保面部完整出现在框内', 'check'],
            ['移除眼镜、口罩、帽子等遮挡', 'check'],
            ['保持光线均匀、避免逆光', 'check'],
          ].map(([t]) => <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Icon name="check" size={14} color="var(--color-primary-500)" stroke={2.5}/> {t}</div>)}
        </div>
        <Btn kind="primary" size="lg" block style={{ marginTop: 32 }}>开始检测</Btn>
      </Card>
    </div>
  </div>
);

const FaceCircle = ({ state, ring = true }) => {
  const ringColor = state === 'verifying' ? 'var(--color-primary-500)' : state === 'success' ? 'var(--color-primary-500)' : 'var(--border-strong)';
  return (
    <div style={{ position: 'relative', width: 200, height: 200, margin: '0 auto' }}>
      {ring && (
        <svg width="200" height="200" style={{ position: 'absolute', inset: 0 }}>
          <circle cx="100" cy="100" r="92" fill="none" stroke={ringColor} strokeWidth="4" strokeDasharray={state === 'verifying' ? '20 12' : '0'} style={{ animation: state === 'verifying' ? 'kt-spin 2s linear infinite' : 'none' }} />
        </svg>
      )}
      <div style={{
        position: 'absolute', inset: 16, borderRadius: '50%', overflow: 'hidden',
        background: 'linear-gradient(160deg,#E9F8F1,#C7EEDC)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      }}>
        {/* 头像剪影 */}
        <svg width="120" height="140" viewBox="0 0 120 140" style={{ marginBottom: -10 }}>
          <circle cx="60" cy="50" r="28" fill="var(--color-primary-600)" opacity=".55"/>
          <path d="M20 140 C20 105, 35 90, 60 90 S100 105, 100 140 Z" fill="var(--color-primary-600)" opacity=".55"/>
          {/* 蝴蝶结点缀 */}
          <path d="M52 100 L60 105 L68 100 L66 110 L54 110 Z" fill="var(--color-primary-700)"/>
        </svg>
      </div>
      {state === 'success' && (
        <div style={{ position: 'absolute', right: -4, bottom: -4, width: 48, height: 48, borderRadius: 24, background: 'var(--color-primary-500)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
          <Icon name="check" size={24} color="#fff" stroke={3}/>
        </div>
      )}
      <style>{`@keyframes kt-spin { from { transform: rotate(0); } to { transform: rotate(360deg); } } circle { transform-origin: center; }`}</style>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// KYC 3 - 人脸识别中
// ═══════════════════════════════════════════════════════════
const ScreenKycFaceActive = () => (
  <div className="kt-root kt-screen" style={{ background: '#1a1f2c' }}>
    <div style={{ padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Logo monochrome />
      <div style={{ color: 'rgba(255,255,255,.7)', fontSize: 13 }}>验证中 · 请勿退出</div>
    </div>
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ position: 'relative', width: 320, height: 320, margin: '0 auto' }}>
          <svg width="320" height="320" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="160" cy="160" r="148" fill="none" stroke="rgba(43,182,115,.2)" strokeWidth="3"/>
            <circle cx="160" cy="160" r="148" fill="none" stroke="var(--color-primary-500)" strokeWidth="3" strokeDasharray="200 730" strokeLinecap="round" style={{ animation: 'kt-rot 2.4s linear infinite', transformOrigin: 'center' }}/>
          </svg>
          <div style={{ position: 'absolute', inset: 28, borderRadius: '50%', overflow: 'hidden', background: '#3D4554', filter: 'blur(8px)' }} />
          <div style={{ position: 'absolute', inset: 28, borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            <svg width="200" height="220" viewBox="0 0 120 140" style={{ opacity: .35 }}>
              <circle cx="60" cy="50" r="28" fill="#fff"/>
              <path d="M20 140 C20 105, 35 90, 60 90 S100 105, 100 140 Z" fill="#fff"/>
            </svg>
          </div>
        </div>
        <div style={{ marginTop: 32, color: '#fff', fontSize: 20, fontWeight: 500 }}>请缓慢眨眼</div>
        <div style={{ marginTop: 8, color: 'rgba(255,255,255,.5)', fontSize: 14 }}>正在识别面部特征...</div>
        <style>{`@keyframes kt-rot { from { transform: rotate(0); } to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// KYC 4 - 认证完成
// ═══════════════════════════════════════════════════════════
const ScreenKycDone = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={0} />
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <Card style={{ width: 480, padding: 40, textAlign: 'center' }}>
        <FaceCircle state="success" ring={false} />
        <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600 }}>认证成功</div>
        <div style={{ marginTop: 8, fontSize: 14, color: 'var(--text-secondary)' }}>已完成身份核验，您可以继续填写贷款资料</div>
        <div style={{ marginTop: 24, padding: 16, background: 'var(--bg-subtle)', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, textAlign: 'left' }}>
          {[['姓名', '张 明'], ['身份证号', '3101 1519 9006 1501 23'], ['认证时间', '2026.05.13 14:32']].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
              <span className="kt-num" style={{ fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>
        <Btn kind="primary" size="lg" block style={{ marginTop: 24 }}>填写贷款资料</Btn>
      </Card>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// 产品选择
// ═══════════════════════════════════════════════════════════
const ScreenProducts = () => {
  const products = [
    { tag: '小额信贷', name: '闪电贷', range: '1 万 - 30 万', rate: '4.50%', period: '12-36 期', desc: '凭信用即可申请，无需抵押', features: ['纯线上申请', '最快 30 分钟放款', '随借随还'], color: '#2BB673', tone: '#E9F8F1' },
    { tag: '中额经营贷', name: '业主贷', range: '30 万 - 100 万', rate: '3.80%', period: '12-36 期', desc: '面向个体工商户与小微企业主', features: ['线上 + 线下', '需提供经营证明', '当面核保'], color: '#1F9E61', tone: '#C7EEDC' },
    { tag: '大额抵押贷', name: '安居贷', range: '100 万 - 500 万', rate: '3.20%', period: '12-36 期', desc: '以房产作为抵押，额度高利率优', features: ['线下面核', '需提供房产证', '专属客户经理'], color: '#16804E', tone: '#8FDDB9' },
  ];
  return (
    <div className="kt-root kt-screen">
      <FlowHeader step={1} />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <PageHeader title="选择贷款产品" crumb={["首页", "贷款申请", "选择产品"]} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {products.map((p, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid var(--divider)', borderRadius: 12, padding: 24, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: p.color }} />
                <Badge kind="success" >{p.tag}</Badge>
                <div style={{ marginTop: 12, fontSize: 22, fontWeight: 600 }}>{p.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4, marginBottom: 20 }}>{p.desc}</div>
                <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>额度范围</div>
                    <div className="kt-num" style={{ fontSize: 17, fontWeight: 600, marginTop: 2 }}>{p.range}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>年利率</div>
                    <div className="kt-num" style={{ fontSize: 17, fontWeight: 600, color: p.color, marginTop: 2 }}>{p.rate} 起</div>
                  </div>
                </div>
                <div style={{ padding: 12, background: p.tone, borderRadius: 8, fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 4 }}>还款期限</div>
                  <span className="kt-num" style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: 14 }}>{p.period}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                  {p.features.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                      <Icon name="check" size={14} color={p.color} stroke={2.5}/> {f}
                    </div>
                  ))}
                </div>
                <Btn kind={i === 0 ? 'primary' : 'secondary'} block>立即申请</Btn>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, padding: 20, background: 'var(--color-warning-bg)', borderRadius: 12, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <Icon name="info" size={18} color="var(--color-warning)" />
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--text-primary)' }}>温馨提示：</strong>具体利率、额度与期限以银行审批结果为准。本平台贷款均由开泰银行股份有限公司直接发放，所有费用透明公开，无前置费用。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {
  FlowHeader, ScreenLogin, ScreenRegister,
  ScreenKycId, ScreenKycFaceReady, ScreenKycFaceActive, ScreenKycDone,
  ScreenProducts, FaceCircle,
});
