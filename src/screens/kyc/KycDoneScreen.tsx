import { useNavigate } from 'react-router-dom'
import FaceCircle from '../../components/face/FaceCircle'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'

export default function KycDoneScreen() {
  const nav = useNavigate()
  const rows: [string, string][] = [
    ['姓名', '张 明'],
    ['身份证号', '3101 1519 9006 1501 23'],
    ['认证时间', '2026.05.13 14:32'],
  ]
  return (
    <FlowLayout step={0}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Card style={{ width: 480, padding: 40, textAlign: 'center' }}>
          <FaceCircle state="success" ring={false} />
          <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600 }}>认证成功</div>
          <div style={{ marginTop: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
            已完成身份核验，您可以继续填写贷款资料
          </div>
          <div
            style={{
              marginTop: 24,
              padding: 16,
              background: 'var(--bg-subtle)',
              borderRadius: 8,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              fontSize: 13,
              textAlign: 'left',
            }}
          >
            {rows.map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-tertiary)' }}>{k}</span>
                <span className="kt-num" style={{ fontWeight: 500 }}>
                  {v}
                </span>
              </div>
            ))}
          </div>
          <Btn
            kind="primary"
            size="lg"
            block
            style={{ marginTop: 24 }}
            onClick={() => nav('/apply/products')}
          >
            填写贷款资料
          </Btn>
        </Card>
      </div>
    </FlowLayout>
  )
}
