import { useState } from 'react'
import { Save, Wifi, WifiOff, ExternalLink, Loader2, CheckCircle, Plus, X, RotateCcw } from 'lucide-react'
import { useToast } from '../../components/ui/Toast'

interface Sensor {
  id: number
  name: string
  port: string
  reading: string
  offset: string
}

interface MaintenanceEntry {
  id: number
  type: 'past' | 'upcoming'
  label: string
  description: string
  date: string
}

export default function RoasterConfigPage() {
  const { toast } = useToast()

  // Machine Profile state (controlled inputs)
  const [roasterModel, setRoasterModel] = useState('Giesen W15A')
  const [serialNumber, setSerialNumber] = useState('GS-2024-X9920')
  const [drumCapacity, setDrumCapacity] = useState('15')
  const [burnerType, setBurnerType] = useState('Low-NOx Premix Gas')

  // Connectivity state
  const [modbusAddress, setModbusAddress] = useState('192.168.1.45:502')
  const [serialStatus, setSerialStatus] = useState<'active' | 'inactive'>('active')
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<'success' | 'fail' | null>(null)

  // Sensor state
  const [sensors, setSensors] = useState<Sensor[]>([
    { id: 1, name: 'Bean Temperature (BT)', port: 'Port 0 / Type K Thermocouple', reading: '194.2°C', offset: '+0.4' },
    { id: 2, name: 'Exhaust Temp (ET)', port: 'Port 1 / Type J Thermocouple', reading: '215.8°C', offset: '-1.2' },
    { id: 3, name: 'Airflow (m/s)', port: 'Port 4 / Differential Pressure', reading: '4.52', offset: '0.0' },
  ])

  // Safety limits state
  const [maxAirTemp, setMaxAirTemp] = useState('260')
  const [burnerCutoff, setBurnerCutoff] = useState('280')
  const [defaultChargeTemp, setDefaultChargeTemp] = useState('210')

  // Maintenance state
  const [maintenance, setMaintenance] = useState<MaintenanceEntry[]>([
    { id: 1, type: 'past', label: 'Last Service', description: 'Full Drum Lubrication & Gasket Swap', date: '2023-11-15' },
    { id: 2, type: 'upcoming', label: 'Upcoming Task', description: 'Chimney Sweeping & Exhaust Calibration', date: '2024-05-20' },
  ])
  const [addMaintenanceOpen, setAddMaintenanceOpen] = useState(false)
  const [newMaintDesc, setNewMaintDesc] = useState('')
  const [newMaintDate, setNewMaintDate] = useState('')
  const [newMaintType, setNewMaintType] = useState<'past' | 'upcoming'>('upcoming')

  // Save state
  const [saving, setSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  function markChanged() {
    setHasChanges(true)
  }

  function handleSaveAll() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setHasChanges(false)
      toast('All changes saved successfully', 'success')
    }, 1200)
  }

  function handleTestConnection() {
    setTesting(true)
    setTestResult(null)
    setTimeout(() => {
      setTesting(false)
      const success = modbusAddress.includes(':')
      setTestResult(success ? 'success' : 'fail')
      toast(success ? 'Connection successful' : 'Connection failed — check address', success ? 'success' : 'error')
      setTimeout(() => setTestResult(null), 3000)
    }, 1500)
  }

  function updateSensorOffset(id: number, newOffset: string) {
    setSensors(prev => prev.map(s => s.id === id ? { ...s, offset: newOffset } : s))
    markChanged()
  }

  function handleCalibrateSensor(sensor: Sensor) {
    toast(`Calibrating ${sensor.name}...`, 'info')
    setTimeout(() => {
      setSensors(prev => prev.map(s => s.id === sensor.id ? { ...s, offset: '0.0' } : s))
      toast(`${sensor.name} calibrated to zero offset`, 'success')
    }, 1000)
  }

  function handleAddMaintenance() {
    if (!newMaintDesc.trim() || !newMaintDate) {
      toast('Please fill in all fields', 'error')
      return
    }
    setMaintenance(prev => [...prev, {
      id: Date.now(),
      type: newMaintType,
      label: newMaintType === 'past' ? 'Past Service' : 'Upcoming Task',
      description: newMaintDesc.trim(),
      date: newMaintDate,
    }])
    setAddMaintenanceOpen(false)
    setNewMaintDesc('')
    setNewMaintDate('')
    toast('Maintenance entry added', 'success')
  }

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
          <span className={`flex items-center gap-2 text-sm font-medium ${serialStatus === 'active' ? 'text-emerald-600' : 'text-red-500'}`}>
            <span className={`w-2 h-2 rounded-full ${serialStatus === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
            {serialStatus === 'active' ? 'Roaster Connected' : 'Roaster Disconnected'}
          </span>
          <button
            onClick={handleSaveAll}
            disabled={saving || !hasChanges}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Saving...' : hasChanges ? 'Save All Changes' : 'All Saved'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Machine Profile */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-4">⚙ Machine Profile</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Roaster Model</label>
              <input
                value={roasterModel}
                onChange={e => { setRoasterModel(e.target.value); markChanged() }}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Serial Number</label>
              <input
                value={serialNumber}
                onChange={e => { setSerialNumber(e.target.value); markChanged() }}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Drum Capacity (KG)</label>
              <input
                value={drumCapacity}
                onChange={e => { setDrumCapacity(e.target.value); markChanged() }}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Burner Type</label>
              <select
                value={burnerType}
                onChange={e => { setBurnerType(e.target.value); markChanged() }}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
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
                {serialStatus === 'active' ? <Wifi className="w-4 h-4 text-emerald-600" /> : <WifiOff className="w-4 h-4 text-red-500" />}
                <span className="text-sm text-navy-800">USB / Serial Link</span>
              </div>
              <button
                onClick={() => {
                  const next = serialStatus === 'active' ? 'inactive' : 'active'
                  setSerialStatus(next)
                  toast(next === 'active' ? 'Serial link connected' : 'Serial link disconnected', next === 'active' ? 'success' : 'info')
                }}
                className={`text-xs font-semibold uppercase px-2 py-1 rounded ${serialStatus === 'active' ? 'text-emerald-600 hover:bg-emerald-50' : 'text-red-500 hover:bg-red-50'} transition-colors`}
              >
                {serialStatus === 'active' ? 'Active (COM3)' : 'Disconnected'}
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Modbus TCP/IP Address</label>
              <div className="flex gap-2">
                <input
                  value={modbusAddress}
                  onChange={e => { setModbusAddress(e.target.value); markChanged() }}
                  className="flex-1 px-3 py-2.5 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  onClick={handleTestConnection}
                  disabled={testing}
                  className={`px-4 py-2.5 border rounded-lg text-sm font-medium transition-colors ${
                    testResult === 'success' ? 'border-emerald-300 bg-emerald-50 text-emerald-700' :
                    testResult === 'fail' ? 'border-red-300 bg-red-50 text-red-700' :
                    'border-slate-200 text-slate-700 hover:bg-slate-50'
                  } disabled:opacity-50`}
                >
                  {testing ? <Loader2 className="w-4 h-4 animate-spin" /> :
                   testResult === 'success' ? <CheckCircle className="w-4 h-4" /> :
                   'Test'}
                </button>
              </div>
            </div>
            <button
              onClick={() => toast('Additional hub configuration coming soon', 'info')}
              className="w-full py-2.5 border border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:border-blue-300 hover:text-blue-500 transition-colors"
            >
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
            {sensors.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-sm transition-shadow">
                <div>
                  <p className="text-sm font-semibold text-navy-800">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.port}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Live Reading</p>
                    <p className="text-lg font-bold font-mono text-navy-900">{s.reading}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Offset</p>
                    <input
                      value={s.offset}
                      onChange={e => updateSensorOffset(s.id, e.target.value)}
                      className="w-20 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono text-center focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <button
                    onClick={() => handleCalibrateSensor(s)}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Auto-calibrate to zero"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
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
                { label: 'Max Air Temperature', value: maxAirTemp, setter: setMaxAirTemp, unit: '°C' },
                { label: 'Burner Cut-off Limit', value: burnerCutoff, setter: setBurnerCutoff, unit: '°C' },
                { label: 'Default Charge Temp', value: defaultChargeTemp, setter: setDefaultChargeTemp, unit: '°C' },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">{s.label}</span>
                  <div className="flex items-center gap-1">
                    <input
                      value={s.value}
                      onChange={e => { s.setter(e.target.value); markChanged() }}
                      className="w-16 px-2 py-1.5 border border-slate-200 rounded text-sm font-mono text-right focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <span className="text-xs text-slate-400">{s.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800 rounded-xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold flex items-center gap-2">🔧 Maintenance Log</h2>
              <button
                onClick={() => setAddMaintenanceOpen(true)}
                className="p-1 text-slate-400 hover:text-white transition-colors"
                title="Add maintenance entry"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {maintenance.map(entry => (
                <div key={entry.id} className="bg-navy-700 rounded-lg p-3 group">
                  <div className="flex items-start justify-between">
                    <p className={`text-[10px] uppercase tracking-wider ${entry.type === 'past' ? 'text-blue-300' : 'text-amber-300'}`}>
                      {entry.label}
                    </p>
                    <button
                      onClick={() => {
                        setMaintenance(prev => prev.filter(m => m.id !== entry.id))
                        toast('Maintenance entry removed', 'info')
                      }}
                      className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-all"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-xs text-white mt-0.5">{entry.description}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">{entry.date}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => toast('Full maintenance history opened', 'info')}
              className="w-full mt-3 py-2 border border-white/20 rounded-lg text-sm text-white/80 hover:bg-white/10 transition-colors"
            >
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

      {/* ─── Add Maintenance Modal ─── */}
      {addMaintenanceOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setAddMaintenanceOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-navy-900">Add Maintenance Entry</h3>
              <button onClick={() => setAddMaintenanceOpen(false)} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                <div className="flex gap-2">
                  {([['past', 'Past Service'], ['upcoming', 'Upcoming Task']] as const).map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => setNewMaintType(val)}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${newMaintType === val ? 'bg-navy-800 text-white border-navy-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <input
                  value={newMaintDesc} onChange={e => setNewMaintDesc(e.target.value)}
                  placeholder="e.g. Burner nozzle replacement"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input
                  type="date"
                  value={newMaintDate} onChange={e => setNewMaintDate(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setAddMaintenanceOpen(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleAddMaintenance} className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                Add Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
