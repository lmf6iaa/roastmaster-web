import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Bell,
  Plus,
  X,
  Coffee,
  History,
  BookOpen,
  Warehouse,
  CheckCircle2,
  AlertTriangle,
  Wifi,
  UserPlus,
  Settings,
  User,
  LogOut,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const searchData = [
  { category: 'Batches', items: [
    { label: 'Batch #2044 — Ethiopia Yirgacheffe', to: '/roasts/2044', icon: History },
    { label: 'Batch #2043 — Colombia Huila', to: '/roasts/2043', icon: History },
    { label: 'Batch #2042 — Brazil Santos', to: '/roasts/2042', icon: History },
  ]},
  { category: 'Coffees', items: [
    { label: 'Ethiopia Yirgacheffe — Washed', to: '/coffee', icon: Coffee },
    { label: 'Colombia Huila — Washed', to: '/coffee', icon: Coffee },
    { label: 'Guatemala Antigua — Natural', to: '/coffee', icon: Coffee },
    { label: 'Kenya Nyeri AA — Washed', to: '/coffee', icon: Coffee },
  ]},
  { category: 'Profiles', items: [
    { label: 'Light Filter v2', to: '/profiles/1', icon: BookOpen },
    { label: 'Medium Espresso', to: '/profiles/2', icon: BookOpen },
    { label: 'Dark Roast B', to: '/profiles/3', icon: BookOpen },
  ]},
  { category: 'Inventory', items: [
    { label: 'ETH-2024-042 — 150kg On Hand', to: '/inventory/green', icon: Warehouse },
    { label: 'COL-2024-019 — 85kg On Hand', to: '/inventory/green', icon: Warehouse },
  ]},
]

const initialNotifications = [
  { id: 1, icon: CheckCircle2, color: 'text-emerald-500', message: 'Batch #2044 completed — Ethiopia Yirgacheffe scored 87.5', time: '2 min ago', read: false },
  { id: 2, icon: AlertTriangle, color: 'text-red-500', message: 'Low stock alert: Kenya AA Nyeri — only 15kg remaining', time: '18 min ago', read: false },
  { id: 3, icon: Wifi, color: 'text-blue-500', message: 'Probat P25 reconnected — sync restored', time: '45 min ago', read: false },
  { id: 4, icon: UserPlus, color: 'text-violet-500', message: 'Sarah Jenkins accepted your team invite', time: '1 hour ago', read: true },
  { id: 5, icon: CheckCircle2, color: 'text-emerald-500', message: 'Cloud backup completed — 1,284 roasts synced', time: '3 hours ago', read: true },
]

interface TopBarProps {
  onNewRoast?: () => void
}

export default function TopBar({ onNewRoast }: TopBarProps) {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [avatarOpen, setAvatarOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)

  const searchRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter(n => !n.read).length

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) setAvatarOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Filter search results
  const filteredResults = searchQuery.trim().length > 0
    ? searchData.map(cat => ({
        ...cat,
        items: cat.items.filter(item =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter(cat => cat.items.length > 0)
    : []

  function handleSearchSelect(to: string) {
    setSearchQuery('')
    setSearchOpen(false)
    navigate(to)
  }

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 relative z-30">
      {/* Search */}
      <div ref={searchRef} className="relative w-[400px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => { setSearchQuery(e.target.value); setSearchOpen(true) }}
          onFocus={() => { if (searchQuery.trim()) setSearchOpen(true) }}
          onKeyDown={(e) => { if (e.key === 'Escape') { setSearchOpen(false); setSearchQuery('') } }}
          placeholder="Search batches, inventory, or profiles..."
          className="w-full pl-10 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-colors"
        />
        {searchQuery && (
          <button onClick={() => { setSearchQuery(''); setSearchOpen(false) }} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Search Results Dropdown */}
        {searchOpen && filteredResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-h-[400px] overflow-y-auto">
            {filteredResults.map((cat) => (
              <div key={cat.category}>
                <p className="px-4 pt-3 pb-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{cat.category}</p>
                {cat.items.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleSearchSelect(item.to)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left"
                  >
                    <item.icon className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-sm text-navy-800">{item.label}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {searchOpen && searchQuery.trim().length > 0 && filteredResults.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-xl p-6 text-center">
            <p className="text-sm text-slate-500">No results for "{searchQuery}"</p>
          </div>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* New Roast */}
        <button
          onClick={onNewRoast}
          className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Roast
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setAvatarOpen(false) }}
            className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-[380px] bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-navy-900">Notifications</h3>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-blue-600 font-medium hover:text-blue-700">
                    Mark all as read
                  </button>
                )}
              </div>
              <div className="max-h-[360px] overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 ${!n.read ? 'bg-blue-50/40' : ''}`}
                  >
                    <n.icon className={`w-5 h-5 mt-0.5 shrink-0 ${n.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!n.read ? 'text-navy-900 font-medium' : 'text-slate-600'}`}>{n.message}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                    </div>
                    {!n.read && <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0" />}
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-slate-100 text-center">
                <button
                  onClick={() => { setNotifOpen(false); navigate('/settings') }}
                  className="text-sm text-blue-600 font-medium hover:text-blue-700"
                >
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Avatar Menu */}
        <div ref={avatarRef} className="relative">
          <button
            onClick={() => { setAvatarOpen(!avatarOpen); setNotifOpen(false) }}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-semibold cursor-pointer hover:ring-2 hover:ring-blue-300 transition-all"
          >
            {(user?.email ?? '??').slice(0, 2).toUpperCase()}
          </button>

          {avatarOpen && (
            <div className="absolute right-0 top-full mt-2 w-[200px] bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-navy-900 truncate">{user?.email ?? 'User'}</p>
                <p className="text-xs text-slate-500">Roaster</p>
              </div>
              <div className="py-1">
                <button onClick={() => { setAvatarOpen(false); navigate('/admin/users') }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                  <User className="w-4 h-4 text-slate-400" /> Profile
                </button>
                <button onClick={() => { setAvatarOpen(false); navigate('/settings') }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                  <Settings className="w-4 h-4 text-slate-400" /> Settings
                </button>
              </div>
              <div className="border-t border-slate-100 py-1">
                <button onClick={() => { setAvatarOpen(false); signOut() }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
