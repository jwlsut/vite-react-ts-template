/* 开泰银行 · 共享 UI 组件 */
/* 全部导出到 window 供其他文件使用 */

// ──────────────────────────────────────────
// 图标 (Icons) — 内联 SVG，统一 24px 视野
// ──────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor", stroke = 1.6 }) => {
  const paths = {
    check:    <polyline points="4,12 10,18 20,6" />,
    close:    <g><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></g>,
    arrow:    <g><line x1="4" y1="12" x2="20" y2="12"/><polyline points="14,6 20,12 14,18"/></g>,
    arrowL:   <g><line x1="20" y1="12" x2="4" y2="12"/><polyline points="10,6 4,12 10,18"/></g>,
    chevron:  <polyline points="9,6 15,12 9,18" />,
    chevronD: <polyline points="6,9 12,15 18,9" />,
    user:     <g><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></g>,
    lock:     <g><rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></g>,
    phone:    <g><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/></g>,
    mail:     <g><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3,7 12,13 21,7"/></g>,
    id:       <g><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><line x1="14" y1="10" x2="18" y2="10"/><line x1="14" y1="13" x2="18" y2="13"/><line x1="6" y1="16" x2="14" y2="16"/></g>,
    upload:   <g><path d="M12 16V4"/><polyline points="7,9 12,4 17,9"/><line x1="4" y1="20" x2="20" y2="20"/></g>,
    camera:   <g><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></g>,
    face:     <g><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".5" fill="currentColor"/><circle cx="15" cy="10" r=".5" fill="currentColor"/><path d="M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5"/></g>,
    bank:     <g><polygon points="12,3 21,8 3,8"/><line x1="3" y1="20" x2="21" y2="20"/><line x1="5" y1="8" x2="5" y2="20"/><line x1="9" y1="8" x2="9" y2="20"/><line x1="15" y1="8" x2="15" y2="20"/><line x1="19" y1="8" x2="19" y2="20"/></g>,
    card:     <g><rect x="3" y="6" width="18" height="13" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></g>,
    doc:      <g><path d="M14 3H6v18h12V7z"/><polyline points="14,3 14,7 18,7"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="18" x2="13" y2="18"/></g>,
    plus:     <g><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></g>,
    eye:      <g><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></g>,
    info:     <g><circle cx="12" cy="12" r="9"/><line x1="12" y1="10" x2="12" y2="17"/><circle cx="12" cy="7" r=".7" fill="currentColor"/></g>,
    alert:    <g><circle cx="12" cy="12" r="9"/><line x1="12" y1="7" x2="12" y2="13"/><circle cx="12" cy="17" r=".7" fill="currentColor"/></g>,
    search:   <g><circle cx="11" cy="11" r="6"/><line x1="20" y1="20" x2="15.5" y2="15.5"/></g>,
    bell:     <g><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></g>,
    logout:   <g><path d="M14 4h5v16h-5"/><polyline points="9,8 5,12 9,16"/><line x1="5" y1="12" x2="15" y2="12"/></g>,
    coin:     <g><circle cx="12" cy="12" r="9"/><text x="12" y="16" textAnchor="middle" fontSize="10" fill="currentColor" stroke="none">¥</text></g>,
    home:     <g><polyline points="4,11 12,4 20,11"/><path d="M6 10v10h12V10"/></g>,
    list:     <g><line x1="8" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="8" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></g>,
    history:  <g><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3,4 3,9 8,9"/><polyline points="12,8 12,12 15,14"/></g>,
    calendar: <g><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></g>,
    sign:     <g><path d="M3 17l4-1L18 5l-3-3L4 13l-1 4z"/><line x1="3" y1="21" x2="21" y2="21"/></g>,
    refresh:  <g><polyline points="3,6 3,12 9,12"/><path d="M3 12a9 9 0 0 1 16.5-5"/></g>,
    download: <g><line x1="12" y1="4" x2="12" y2="16"/><polyline points="7,11 12,16 17,11"/><line x1="4" y1="20" x2="20" y2="20"/></g>,
    qr:       <g><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><line x1="14" y1="14" x2="14" y2="17"/><line x1="17" y1="14" x2="21" y2="14"/><line x1="14" y1="20" x2="18" y2="20"/><line x1="21" y1="17" x2="21" y2="21"/></g>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}>
      {paths[name] || null}
    </svg>
  );
};

