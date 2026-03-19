import { useState } from 'react'
import { Save, Loader2, FileDown, AlertTriangle } from 'lucide-react'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

export default function SettingsPage() {
  const { toast } = useToast()

  // General settings
  const [roasteryName, setRoasteryName] = useState('Artisan Roastery Group')
  const [timezone, setTimezone] = useState('Europe/Oslo (CET)')
  const [tempUnit, setTempUnit] = useState<'celsius' | 'fahrenheit'>('celsius')
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg')

  // Cloud sync toggles
  const [syncRoastData, setSyncRoastData] = useState(true)
  const [syncInventory, setSyncInventory] = useState(true)
  const [syncProfiles, setSyncProfiles] = useState(false)
  const [realTimeMonitoring, setRealTimeMonitoring] = useState(true)

  // Notification toggles
  const [lowStockAlerts, setLowStockAlerts] = useState(true)
  const [roastCompletionAlerts, setRoastCompletionAlerts] = useState(true)
  const [hardwareDisconnectAlerts, setHardwareDisconnectAlerts] = useState(true)
  const [weeklySummary, setWeeklySummary] = useState(false)

  // Save / export / delete state
  const [saving, setSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  function markChanged() {
    setHasChanges(true)
  }

  function handleSave() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setHasChanges(false)
      toast('Settings saved successfully', 'success')
    }, 1200)
  }

  function handleExport() {
    setExporting(true)
    setTimeout(() => {
      setExporting(false)
      toast('Data export ready — download will start shortly', 'success')
    }, 2000)
  }

  function handleDeleteAccount() {
    setDeleteOpen(false)
    toast('Account deletion request submitted. You will receive a confirmation email.', 'info')
  }

  return (
    <div className="space-y-6 max-w-4xl" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Settings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your roastery preferences, sync options, and notifications.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !hasChanges}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving...' : hasChanges ? 'Save Changes' : 'All Saved'}
        </button>
      </div>

      {/* General */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-4">General</h2>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Roastery Name</label>
            <input
              value={roasteryName}
              onChange={e => { setRoasteryName(e.target.value); markChanged() }}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Timezone</label>
            <select
              value={timezone}
              onChange={e => { setTimezone(e.target.value); markChanged() }}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option>Europe/Oslo (CET)</option>
              <option>America/New_York (EST)</option>
              <option>America/Los_Angeles (PST)</option>
              <option>Asia/Tokyo (JST)</option>
              <option>Australia/Sydney (AEST)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Temperature Unit</label>
            <div className="flex gap-2">
              {([['celsius', 'Celsius (°C)'], ['fahrenheit', 'Fahrenheit (°F)']] as const).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => { setTempUnit(val); markChanged() }}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${tempUnit === val ? 'bg-navy-800 text-white border-navy-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Weight Unit</label>
            <div className="flex gap-2">
              {([['kg', 'Kilograms (kg)'], ['lb', 'Pounds (lb)']] as const).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => { setWeightUnit(val); markChanged() }}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${weightUnit === val ? 'bg-navy-800 text-white border-navy-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Sync */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Cloud Sync</h2>
        <div className="space-y-4">
          <ToggleSetting
            label="Auto-sync roast data"
            description="Automatically upload completed roasts to the cloud"
            enabled={syncRoastData}
            onToggle={() => { setSyncRoastData(!syncRoastData); markChanged() }}
          />
          <ToggleSetting
            label="Sync inventory changes"
            description="Push inventory updates to connected desktop apps"
            enabled={syncInventory}
            onToggle={() => { setSyncInventory(!syncInventory); markChanged() }}
          />
          <ToggleSetting
            label="Sync profile changes"
            description="Push master profile updates to all connected machines"
            enabled={syncProfiles}
            onToggle={() => { setSyncProfiles(!syncProfiles); markChanged() }}
          />
          <ToggleSetting
            label="Real-time monitoring"
            description="Stream live sensor data to the cloud dashboard"
            enabled={realTimeMonitoring}
            onToggle={() => { setRealTimeMonitoring(!realTimeMonitoring); markChanged() }}
          />
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Notifications</h2>
        <div className="space-y-4">
          <ToggleSetting
            label="Low stock alerts"
            description="Notify when inventory falls below threshold"
            enabled={lowStockAlerts}
            onToggle={() => { setLowStockAlerts(!lowStockAlerts); markChanged() }}
          />
          <ToggleSetting
            label="Roast completion alerts"
            description="Notify when a roast batch is completed"
            enabled={roastCompletionAlerts}
            onToggle={() => { setRoastCompletionAlerts(!roastCompletionAlerts); markChanged() }}
          />
          <ToggleSetting
            label="Hardware disconnect alerts"
            description="Alert when a roaster loses connection"
            enabled={hardwareDisconnectAlerts}
            onToggle={() => { setHardwareDisconnectAlerts(!hardwareDisconnectAlerts); markChanged() }}
          />
          <ToggleSetting
            label="Weekly summary email"
            description="Send a weekly report of roasting activity"
            enabled={weeklySummary}
            onToggle={() => { setWeeklySummary(!weeklySummary); markChanged() }}
          />
        </div>
      </div>

      {/* Data & Privacy */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Data & Privacy</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-slate-700">Export all data</p>
              <p className="text-xs text-slate-500">Download a full backup of your roasting data</p>
            </div>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
              {exporting ? 'Exporting...' : 'Export'}
            </button>
          </div>
          <div className="flex items-center justify-between py-2 border-t border-slate-100">
            <div>
              <p className="text-sm font-medium text-red-600 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Delete account
              </p>
              <p className="text-xs text-slate-500">Permanently delete your account and all associated data</p>
            </div>
            <button
              onClick={() => setDeleteOpen(true)}
              className="px-4 py-2 border border-red-200 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Delete account confirmation */}
      <ConfirmDeleteModal
        open={deleteOpen}
        title="Delete Account"
        message="Are you sure you want to permanently delete your account? All roasting data, profiles, and inventory records will be permanently removed. This action cannot be undone."
        onConfirm={handleDeleteAccount}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  )
}

function ToggleSetting({ label, description, enabled, onToggle }: {
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
}) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <p className="text-sm font-medium text-slate-700">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={`w-11 h-6 rounded-full relative transition-colors ${enabled ? 'bg-blue-600' : 'bg-slate-200'}`}
      >
        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${enabled ? 'right-0.5' : 'left-0.5'}`} />
      </button>
    </div>
  )
}
