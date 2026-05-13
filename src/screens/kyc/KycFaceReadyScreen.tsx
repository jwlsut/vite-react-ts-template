import { useNavigate } from 'react-router-dom'
import FaceCircle from '../../components/face/FaceCircle'
import FlowLayout from '../../components/layout/FlowLayout'
import Btn from '../../components/primitives/Btn'
import Card from '../../components/primitives/Card'
import Icon from '../../components/primitives/Icon'

export default function KycFaceReadyScreen() {
  const nav = useNavigate()
  const tips = ['确保面部完整出现在框内', '移除眼镜、口罩、帽子等遮挡', '保持光线均匀、避免逆光']
  return (
    <FlowLayout step={0}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Card style={{ width: 560, padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>人脸识别验证</div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 32 }}>
            请正对屏幕，确保光线充足，按提示完成动作验证
          </div>
          <FaceCircle state="idle" />
          <div
            style={{
              marginTop: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              fontSize: 13,
              color: 'var(--text-secondary)',
            }}
          >
            {tips.map((t) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="check" size={14} color="var(--color-primary-500)" stroke={2.5} /> {t}
              </div>
            ))}
          </div>
          <Btn
            kind="primary"
            size="lg"
            block
            style={{ marginTop: 32 }}
            onClick={() => nav('/kyc/face/active')}
          >
            开始检测
          </Btn>
        </Card>
      </div>
    </FlowLayout>
  )
}
