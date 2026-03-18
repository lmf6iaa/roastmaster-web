import { Search, Plus, FileDown, Pencil, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const users = [
  { name: 'Marcus Thorne', email: 'm.thorne@artisanroast.com', role: 'Head Roaster', roleBg: 'bg-blue-100 text-blue-800', machines: ['Giesen W6A', 'Probat L12'], lastActive: '2 hours ago', status: 'Active' },
  { name: 'Sarah Jenkins', email: 's.jenkins@artisanroast.com', role: 'Roaster', roleBg: 'bg-orange-100 text-orange-800', machines: ['Giesen W6A'], lastActive: 'Yesterday', status: 'Active' },
  { name: 'Lian Wei', email: 'l.wei@artisanroast.com', role: 'Production', roleBg: 'bg-slate-100 text-slate-800', machines: [], lastActive: '4 days ago', status: 'Inactive' },
]

const activity = [
  { time: 'Oct 24, 2023 · 14:32', user: 'Marcus Thorne', action: '⚡ Started Roast #204', device: 'Desktop · 192.168.1.45' },
  { time: 'Oct 24, 2023 · 12:15', user: 'Sarah Jenkins', action: 'Updated Inventory: Ethiopia Yirgacheffe', device: 'Tablet · 192.168.1.112' },
  { time: 'Oct 24, 2023 · 09:45', user: 'Jane Doe', action: '+ Created new Master Profile', device: 'MacBook Pro · 10.0.0.12' },
]

const roles = [
  { name: 'Admin', color: 'bg-blue-500', perms: ['Full organization settings', 'Billing & Subscription', 'Manage all user roles'] },
  { name: 'Head Roaster', color: 'bg-blue-500', perms: ['Manage Roast Profiles', 'Schedule Roast Batches', 'View Cost Analysis'] },
  { name: 'Roaster', color: 'bg-orange-500', perms: ['Execute Roast Cycles', 'Log Green Coffee Usage', '✗ Cannot modify profiles'] },
  { name: 'Production', color: 'bg-slate-400', perms: ['Packing & Labels', '✗ No Roast Controls'] },
]

export default function UsersRolesPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Administration / User & Roaster Management</p>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-navy-900">Artisan Roastery Group</h1>
            <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-lg">Account Admin Status: Active</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <FileDown className="w-4 h-4" /> Export Audit Log
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700">
            <Plus className="w-4 h-4" /> Invite New User
          </button>
        </div>
      </div>

      {/* Security toggles */}
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">🛡</div>
            <div>
              <p className="text-sm font-semibold text-navy-900">Enforce 2FA for all Roasters</p>
              <p className="text-xs text-slate-500">Require multi-factor authentication for production-level access.</p>
            </div>
          </div>
          <div className="w-11 h-6 bg-blue-600 rounded-full relative cursor-pointer">
            <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm" />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">👥</div>
            <div>
              <p className="text-sm font-semibold text-navy-900">Shared Profile Access</p>
              <p className="text-xs text-slate-500">Allow Roasters to view and copy profiles from other group locations.</p>
            </div>
          </div>
          <div className="w-11 h-6 bg-slate-200 rounded-full relative cursor-pointer">
            <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm" />
          </div>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Registered Users</h2>
          <div className="relative w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input placeholder="Search users..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['User Name', 'Role', 'Assigned Roasters', 'Last Active', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.email} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-white text-xs font-bold">
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-800">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${u.roleBg}`}>{u.role}</span>
                </td>
                <td className="py-4">
                  <div className="flex gap-1">
                    {u.machines.length > 0 ? u.machines.map((m) => (
                      <span key={m} className="px-2 py-0.5 bg-slate-100 rounded text-xs text-slate-700">{m}</span>
                    )) : <span className="text-xs text-slate-400 italic">None Assigned</span>}
                  </div>
                </td>
                <td className="py-4 text-sm text-slate-600">{u.lastActive}</td>
                <td className="py-4">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${u.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                    <span className="text-sm text-slate-600">{u.status}</span>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex gap-1">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded"><Pencil className="w-4 h-4" /></button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded"><MessageCircle className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
          <p className="text-sm text-blue-600">Showing 1-3 of 12 registered users</p>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-500">Previous</button>
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-600 font-medium">Next</button>
          </div>
        </div>
      </div>

      {/* Activity log */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Recent Team Activity</h2>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View Full Audit Log</button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Timestamp', 'User', 'Action', 'Device/IP'].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activity.map((a, i) => (
              <tr key={i} className="border-b border-slate-50">
                <td className="py-3 text-sm text-slate-500">{a.time}</td>
                <td className="py-3 text-sm font-medium text-navy-800">{a.user}</td>
                <td className="py-3 text-sm text-slate-600">{a.action}</td>
                <td className="py-3 text-xs font-mono text-slate-400">{a.device}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Role Permissions */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Role Permissions Overview</h2>
        <div className="grid grid-cols-4 gap-5">
          {roles.map((r) => (
            <div key={r.name} className="border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2.5 h-2.5 rounded-full ${r.color}`} />
                <span className="text-base font-bold text-navy-900">{r.name}</span>
              </div>
              <ul className="space-y-2">
                {r.perms.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className={p.startsWith('✗') ? 'text-red-400' : 'text-emerald-500'}>
                      {p.startsWith('✗') ? '✗' : '✓'}
                    </span>
                    {p.replace('✗ ', '')}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
