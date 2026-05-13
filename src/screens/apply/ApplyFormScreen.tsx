import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Badge from '../../components/primitives/Badge'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Field from '../../components/primitives/Field'
import Icon from '../../components/primitives/Icon'
import PageHeader from '../../components/primitives/PageHeader'
import Select from '../../components/primitives/Select'
import TextInput from '../../components/primitives/TextInput'

type SectionId = 'basic' | 'contact' | 'work' | 'asset' | 'emerg'

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'basic', label: '基本信息' },
  { id: 'contact', label: '联系信息' },
  { id: 'work', label: '工作收入' },
  { id: 'asset', label: '资产负债' },
  { id: 'emerg', label: '紧急联系人' },
]

const USES = ['日常消费', '装修购置', '教育培训', '医疗', '旅游', '婚庆', '经营周转', '其他']

export default function ApplyFormScreen() {
  const nav = useNavigate()
  const [section, setSection] = useState<SectionId>('basic')
  const [use, setUse] = useState(USES[0])

  return (
    <FlowLayout step={1}>
      <div className="kt-screen-scroll kt-scroll" style={{ flex: 1, padding: '32px 40px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <PageHeader
            title="填写贷款资料"
            crumb={['首页', '贷款申请', '资料填写']}
            extra={
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                }}
              >
                <div className="kt-progress" style={{ width: 140 }}>
                  <div className="kt-progress-fill" style={{ width: '40%' }} />
                </div>
                <span>
                  <strong style={{ color: 'var(--color-primary-600)' }} className="kt-num">
                    2/5
                  </strong>{' '}
                  个模块
                </span>
              </div>
            }
          />
          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24 }}>
            {/* Anchor nav */}
            <Card pad={false} style={{ padding: 12, alignSelf: 'flex-start', position: 'sticky', top: 0 }}>
              {SECTIONS.map((s, i) => (
                <div
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 6,
                    fontSize: 13,
                    fontWeight: 500,
                    color: section === s.id ? 'var(--color-primary-700)' : 'var(--text-secondary)',
                    background: section === s.id ? 'var(--color-primary-50)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    cursor: 'pointer',
                    marginBottom: 2,
                  }}
                >
                  <span
                    className="kt-num"
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      background: i < 2 ? 'var(--color-primary-500)' : 'var(--color-neutral-200)',
                      color: i < 2 ? '#fff' : 'var(--text-tertiary)',
                      fontSize: 11,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 600,
                    }}
                  >
                    {i < 2 ? <Icon name="check" size={10} stroke={3} /> : i + 1}
                  </span>
                  {s.label}
                </div>
              ))}
            </Card>
            {/* Main form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>基本信息</h3>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '0 0 20px' }}>
                  已从身份证识别自动填入，请核对修正
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
                  <Field label="姓名" required>
                    <TextInput value="张 明" readOnly />
                  </Field>
                  <Field label="身份证号" required>
                    <TextInput value="3101 1519 9006 1501 23" readOnly />
                  </Field>
                  <Field label="性别" required>
                    <Select value="男" />
                  </Field>
                  <Field label="出生日期" required>
                    <TextInput value="1990-06-15" readOnly />
                  </Field>
                  <Field label="婚姻状况" required>
                    <Select value="已婚" />
                  </Field>
                  <Field label="学历" required>
                    <Select value="本科" />
                  </Field>
                  <Field label="户籍地址" required>
                    <Select value="上海市浦东新区" />
                  </Field>
                  <Field label="居住状况" required>
                    <Select value="自有住房（按揭中）" />
                  </Field>
                </div>
              </Card>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px' }}>联系信息</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
                  <Field label="手机号" required>
                    <TextInput value="138 0013 8000" />
                  </Field>
                  <Field label="电子邮箱">
                    <TextInput value="zhangming@example.com" />
                  </Field>
                  <Field label="居住地址" required style={{ gridColumn: '1 / -1' }}>
                    <TextInput value="上海市 浦东新区 张江路 88 号 5-201 室" />
                  </Field>
                  <Field label="居住时长" required>
                    <Select value="3 年以上" />
                  </Field>
                  <Field label="家庭固话">
                    <TextInput placeholder="选填" />
                  </Field>
                </div>
              </Card>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px' }}>
                  工作收入信息 <Badge kind="warning">待填写</Badge>
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
                  <Field label="工作性质" required>
                    <Select placeholder="请选择" />
                  </Field>
                  <Field label="单位名称" required>
                    <TextInput placeholder="请输入完整公司名称" />
                  </Field>
                  <Field label="单位电话" required>
                    <TextInput placeholder="区号-号码" />
                  </Field>
                  <Field label="所属行业" required>
                    <Select placeholder="请选择" />
                  </Field>
                  <Field label="职务" required>
                    <TextInput placeholder="请输入职务" />
                  </Field>
                  <Field label="月收入（税后）" required>
                    <TextInput placeholder="请输入金额" suffix="元/月" />
                  </Field>
                  <Field label="工作年限" required>
                    <Select placeholder="请选择" />
                  </Field>
                  <Field label="单位地址" required style={{ gridColumn: '1 / -1' }}>
                    <TextInput placeholder="请输入完整地址" />
                  </Field>
                </div>
              </Card>
              <Card>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>本次借款用途</h3>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '0 0 16px' }}>
                  请如实选择借款用途，将影响您的授信结果
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
                  {USES.map((u) => {
                    const active = u === use
                    return (
                      <label
                        key={u}
                        onClick={() => setUse(u)}
                        style={{
                          padding: '12px 14px',
                          border: `1px solid ${active ? 'var(--color-primary-500)' : 'var(--border-default)'}`,
                          borderRadius: 8,
                          background: active ? 'var(--color-primary-50)' : '#fff',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: 13,
                        }}
                      >
                        <span className={`kt-radio ${active ? 'on' : ''}`} />
                        {u}
                      </label>
                    )
                  })}
                </div>
              </Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <Btn kind="secondary" onClick={() => nav('/apply/products')}>
                  上一步
                </Btn>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Btn kind="ghost">保存草稿</Btn>
                  <Btn kind="primary" onClick={() => nav('/apply/authorize')}>
                    下一步：信息授权
                  </Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FlowLayout>
  )
}
