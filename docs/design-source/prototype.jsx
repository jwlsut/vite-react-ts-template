/* 互动原型 - 单帧内可点击的全流程串接 */

const FLOW = [
  { id: 'login',     label: '登录',            comp: 'ScreenLogin',          next: 'kyc-id' },
  { id: 'kyc-id',    label: '身份证上传',       comp: 'ScreenKycId',          next: 'kyc-face-ready' },
  { id: 'kyc-face-ready', label: '人脸准备',    comp: 'ScreenKycFaceReady',   next: 'kyc-face-active' },
  { id: 'kyc-face-active', label: '人脸验证中', comp: 'ScreenKycFaceActive',  next: 'kyc-done' },
  { id: 'kyc-done',  label: '认证完成',         comp: 'ScreenKycDone',        next: 'products' },
  { id: 'products',  label: '选择产品',         comp: 'ScreenProducts',       next: 'apply-form' },
  { id: 'apply-form',label: '填写资料',         comp: 'ScreenApplyForm',      next: 'authorize' },
  { id: 'authorize', label: '信息授权',         comp: 'ScreenAuthorize',      next: 'processing' },
  { id: 'processing',label: '审核中',           comp: 'ScreenProcessing',     next: 'approved' },
  { id: 'approved',  label: '授信通过',         comp: 'ScreenApproved',       next: 'withdraw' },
  { id: 'withdraw',  label: '提现申请',         comp: 'ScreenWithdrawAmount', next: 'contract' },
  { id: 'contract',  label: '合同签署',         comp: 'ScreenContract',       next: 'withdraw-done' },
  { id: 'withdraw-done', label: '放款成功',     comp: 'ScreenWithdrawDone',   next: 'overview' },
  { id: 'overview',  label: '账户概览',         comp: 'ScreenOverview',       next: 'plan' },
  { id: 'plan',      label: '还款计划',         comp: 'ScreenRepayPlan',      next: 'settle' },
  { id: 'settle',    label: '提前结清',         comp: 'ScreenSettle',         next: 'history' },
  { id: 'history',   label: '还款记录',         comp: 'ScreenRepayHistory',   next: 'login' },
];

const InteractivePrototype = () => {
  const [id, setId] = React.useState('login');
  const idx = FLOW.findIndex((f) => f.id === id);
  const cur = FLOW[idx];
  const Comp = window[cur.comp];

  const go = (to) => setId(to);
  const goNext = () => setId(cur.next);
  const goPrev = () => setId(FLOW[(idx - 1 + FLOW.length) % FLOW.length].id);

  // 拦截屏内的主要 CTA 点击 → 走下一步
  const handleCanvasClick = (e) => {
    const btn = e.target.closest('button.kt-btn');
    if (!btn || btn.disabled) return;
    const txt = (btn.textContent || '').trim();
    const advancers = ['登录', '下一步', '下一步：人脸识别', '下一步：信息授权', '开始检测', '填写贷款资料',
      '立即申请', '同意并继续', '查看申请进度', '立即提现', '下一步：签署合同', '确认签署合同',
      '查看还款计划', '立即还款', '提前结清', '确认结清'];
    if (advancers.some((a) => txt.includes(a) || txt === a)) {
      e.preventDefault(); e.stopPropagation();
      goNext();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
      {/* 顶部进度 / 流程导航 */}
      <div style={{ flexShrink: 0, padding: '12px 16px', background: '#fff', borderBottom: '1px solid var(--divider)', display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'var(--font-family-sans)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-tertiary)' }}>
          <span style={{ width: 7, height: 7, borderRadius: 4, background: '#2BB673' }}/>
          INTERACTIVE PROTOTYPE
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', overflowX: 'auto', gap: 4 }} className="kt-scroll">
          {FLOW.map((f, i) => (
            <button key={f.id} onClick={() => go(f.id)} style={{
              padding: '6px 10px', fontSize: 12, fontWeight: i === idx ? 600 : 500,
              border: 'none', borderRadius: 5, cursor: 'pointer', whiteSpace: 'nowrap',
              background: i === idx ? 'var(--color-primary-500)' : (i < idx ? 'var(--color-primary-50)' : 'transparent'),
              color: i === idx ? '#fff' : (i < idx ? 'var(--color-primary-700)' : 'var(--text-secondary)'),
              fontFamily: 'inherit',
            }}>
              <span className="kt-num" style={{ opacity: .6, marginRight: 4 }}>{String(i + 1).padStart(2, '0')}</span>
              {f.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button onClick={goPrev} className="kt-btn kt-btn-secondary kt-btn-sm" style={{ width: 32, padding: 0 }}>‹</button>
          <button onClick={goNext} className="kt-btn kt-btn-primary kt-btn-sm" style={{ width: 32, padding: 0 }}>›</button>
        </div>
      </div>
      {/* 屏内容 */}
      <div onClick={handleCanvasClick} style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {Comp ? <Comp /> : <div style={{ padding: 40 }}>找不到屏：{cur.comp}</div>}
      </div>
    </div>
  );
};

Object.assign(window, { InteractivePrototype, FLOW });
