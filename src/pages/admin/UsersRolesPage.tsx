import { useState, useMemo, useRef, useEffect } from 'react'
import { Search, Plus, FileDown, Pencil, Trash2, MoreVertical, X, Shield, Users, ChevronDown } from 'lucide-react'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

interface User {
  id: number
  name: string
  email: string
  role: string
  roleBg: string
  machines: string[]
  lastActive: string
  status: 'Active' | 'Inactive'
}

const initialUsers: User[] = [
  { id: 1, name: 'Marcus Thorne', email: 'm.thorne@artisanroast.com', role: 'Head Roaster', roleBg: 'bg-blue-100 text-blue-800', machines: ['Giesen W6A', 'Probat L12'], lastActive: '2 hours ago', status: 'Active' },
  { id: 2, name: 'Sarah Jenkins', email: 's.jenkins@artisanroast.com', role: 'Roaster', roleBg: 'bg-orange-100 text-orange-800', machines: ['Giesen W6A'], lastActive: 'Yesterday', status: 'Active' },
  { id: 3, name: 'Lian Wei', email: 'l.wei@artisanroast.com', role: 'Production', roleBg: 'bg-slate-100 text-slate-800', machines: [], lastActive: '4 days ago', status: 'Inactive' },
  { id: 4, name: 'Jane Doe', email: 'j.doe@artisanroast.com', role: 'Admin', roleBg: 'bg-purple-100 text-purple-800', machines: ['Giesen W6A', 'Probat L12', 'Loring S15'], lastActive: 'Just now', status: 'Active' },
  { id: 5, name: 'Carlos Rivera', email: 'c.rivera@artisanroast.com', role: 'Roaster', roleBg: 'bg-orange-100 text-orange-800', machines: ['Probat L12'], lastActive: '3 hours ago', status: 'Active' },
  { id: 6, name: 'Anya Petrova', email: 'a.petrova@artisanroast.com', role: 'Production', roleBg: 'bg-slate-100 text-slate-800', machines: [], lastActive: '1 week ago', status: 'Inactive' },
  { id: 7, name: 'Tom Fletcher', email: 't.fletcher@artisanroast.com', role: 'Roaster', roleBg: 'bg-orange-100 text-orange-800', machines: ['Loring S15'], lastActive: '5 hours ago', status: 'Active' },
  { id: 8, name: 'Kim Nguyen', email: 'k.nguyen@artisanroast.com', role: 'Head Roaster', roleBg: 'bg-blue-100 text-blue-800', machines: ['Probat L12'], lastActive: 'Yesterday', status: 'Active' },
  { id: 9, name: 'David Chen', email: 'd.chen@artisanroast.com', role: 'Production', roleBg: 'bg-slate-100 text-slate-800', machines: [], lastActive: '2 weeks ago', status: 'Inactive' },
  { id: 10, name: 'Olivia Martin', email: 'o.martin@artisanroast.com', role: 'Roaster', roleBg: 'bg-orange-100 text-orange-800', machines: ['Giesen W6A'], lastActive: '6 hours ago', status: 'Active' },
  { id: 11, name: 'Lars Eriksen', email: 'l.eriksen@artisanroast.com', role: 'Admin', roleBg: 'bg-purple-100 text-purple-800', machines: ['Giesen W6A', 'Probat L12'], lastActive: 'Today', status: 'Active' },
  { id: 12, name: 'Emily Watson', email: 'e.watson@artisanroast.com', role: 'Production', roleBg: 'bg-slate-100 text-slate-800', machines: [], lastActive: '3 weeks ago', status: 'Inactive' },
]

