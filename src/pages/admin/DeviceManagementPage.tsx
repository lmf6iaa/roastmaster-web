import { useState, useRef, useEffect } from 'react'
import { Plus, Monitor, Shield, Smartphone, Globe, MoreVertical, X, Wifi, WifiOff, RefreshCw, Loader2, Trash2, AlertTriangle } from 'lucide-react'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

interface Session {
  id: number
  location: string
  ip: string
  device: string
  icon: 'monitor' | 'smartphone' | 'globe'
  active: string
  current: boolean
}

interface Device {
  id: number
  name: string
  type: string
  version: string
  lastSync: string
  uptime: string
  status: 'online' | 'offline'
  primary: boolean
}

const iconMap = { monitor: Monitor, smartphone: Smartphone, globe: Globe }

const initialSessions: Session[] = [
  { id: 1, location: 'Oslo, Norway', ip: '192.168.1.42', device: 'Chrome on macOS Monterey', icon: 'monitor', active: 'Just now', current: true },
  { id: 2, location: 'Berlin, Germany', ip: '213.115.12.8', device: 'Safari on iPhone 15 Pro', icon: 'smartphone', active: '4 hours ago', current: false },
  { id: 3, location: 'Seattle, USA', ip: '67.18.241.115', device: 'Edge on Windows 11', icon: 'globe', active: 'Dec 12, 2023', current: false },
]

const initialDevices: Device[] = [
  { id: 1, name: 'Production PC (Desktop App)', type: 'Desktop Controller', version: 'Build 2.4.1 (Stable)', lastSync: '2 minutes ago', uptime: '99.98%', status: 'online', primary: true },
  { id: 2, name: 'Warehouse Tablet', type: 'Inventory Scanner', version: 'Build 2.3.8', lastSync: '15 minutes ago', uptime: '97.2%', status: 'online', primary: false },
]