// ──────────────────────────────────────────
// Logo - 开泰银行 (原创占位标识)
// ──────────────────────────────────────────
const Logo = ({ size = 'md', color, monochrome }) => {
  const sizes = { sm: { h: 24, fs: 14, sw: 4 }, md: { h: 32, fs: 18, sw: 5 }, lg: { h: 40, fs: 22, sw: 6 } };
  const s = sizes[size] || sizes.md;
  const c = color || (monochrome ? '#fff' : 'var(--color-primary-500)');
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={s.h} height={s.h} viewBox="0 0 40 40" style={{ flexShrink: 0 }}>
        <rect x="2" y="2" width="36" height="36" rx="8" fill={c} />
        <path d="M14 12 L14 28 M14 20 L26 12 M14 20 L26 28" stroke="#fff" strokeWidth={s.sw} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span style={{ fontSize: s.fs, fontWeight: 600, color: monochrome ? '#fff' : 'var(--text-primary)', letterSpacing: '.05em' }}>开泰银行</span>
    </div>
  );
};

// ──────────────────────────────────────────
// 按钮
// ──────────────────────────────────────────
const Btn = ({ kind = 'primary', size = 'md', block, disabled, children, onClick, style, type = 'button' }) => (
  <button type={type} disabled={disabled} onClick={onClick}
    className={`kt-btn kt-btn-${kind} ${size === 'sm' ? 'kt-btn-sm' : size === 'lg' ? 'kt-btn-lg' : ''} ${block ? 'kt-btn-block' : ''}`}
    style={style}>{children}</button>
);

// ──────────────────────────────────────────
// 输入
// ──────────────────────────────────────────
const Field = ({ label, required, hint, error, children, style }) => (
  <div className="kt-field" style={style}>
    {label && <label className={`kt-label ${required ? 'kt-label-req' : ''}`}>{label}</label>}
    {children}
    {hint && !error && <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{hint}</span>}
    {error && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{error}</span>}
  </div>
);
const TextInput = ({ value, onChange, placeholder, suffix, prefix, type = 'text', readOnly, style }) => (
  <div className="kt-input-affix" style={style}>
    {prefix && <span style={{ color: 'var(--text-tertiary)' }}>{prefix}</span>}
    <input type={type} value={value ?? ''} onChange={(e) => onChange && onChange(e.target.value)} placeholder={placeholder} readOnly={readOnly} />
    {suffix && <span className="kt-suffix">{suffix}</span>}
  </div>
);
const Select = ({ value, placeholder, style, onClick }) => (
  <div className="kt-input-affix" style={{ cursor: 'pointer', ...style }} onClick={onClick}>
    <span style={{ flex: 1, color: value ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>{value || placeholder}</span>
    <Icon name="chevronD" size={14} color="var(--text-tertiary)" />
  </div>
);

// 复选 / 单选
const Checkbox = ({ checked, onChange, children, style }) => (
  <label className={`kt-check ${checked ? 'kt-check-on' : ''}`} style={style} onClick={(e) => { e.preventDefault(); onChange && onChange(!checked); }}>
    <span className="kt-check-box" />
    <span>{children}</span>
  </label>
);
const Radio = ({ checked, onChange, children, style }) => (
  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14, ...style }} onClick={() => onChange && onChange(true)}>
    <span className={`kt-radio ${checked ? 'on' : ''}`} />
    <span>{children}</span>
  </label>
);

