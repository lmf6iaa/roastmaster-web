import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import AppLayout from './components/layout/AppLayout'
import LoginPage from './pages/auth/LoginPage'
import VerifyPage from './pages/auth/VerifyPage'
import VerifiedPage from './pages/auth/VerifiedPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import RoastHistoryPage from './pages/roasts/RoastHistoryPage'
import BatchDetailPage from './pages/roasts/BatchDetailPage'
import BatchComparisonPage from './pages/roasts/BatchComparisonPage'
import CoffeeLibraryPage from './pages/coffee/CoffeeLibraryPage'
import GreenInventoryPage from './pages/inventory/GreenInventoryPage'
import InventoryOverviewPage from './pages/inventory/InventoryOverviewPage'
import MasterProfilesPage from './pages/profiles/MasterProfilesPage'
import ProfileDetailPage from './pages/profiles/ProfileDetailPage'
import UsersRolesPage from './pages/admin/UsersRolesPage'
import DeviceManagementPage from './pages/admin/DeviceManagementPage'
import RoasterConfigPage from './pages/admin/RoasterConfigPage'
import SettingsPage from './pages/admin/SettingsPage'
import SensorDiagnosticsPage from './pages/admin/SensorDiagnosticsPage'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <Routes>
      {/* Auth routes */}
      <Route path="/login" element={<LoginPage onLogin={() => setIsAuthenticated(true)} />} />
      <Route path="/verify" element={<VerifyPage />} />
      <Route path="/verified" element={<VerifiedPage />} />

      {/* App routes */}
      <Route path="/" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="roasts" element={<RoastHistoryPage />} />
        <Route path="roasts/compare" element={<BatchComparisonPage />} />
        <Route path="roasts/:batchId" element={<BatchDetailPage />} />
        <Route path="coffee" element={<CoffeeLibraryPage />} />
        <Route path="inventory" element={<InventoryOverviewPage />} />
        <Route path="inventory/green" element={<GreenInventoryPage />} />
        <Route path="profiles" element={<MasterProfilesPage />} />
        <Route path="profiles/:profileId" element={<ProfileDetailPage />} />
        <Route path="admin/users" element={<UsersRolesPage />} />
        <Route path="settings/devices" element={<DeviceManagementPage />} />
        <Route path="settings/hardware" element={<RoasterConfigPage />} />
        <Route path="settings/diagnostics" element={<SensorDiagnosticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