export default function DeviceManagementPage() {
  const { toast } = useToast()

  const [sessions, setSessions] = useState(initialSessions)
  const [devices, setDevices] = useState(initialDevices)
  const [loginAlerts, setLoginAlerts] = useState(true)
  const [twoFAEnabled] = useState(true)
  const [showOlderLogs, setShowOlderLogs] = useState(false)
  const [addDeviceOpen, setAddDeviceOpen] = useState(false)
  const [terminateAllOpen, setTerminateAllOpen] = useState(false)
  const [logoutTarget, setLogoutTarget] = useState<Session | null>(null)
  const [removeDeviceTarget, setRemoveDeviceTarget] = useState<Device | null>(null)
  const [deviceDropdown, setDeviceDropdown] = useState<number | null>(null)
  const [sessionDropdown, setSessionDropdown] = useState<number | null>(null)
  const [syncing, setSyncing] = useState<number | null>(null)

  // Add device form
  const [newDeviceName, setNewDeviceName] = useState('')
  const [newDeviceType, setNewDeviceType] = useState('Desktop Controller')

  const dropRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDeviceDropdown(null)
        setSessionDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleLogout(session: Session) {
    setSessions(prev => prev.filter(s => s.id !== session.id))
    setLogoutTarget(null)
    toast(`Session in ${session.location} terminated`, 'success')
  }

  function handleTerminateAll() {
    setSessions(prev => prev.filter(s => s.current))
    setTerminateAllOpen(false)
    toast('All other sessions terminated', 'success')
  }

  function handleAddDevice() {
    if (!newDeviceName.trim()) {
      toast('Please enter a device name', 'error')
      return
    }
    const newDevice: Device = {
      id: Date.now(),
      name: newDeviceName.trim(),
      type: newDeviceType,
      version: 'Build 2.4.1',
      lastSync: 'Never',
      uptime: '—',
      status: 'offline',
      primary: false,
    }
    setDevices(prev => [...prev, newDevice])
    setAddDeviceOpen(false)
    setNewDeviceName('')
    setNewDeviceType('Desktop Controller')
    toast(`${newDevice.name} added successfully`, 'success')
  }

  function handleRemoveDevice() {
    if (!removeDeviceTarget) return
    setDevices(prev => prev.filter(d => d.id !== removeDeviceTarget.id))
    setRemoveDeviceTarget(null)
    toast(`${removeDeviceTarget.name} removed`, 'success')
  }

  function handleSyncDevice(device: Device) {
    setSyncing(device.id)
    setDeviceDropdown(null)
    setTimeout(() => {
      setSyncing(null)
      setDevices(prev => prev.map(d => d.id === device.id ? { ...d, lastSync: 'Just now' } : d))
      toast(`${device.name} synced successfully`, 'success')
    }, 1500)
  }

  function handleMakePrimary(device: Device) {
    setDevices(prev => prev.map(d => ({ ...d, primary: d.id === device.id })))
    setDeviceDropdown(null)
    toast(`${device.name} set as primary controller`, 'success')
  }

  const olderSessions: Session[] = [
    { id: 100, location: 'London, UK', ip: '82.12.44.19', device: 'Firefox on Ubuntu', icon: 'globe', active: 'Nov 30, 2023', current: false },
    { id: 101, location: 'Oslo, Norway', ip: '192.168.1.42', device: 'Chrome on macOS', icon: 'monitor', active: 'Nov 28, 2023', current: false },
  ]

  const visibleSessions = showOlderLogs ? [...sessions, ...olderSessions] : sessions
  const otherSessionCount = sessions.filter(s => !s.current).length

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Device Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage hardware, sessions, and account security settings.</p>
        </div>
        <button
          onClick={() => setAddDeviceOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add New Device
        </button>
      </div>

      {/* Devices */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-semibold text-navy-900 mb-2">Connected Instances</h2>
        <p className="text-sm text-slate-500 mb-5">Manage your cloud-linked roasting hardware and active platform sessions.</p>

        <div className="space-y-4">
          {devices.map(device => (
            <div key={device.id} className="flex gap-5 p-5 border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-32 h-28 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                {syncing === device.id ? (
                  <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
                ) : device.status === 'online' ? (
                  <Monitor className="w-12 h-12 text-slate-300" />
                ) : (
                  <WifiOff className="w-12 h-12 text-slate-300" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {device.primary && (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded">Primary Controller</span>
                  )}
                  <span className={`flex items-center gap-1 text-xs font-medium ${device.status === 'online' ? 'text-emerald-600' : 'text-slate-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${device.status === 'online' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                    {device.status === 'online' ? 'Live Status' : 'Offline'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-navy-900">{device.name}</h3>
                <p className="text-xs text-slate-500">{device.type}</p>
                <div className="flex gap-6 mt-3">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Version</p>
                    <p className="text-sm text-navy-800">{device.version}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Last Sync</p>
                    <p className="text-sm text-navy-800">{device.lastSync}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Uptime</p>
                    <p className="text-sm text-navy-800">{device.uptime}</p>
                  </div>
                </div>
              </div>
              <div className="relative flex items-start" ref={deviceDropdown === device.id ? dropRef : undefined}>
                <button
                  onClick={() => setDeviceDropdown(deviceDropdown === device.id ? null : device.id)}
                  className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
                {deviceDropdown === device.id && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1">
                    <button
                      onClick={() => handleSyncDevice(device)}
                      className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Sync Now
                    </button>
                    {!device.primary && (
                      <button
                        onClick={() => handleMakePrimary(device)}
                        className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <Wifi className="w-3.5 h-3.5" /> Make Primary
                      </button>
                    )}
                    <button
                      onClick={() => { setRemoveDeviceTarget(device); setDeviceDropdown(null) }}
                      className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove Device
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          {devices.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              <Monitor className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No devices connected. Add one to get started.</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Active Sessions */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-navy-900">Active Web Sessions</h2>
              <p className="text-sm text-slate-500">Currently authenticated browser logins across your account.</p>
            </div>
            {otherSessionCount > 0 && (
              <button
                onClick={() => setTerminateAllOpen(true)}
                className="text-sm text-red-500 font-medium hover:text-red-600 transition-colors"
              >
                Terminate All Other Sessions
              </button>
            )}
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Location', 'IP Address', 'Browser & Device', 'Last Active', 'Action'].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleSessions.map((s) => {
                const Icon = iconMap[s.icon]
                return (
                  <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-sm font-medium text-navy-800">{s.location}</p>
                          {s.current && <p className="text-xs font-semibold text-emerald-600">Current Session</p>}
                          {!s.current && <p className="text-xs text-blue-600 font-medium uppercase">Authorized Access</p>}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm font-mono text-slate-500">{s.ip}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">{s.device}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-slate-600">{s.active}</td>
                    <td className="py-4">
                      {s.current ? (
                        <div className="relative" ref={sessionDropdown === s.id ? dropRef : undefined}>
                          <button
                            onClick={() => setSessionDropdown(sessionDropdown === s.id ? null : s.id)}
                            className="p-1 text-slate-400 hover:text-slate-600"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          {sessionDropdown === s.id && (
                            <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1">
                              <button
                                onClick={() => { toast('This is your current session', 'info'); setSessionDropdown(null) }}
                                className="w-full text-left px-3 py-2 text-sm text-slate-500"
                              >
                                Current Session
                              </button>
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          onClick={() => setLogoutTarget(s)}
                          className="text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          Logout
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="text-sm text-slate-400 text-center mt-4">
            Showing {visibleSessions.length} sessions.{' '}
            <button
              onClick={() => setShowOlderLogs(!showOlderLogs)}
              className="text-slate-600 underline hover:text-blue-600 transition-colors"
            >
              {showOlderLogs ? 'Hide older logs' : 'Show older logs'}
            </button>
          </p>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-slate-600" />
            <div>
              <h3 className="text-sm font-semibold text-navy-900">Security</h3>
              <p className="text-xs text-slate-500">Account-wide protection</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-3 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-navy-800">Two-Factor Auth</span>
                <span className={`text-xs font-bold ${twoFAEnabled ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {twoFAEnabled ? '✓ Enabled' : '✗ Disabled'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Protected by Authenticator App (iOS/Android).</p>
            </div>

            <div className="p-3 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-navy-800">Active Login Alerts</span>
                <button
                  onClick={() => {
                    setLoginAlerts(!loginAlerts)
                    toast(loginAlerts ? 'Login alerts disabled' : 'Login alerts enabled', 'success')
                  }}
                  className={`w-10 h-5 rounded-full relative transition-colors ${loginAlerts ? 'bg-blue-600' : 'bg-slate-200'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${loginAlerts ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-1">Notify me on new browser logins.</p>
            </div>

            <button
              onClick={() => toast('Security logs opened', 'info')}
              className="w-full py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              View Security Logs
            </button>
          </div>
        </div>
      </div>

      {/* ─── Add Device Modal ─── */}
      {addDeviceOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setAddDeviceOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-navy-900">Add New Device</h3>
              <button onClick={() => setAddDeviceOpen(false)} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Device Name</label>
                <input
                  value={newDeviceName} onChange={e => setNewDeviceName(e.target.value)}
                  placeholder="e.g. Roastery Floor Tablet"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Device Type</label>
                <select
                  value={newDeviceType} onChange={e => setNewDeviceType(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option>Desktop Controller</option>
                  <option>Inventory Scanner</option>
                  <option>Mobile Monitor</option>
                  <option>Sensor Hub</option>
                </select>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-700">
                  After adding, a pairing code will be generated. Enter this code on the new device to complete setup.
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setAddDeviceOpen(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleAddDevice} className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                Add Device
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Logout session confirmation */}
      <ConfirmDeleteModal
        open={!!logoutTarget}
        title="Terminate Session"
        message={`Are you sure you want to terminate the session in ${logoutTarget?.location}? The user will need to log in again.`}
        onConfirm={() => logoutTarget && handleLogout(logoutTarget)}
        onCancel={() => setLogoutTarget(null)}
      />

      {/* Terminate all confirmation */}
      <ConfirmDeleteModal
        open={terminateAllOpen}
        title="Terminate All Other Sessions"
        message={`This will log out ${otherSessionCount} other session(s). Only your current session will remain active.`}
        onConfirm={handleTerminateAll}
        onCancel={() => setTerminateAllOpen(false)}
      />

      {/* Remove device confirmation */}
      <ConfirmDeleteModal
        open={!!removeDeviceTarget}
        title="Remove Device"
        message={`Are you sure you want to remove ${removeDeviceTarget?.name}? This device will lose access to all roasting data.`}
        onConfirm={handleRemoveDevice}
        onCancel={() => setRemoveDeviceTarget(null)}
      />
    </div>
  )
}
