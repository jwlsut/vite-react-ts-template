import { Navigate, Route, Routes } from 'react-router-dom'
import DesignSystemScreen from './screens/DesignSystemScreen'
import LoginScreen from './screens/LoginScreen'
import RegisterScreen from './screens/RegisterScreen'
import KycIdScreen from './screens/kyc/KycIdScreen'
import KycFaceReadyScreen from './screens/kyc/KycFaceReadyScreen'
import KycFaceActiveScreen from './screens/kyc/KycFaceActiveScreen'
import KycDoneScreen from './screens/kyc/KycDoneScreen'
import ProductsScreen from './screens/apply/ProductsScreen'
import ApplyFormScreen from './screens/apply/ApplyFormScreen'
import AuthorizeScreen from './screens/apply/AuthorizeScreen'
import ProcessingScreen from './screens/apply/ProcessingScreen'
import ApprovedScreen from './screens/apply/ApprovedScreen'
import RejectedScreen from './screens/apply/RejectedScreen'
import WithdrawAmountScreen from './screens/withdraw/WithdrawAmountScreen'
import ContractScreen from './screens/withdraw/ContractScreen'
import WithdrawDoneScreen from './screens/withdraw/WithdrawDoneScreen'
import OverviewScreen from './screens/my/OverviewScreen'
import RepayPlanScreen from './screens/my/RepayPlanScreen'
import SettleScreen from './screens/my/SettleScreen'
import RepayHistoryScreen from './screens/my/RepayHistoryScreen'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />
      <Route path="/kyc/id" element={<KycIdScreen />} />
      <Route path="/kyc/face/ready" element={<KycFaceReadyScreen />} />
      <Route path="/kyc/face/active" element={<KycFaceActiveScreen />} />
      <Route path="/kyc/done" element={<KycDoneScreen />} />
      <Route path="/apply/products" element={<ProductsScreen />} />
      <Route path="/apply/form" element={<ApplyFormScreen />} />
      <Route path="/apply/authorize" element={<AuthorizeScreen />} />
      <Route path="/apply/processing" element={<ProcessingScreen />} />
      <Route path="/apply/approved" element={<ApprovedScreen />} />
      <Route path="/apply/rejected" element={<RejectedScreen />} />
      <Route path="/withdraw/amount" element={<WithdrawAmountScreen />} />
      <Route path="/withdraw/contract" element={<ContractScreen />} />
      <Route path="/withdraw/done" element={<WithdrawDoneScreen />} />
      <Route path="/my/overview" element={<OverviewScreen />} />
      <Route path="/my/plan" element={<RepayPlanScreen />} />
      <Route path="/my/settle" element={<SettleScreen />} />
      <Route path="/my/settle/confirm" element={<SettleScreen />} />
      <Route path="/my/history" element={<RepayHistoryScreen />} />
      <Route path="/system" element={<DesignSystemScreen />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
