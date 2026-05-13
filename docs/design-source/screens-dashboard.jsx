/* 个人中心 / 还款 / 提前结清 等贷后屏 */

// ═══════════════════════════════════════════════════════════
// 概览 / Dashboard
// ═══════════════════════════════════════════════════════════
const ScreenOverview = () => (
  <div className="kt-root kt-screen">
    <TopBar active="my" />
    <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
      <SideNav active="overview" />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1 }}>
        <PageHeader title="个人贷款概览" extra={<Btn kind="primary">申请新贷款</Btn>} />
        <div style={{ padding: '0 32px 32px' }}>
          {/* KPI 卡片 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
            {[
              ['总授信额度', 100000, 'success', '可用 ¥50,000'],
              ['在贷本金', 45734.73, 'info', '1 笔进行中'],
              ['本月应还', 4265.27, 'warning', '5/31 到期'],
              ['已还总额', 4265.27, 'neutral', '本月已还 1 期'],
            ].map(([k, v, kind, hint]) => (
              <Card key={k} style={{ padding: 20 }}>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                <div style={{ marginTop: 8 }}><Money value={v} size="md"/></div>
                <div style={{ marginTop: 8 }}><Badge kind={kind}>{hint}</Badge></div>
              </Card>
            ))}
          </div>
          {/* 主区：当前在贷 + 临近还款 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
            <Card pad={false}>
              <div className="kt-card-header">
                <div className="kt-card-title">当前在贷</div>
                <a className="kt-link" style={{ fontSize: 13 }}>查看全部 ›</a>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ padding: 20, borderRadius: 10, border: '1px solid var(--color-primary-200)', background: 'linear-gradient(120deg,#E9F8F1 0%,#fff 100%)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <Badge kind="success">闪电贷</Badge>
                        <Badge kind="neutral">等额本息</Badge>
                      </div>
                      <div className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>合同 KT-CB-202605130001</div>
                    </div>
                    <Btn kind="ghost" size="sm">详情 ›</Btn>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>剩余本金</div>
                      <div style={{ marginTop: 4 }}><Money value={45734.73} size="md" color="var(--color-primary-700)"/></div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>下期应还</div>
                      <div style={{ marginTop: 4 }}><Money value={4265.27} size="md"/></div>
                      <div style={{ fontSize: 11, color: 'var(--color-warning)', marginTop: 2 }} className="kt-num">2026-06-13 还款日</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>已还期数</div>
                      <div className="kt-num" style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>1 <span style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>/ 12</span></div>
                    </div>
                  </div>
                  <div className="kt-progress" style={{ marginTop: 16 }}>
                    <div className="kt-progress-fill" style={{ width: '8.3%' }}/>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                    <Btn kind="primary" size="sm">立即还款</Btn>
                    <Btn kind="secondary" size="sm">还款计划</Btn>
                    <Btn kind="ghost" size="sm">提前结清</Btn>
                  </div>
                </div>
                {/* 第二条 已结清 */}
                <div style={{ marginTop: 12, padding: 16, borderRadius: 10, border: '1px solid var(--divider)', background: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--color-neutral-200)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="check" size={18} color="var(--text-tertiary)" stroke={2.5}/>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>闪电贷 · ¥30,000</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }} className="kt-num">已于 2025.12.13 全部结清</div>
                  </div>
                  <Badge kind="neutral">已结清</Badge>
                </div>
              </div>
            </Card>
            <Card pad={false}>
              <div className="kt-card-header">
                <div className="kt-card-title">下次还款</div>
                <Badge kind="warning" dot>5 日后</Badge>
              </div>
              <div style={{ padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>应还金额</div>
                <div style={{ marginTop: 8 }}><Money value={4265.27} size="lg"/></div>
                <div className="kt-num" style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>2026-06-13</div>
                <Btn kind="primary" block style={{ marginTop: 20 }}>立即还款</Btn>
                <Btn kind="ghost" block style={{ marginTop: 8 }}>设置自动扣款</Btn>
                <div style={{ marginTop: 16, padding: 12, background: 'var(--color-info-bg)', borderRadius: 6, fontSize: 12, color: 'var(--text-secondary)', textAlign: 'left' }}>
                  <Icon name="info" size={14} color="var(--color-info)"/> 已开启短信提醒，将于还款日前 3 天发送
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// 还款计划
// ═══════════════════════════════════════════════════════════
const ScreenRepayPlan = () => {
  const installments = Array.from({ length: 12 }, (_, i) => {
    const principal = 50000;
    const monthly = 4265.27;
    const remaining = principal - (monthly - 187.5) * i;
    const interest = remaining * 0.045 / 12;
    return {
      n: i + 1,
      date: `2026-${String((i + 6 - 12 + 12) % 12 + 1).padStart(2, '0')}-13`.replace('2026-00-', '2027-01-').replace('2026-13-', '2027-01-'),
      principal: monthly - interest,
      interest,
      total: monthly,
      paid: i < 1,
    };
  });
  return (
    <div className="kt-root kt-screen">
      <TopBar active="my" />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <SideNav active="plan" />
        <div className="kt-screen-scroll kt-scroll" style={{ flex: 1 }}>
          <PageHeader title="还款计划" crumb={["个人中心", "还款计划"]}/>
          <div style={{ padding: '0 32px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* 贷款信息 */}
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <Badge kind="success">闪电贷</Badge>
                <span className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>合同 KT-CB-202605130001 · 等额本息</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 24 }}>
                {[
                  ['借款金额', '¥50,000.00'],
                  ['年利率', '4.50%'],
                  ['期限', '12 期'],
                  ['月供', '¥4,265.27'],
                  ['已还期数', '1 / 12'],
                  ['到期日', '2027-05-13'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                    <div className="kt-num" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
                <Btn kind="primary">立即还款</Btn>
                <Btn kind="secondary">提前结清</Btn>
                <Btn kind="ghost">下载明细</Btn>
              </div>
            </Card>
            {/* 表格 */}
            <Card pad={false}>
              <div className="kt-card-header">
                <div className="kt-card-title">还款明细</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn kind="ghost" size="sm">全部</Btn>
                  <Btn kind="ghost" size="sm">未还</Btn>
                  <Btn kind="ghost" size="sm">已还</Btn>
                </div>
              </div>
              <table className="kt-table">
                <thead>
                  <tr>
                    <th>期数</th>
                    <th>应还日期</th>
                    <th className="kt-table-num">本金 (¥)</th>
                    <th className="kt-table-num">利息 (¥)</th>
                    <th className="kt-table-num">应还总额 (¥)</th>
                    <th>状态</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {installments.map((it) => (
                    <tr key={it.n}>
                      <td className="kt-num" style={{ fontWeight: 500 }}>{String(it.n).padStart(2, '0')}</td>
                      <td className="kt-num">{it.date}</td>
                      <td className="kt-table-num kt-num">{it.principal.toFixed(2)}</td>
                      <td className="kt-table-num kt-num" style={{ color: 'var(--text-secondary)' }}>{it.interest.toFixed(2)}</td>
                      <td className="kt-table-num kt-num" style={{ fontWeight: 600 }}>{it.total.toFixed(2)}</td>
                      <td>{it.paid ? <Badge kind="success" dot>已还</Badge> : it.n === 2 ? <Badge kind="warning" dot>待还</Badge> : <Badge kind="neutral">未到期</Badge>}</td>
                      <td>{!it.paid && it.n === 2 ? <a className="kt-link" style={{ fontSize: 13 }}>还款</a> : <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// 提前结清
// ═══════════════════════════════════════════════════════════
const ScreenSettle = ({ showModal }) => (
  <div className="kt-root kt-screen">
    <TopBar active="my" />
    <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
      <SideNav active="loans" />
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1 }}>
        <PageHeader title="提前结清" crumb={["个人中心", "我的贷款", "提前结清"]}/>
        <div style={{ padding: '0 32px 32px', maxWidth: 880 }}>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <Badge kind="success">闪电贷</Badge>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>合同 KT-CB-202605130001</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, padding: 20, background: 'var(--bg-subtle)', borderRadius: 8 }}>
              {[
                ['原借款金额', '¥50,000.00'],
                ['剩余期数', '11 / 12'],
                ['剩余本金', '¥45,734.73'],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                  <div className="kt-num" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px' }}>结清明细</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
              {[
                ['剩余本金', '¥45,734.73', false],
                ['当期未还利息', '¥171.50', false],
                ['违约金', '¥0.00 (免)', false],
                ['其他费用', '¥0.00', false],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed var(--divider)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                  <span className="kt-num" style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0 0', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>需还款总额</span>
                <Money value={45906.23} size="md" color="var(--color-primary-700)" />
              </div>
            </div>
            <div style={{ marginTop: 24, padding: 16, background: 'var(--color-info-bg)', borderRadius: 8, fontSize: 13, color: 'var(--text-secondary)', display: 'flex', gap: 10 }}>
              <Icon name="info" size={16} color="var(--color-info)" />
              <div>提前结清将一次性扣划上述金额，扣款成功后本笔贷款自动结清，不再产生后续费用。</div>
            </div>
            <Field label="扣款银行卡" style={{ marginTop: 20 }}>
              <div style={{ padding: 14, border: '1px solid var(--border-default)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: 'var(--color-primary-500)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="bank" size={16} color="#fff"/>
                </div>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>开泰银行 储蓄卡 <span className="kt-num">**** 6234</span></span>
                <a className="kt-link" style={{ fontSize: 13 }}>更换</a>
              </div>
            </Field>
            <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
              <Btn kind="secondary">返回</Btn>
              <Btn kind="primary">确认结清</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
    {showModal && (
      <Modal open title="确认提前结清" width={420}
        footer={<><Btn kind="secondary">再想想</Btn><Btn kind="primary">确认结清</Btn></>}>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
          您确认要提前结清本笔贷款吗？将从 <strong style={{ color: 'var(--text-primary)' }} className="kt-num">开泰 *6234</strong> 一次性扣划 <strong style={{ color: 'var(--color-primary-700)' }}>¥45,906.23</strong>。
        </p>
        <Field label="短信验证码" required style={{ marginTop: 16 }}>
          <TextInput placeholder="请输入 6 位验证码" suffix={<span className="kt-suffix-link">获取</span>} />
        </Field>
      </Modal>
    )}
  </div>
);

// ═══════════════════════════════════════════════════════════
// 还款记录
// ═══════════════════════════════════════════════════════════
const ScreenRepayHistory = () => {
  const records = [
    { date: '2026-05-13', amount: 4265.27, type: '首期还款', method: '自动扣款', cardNo: '*6234', status: '已结算' },
    { date: '2025-12-13', amount: 30171.50, type: '提前结清', method: '手动还款', cardNo: '*6234', status: '已结算' },
    { date: '2025-11-13', amount: 2543.78, type: '正常还款', method: '自动扣款', cardNo: '*6234', status: '已结算' },
    { date: '2025-10-13', amount: 2543.78, type: '正常还款', method: '自动扣款', cardNo: '*6234', status: '已结算' },
    { date: '2025-09-13', amount: 2543.78, type: '正常还款', method: '自动扣款', cardNo: '*6234', status: '已结算' },
    { date: '2025-08-13', amount: 2543.78, type: '正常还款', method: '手动还款', cardNo: '*6234', status: '已结算' },
    { date: '2025-07-13', amount: 2543.78, type: '正常还款', method: '自动扣款', cardNo: '*6234', status: '已结算' },
  ];
  return (
    <div className="kt-root kt-screen">
      <TopBar active="my" />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <SideNav active="history" />
        <div className="kt-screen-scroll kt-scroll" style={{ flex: 1 }}>
          <PageHeader title="还款记录" crumb={["个人中心", "还款记录"]}/>
          <div style={{ padding: '0 32px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* 统计概览 */}
            <Card>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
                {[
                  ['累计还款次数', '8 次'],
                  ['累计还款金额', '¥47,155.67'],
                  ['累计本金', '¥45,000.00'],
                  ['累计利息', '¥2,155.67'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</div>
                    <div className="kt-num" style={{ fontSize: 20, fontWeight: 600, marginTop: 4 }}>{v}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card pad={false}>
              <div className="kt-card-header">
                <div className="kt-card-title">还款明细</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Select value="近 1 年" style={{ width: 120, height: 32 }}/>
                  <Btn kind="ghost" size="sm"><Icon name="download" size={14}/> 导出</Btn>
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
                  {records.map((r, i) => (
                    <tr key={i}>
                      <td className="kt-num">{r.date}</td>
                      <td>{r.type === '提前结清' ? <Badge kind="info">{r.type}</Badge> : r.type}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{r.method}</td>
                      <td className="kt-num">开泰 {r.cardNo}</td>
                      <td className="kt-table-num kt-num" style={{ fontWeight: 600 }}>{r.amount.toFixed(2)}</td>
                      <td><Badge kind="success" dot>{r.status}</Badge></td>
                      <td><a className="kt-link" style={{ fontSize: 13 }}>查看回单</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ padding: 16, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--text-tertiary)' }}>
                <span>共 8 条</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button className="kt-btn kt-btn-secondary kt-btn-sm" style={{ width: 32, padding: 0 }}>‹</button>
                  <button className="kt-btn kt-btn-primary kt-btn-sm" style={{ width: 32, padding: 0 }}>1</button>
                  <button className="kt-btn kt-btn-secondary kt-btn-sm" style={{ width: 32, padding: 0 }}>›</button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ScreenOverview, ScreenRepayPlan, ScreenSettle, ScreenRepayHistory });