const initialActivity = [
  { time: 'Oct 24, 2023 · 14:32', user: 'Marcus Thorne', action: '⚡ Started Roast #204', device: 'Desktop · 192.168.1.45' },
  { time: 'Oct 24, 2023 · 12:15', user: 'Sarah Jenkins', action: 'Updated Inventory: Ethiopia Yirgacheffe', device: 'Tablet · 192.168.1.112' },
  { time: 'Oct 24, 2023 · 09:45', user: 'Jane Doe', action: '+ Created new Master Profile', device: 'MacBook Pro · 10.0.0.12' },
  { time: 'Oct 23, 2023 · 16:50', user: 'Carlos Rivera', action: '⚡ Started Roast #203', device: 'Desktop · 192.168.1.45' },
  { time: 'Oct 23, 2023 · 14:10', user: 'Tom Fletcher', action: 'Updated safety limits on Loring S15', device: 'Desktop · 192.168.1.45' },
  { time: 'Oct 23, 2023 · 11:30', user: 'Kim Nguyen', action: 'Exported audit log', device: 'MacBook Pro · 10.0.0.18' },
  { time: 'Oct 22, 2023 · 09:00', user: 'Jane Doe', action: 'Invited new user: David Chen', device: 'MacBook Pro · 10.0.0.12' },
  { time: 'Oct 21, 2023 · 15:20', user: 'Sarah Jenkins', action: '⚡ Started Roast #202', device: 'Tablet · 192.168.1.112' },
]

const roles = [
  { name: 'Admin', color: 'bg-purple-500', perms: ['Full organization settings', 'Billing & Subscription', 'Manage all user roles'] },
  { name: 'Head Roaster', color: 'bg-blue-500', perms: ['Manage Roast Profiles', 'Schedule Roast Batches', 'View Cost Analysis'] },
  { name: 'Roaster', color: 'bg-orange-500', perms: ['Execute Roast Cycles', 'Log Green Coffee Usage', '✗ Cannot modify profiles'] },
  { name: 'Production', color: 'bg-slate-400', perms: ['Packing & Labels', '✗ No Roast Controls'] },
]

const USERS_PER_PAGE = 5

const roleColors: Record<string, string> = {
  Admin: 'bg-purple-100 text-purple-800',
  'Head Roaster': 'bg-blue-100 text-blue-800',
  Roaster: 'bg-orange-100 text-orange-800',
  Production: 'bg-slate-100 text-slate-800',
}

