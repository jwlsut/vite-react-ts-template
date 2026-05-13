/* 流程屏 2/3: 申请表 / 授权 / 审核结果 / 提现 / 合同 / 放款成功 */

// ═══════════════════════════════════════════════════════════
// 申请表（资料填写）
// ═══════════════════════════════════════════════════════════
const ScreenApplyForm = () => {
  const [section, setSection] = React.useState('basic');
  const sections = [
    { id: 'basic', label: '基本信息' },
    { id: 'contact', label: '联系信息' },
    { id: 'work', label: '工作收入' },
    { id: 'asset', label: '资产负债' },
    { id: 'emerg', label: '紧急联系人' },
  ];
  return (
    <div className="kt-root kt-screen">
      <FlowHeader step={1} />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <PageHeader title="填写贷款资料" crumb={["首页", "贷款申请", "资料填写"]} extra={
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--text-secondary)' }}>
              <div className="kt-progress" style={{ width: 140 }}>
                <div className="kt-progress-fill" style={{ width: '40%' }} />
              </div>
              <span><strong style={{ color: 'var(--color-primary-600)' }} className="kt-num">2/5</strong> 个模块</span>
            </div>
          }/>
          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24 }}>
            {/* 侧边定位 */}
            <Card pad={false} style={{ padding: 12, alignSelf: 'flex-start', position: 'sticky', top: 0 }}>
              {sections.map((s, i) => (
                <div key={s.id} onClick={() => setSection(s.id)} style={{
                  padding: '10px 14px', borderRadius: 6, fontSize: 13, fontWeight: 500,
                  color: section === s.id ? 'var(--color-primary-700)' : 'var(--text-secondary)',
                  background: section === s.id ? 'var(--color-primary-50)' : 'transparent',
                  display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: 2,
                }}>
                  <span className="kt-num" style={{ width: 20, height: 20, borderRadius: 10, background: i < 2 ? 'var(--color-primary-500)' : 'var(--color-neutral-200)', color: i < 2 ? '#fff' : 'var(--text-tertiary)', fontSize: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                    {i < 2 ? <Icon name="check" size={10} stroke={3} /> : i + 1}
                  </span>
                  {s.label}
                </div>
              ))}
            </Card>
            {/* 主表单 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>基本信息</h3>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '0 0 20px' }}>已从身份证识别自动填入，请核对修正</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
                  <Field label="姓名" required><TextInput value="张 明" readOnly /></Field>
                  <Field label="身份证号" required><TextInput value="3101 1519 9006 1501 23" readOnly /></Field>
                  <Field label="性别" required><Select value="男" /></Field>
                  <Field label="出生日期" required><TextInput value="1990-06-15" readOnly /></Field>
                  <Field label="婚姻状况" required><Select value="已婚" /></Field>
                  <Field label="学历" required><Select value="本科" /></Field>
                  <Field label="户籍地址" required><Select value="上海市浦东新区" /></Field>
                  <Field label="居住状况" required><Select value="自有住房（按揭中）" /></Field>
                </div>
              </Card>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px' }}>联系信息</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
                  <Field label="手机号" required><TextInput value="138 0013 8000" /></Field>
                  <Field label="电子邮箱"><TextInput value="zhangming@example.com" /></Field>
                  <Field label="居住地址" required style={{ gridColumn: '1 / -1' }}>
                    <TextInput value="上海市 浦东新区 张江路 88 号 5-201 室" />
                  </Field>
                  <Field label="居住时长" required><Select value="3 年以上" /></Field>
                  <Field label="家庭固话"><TextInput placeholder="选填" /></Field>
                </div>
              </Card>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px' }}>工作收入信息 <Badge kind="warning" >待填写</Badge></h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
                  <Field label="工作性质" required><Select placeholder="请选择" /></Field>
                  <Field label="单位名称" required><TextInput placeholder="请输入完整公司名称" /></Field>
                  <Field label="单位电话" required><TextInput placeholder="区号-号码" /></Field>
                  <Field label="所属行业" required><Select placeholder="请选择" /></Field>
                  <Field label="职务" required><TextInput placeholder="请输入职务" /></Field>
                  <Field label="月收入（税后）" required><TextInput placeholder="请输入金额" suffix="元/月" /></Field>
                  <Field label="工作年限" required><Select placeholder="请选择" /></Field>
                  <Field label="单位地址" required style={{ gridColumn: '1 / -1' }}><TextInput placeholder="请输入完整地址" /></Field>
                </div>
              </Card>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>本次借款用途</h3>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '0 0 16px' }}>请如实选择借款用途，将影响您的授信结果</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
                  {['日常消费', '装修购置', '教育培训', '医疗', '旅游', '婚庆', '经营周转', '其他'].map((u, i) => (
                    <label key={u} style={{ padding: '12px 14px', border: `1px solid ${i === 0 ? 'var(--color-primary-500)' : 'var(--border-default)'}`, borderRadius: 8, background: i === 0 ? 'var(--color-primary-50)' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                      <span className={`kt-radio ${i === 0 ? 'on' : ''}`} />
                      {u}
                    </label>
                  ))}
                </div>
              </Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <Btn kind="secondary">上一步</Btn>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Btn kind="ghost">保存草稿</Btn>
                  <Btn kind="primary">下一步：信息授权</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// 信息授权
// ═══════════════════════════════════════════════════════════
const ScreenAuthorize = () => {
  const auths = [
    { name: '个人征信查询授权书', desc: '查询、保存、使用您的个人征信信息', required: true },
    { name: '个人信息收集与使用授权书', desc: '收集您的身份、联系、职业、资产等信息', required: true },
    { name: '运营商数据授权书', desc: '获取近 6 个月通话与基础消费数据', required: true },
    { name: '银行流水查询授权书', desc: '获取您本人名下银行账户近 12 个月流水', required: false },
    { name: '公积金 / 社保数据授权书', desc: '获取您本人公积金与社保缴纳记录', required: false },
  ];
  return (
    <div className="kt-root kt-screen">
      <FlowHeader step={1} />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <PageHeader title="信息授权" crumb={["首页", "贷款申请", "信息授权"]} />
          <Card>
            <div style={{ display: 'flex', gap: 10, padding: 16, background: 'var(--color-info-bg)', borderRadius: 8, marginBottom: 24, fontSize: 13 }}>
              <Icon name="info" size={16} color="var(--color-info)" />
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>为完成贷款审核，需获取您的相关授权。<strong style={{ color: 'var(--text-primary)' }}>带星号 (*) 项为必选</strong>，其余为选填（提供后可显著提升通过率与额度）。</div>
            </div>
            {auths.map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 0', borderBottom: i < auths.length - 1 ? '1px solid var(--divider)' : 'none' }}>
                <Checkbox checked={a.required || i === 3} onChange={() => {}}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <a className="kt-link" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>《{a.name}》</a>
                    {a.required && <Badge kind="danger">必选</Badge>}
                  </span>
                </Checkbox>
                <div style={{ flex: 1, fontSize: 13, color: 'var(--text-tertiary)' }}>{a.desc}</div>
                <Icon name="chevron" size={14} color="var(--text-tertiary)" />
              </div>
            ))}
            <div style={{ marginTop: 28, padding: 20, background: 'var(--bg-subtle)', borderRadius: 8, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8, maxHeight: 160, overflow: 'auto' }} className="kt-scroll">
              <strong style={{ color: 'var(--text-primary)' }}>授权声明摘要</strong><br/>
              本人理解并同意，开泰银行股份有限公司（以下简称"开泰银行"）为评估本人的信用状况、决定是否提供本次贷款服务及确定贷款条件，需要查询、收集、使用、加工、传输、提供、公开本人的个人信息。本授权自本人签署之日起生效，至本次贷款合同项下全部债务清偿完毕之日终止。本人理解，撤回授权将导致开泰银行无法继续提供本次贷款服务，已发生的法律关系不受影响。本人保证所提供信息真实、准确、完整，如有变化将及时告知开泰银行。本授权适用《中华人民共和国民法典》《中华人民共和国个人信息保护法》《征信业管理条例》等相关法律法规。
            </div>
            <Checkbox checked style={{ marginTop: 20, fontSize: 14, color: 'var(--text-primary)' }}>
              我已逐项阅读、理解并同意上述全部授权内容
            </Checkbox>
            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between' }}>
              <Btn kind="secondary">上一步</Btn>
              <Btn kind="primary">同意并继续</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// 审核中
// ═══════════════════════════════════════════════════════════
const ScreenProcessing = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={2} />
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <Card style={{ width: 560, padding: 40, textAlign: 'center' }}>
        <div style={{ width: 100, height: 100, margin: '0 auto', borderRadius: 50, background: 'var(--color-primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <svg width="100" height="100" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="50" cy="50" r="44" fill="none" stroke="var(--color-primary-200)" strokeWidth="3" strokeDasharray="40 240" strokeLinecap="round" style={{ animation: 'kt-rot 1.6s linear infinite', transformOrigin: 'center' }}/>
          </svg>
          <Icon name="doc" size={36} color="var(--color-primary-600)" />
        </div>
        <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600 }}>申请已提交</div>
        <div style={{ marginTop: 8, fontSize: 14, color: 'var(--text-secondary)' }}>正在审核您的贷款申请，预计 <span style={{ color: 'var(--color-primary-700)', fontWeight: 600 }} className="kt-num">1-3</span> 个工作日内出具结果</div>
        <div style={{ marginTop: 28, padding: 20, background: 'var(--bg-subtle)', borderRadius: 8, textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <span style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--color-primary-500)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={12} stroke={3}/></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>资料已提交</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">2026.05.13 14:35</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <span style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--color-primary-500)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={12} stroke={3}/></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>系统初审通过</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">2026.05.13 14:36</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <span style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--color-primary-500)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', animation: 'kt-pulse 1.6s ease-out infinite' }}><Icon name="refresh" size={12} stroke={2.5}/></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-primary-700)' }}>人工复核中</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>由专员核查您的资料</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: .5 }}>
            <span style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--color-neutral-200)' }} />
            <div style={{ flex: 1, fontSize: 13 }}>结果通知</div>
          </div>
        </div>
        <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Btn kind="secondary">返回首页</Btn>
          <Btn kind="primary">查看申请进度</Btn>
        </div>
        <style>{`@keyframes kt-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(43,182,115,.4); } 50% { box-shadow: 0 0 0 8px rgba(43,182,115,0); } }`}</style>
      </Card>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// 授信通过
// ═══════════════════════════════════════════════════════════
const ScreenApproved = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={2} />
    <div style={{ flex: 1, padding: '32px 40px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 720 }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {/* 头部：大额度卡 */}
          <div style={{ padding: 36, background: 'linear-gradient(135deg,#1F9E61,#2BB673)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,.08)' }}/>
            <div style={{ position: 'absolute', right: 40, bottom: -60, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,.06)' }}/>
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 24, height: 24, borderRadius: 12, background: 'rgba(255,255,255,.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={14} color="#fff" stroke={3}/>
                </div>
                <span style={{ fontSize: 14, opacity: .9 }}>恭喜，授信审核已通过</span>
              </div>
              <div style={{ fontSize: 14, opacity: .85, marginTop: 12 }}>您的可借额度</div>
              <div style={{ marginTop: 4 }}><Money value={100000} size="xl" color="#fff" /></div>
              <div style={{ display: 'flex', gap: 32, marginTop: 24 }}>
                {[
                  ['年利率', '4.50%'],
                  ['可选期限', '12-36 期'],
                  ['授信有效期', '12 个月'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 12, opacity: .7 }}>{k}</div>
                    <div className="kt-num" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* 详情 */}
          <div style={{ padding: 28 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px' }}>授信详情</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '12px 32px', fontSize: 14 }}>
              {[
                ['授信产品', '闪电贷'],
                ['授信编号', 'KT202605130001'],
                ['授信时间', '2026.05.13 15:20'],
                ['到期时间', '2027.05.13'],
                ['还款方式', '等额本息 / 等额本金'],
                ['提前还款', '免违约金'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--divider)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                  <span className="kt-num" style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, padding: 16, background: 'var(--color-warning-bg)', borderRadius: 8, fontSize: 13, color: 'var(--text-secondary)', display: 'flex', gap: 10 }}>
              <Icon name="info" size={16} color="var(--color-warning)"/>
              <div>授信额度可分多次提现，请合理规划。每次提现需签署相应借款合同与放款协议。</div>
            </div>
            <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
              <Btn kind="secondary" block>稍后再说</Btn>
              <Btn kind="primary" block>立即提现</Btn>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// 审核未通过
// ═══════════════════════════════════════════════════════════
const ScreenRejected = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={2} />
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <Card style={{ width: 560, padding: 40, textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, margin: '0 auto', borderRadius: 40, background: 'var(--color-danger-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={36} color="var(--color-danger)" stroke={2.5}/>
        </div>
        <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600 }}>很抱歉，本次审核未通过</div>
        <div style={{ marginTop: 8, fontSize: 14, color: 'var(--text-secondary)' }}>您可以在 <span className="kt-num" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>30 天</span> 后再次申请</div>
        <div style={{ marginTop: 28, padding: 20, background: 'var(--color-danger-bg)', borderRadius: 8, textAlign: 'left', fontSize: 13, lineHeight: 1.8 }}>
          <div style={{ fontWeight: 600, color: '#B23838', marginBottom: 6 }}>主要原因</div>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)' }}>
            <li>当前征信报告中未结清账户数量较多</li>
            <li>近 3 个月有多次硬查询记录</li>
            <li>申请收入与缴税记录差异较大</li>
          </ul>
        </div>
        <div style={{ marginTop: 16, fontSize: 12, color: 'var(--text-tertiary)' }}>具体原因请咨询客户经理，热线 <span className="kt-num">400-880-9999</span></div>
        <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Btn kind="secondary">返回首页</Btn>
          <Btn kind="primary">联系客服</Btn>
        </div>
      </Card>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// 提现 - 填写金额
// ═══════════════════════════════════════════════════════════
const ScreenWithdrawAmount = () => {
  const [amt, setAmt] = React.useState(50000);
  const [period, setPeriod] = React.useState(12);
  const [repay, setRepay] = React.useState('aps');
  const monthly = (amt * (1 + 0.045 * period / 12)) / period;
  return (
    <div className="kt-root kt-screen">
      <FlowHeader step={3} />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <PageHeader title="申请提现" crumb={["首页", "我的贷款", "提现"]} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* 额度 */}
              <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>可用额度</div>
                    <Money value={100000} size="lg" color="var(--color-primary-600)" />
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>已用 / 总额度</div>
                    <div className="kt-num" style={{ fontSize: 16, fontWeight: 500, marginTop: 6 }}>¥ 0.00 / ¥ 100,000</div>
                  </div>
                </div>
                <div className="kt-progress"><div className="kt-progress-fill" style={{ width: `${amt / 100000 * 100}%` }}/></div>
                <Field label="提现金额" required style={{ marginTop: 24 }}>
                  <div className="kt-input-affix" style={{ height: 56, fontSize: 24 }}>
                    <span style={{ fontSize: 20, fontWeight: 500 }}>¥</span>
                    <input type="number" value={amt} onChange={(e) => setAmt(+e.target.value || 0)} style={{ fontSize: 24, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }} className="kt-num" />
                  </div>
                </Field>
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-tertiary)' }}>最小可提 ¥1,000，最大可提 <span className="kt-num">¥100,000</span></div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  {[10000, 30000, 50000, 100000].map((v) => (
                    <div key={v} onClick={() => setAmt(v)} style={{
                      padding: '6px 12px', border: `1px solid ${amt === v ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                      borderRadius: 16, fontSize: 13, cursor: 'pointer',
                      background: amt === v ? 'var(--color-primary-50)' : '#fff',
                      color: amt === v ? 'var(--color-primary-700)' : 'var(--text-secondary)',
                    }} className="kt-num">¥{(v/10000)}万</div>
                  ))}
                </div>
              </Card>
              {/* 期限 + 还款方式 */}
              <Card>
                <Field label="借款期限" required>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
                    {[3, 6, 12, 24, 36].map((p) => (
                      <div key={p} onClick={() => setPeriod(p)} style={{
                        padding: '12px 0', textAlign: 'center', borderRadius: 8, cursor: 'pointer',
                        border: `1px solid ${period === p ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                        background: period === p ? 'var(--color-primary-50)' : '#fff',
                        color: period === p ? 'var(--color-primary-700)' : 'var(--text-primary)',
                        fontWeight: 500,
                      }}>
                        <div className="kt-num" style={{ fontSize: 16, fontWeight: 600 }}>{p}</div>
                        <div style={{ fontSize: 11, marginTop: 2, color: 'var(--text-tertiary)' }}>期 / 月</div>
                      </div>
                    ))}
                  </div>
                </Field>
                <Field label="还款方式" required style={{ marginTop: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      ['aps', '等额本息', '每月还款金额相同'],
                      ['apr', '等额本金', '每月本金相同，利息递减'],
                      ['eor', '先息后本', '每月还利息，到期还本金'],
                    ].map(([k, name, hint]) => (
                      <label key={k} onClick={() => setRepay(k)} style={{
                        padding: '14px 16px', border: `1px solid ${repay === k ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                        borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                        background: repay === k ? 'var(--color-primary-50)' : '#fff',
                      }}>
                        <span className={`kt-radio ${repay === k ? 'on' : ''}`} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 500 }}>{name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{hint}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </Field>
              </Card>
              {/* 收款卡 + 用途 */}
              <Card>
                <Field label="收款银行卡" required>
                  <div style={{ padding: 16, border: '1px solid var(--color-primary-300)', background: 'linear-gradient(120deg,#E9F8F1,#fff)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 8, background: '#1F9E61', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                      <Icon name="bank" size={20} color="#fff"/>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>开泰银行 · 储蓄卡</div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">**** **** **** 6234</div>
                    </div>
                    <Badge kind="success">默认</Badge>
                    <a className="kt-link" style={{ fontSize: 13 }}>更换</a>
                  </div>
                </Field>
                <Field label="借款用途" required style={{ marginTop: 16 }}>
                  <Select value="日常消费" />
                </Field>
              </Card>
            </div>
            {/* 摘要 */}
            <Card style={{ position: 'sticky', top: 24, padding: 24 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 16px', color: 'var(--text-secondary)' }}>借款摘要</h3>
              <div style={{ padding: 16, background: 'var(--color-primary-50)', borderRadius: 8, marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>预估月供</div>
                <div style={{ marginTop: 4 }}><Money value={monthly} size="lg" color="var(--color-primary-700)" /></div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>仅为预估，最终以合同为准</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                {[
                  ['借款本金', `¥${amt.toLocaleString()}.00`],
                  ['借款期限', `${period} 期`],
                  ['年利率', '4.50%'],
                  ['年化综合费率', '4.62% (APR)'],
                  ['利息总额', `¥${(amt * 0.045 * period / 12).toLocaleString('zh-CN', {maximumFractionDigits: 0})}`],
                  ['应还总额', `¥${(amt * (1 + 0.045 * period / 12)).toLocaleString('zh-CN', {maximumFractionDigits: 0})}`],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                    <span className="kt-num" style={{ fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
              <Checkbox checked style={{ marginTop: 20, fontSize: 12, alignItems: 'flex-start' }}>
                <span style={{ lineHeight: 1.5 }}>我已阅读并同意 <a className="kt-link">《借款合同》</a> 与 <a className="kt-link">《放款协议》</a></span>
              </Checkbox>
              <Btn kind="primary" size="lg" block style={{ marginTop: 16 }}>下一步：签署合同</Btn>
              <div style={{ marginTop: 12, fontSize: 11, color: 'var(--text-tertiary)', textAlign: 'center' }}>资金 24 小时内到账</div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// 提现 - 合同签署
// ═══════════════════════════════════════════════════════════
const ScreenContract = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={3} />
    <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <PageHeader title="签署借款合同" crumb={["首页", "我的贷款", "提现", "签署合同"]} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'flex-start' }}>
          <Card style={{ padding: 0 }}>
            <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>个人借款合同</h3>
              <span className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>编号 KT-CB-202605130001</span>
            </div>
            <div style={{ padding: 28, maxHeight: 520, overflow: 'auto', fontSize: 13, lineHeight: 1.9, color: 'var(--text-secondary)' }} className="kt-scroll">
              <div style={{ textAlign: 'center', fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>个人借款合同</div>
              <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 20 }}>合同编号：KT-CB-202605130001</div>
              <p><strong style={{ color: 'var(--text-primary)' }}>贷款人 (甲方)：</strong>开泰银行股份有限公司 上海分行</p>
              <p><strong style={{ color: 'var(--text-primary)' }}>借款人 (乙方)：</strong>张明 · 身份证号 310115********0123</p>
              <p style={{ marginTop: 16 }}><strong style={{ color: 'var(--text-primary)' }}>第一条 借款金额、利率与期限</strong></p>
              <p>1.1 借款本金：人民币 <strong style={{ color: 'var(--color-primary-700)' }}>伍万元整 (¥50,000.00)</strong>。</p>
              <p>1.2 年利率：<strong className="kt-num" style={{ color: 'var(--color-primary-700)' }}>4.50%</strong>，年化综合费率 (APR) <strong className="kt-num">4.62%</strong>。</p>
              <p>1.3 借款期限：自首次放款日起 <strong className="kt-num">12 个月</strong>，到期日 2027.05.13。</p>
              <p style={{ marginTop: 16 }}><strong style={{ color: 'var(--text-primary)' }}>第二条 还款方式</strong></p>
              <p>2.1 还款方式：等额本息。乙方应于每月 <strong className="kt-num">13 日</strong>偿还本期应还本金及利息，金额为 <strong className="kt-num">¥4,265.27</strong>。</p>
              <p>2.2 自动还款授权：乙方授权甲方于每期还款日从指定还款账户中自动扣划应还款项。</p>
              <p style={{ marginTop: 16 }}><strong style={{ color: 'var(--text-primary)' }}>第三条 提前还款</strong></p>
              <p>3.1 乙方可随时申请部分或全额提前还款，提前还款不收取违约金。</p>
              <p>3.2 提前还款金额优先冲抵未到期本金，已发生利息按实际占用天数计收。</p>
              <p style={{ marginTop: 16 }}><strong style={{ color: 'var(--text-primary)' }}>第四条 违约责任</strong></p>
              <p>4.1 乙方未按约定按期足额偿还本金或利息的，自逾期之日起按合同约定利率的 <strong className="kt-num">1.5 倍</strong>计收逾期利息。</p>
              <p>4.2 连续逾期 90 日以上的，甲方有权宣布全部贷款本息提前到期，并提起诉讼或仲裁。</p>
              <p style={{ marginTop: 16 }}><strong style={{ color: 'var(--text-primary)' }}>第五条 其他</strong></p>
              <p>5.1 本合同自双方电子签署之日起生效。</p>
              <p>5.2 因履行本合同发生争议的，由甲方所在地有管辖权的人民法院管辖。</p>
              <p>5.3 本合同未尽事宜，按中华人民共和国相关法律法规及甲方业务规则执行。</p>
              <div style={{ marginTop: 24, padding: 16, background: 'var(--color-warning-bg)', borderRadius: 8 }}>
                <strong style={{ color: '#B57300' }}>⚠ 风险提示：</strong>请您审慎评估自身还款能力，避免过度负债。逾期还款将影响您的个人征信记录。
              </div>
            </div>
          </Card>
          <Card style={{ position: 'sticky', top: 24, padding: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 16px', color: 'var(--text-secondary)' }}>关键条款</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
              {[
                ['借款金额', '¥50,000.00', false],
                ['年利率', '4.50%', false],
                ['期限', '12 期 / 等额本息', false],
                ['月供', '¥4,265.27', true],
                ['到账卡', '开泰 *6234', false],
                ['首期还款日', '2026.06.13', false],
              ].map(([k, v, hi]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--divider)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                  <span className="kt-num" style={{ fontWeight: 600, color: hi ? 'var(--color-primary-700)' : 'inherit' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, padding: 12, background: 'var(--bg-subtle)', borderRadius: 8, fontSize: 12 }}>
              <div style={{ fontWeight: 500, marginBottom: 4 }}>短信验证签署</div>
              <div style={{ color: 'var(--text-tertiary)', marginBottom: 8 }}>验证码已发送至 138****8000</div>
              <div style={{ display: 'flex', gap: 6 }}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} style={{ flex: 1, height: 38, border: '1px solid var(--border-default)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 600 }} className="kt-num">{i <= 3 ? Math.floor(Math.random() * 10) : ''}</div>
                ))}
              </div>
              <a className="kt-link" style={{ fontSize: 12, marginTop: 8, display: 'inline-block' }}>56s 后重新发送</a>
            </div>
            <Checkbox checked style={{ marginTop: 16, fontSize: 12, alignItems: 'flex-start' }}>
              <span style={{ lineHeight: 1.5 }}>我已认真阅读并完全理解上述合同条款</span>
            </Checkbox>
            <Btn kind="primary" size="lg" block style={{ marginTop: 16 }}>确认签署合同</Btn>
            <Btn kind="ghost" block style={{ marginTop: 8 }}>下载合同 PDF</Btn>
          </Card>
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// 提现成功
// ═══════════════════════════════════════════════════════════
const ScreenWithdrawDone = () => (
  <div className="kt-root kt-screen">
    <FlowHeader step={4} />
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <Card style={{ width: 560, padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: 32, background: 'linear-gradient(160deg,#E9F8F1 0%,#fff 60%)', textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, margin: '0 auto', borderRadius: 32, background: 'var(--color-primary-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(43,182,115,.3)' }}>
            <Icon name="check" size={36} color="#fff" stroke={3}/>
          </div>
          <div style={{ marginTop: 16, fontSize: 22, fontWeight: 600 }}>提现申请已提交</div>
          <div style={{ marginTop: 6, fontSize: 13, color: 'var(--text-secondary)' }}>资金将在 <strong style={{ color: 'var(--color-primary-700)' }}>2 小时内</strong>到达您的银行卡</div>
          <div style={{ marginTop: 20 }}><Money value={50000} size="xl" color="var(--text-primary)" /></div>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
            {[
              ['交易单号', 'KT202605131534001'],
              ['到账银行卡', '开泰银行 储蓄卡 *6234'],
              ['借款金额', '¥50,000.00'],
              ['借款期限', '12 期'],
              ['首期还款日', '2026.06.13'],
              ['月还款额', '¥4,265.27'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                <span className="kt-num" style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <Btn kind="secondary" block>查看合同</Btn>
            <Btn kind="primary" block>查看还款计划</Btn>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

Object.assign(window, {
  ScreenApplyForm, ScreenAuthorize, ScreenProcessing,
  ScreenApproved, ScreenRejected,
  ScreenWithdrawAmount, ScreenContract, ScreenWithdrawDone,
});
