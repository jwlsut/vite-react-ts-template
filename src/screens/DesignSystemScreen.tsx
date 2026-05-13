import type { ReactNode } from 'react'
import Badge from '../components/primitives/Badge'
import Btn from '../components/primitives/Btn'
import Checkbox from '../components/primitives/Checkbox'
import Field from '../components/primitives/Field'
import Logo from '../components/primitives/Logo'
import Radio from '../components/primitives/Radio'
import Select from '../components/primitives/Select'
import Steps from '../components/primitives/Steps'
import TextInput from '../components/primitives/TextInput'

function Section({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: 48 }}>
      <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 4px', letterSpacing: '-0.01em' }}>{title}</h2>
      {sub && <p style={{ fontSize: 13, color: 'var(--text-tertiary)', margin: '0 0 20px' }}>{sub}</p>}
      {children}
    </section>
  )
}

function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h3
      style={{
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '.08em',
        margin: '24px 0 12px',
      }}
    >
      {children}
    </h3>
  )
}

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div>
      <div
        style={{
          height: 64,
          background: value,
          borderRadius: 6,
          border: '1px solid var(--divider)',
        }}
      />
      <div style={{ marginTop: 6, fontSize: 11, fontWeight: 500 }}>{name}</div>
      <div className="kt-num" style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
        {value}
      </div>
    </div>
  )
}

const PRIMARY_SHADES: [number, string][] = [
  [50, '#E9F8F1'],
  [100, '#C7EEDC'],
  [200, '#8FDDB9'],
  [300, '#57CC96'],
  [400, '#3BC284'],
  [500, '#2BB673'],
  [600, '#1F9E61'],
  [700, '#16804E'],
  [800, '#0F623B'],
]

const NEUTRAL_SHADES: [number, string][] = [
  [0, '#FFFFFF'],
  [50, '#F7F8FA'],
  [100, '#F1F3F6'],
  [200, '#E8EBEF'],
  [300, '#D8DDE3'],
  [400, '#B5BCC7'],
  [500, '#8A93A1'],
  [600, '#5B6478'],
  [700, '#3D4554'],
  [800, '#232936'],
]

const SEMANTIC: [string, string, string][] = [
  ['success', '#2BB673', '成功 / 通过 / 完成'],
  ['warning', '#F5A623', '警示 / 待办 / 提醒'],
  ['danger', '#E55353', '错误 / 拒绝 / 危险'],
  ['info', '#4A8BF2', '信息 / 提示'],
]

const TYPOGRAPHY: [string, number, number, number, string][] = [
  ['Display', 32, 40, 700, '主页面巨型标题'],
  ['Heading 1', 24, 32, 600, '页面标题'],
  ['Heading 2', 20, 28, 600, '区块标题'],
  ['Heading 3', 16, 24, 600, '卡片 / 表单组标题'],
  ['Body', 14, 22, 400, '正文 / 表单 (默认)'],
  ['Small', 13, 20, 400, '辅助说明 / 表格'],
  ['Caption', 12, 16, 400, '标签 / 标注 / 时间'],
]

const SPACING: [string, number][] = [
  ['1', 4],
  ['2', 8],
  ['3', 12],
  ['4', 16],
  ['5', 20],
  ['6', 24],
  ['8', 32],
  ['10', 40],
  ['12', 48],
  ['16', 64],
]

const RADIUS: [string, number][] = [
  ['xs', 4],
  ['sm', 6],
  ['md', 8],
  ['lg', 12],
  ['xl', 16],
  ['pill', 999],
]

const SHADOWS: [string, string, string][] = [
  ['sm', 'var(--shadow-sm)', '微弱 · hover 状态'],
  ['md', 'var(--shadow-md)', '默认卡片'],
  ['lg', 'var(--shadow-lg)', '弹层 / 悬浮卡片'],
  ['xl', 'var(--shadow-xl)', '模态 / 最高层'],
]