// ──────────────────────────────────────────
// 卡片
// ──────────────────────────────────────────
const Card = ({ children, pad = true, elevated, style }) => (
  <div className={`kt-card ${pad === 'lg' ? 'kt-card-pad-lg' : pad ? 'kt-card-pad' : ''} ${elevated ? 'kt-card-elevated' : ''}`} style={style}>
    {children}
  </div>
);

// 徽标
const Badge = ({ kind = 'neutral', dot, children }) => (
  <span className={`kt-badge kt-badge-${kind} ${dot ? 'kt-badge-dot' : ''}`}>{children}</span>
);

// ──────────────────────────────────────────
// 步骤条
// ──────────────────────────────────────────
const Steps = ({ steps, current }) => (
  <div className="kt-steps">
    {steps.map((label, i) => {
      const state = i < current ? 'done' : i === current ? 'active' : '';
      return (
        <React.Fragment key={i}>
          <div className={`kt-step ${state ? 'kt-step-' + state : ''}`}>
            <span className="kt-step-num">{i < current ? <Icon name="check" size={12} stroke={2.5}/> : i + 1}</span>
            <span className="kt-step-label">{label}</span>
          </div>
          {i < steps.length - 1 && <span className={`kt-step-sep ${i < current ? 'kt-step-sep-done' : ''}`} />}
        </React.Fragment>
      );
    })}
  </div>
);

// ──────────────────────────────────────────
// 顶部 Header (Logged-in)
// ──────────────────────────────────────────
const TopBar = ({ active = 'apply', user = '张先生', mono }) => {
  const nav = [
    { id: 'home', label: '首页' },
    { id: 'apply', label: '贷款申请' },
    { id: 'my', label: '我的贷款' },
    { id: 'help', label: '帮助中心' },
  ];
  return (
    <header style={{
      height: 64, background: mono ? 'var(--color-primary-500)' : 'var(--bg-surface)',
      borderBottom: mono ? 'none' : '1px solid var(--divider)',
      display: 'flex', alignItems: 'center', padding: '0 32px',
      color: mono ? '#fff' : 'inherit', flexShrink: 0,
    }}>
      <Logo monochrome={mono} />
      <nav style={{ display: 'flex', gap: 4, marginLeft: 48 }}>
        {nav.map((n) => (
          <a key={n.id} style={{
            padding: '8px 16px', borderRadius: 6, fontSize: 14, fontWeight: 500,
            cursor: 'pointer', textDecoration: 'none',
            color: active === n.id ? (mono ? '#fff' : 'var(--color-primary-600)') : (mono ? 'rgba(255,255,255,.85)' : 'var(--text-secondary)'),
            background: active === n.id ? (mono ? 'rgba(255,255,255,.12)' : 'var(--color-primary-50)') : 'transparent',
          }}>{n.label}</a>
        ))}
      </nav>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, color: mono ? '#fff' : 'var(--text-secondary)' }}>
        <Icon name="bell" size={18} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="kt-avatar" style={{ background: mono ? 'rgba(255,255,255,.2)' : 'var(--color-primary-100)', color: mono ? '#fff' : 'var(--color-primary-700)' }}>张</div>
          <span style={{ fontSize: 14, fontWeight: 500, color: mono ? '#fff' : 'var(--text-primary)' }}>{user}</span>
          <Icon name="chevronD" size={12} />
        </div>
      </div>
    </header>
  );
};

