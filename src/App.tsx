import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from '@/layouts/DashboardLayout'
import Overview from '@/pages/Overview'
import Charts from '@/pages/Charts'
import Customers from '@/pages/Customers'
import Plans from '@/pages/Plans'
import Privileges from '@/pages/Privileges'
import Benchmarks from '@/pages/Benchmarks'
import Paywalls from '@/pages/Paywalls'
import ApiKeys from '@/pages/ApiKeys'
import ProjectSettings from '@/pages/ProjectSettings'
import Web from '@/pages/Web'
import PlaceholderPage from '@/pages/PlaceholderPage'

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="charts" element={<Charts />} />
        <Route path="charts/:chartType" element={<Charts />} />
        <Route path="revenue" element={<Navigate to="/charts" replace />} />
        <Route path="benchmarks" element={<Benchmarks />} />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/:listType" element={<Customers />} />
        <Route path="collects/plans" element={<Plans />} />
        <Route path="collects/privileges" element={<Privileges />} />
        <Route path="paywalls" element={<Paywalls />} />
        <Route path="apps" element={<PlaceholderPage title="Apps" />} />
        <Route path="web" element={<Web />} />
        <Route path="api-keys" element={<ApiKeys />} />
        <Route path="project-settings" element={<ProjectSettings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
