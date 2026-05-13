export interface FlowStep {
  id: string
  path: string
  label: string
  next?: string
}

export const FLOW: FlowStep[] = [
  { id: 'login', path: '/login', label: '登录', next: '/kyc/id' },
  { id: 'kyc-id', path: '/kyc/id', label: '身份证上传', next: '/kyc/face/ready' },
  { id: 'kyc-face-ready', path: '/kyc/face/ready', label: '人脸准备', next: '/kyc/face/active' },
  { id: 'kyc-face-active', path: '/kyc/face/active', label: '人脸验证中', next: '/kyc/done' },
  { id: 'kyc-done', path: '/kyc/done', label: '认证完成', next: '/apply/products' },
  { id: 'products', path: '/apply/products', label: '选择产品', next: '/apply/form' },
  { id: 'apply-form', path: '/apply/form', label: '填写资料', next: '/apply/authorize' },
  { id: 'authorize', path: '/apply/authorize', label: '信息授权', next: '/apply/processing' },
  { id: 'processing', path: '/apply/processing', label: '审核中', next: '/apply/approved' },
  { id: 'approved', path: '/apply/approved', label: '授信通过', next: '/withdraw/amount' },
  { id: 'withdraw', path: '/withdraw/amount', label: '提现申请', next: '/withdraw/contract' },
  { id: 'contract', path: '/withdraw/contract', label: '合同签署', next: '/withdraw/done' },
  { id: 'withdraw-done', path: '/withdraw/done', label: '放款成功', next: '/my/overview' },
  { id: 'overview', path: '/my/overview', label: '账户概览', next: '/my/plan' },
  { id: 'plan', path: '/my/plan', label: '还款计划', next: '/my/settle' },
  { id: 'settle', path: '/my/settle', label: '提前结清', next: '/my/history' },
  { id: 'history', path: '/my/history', label: '还款记录', next: '/login' },
]

export const nextPath = (current: string): string => {
  const step = FLOW.find((f) => f.path === current)
  return step?.next ?? '/login'
}
