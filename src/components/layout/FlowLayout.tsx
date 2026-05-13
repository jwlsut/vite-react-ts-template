import type { ReactNode } from 'react'
import Steps from '../primitives/Steps'
import TopBar from './TopBar'

const FLOW_STEPS = ['身份认证', '填写资料', '授信审核', '签署合同', '放款提现']

export interface FlowLayoutProps {
  step: number
  children: ReactNode
  mono?: boolean
}

export default function FlowLayout({ step, children, mono }: FlowLayoutProps) {
  return (
    <div className="kt-root kt-screen">
      <TopBar active="apply" mono={mono} />
      <div
        style={{
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--divider)',
          padding: '20px 32px',
          display: 'flex',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Steps steps={FLOW_STEPS} current={step} />
      </div>
      {children}
    </div>
  )
}
