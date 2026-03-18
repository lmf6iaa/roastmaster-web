import { Plus, Monitor, Shield, Smartphone, Globe, MoreVertical } from 'lucide-react'

const sessions = [
  { location: 'Oslo, Norway', ip: '192.168.1.42', device: 'Chrome on macOS Monterey', icon: Monitor, active: 'Just now', current: true },
  { location: 'Berlin, Germany', ip: '213.115.12.8', device: 'Safari on iPhone 15 Pro', icon: Smartphone, active: '4 hours ago', current: false },
  { location: 'Seattle, USA', ip: '67.18.241.115', device: 'Edge on Windows 11', icon: Globe, active: 'Dec 12, 2023', current: false },
]

export default function DeviceManagementPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <h1 className="text-2xl font-bold text-navy-900">Device Management</h1>

      <div className="grid grid-cols-3 gap-5">
        {/* Connected Device */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-semibold text-navy-900 mb-2">Connected Instances</h2>
          <p className="text-sm text-slate-500 mb-5">Manage your cloud-linked roasting hardware and active platform sessions.</p>

          <div className="flex gap-5 p-5 border border-slate-200 rounded-xl">
            {/* Device image placeholder */}
            <div className="w-48 h-40 bg-slate-100 rounded-lg flex items-center justify-center">
              <Monitor className="w-16 h-16 text-slate-300" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded">Primary Controller</span>
                <span className="flex items-center gap-1 text-xs text-emerald-600">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Live Status
                </span>
              </div>
              <h3 className="text-xl font-bold text-navy-900">Production PC (Desktop App)</h3>
              <div className="flex gap-6 mt-3">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Version</p>
                  <p className="text-sm text-navy-800">Build 2.4.1 (Stable)</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Last Sync</p>
                  <p className="text-sm text-navy-800">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-5">
                <span className="text-xs text-slate-500">⏱ Sync uptime: 99.98%</span>
                <button className="px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700">Manage Device</button>
              </div>
            </div>
          </div>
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
                <span className="text-xs font-bold text-emerald-600">✓ Enabled</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Protected by Authenticator App (iOS/Android).</p>
            </div>

            <div className="p-3 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-navy-800">Active Login Alerts</span>
                <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm" />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-1">Notify me on new browser logins.</p>
            </div>

            <button className="w-full py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              View Security Logs
            </button>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-navy-900">Active Web Sessions</h2>
            <p className="text-sm text-slate-500">Currently authenticated browser logins across your account.</p>
          </div>
          <button className="text-sm text-red-500 font-medium hover:text-red-600">Terminate All Other Sessions</button>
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
            {sessions.map((s) => (
              <tr key={s.ip} className="border-b border-slate-50">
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
                    <s.icon className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-600">{s.device}</span>
                  </div>
                </td>
                <td className="py-4 text-sm text-slate-600">{s.active}</td>
                <td className="py-4">
                  {s.current ? (
                    <button className="p-1 text-slate-400"><MoreVertical className="w-4 h-4" /></button>
                  ) : (
                    <button className="text-sm font-semibold text-red-500 hover:text-red-600">Logout</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-slate-400 text-center mt-4">
          Showing 3 of 3 active web sessions. <button className="text-slate-600 underline">Show older logs</button>
        </p>
      </div>

      {/* Add device button */}
      <button className="inline-flex items-center gap-2 px-5 py-3 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
        <Plus className="w-4 h-4" /> Add New Device
      </button>
    </div>
  )
}
