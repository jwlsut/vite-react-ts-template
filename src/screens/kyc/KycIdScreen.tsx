import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Field from '../../components/primitives/Field'
import Icon from '../../components/primitives/Icon'
import PageHeader from '../../components/primitives/PageHeader'
import TextInput from '../../components/primitives/TextInput'

type Side = 'front' | 'back'

function IdCardSlot({
  label,
  side,
  uploaded,
  onToggle,
}: {
  label: string
  side: Side
  uploaded: boolean
  onToggle: () => void
}) {
  return (
    <div
      onClick={onToggle}
      style={{
        height: 220,
        borderRadius: 12,
        border: `2px ${uploaded ? 'solid var(--color-primary-300)' : 'dashed var(--border-strong)'}`,
        background: uploaded ? 'linear-gradient(135deg,#E9F8F1,#fff)' : 'var(--bg-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {uploaded ? (
        <div
          style={{
            width: '85%',
            height: '78%',
            background: '#fff',
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0,0,0,.08)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {side === 'front' ? (
                <>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>姓名</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>张 明</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>性别</span>
                    <span style={{ fontSize: 12 }}>男 · 汉族</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>出生</span>
                    <span style={{ fontSize: 12 }} className="kt-num">
                      1990.06.15
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)', width: 28 }}>住址</span>
                    <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                      上海市浦东新区张江路 88 号
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-primary-700)' }}>
                    中华人民共和国
                  </div>
                  <div style={{ fontSize: 12 }}>居民身份证</div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 16 }}>
                    签发机关 · 上海市公安局
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                    有效期 <span className="kt-num">2020.01.01-2040.01.01</span>
                  </div>
                </>
              )}
            </div>
            {side === 'front' && (
              <div
                style={{ width: 50, height: 64, background: 'var(--color-neutral-200)', borderRadius: 4 }}
              />
            )}
          </div>
          {side === 'front' && (
            <div
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace,monospace',
                color: 'var(--text-secondary)',
              }}
              className="kt-num"
            >
              公民身份号码 310115199006150123
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: 'var(--text-tertiary)' }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'var(--bg-surface)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Icon name="upload" size={20} color="var(--color-primary-500)" />
          </div>
          <div style={{ marginTop: 12, fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
            点击上传{label}
          </div>
          <div style={{ fontSize: 12, marginTop: 4 }}>支持 JPG / PNG · 5MB 以内</div>
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          fontSize: 12,
          color: uploaded ? 'var(--color-primary-600)' : 'var(--text-tertiary)',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}
      >
        {uploaded ? (
          <Icon name="check" size={14} color="var(--color-primary-500)" stroke={2.5} />
        ) : (
          <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--color-neutral-400)' }} />
        )}
        {label}
      </div>
    </div>
  )
}

export default function KycIdScreen() {
  const nav = useNavigate()
  const [frontUp, setFront] = useState(true)
  const [backUp, setBack] = useState(false)
  return (
    <FlowLayout step={0}>
      <div
        className="kt-screen-scroll kt-scroll"
        style={{ flex: 1, padding: '32px 40px', display: 'flex', justifyContent: 'center' }}
      >
        <div style={{ width: 880 }}>
          <PageHeader crumb={['首页', '贷款申请', '身份认证']} title="身份证实名认证" />
          <Card style={{ padding: 32 }}>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>
              请上传清晰的身份证原件正反面照片，确保信息可读且四角完整
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <IdCardSlot
                label="人像面"
                side="front"
                uploaded={frontUp}
                onToggle={() => setFront(!frontUp)}
              />
              <IdCardSlot label="国徽面" side="back" uploaded={backUp} onToggle={() => setBack(!backUp)} />
            </div>
            <div
              style={{
                marginTop: 28,
                padding: 16,
                background: 'var(--color-info-bg)',
                borderRadius: 8,
                display: 'flex',
                gap: 10,
                fontSize: 13,
                color: 'var(--text-secondary)',
              }}
            >
              <Icon name="info" size={16} color="var(--color-info)" />
              系统将自动识别身份证信息。识别完成后请核对，错误信息可手动修正后提交。
            </div>
            <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="姓名">
                <TextInput value="张 明" readOnly />
              </Field>
              <Field label="身份证号">
                <TextInput value="3101 1519 9006 1501 23" readOnly />
              </Field>
              <Field label="出生日期">
                <TextInput value="1990-06-15" readOnly />
              </Field>
              <Field label="证件有效期">
                <TextInput value="2020.01 - 2040.01" readOnly />
              </Field>
            </div>
            <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between' }}>
              <Btn kind="secondary" onClick={() => nav('/login')}>
                上一步
              </Btn>
              <Btn kind="primary" disabled={!(frontUp && backUp)} onClick={() => nav('/kyc/face/ready')}>
                下一步：人脸识别
              </Btn>
            </div>
          </Card>
        </div>
      </div>
    </FlowLayout>
  )
}