// ──────────────────────────────────────────
// 侧边栏 (我的中心)
// ──────────────────────────────────────────
const SideNav = ({ active = 'loans' }) => {
  const items = [
    { id: 'overview', label: '概览', icon: 'home' },
    { id: 'loans',   label: '我的贷款', icon: 'coin' },
    { id: 'apply',   label: '申请记录', icon: 'list' },
    { id: 'plan',    label: '还款计划', icon: 'calendar' },
    { id: 'history', label: '还款记录', icon: 'history' },
    { id: 'contract',label: '合同管理', icon: 'doc' },
    { id: 'cards',   label: '银行卡', icon: 'card' },
    { id: 'profile', label: '个人资料', icon: 'user' },
  ];
  return (
    <aside style={{ width: 220, background: 'var(--bg-surface)', borderRight: '1px solid var(--divider)', padding: '24px 12px', flexShrink: 0 }}>
      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', padding: '0 12px 8px', textTransform: 'uppercase', letterSpacing: '.08em' }}>个人中心</div>
      {items.map((it) => (
        <a key={it.id} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 12px', borderRadius: 6, marginBottom: 2,
          fontSize: 14, fontWeight: active === it.id ? 600 : 500,
          color: active === it.id ? 'var(--color-primary-600)' : 'var(--text-secondary)',
          background: active === it.id ? 'var(--color-primary-50)' : 'transparent',
          cursor: 'pointer', textDecoration: 'none',
        }}><Icon name={it.icon} size={16} /> {it.label}</a>
      ))}
    </aside>
  );
};

// ──────────────────────────────────────────
// 内容包装器 (面包屑 + 标题)
// ──────────────────────────────────────────
const PageHeader = ({ crumb, title, extra }) => (
  <div style={{ padding: '24px 32px 16px', background: 'transparent' }}>
    {crumb && <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 6 }}>{crumb.join(' / ')}</div>}
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>{title}</h1>
      {extra}
    </div>
  </div>
);

// ──────────────────────────────────────────
// 占位图 (条纹 + 标签)
// ──────────────────────────────────────────
const Placeholder = ({ w = '100%', h = 80, label, style }) => (
  <div className="kt-placeholder" style={{ width: w, height: h, ...style }}>{label}</div>
);

// ──────────────────────────────────────────
// 金额显示
// ──────────────────────────────────────────
const Money = ({ value, size = 'md', currency = '¥', color }) => {
  const sizes = { sm: 16, md: 22, lg: 32, xl: 44 };
  const fs = sizes[size] || sizes.md;
  const str = typeof value === 'number' ? value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value;
  const [intP, decP] = String(str).split('.');
  return (
    <span className="kt-num" style={{ fontSize: fs, fontWeight: 600, color: color || 'inherit', lineHeight: 1.1 }}>
      <span style={{ fontSize: fs * 0.55, marginRight: 2 }}>{currency}</span>
      {intP}
      {decP && <span style={{ fontSize: fs * 0.6 }}>.{decP}</span>}
    </span>
  );
};

// ──────────────────────────────────────────
// 弹窗
// ──────────────────────────────────────────
const Modal = ({ open, title, children, footer, width = 440, onClose }) => {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'rgba(15,23,42,.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000,
    }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}
        style={{
          width, background: 'var(--bg-surface)', borderRadius: 12,
          boxShadow: '0 20px 60px rgba(0,0,0,.2)',
        }}>
        {title && (
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{title}</h3>
            {onClose && <span style={{ cursor: 'pointer', color: 'var(--text-tertiary)' }} onClick={onClose}><Icon name="close" size={18}/></span>}
          </div>
        )}
        <div style={{ padding: 24 }}>{children}</div>
        {footer && <div style={{ padding: '12px 24px 24px', display: 'flex', gap: 12, justifyContent: 'flex-end' }}>{footer}</div>}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────
// 注释贴纸
// ──────────────────────────────────────────
const Note = ({ children, color = '#FEF4A8' }) => (
  <div style={{
    position: 'absolute', bottom: 12, left: 12, right: 12,
    background: color, padding: '8px 12px', fontSize: 12, color: '#5a4a2a',
    fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace', borderRadius: 4,
    boxShadow: '0 1px 3px rgba(0,0,0,.08)', zIndex: 50,
  }}>📝 {children}</div>
);

// 导出
Object.assign(window, {
  Icon, Logo, Btn, Field, TextInput, Select, Checkbox, Radio,
  Card, Badge, Steps, TopBar, SideNav, PageHeader, Placeholder,
  Money, Modal, Note,
});
