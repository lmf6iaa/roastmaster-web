import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import AppLayout from './components/layout/AppLayout'
import LoginPage from './pages/auth/LoginPage'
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
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-navy-200 border-t-navy-800 rounded-full animate-spin" />
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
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
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