export default function UsersRolesPage() {
  const { toast } = useToast()

  // State
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [enforce2FA, setEnforce2FA] = useState(true)
  const [sharedAccess, setSharedAccess] = useState(false)
  const [showAllActivity, setShowAllActivity] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null)
  const [dropdownOpen, setDropdownOpen] = useState<number | null>(null)
  const [roleFilterOpen, setRoleFilterOpen] = useState(false)
  const [statusFilterOpen, setStatusFilterOpen] = useState(false)

  // Invite form state
  const [inviteName, setInviteName] = useState('')
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('Roaster')

  // Edit form state
  const [editName, setEditName] = useState('')
  const [editRole, setEditRole] = useState('')
  const [editStatus, setEditStatus] = useState<'Active' | 'Inactive'>('Active')

  // Close dropdowns on outside click
  const dropdownRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(null)
      }
      setRoleFilterOpen(false)
      setStatusFilterOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Filtered & paginated users
  const filtered = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
      const matchesRole = roleFilter === 'All' || u.role === roleFilter
      const matchesStatus = statusFilter === 'All' || u.status === statusFilter
      return matchesSearch && matchesRole && matchesStatus
    })
  }, [users, search, roleFilter, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / USERS_PER_PAGE))
  const paginated = filtered.slice((page - 1) * USERS_PER_PAGE, page * USERS_PER_PAGE)

  // Reset page when filters change
  useEffect(() => { setPage(1) }, [search, roleFilter, statusFilter])

  // Handlers
  function handleInvite() {
    if (!inviteName.trim() || !inviteEmail.trim()) {
      toast('Please fill in all fields', 'error')
      return
    }
    const newUser: User = {
      id: Date.now(),
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      roleBg: roleColors[inviteRole] || 'bg-slate-100 text-slate-800',
      machines: [],
      lastActive: 'Never',
      status: 'Active',
    }
    setUsers(prev => [...prev, newUser])
    setInviteOpen(false)
    setInviteName('')
    setInviteEmail('')
    setInviteRole('Roaster')
    toast(`Invitation sent to ${newUser.name}`, 'success')
  }

  function openEdit(u: User) {
    setEditingUser(u)
    setEditName(u.name)
    setEditRole(u.role)
    setEditStatus(u.status)
    setDropdownOpen(null)
  }

  function handleEditSave() {
    if (!editingUser) return
    setUsers(prev => prev.map(u =>
      u.id === editingUser.id
        ? { ...u, name: editName, role: editRole, roleBg: roleColors[editRole] || u.roleBg, status: editStatus }
        : u
    ))
    setEditingUser(null)
    toast('User updated successfully', 'success')
  }

  function handleDelete() {
    if (!deleteTarget) return
    setUsers(prev => prev.filter(u => u.id !== deleteTarget.id))
    setDeleteTarget(null)
    toast(`${deleteTarget.name} has been removed`, 'success')
  }

  function handleExportAudit() {
    toast('Audit log exported as CSV', 'success')
  }

  const visibleActivity = showAllActivity ? initialActivity : initialActivity.slice(0, 3)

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
          <button
            onClick={handleExportAudit}
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <FileDown className="w-4 h-4" /> Export Audit Log
          </button>
          <button
            onClick={() => setInviteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors"
          >
            <Plus className="w-4 h-4" /> Invite New User
          </button>
        </div>
      </div>

      {/* Security toggles */}
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy-900">Enforce 2FA for all Roasters</p>
              <p className="text-xs text-slate-500">Require multi-factor authentication for production-level access.</p>
            </div>
          </div>
          <button
            onClick={() => { setEnforce2FA(!enforce2FA); toast(enforce2FA ? '2FA enforcement disabled' : '2FA enforcement enabled', 'success') }}
            className={`w-11 h-6 rounded-full relative transition-colors ${enforce2FA ? 'bg-blue-600' : 'bg-slate-200'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${enforce2FA ? 'right-0.5' : 'left-0.5'}`} />
          </button>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy-900">Shared Profile Access</p>
              <p className="text-xs text-slate-500">Allow Roasters to view and copy profiles from other group locations.</p>
            </div>
          </div>
          <button
            onClick={() => { setSharedAccess(!sharedAccess); toast(sharedAccess ? 'Shared access disabled' : 'Shared access enabled', 'success') }}
            className={`w-11 h-6 rounded-full relative transition-colors ${sharedAccess ? 'bg-blue-600' : 'bg-slate-200'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${sharedAccess ? 'right-0.5' : 'left-0.5'}`} />
          </button>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Registered Users</h2>
          <div className="flex items-center gap-2">
            {/* Role filter */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setRoleFilterOpen(!roleFilterOpen); setStatusFilterOpen(false) }}
                className={`inline-flex items-center gap-1 px-3 py-2 border rounded-lg text-sm transition-colors ${roleFilter !== 'All' ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                Role: {roleFilter} <ChevronDown className="w-3 h-3" />
              </button>
              {roleFilterOpen && (
                <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1">
                  {['All', 'Admin', 'Head Roaster', 'Roaster', 'Production'].map(r => (
                    <button key={r} onClick={() => { setRoleFilter(r); setRoleFilterOpen(false) }}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 ${roleFilter === r ? 'font-semibold text-blue-600' : 'text-slate-600'}`}
                    >{r}</button>
                  ))}
                </div>
              )}
            </div>
            {/* Status filter */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setStatusFilterOpen(!statusFilterOpen); setRoleFilterOpen(false) }}
                className={`inline-flex items-center gap-1 px-3 py-2 border rounded-lg text-sm transition-colors ${statusFilter !== 'All' ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                Status: {statusFilter} <ChevronDown className="w-3 h-3" />
              </button>
              {statusFilterOpen && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1">
                  {['All', 'Active', 'Inactive'].map(s => (
                    <button key={s} onClick={() => { setStatusFilter(s); setStatusFilterOpen(false) }}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 ${statusFilter === s ? 'font-semibold text-blue-600' : 'text-slate-600'}`}
                    >{s}</button>
                  ))}
                </div>
              )}
            </div>
            {/* Search */}
            <div className="relative w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search users..."
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600" />
                </button>
              )}
            </div>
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
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                  No users match your filters.
                </td>
              </tr>
            ) : paginated.map((u) => (
              <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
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
                  <div className="flex gap-1 flex-wrap">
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
                  <div className="relative" ref={dropdownOpen === u.id ? dropdownRef : undefined}>
                    <button
                      onClick={() => setDropdownOpen(dropdownOpen === u.id ? null : u.id)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100 transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {dropdownOpen === u.id && (
                      <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1">
                        <button
                          onClick={() => openEdit(u)}
                          className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <Pencil className="w-3.5 h-3.5" /> Edit User
                        </button>
                        <button
                          onClick={() => {
                            setUsers(prev => prev.map(usr =>
                              usr.id === u.id ? { ...usr, status: usr.status === 'Active' ? 'Inactive' : 'Active' } : usr
                            ))
                            setDropdownOpen(null)
                            toast(`${u.name} ${u.status === 'Active' ? 'deactivated' : 'activated'}`, 'success')
                          }}
                          className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => { setDeleteTarget(u); setDropdownOpen(null) }}
                          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove User
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
          <p className="text-sm text-slate-500">
            Showing {filtered.length === 0 ? 0 : (page - 1) * USERS_PER_PAGE + 1}–{Math.min(page * USERS_PER_PAGE, filtered.length)} of {filtered.length} users
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${p === page ? 'bg-navy-800 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-600 font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Activity log */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Recent Team Activity</h2>
          <button
            onClick={() => setShowAllActivity(!showAllActivity)}
            className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            {showAllActivity ? 'Show Less' : 'View Full Audit Log'}
          </button>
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
            {visibleActivity.map((a, i) => (
              <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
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
            <div key={r.name} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2.5 h-2.5 rounded-full ${r.color}`} />
                <span className="text-base font-bold text-navy-900">{r.name}</span>
                <span className="text-xs text-slate-400 ml-auto">
                  {users.filter(u => u.role === r.name).length} users
                </span>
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

      {/* ─── Invite User Modal ─── */}
      {inviteOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setInviteOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-navy-900">Invite New User</h3>
              <button onClick={() => setInviteOpen(false)} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  value={inviteName} onChange={e => setInviteName(e.target.value)}
                  placeholder="e.g. John Smith"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}
                  placeholder="e.g. john@artisanroast.com"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <select
                  value={inviteRole} onChange={e => setInviteRole(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option>Admin</option>
                  <option>Head Roaster</option>
                  <option>Roaster</option>
                  <option>Production</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setInviteOpen(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleInvite} className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Edit User Modal ─── */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setEditingUser(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-navy-900">Edit User</h3>
              <button onClick={() => setEditingUser(null)} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  value={editName} onChange={e => setEditName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  value={editingUser.email}
                  disabled
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <select
                  value={editRole} onChange={e => setEditRole(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option>Admin</option>
                  <option>Head Roaster</option>
                  <option>Roaster</option>
                  <option>Production</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <div className="flex gap-2">
                  {(['Active', 'Inactive'] as const).map(s => (
                    <button
                      key={s}
                      onClick={() => setEditStatus(s)}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${editStatus === s ? 'bg-navy-800 text-white border-navy-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setEditingUser(null)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleEditSave} className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Delete Confirmation ─── */}
      <ConfirmDeleteModal
        open={!!deleteTarget}
        title="Remove User"
        message={`Are you sure you want to remove ${deleteTarget?.name}? They will lose access to all roasting data and controls.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
