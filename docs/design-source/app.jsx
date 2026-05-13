/* 主画布: 互动原型 + 全部屏静态展示 + 设计系统 */

const W = 1280, H = 800;
const Frame = ({ children, scale = 1, bg = '#fff' }) => (
  <div style={{ width: W * scale, height: H * scale, overflow: 'hidden', position: 'relative', background: bg }}>
    <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
      {children}
    </div>
  </div>
);

const App = () => (
  <DesignCanvas minScale={0.08} maxScale={2}>

    {/* ═════════ 互动原型 ═════════ */}
    <DCSection id="prototype" title="互动原型 · Interactive Prototype" subtitle="点击屏内 CTA 或顶部步骤导航跳转 · ⇨ ⇦ 浏览全部状态">
      <DCArtboard id="proto" label="00 · 全流程串接 (可点击)" width={W} height={H + 50}>
        <InteractivePrototype />
      </DCArtboard>
    </DCSection>

    {/* ═════════ 设计系统 ═════════ */}
    <DCSection id="system" title="设计系统 · Tokens" subtitle="颜色 / 字号 / 间距 / 圆角 / 阴影 / 控件规范">
      <DCArtboard id="ds" label="01 · Design Tokens 总览" width={W} height={1600}>
        <ScreenDesignSystem />
      </DCArtboard>
    </DCSection>

    {/* ═════════ 入口 ═════════ */}
    <DCSection id="auth" title="登录 / 注册 · Auth" subtitle="平台入口，借款人 C 端">
      <DCArtboard id="login" label="01 · 登录" width={W} height={H}><Frame><ScreenLogin/></Frame></DCArtboard>
      <DCArtboard id="register" label="02 · 注册" width={W} height={H}><Frame><ScreenRegister/></Frame></DCArtboard>
    </DCSection>

    {/* ═════════ 身份认证 ═════════ */}
    <DCSection id="kyc" title="身份认证 · KYC" subtitle="身份证识别 + 人脸活体核验（步骤 1/5）">
      <DCArtboard id="kyc-id" label="03 · 身份证上传 (默认)" width={W} height={H}><Frame><ScreenKycId/></Frame></DCArtboard>
      <DCArtboard id="kyc-face-ready" label="04 · 人脸识别 (准备)" width={W} height={H}><Frame><ScreenKycFaceReady/></Frame></DCArtboard>
      <DCArtboard id="kyc-face-active" label="05 · 人脸识别 (进行中)" width={W} height={H}><Frame><ScreenKycFaceActive/></Frame></DCArtboard>
      <DCArtboard id="kyc-done" label="06 · 认证完成" width={W} height={H}><Frame><ScreenKycDone/></Frame></DCArtboard>
    </DCSection>

    {/* ═════════ 授信申请 ═════════ */}
    <DCSection id="apply" title="贷款申请 · Application" subtitle="产品选择 → 填写资料 → 信息授权（步骤 2/5）">
      <DCArtboard id="products" label="07 · 选择产品 (3 个额度档位)" width={W} height={H}><Frame><ScreenProducts/></Frame></DCArtboard>
      <DCArtboard id="apply-form" label="08 · 资料填写" width={W} height={H}><Frame><ScreenApplyForm/></Frame></DCArtboard>
      <DCArtboard id="authorize" label="09 · 信息授权" width={W} height={H}><Frame><ScreenAuthorize/></Frame></DCArtboard>
    </DCSection>

    {/* ═════════ 授信审核 ═════════ */}
    <DCSection id="result" title="授信审核 · Credit Review" subtitle="审核中 → 通过 / 拒绝（步骤 3/5）">
      <DCArtboard id="processing" label="10 · 审核中" width={W} height={H}><Frame><ScreenProcessing/></Frame></DCArtboard>
      <DCArtboard id="approved" label="11 · 授信通过" width={W} height={H}><Frame><ScreenApproved/></Frame></DCArtboard>
      <DCArtboard id="rejected" label="12 · 审核未通过" width={W} height={H}><Frame><ScreenRejected/></Frame></DCArtboard>
    </DCSection>

    {/* ═════════ 提现 + 合同 ═════════ */}
    <DCSection id="withdraw" title="提现 / 合同签署 · Withdraw" subtitle="选择金额 → 签署合同 → 放款成功（步骤 4-5/5）">
      <DCArtboard id="withdraw-amount" label="13 · 提现 - 填写金额" width={W} height={H}><Frame><ScreenWithdrawAmount/></Frame></DCArtboard>
      <DCArtboard id="contract" label="14 · 合同签署 + 短信验证" width={W} height={H}><Frame><ScreenContract/></Frame></DCArtboard>
      <DCArtboard id="withdraw-done" label="15 · 放款成功" width={W} height={H}><Frame><ScreenWithdrawDone/></Frame></DCArtboard>
    </DCSection>

    {/* ═════════ 贷后 ═════════ */}
    <DCSection id="post" title="贷后管理 · My Loans" subtitle="账户概览 / 还款计划 / 提前结清 / 还款记录">
      <DCArtboard id="overview" label="16 · 账户概览" width={W} height={H}><Frame><ScreenOverview/></Frame></DCArtboard>
      <DCArtboard id="plan" label="17 · 还款计划" width={W} height={H}><Frame><ScreenRepayPlan/></Frame></DCArtboard>
      <DCArtboard id="settle" label="18 · 提前结清" width={W} height={H}><Frame><ScreenSettle/></Frame></DCArtboard>
      <DCArtboard id="settle-modal" label="19 · 提前结清 (确认弹窗)" width={W} height={H}><Frame><ScreenSettle showModal/></Frame></DCArtboard>
      <DCArtboard id="history" label="20 · 还款记录" width={W} height={H}><Frame><ScreenRepayHistory/></Frame></DCArtboard>
    </DCSection>

  </DesignCanvas>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
