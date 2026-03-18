import { Save, Wifi, WifiOff, ExternalLink } from 'lucide-react'

export default function RoasterConfigPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 mb-1">Settings &rsaquo; Hardware Configuration</p>
          <h1 className="text-2xl font-bold text-navy-900">Roaster Profile & Calibration</h1>
          <p className="text-sm text-slate-500 mt-1">Manage hardware settings, sensor offsets, and operational safety limits.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
            <span className="w-2 h-2 bg-emerald-500 rounded-full" /> Roaster Connected
          </span>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            <Save className="w-4 h-4" /> Save All Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Machine Profile */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-4">⚙ Machine Profile</h2>
          <div className="grid grid-cols-2 gap-4">
            <InputField label="Roaster Model" value="Giesen W15A" />
            <InputField label="Serial Number" value="GS-2024-X9920" />
            <InputField label="Drum Capacity (KG)" value="15" />
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Burner Type</label>
              <select className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white">
                <option>Low-NOx Premix Gas</option>
                <option>Standard Gas</option>
                <option>Electric</option>
              </select>
            </div>
          </div>
        </div>

        {/* Connectivity */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-4">🔗 Connectivity Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-slate-600" />
                <span className="text-sm text-navy-800">USB / Serial Link</span>
              </div>
              <span className="text-xs font-semibold text-emerald-600 uppercase">Active (COM3)</span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Modbus TCP/IP Address</label>
              <div className="flex gap-2">
                <input className="flex-1 px-3 py-2.5 border border-slate-200 rounded-lg text-sm font-mono" defaultValue="192.168.1.45:502" />
                <button className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">Test</button>
              </div>
            </div>
            <button className="w-full py-2.5 border border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
              + Add Additional Hardware Hub
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-5">
        {/* Sensor Calibration */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-navy-900 flex items-center gap-2">📊 Sensor Calibration</h2>
            <span className="text-xs text-slate-400 font-medium uppercase">Phidgets V2.1 Hub</span>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Bean Temperature (BT)', port: 'Port 0 / Type K Thermocouple', reading: '194.2°C', offset: '+0.4' },
              { name: 'Exhaust Temp (ET)', port: 'Port 1 / Type J Thermocouple', reading: '215.8°C', offset: '-1.2' },
              { name: 'Airflow (m/s)', port: 'Port 4 / Differential Pressure', reading: '4.52', offset: '0.0' },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div>
                  <p className="text-sm font-semibold text-navy-800">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.port}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Live Reading</p>
                    <p className="text-lg font-bold font-mono text-navy-900">{s.reading}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Offset</p>
                    <input className="w-20 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono text-center" defaultValue={s.offset} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety & Maintenance */}
        <div className="col-span-2 space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-4">🛡 Safety & Limits</h2>
            <div className="space-y-3">
              {[
                { label: 'Max Air Temperature', value: '260', unit: '°C' },
                { label: 'Burner Cut-off Limit', value: '280', unit: '°C' },
                { label: 'Default Charge Temp', value: '210', unit: '°C' },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">{s.label}</span>
                  <div className="flex items-center gap-1">
                    <input className="w-16 px-2 py-1.5 border border-slate-200 rounded text-sm font-mono text-right" defaultValue={s.value} />
                    <span className="text-xs text-slate-400">{s.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800 rounded-xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold flex items-center gap-2">🔧 Maintenance Log</h2>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </div>
            <div className="space-y-3">
              <div className="bg-navy-700 rounded-lg p-3">
                <p className="text-[10px] text-blue-300 uppercase tracking-wider">Last Service</p>
                <p className="text-xs text-white mt-0.5">Full Drum Lubrication & Gasket Swap</p>
                <p className="text-[10px] text-slate-400 font-mono mt-1">2023-11-15</p>
              </div>
              <div className="bg-navy-700 rounded-lg p-3">
                <p className="text-[10px] text-amber-300 uppercase tracking-wider">Upcoming Task</p>
                <p className="text-xs text-white mt-0.5">Chimney Sweeping & Exhaust Calibration</p>
                <p className="text-[10px] text-slate-400 font-mono mt-1">2024-05-20</p>
              </div>
            </div>
            <button className="w-full mt-3 py-2 border border-white/20 rounded-lg text-sm text-white/80 hover:bg-white/10 transition-colors">
              View Full History
            </button>
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="flex items-center gap-8 text-xs text-slate-400 border-t border-slate-100 pt-4">
        <span>Latency: <strong className="text-emerald-500">14ms</strong></span>
        <span>Firmware: <strong className="text-slate-600">v4.2.1-stable</strong></span>
        <span>Data Sync: <strong className="text-slate-600">Active / Encrypted</strong></span>
      </div>
    </div>
  )
}

function InputField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      <input className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-navy-800" defaultValue={value} />
    </div>
  )
}