const LAYOUT: [string, string, string][] = [
  ['页面最小宽度', '1280 px', '小于此宽度横向滚动'],
  ['主内容最大宽度', '1180 px', '居中显示，外部留边'],
  ['卡片内边距', '24 px (lg: 32 px)', '统一使用 --space-6 / --space-8'],
  ['顶部导航高度', '64 px', 'TopBar 固定高度'],
  ['侧边栏宽度', '220 px', 'SideNav 固定宽度'],
  ['卡片间垂直间距', '16 px', '同层级卡片之间使用 --space-4'],
]

export default function DesignSystemScreen() {
  return (
    <div
      className="kt-root"
      style={{
        width: '100%',
        minHeight: '100vh',
        background: 'var(--bg-page)',
        overflow: 'auto',
        padding: 40,
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ marginBottom: 32 }}>
          <Logo size="lg" />
          <h1
            style={{
              fontSize: 32,
              fontWeight: 700,
              margin: '20px 0 6px',
              letterSpacing: '-0.02em',
            }}
          >
            设计系统 · Design System
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
            开泰银行贷款平台 · 前端 Token / 组件交付规范 v1.0 · 2026.05
          </p>
        </div>

        <Section
          title="1. 颜色 Colors"
          sub="所有颜色以 CSS 变量形式定义于 tokens.css。Hex 值即为 token 值；勿在组件中硬编码。"
        >
          <SubTitle>主品牌色 / Primary</SubTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9,1fr)', gap: 8 }}>
            {PRIMARY_SHADES.map(([s, v]) => (
              <Swatch key={s} name={`primary-${s}`} value={v} />
            ))}
          </div>
          <SubTitle>中性色 / Neutral</SubTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10,1fr)', gap: 8 }}>
            {NEUTRAL_SHADES.map(([s, v]) => (
              <Swatch key={s} name={`neutral-${s}`} value={v} />
            ))}
          </div>
          <SubTitle>语义色 / Semantic</SubTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
            {SEMANTIC.map(([n, v, desc]) => (
              <div
                key={n}
                style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--divider)' }}
              >
                <div style={{ height: 64, background: v }} />
                <div style={{ padding: 12, background: '#fff' }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{n}</div>
                  <div className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                    {v}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="2. 排版 Typography"
          sub="字体栈：PingFang SC / Hiragino Sans GB / Microsoft YaHei / system-ui。数字使用等宽。"
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
              background: '#fff',
              border: '1px solid var(--divider)',
              borderRadius: 8,
              overflow: 'hidden',
            }}
          >
            {TYPOGRAPHY.map(([name, fs, lh, fw, use]) => (
              <div
                key={name}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '140px 1fr 160px 200px',
                  alignItems: 'baseline',
                  padding: '14px 20px',
                  borderBottom: '1px solid var(--divider)',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{name}</span>
                <span style={{ fontSize: fs, lineHeight: `${lh}px`, fontWeight: fw }}>开泰银行 1234.56</span>
                <span className="kt-num" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                  {fs} / {lh} · {fw}
                </span>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{use}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="3. 间距 / 圆角 / 阴影 Spacing · Radius · Shadow"
          sub="4px 基准间距。仅使用此处定义的 token。"
        >
          <SubTitle>间距 Spacing (4px scale)</SubTitle>
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end' }}>
            {SPACING.map(([k, v]) => (
              <div key={k} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: v,
                    height: v,
                    background: 'var(--color-primary-500)',
                    margin: '0 auto',
                    borderRadius: 2,
                  }}
                />
                <div style={{ fontSize: 12, fontWeight: 500, marginTop: 8 }}>--space-{k}</div>
                <div className="kt-num" style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                  {v}px
                </div>
              </div>
            ))}
          </div>
          <SubTitle>圆角 Radius</SubTitle>
          <div style={{ display: 'flex', gap: 24 }}>
            {RADIUS.map(([k, v]) => (
              <div key={k} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    background: 'var(--color-primary-100)',
                    borderRadius: v,
                    border: '1px solid var(--color-primary-300)',
                  }}
                />
                <div style={{ fontSize: 12, fontWeight: 500, marginTop: 8 }}>--radius-{k}</div>
                <div className="kt-num" style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                  {v === 999 ? '999' : `${v}px`}
                </div>
              </div>
            ))}
          </div>
          <SubTitle>阴影 Shadow</SubTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
            {SHADOWS.map(([k, v, desc]) => (
              <div
                key={k}
                style={{
                  padding: 16,
                  background: '#fff',
                  borderRadius: 8,
                  boxShadow: v,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600 }}>--shadow-{k}</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>{desc}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="4. 控件 Controls" sub="按钮高度 32 / 40 / 48 · 默认 40 (--control-md)。圆角 6px。">
          <SubTitle>按钮 Buttons</SubTitle>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <Btn kind="primary">主要按钮</Btn>
            <Btn kind="secondary">次要按钮</Btn>
            <Btn kind="ghost">幽灵按钮</Btn>
            <Btn kind="danger">危险按钮</Btn>
            <Btn kind="link">链接按钮</Btn>
            <Btn kind="primary" disabled>
              禁用状态
            </Btn>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 12 }}>
            <Btn kind="primary" size="sm">
              Small 32
            </Btn>
            <Btn kind="primary">Default 40</Btn>
            <Btn kind="primary" size="lg">
              Large 48
            </Btn>
          </div>

          <SubTitle>输入 Input</SubTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, maxWidth: 720 }}>
            <Field label="基础输入">
              <TextInput placeholder="占位文字" />
            </Field>
            <Field label="带前缀">
              <TextInput placeholder="手机号" prefix="+86" />
            </Field>
            <Field label="带后缀链接">
              <TextInput placeholder="验证码" suffix={<span className="kt-suffix-link">获取</span>} />
            </Field>
            <Field label="下拉选择">
              <Select value="日常消费" />
            </Field>
            <Field label="错误状态" error="请输入正确格式">
              <TextInput value="abc123" />
            </Field>
            <Field label="只读">
              <TextInput value="不可编辑" readOnly />
            </Field>
          </div>

          <SubTitle>选项 Selection</SubTitle>
          <div style={{ display: 'flex', gap: 32 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Checkbox checked>选中</Checkbox>
              <Checkbox checked={false}>未选</Checkbox>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Radio checked>选中</Radio>
              <Radio checked={false}>未选</Radio>
            </div>
          </div>

          <SubTitle>徽标 Badge</SubTitle>
          <div style={{ display: 'flex', gap: 12 }}>
            <Badge kind="success">通过</Badge>
            <Badge kind="warning">待还</Badge>
            <Badge kind="danger">逾期</Badge>
            <Badge kind="info">提现中</Badge>
            <Badge kind="neutral">已结清</Badge>
            <Badge kind="success" dot>
              正常
            </Badge>
          </div>

          <SubTitle>步骤条 Steps</SubTitle>
          <Steps steps={['身份认证', '填写资料', '授信审核', '签署合同', '放款提现']} current={2} />
        </Section>

        <Section
          title="5. 布局规范 Layout"
          sub="桌面端基准宽度 1280×800 · 最大内容宽度 1180px · 主区左右内边距 32px"
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {LAYOUT.map(([k, v, hint]) => (
              <div
                key={k}
                style={{
                  padding: 16,
                  background: '#fff',
                  border: '1px solid var(--divider)',
                  borderRadius: 8,
                }}
              >
                <div style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{k}</div>
                <div className="kt-num" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>
                  {v}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{hint}</div>
              </div>
            ))}
          </div>
        </Section>

        <div
          style={{
            marginTop: 40,
            padding: 24,
            background: 'var(--bg-subtle)',
            borderRadius: 12,
            fontSize: 13,
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
          }}
        >
          <strong style={{ color: 'var(--text-primary)' }}>📋 交付清单</strong>
          <ul style={{ margin: '8px 0 0', paddingLeft: 20 }}>
            <li>
              <code>tokens.css</code> — 全部 token 的 CSS 变量定义，可直接引入项目
            </li>
            <li>
              <code>components.jsx</code> — React 组件库（Btn / Field / Card / Steps / Badge 等）
            </li>
            <li>设计稿（本文件）— 高保真 PC 端原型 + 流程演示</li>
            <li>关键流程：登录 → 身份认证 → 授信申请 → 提现 → 还款管理</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
