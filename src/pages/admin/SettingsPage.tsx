import { Save } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy-900">Settings</h1>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      {/* General */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-4">General</h2>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Roastery Name</label>
            <input className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm" defaultValue="Artisan Roastery Group" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Timezone</label>
            <select className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white">
              <option>Europe/Oslo (CET)</option>
              <option>America/New_York (EST)</option>
              <option>America/Los_Angeles (PST)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Temperature Unit</label>
            <div className="flex gap-2">
              {['Celsius (°C)', 'Fahrenheit (°F)'].map((u, i) => (
                <button key={u} className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${i === 0 ? 'bg-navy-800 text-white border-navy-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {u}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Weight Unit</label>
            <div className="flex gap-2">
              {['Kilograms (kg)', 'Pounds (lb)'].map((u, i) => (
                <button key={u} className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${i === 0 ? 'bg-navy-800 text-white border-navy-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {u}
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
          <ToggleSetting label="Auto-sync roast data" description="Automatically upload completed roasts to the cloud" enabled={true} />
          <ToggleSetting label="Sync inventory changes" description="Push inventory updates to connected desktop apps" enabled={true} />
          <ToggleSetting label="Sync profile changes" description="Push master profile updates to all connected machines" enabled={false} />
          <ToggleSetting label="Real-time monitoring" description="Stream live sensor data to the cloud dashboard" enabled={true} />
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Notifications</h2>
        <div className="space-y-4">
          <ToggleSetting label="Low stock alerts" description="Notify when inventory falls below threshold" enabled={true} />
          <ToggleSetting label="Roast completion alerts" description="Notify when a roast batch is completed" enabled={true} />
          <ToggleSetting label="Hardware disconnect alerts" description="Alert when a roaster loses connection" enabled={true} />
          <ToggleSetting label="Weekly summary email" description="Send a weekly report of roasting activity" enabled={false} />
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
            <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Export</button>
          </div>
          <div className="flex items-center justify-between py-2 border-t border-slate-100">
            <div>
              <p className="text-sm font-medium text-red-600">Delete account</p>
              <p className="text-xs text-slate-500">Permanently delete your account and all associated data</p>
            </div>
            <button className="px-4 py-2 border border-red-200 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50">Delete</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ToggleSetting({ label, description, enabled }: { label: string; description: string; enabled: boolean }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <p className="text-sm font-medium text-slate-700">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <div className={`w-11 h-6 rounded-full relative cursor-pointer ${enabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${enabled ? 'right-0.5' : 'left-0.5'}`} />
      </div>
    </div>
  )
}
