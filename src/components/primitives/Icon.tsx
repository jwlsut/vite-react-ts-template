import type { JSX } from 'react'

export type IconName =
  | 'check'
  | 'close'
  | 'arrow'
  | 'arrowL'
  | 'chevron'
  | 'chevronD'
  | 'user'
  | 'lock'
  | 'phone'
  | 'mail'
  | 'id'
  | 'upload'
  | 'camera'
  | 'face'
  | 'bank'
  | 'card'
  | 'doc'
  | 'plus'
  | 'eye'
  | 'info'
  | 'alert'
  | 'search'
  | 'bell'
  | 'logout'
  | 'coin'
  | 'home'
  | 'list'
  | 'history'
  | 'calendar'
  | 'sign'
  | 'refresh'
  | 'download'
  | 'qr'

export interface IconProps {
  name: IconName
  size?: number
  color?: string
  stroke?: number
}

const PATHS: Record<IconName, JSX.Element> = {
  check: <polyline points="4,12 10,18 20,6" />,
  close: (
    <g>
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </g>
  ),
  arrow: (
    <g>
      <line x1="4" y1="12" x2="20" y2="12" />
      <polyline points="14,6 20,12 14,18" />
    </g>
  ),
  arrowL: (
    <g>
      <line x1="20" y1="12" x2="4" y2="12" />
      <polyline points="10,6 4,12 10,18" />
    </g>
  ),
  chevron: <polyline points="9,6 15,12 9,18" />,
  chevronD: <polyline points="6,9 12,15 18,9" />,
  user: (
    <g>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </g>
  ),
  lock: (
    <g>
      <rect x="5" y="11" width="14" height="10" rx="1.5" />
      <path d="M8 11V7a4 4 0 1 1 8 0v4" />
    </g>
  ),
  phone: (
    <g>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </g>
  ),
  mail: (
    <g>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3,7 12,13 21,7" />
    </g>
  ),
  id: (
    <g>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <line x1="14" y1="10" x2="18" y2="10" />
      <line x1="14" y1="13" x2="18" y2="13" />
      <line x1="6" y1="16" x2="14" y2="16" />
    </g>
  ),
  upload: (
    <g>
      <path d="M12 16V4" />
      <polyline points="7,9 12,4 17,9" />
      <line x1="4" y1="20" x2="20" y2="20" />
    </g>
  ),
  camera: (
    <g>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </g>
  ),
  face: (
    <g>
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="10" r=".5" fill="currentColor" />
      <circle cx="15" cy="10" r=".5" fill="currentColor" />
      <path d="M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
    </g>
  ),
  bank: (
    <g>
      <polygon points="12,3 21,8 3,8" />
      <line x1="3" y1="20" x2="21" y2="20" />
      <line x1="5" y1="8" x2="5" y2="20" />
      <line x1="9" y1="8" x2="9" y2="20" />
      <line x1="15" y1="8" x2="15" y2="20" />
      <line x1="19" y1="8" x2="19" y2="20" />
    </g>
  ),
  card: (
    <g>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </g>
  ),
  doc: (
    <g>
      <path d="M14 3H6v18h12V7z" />
      <polyline points="14,3 14,7 18,7" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="15" x2="15" y2="15" />
      <line x1="9" y1="18" x2="13" y2="18" />
    </g>
  ),
  plus: (
    <g>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </g>
  ),
  eye: (
    <g>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </g>
  ),
  info: (
    <g>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="10" x2="12" y2="17" />
      <circle cx="12" cy="7" r=".7" fill="currentColor" />
    </g>
  ),
  alert: (
    <g>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="7" x2="12" y2="13" />
      <circle cx="12" cy="17" r=".7" fill="currentColor" />
    </g>
  ),
  search: (
    <g>
      <circle cx="11" cy="11" r="6" />
      <line x1="20" y1="20" x2="15.5" y2="15.5" />
    </g>
  ),
  bell: (
    <g>
      <path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </g>
  ),
  logout: (
    <g>
      <path d="M14 4h5v16h-5" />
      <polyline points="9,8 5,12 9,16" />
      <line x1="5" y1="12" x2="15" y2="12" />
    </g>
  ),
  coin: (
    <g>
      <circle cx="12" cy="12" r="9" />
      <text x="12" y="16" textAnchor="middle" fontSize="10" fill="currentColor" stroke="none">
        ¥
      </text>
    </g>
  ),
  home: (
    <g>
      <polyline points="4,11 12,4 20,11" />
      <path d="M6 10v10h12V10" />
    </g>
  ),
  list: (
    <g>
      <line x1="8" y1="6" x2="20" y2="6" />
      <line x1="8" y1="12" x2="20" y2="12" />
      <line x1="8" y1="18" x2="20" y2="18" />
      <circle cx="4" cy="6" r="1" fill="currentColor" />
      <circle cx="4" cy="12" r="1" fill="currentColor" />
      <circle cx="4" cy="18" r="1" fill="currentColor" />
    </g>
  ),
  history: (
    <g>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <polyline points="3,4 3,9 8,9" />
      <polyline points="12,8 12,12 15,14" />
    </g>
  ),
  calendar: (
    <g>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="8" y1="3" x2="8" y2="7" />
      <line x1="16" y1="3" x2="16" y2="7" />
    </g>
  ),
  sign: (
    <g>
      <path d="M3 17l4-1L18 5l-3-3L4 13l-1 4z" />
      <line x1="3" y1="21" x2="21" y2="21" />
    </g>
  ),
  refresh: (
    <g>
      <polyline points="3,6 3,12 9,12" />
      <path d="M3 12a9 9 0 0 1 16.5-5" />
    </g>
  ),
  download: (
    <g>
      <line x1="12" y1="4" x2="12" y2="16" />
      <polyline points="7,11 12,16 17,11" />
      <line x1="4" y1="20" x2="20" y2="20" />
    </g>
  ),
  qr: (
    <g>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <line x1="14" y1="14" x2="14" y2="17" />
      <line x1="17" y1="14" x2="21" y2="14" />
      <line x1="14" y1="20" x2="18" y2="20" />
      <line x1="21" y1="17" x2="21" y2="21" />
    </g>
  ),
}

export default function Icon({ name, size = 16, color = 'currentColor', stroke = 1.6 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      {PATHS[name]}
    </svg>
  )
}
