import type { ReactNode } from 'react'
import SideNav from './SideNav'
import type { SideNavKey } from './SideNav'
import TopBar from './TopBar'

export interface DashboardLayoutProps {
  sideActive?: SideNavKey
  children: ReactNode
}

export default function DashboardLayout({ sideActive = 'overview', children }: DashboardLayoutProps) {
  return (
    <div className="kt-root kt-screen">
      <TopBar active="my" />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <SideNav active={sideActive} />
        <div className="kt-screen-scroll kt-scroll" style={{ flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  )
}
