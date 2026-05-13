import type { ReactNode } from 'react'
import Icon from './Icon'

export interface ModalProps {
  open: boolean
  title?: string
  children: ReactNode
  footer?: ReactNode
  width?: number
  onClose?: () => void
}

export default function Modal({ open, title, children, footer, width = 440, onClose }: ModalProps) {
  if (!open) return null
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(15,23,42,.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width,
          background: 'var(--bg-surface)',
          borderRadius: 12,
          boxShadow: '0 20px 60px rgba(0,0,0,.2)',
        }}
      >
        {title && (
          <div
            style={{
              padding: '20px 24px',
              borderBottom: '1px solid var(--divider)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{title}</h3>
            {onClose && (
              <span style={{ cursor: 'pointer', color: 'var(--text-tertiary)' }} onClick={onClose}>
                <Icon name="close" size={18} />
              </span>
            )}
          </div>
        )}
        <div style={{ padding: 24 }}>{children}</div>
        {footer && (
          <div
            style={{
              padding: '12px 24px 24px',
              display: 'flex',
              gap: 12,
              justifyContent: 'flex-end',
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
