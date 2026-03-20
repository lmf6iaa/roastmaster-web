import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  History,
  Coffee,
  Warehouse,
  BookOpen,
  Settings,
  Users,
  Monitor,
  Cpu,
  Zap,
  LogOut,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const navSections = [
  {
    label: 'MANAGEMENT',
    items: [
      { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/roasts', icon: History, label: 'Roast History' },
      { to: '/coffee', icon: Coffee, label: 'Coffee Library' },
      { to: '/profiles', icon: BookOpen, label: 'Roast Profiles' },
      { to: '/inventory', icon: Warehouse, label: 'Inventory' },
    ],
  },
  {
    label: 'ADMINISTRATION',
    items: [
      { to: '/admin/users', icon: Users, label: 'Users & Roles' },
      { to: '/settings/devices', icon: Monitor, label: 'Devices' },
      { to: '/settings/hardware', icon: Cpu, label: 'Roaster Config' },
      { to: '/settings', icon: Settings, label: 'Settings' },
    ],
  },
]

export default function Sidebar() {
  const { user, signOut } = useAuth()
  const email = user?.email || ''
  const initials = email ? email.split('@')[0].slice(0, 2).toUpperCase() : '??'

  return (
    <aside className="w-[240px] h-screen sticky top-0 bg-navy-900 text-white flex flex-col shrink-0">
      {/* Logo */}
      <div className="p-5 flex items-center gap-3 border-b border-white/10 shrink-0">
        <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-[15px] font-bold tracking-tight leading-tight">RoastMaster Pro</h1>
          <p className="text-[11px] text-slate-400 uppercase tracking-wider">Cloud Platform</p>
        </div>
      </div>

      {/* Nav — scrollable */}
      <nav className="flex-1 py-4 px-3 space-y-6 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.label}>
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-2">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <item.icon className="w-[18px] h-[18px]" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* User info — always pinned at bottom */}
      <div className="p-4 border-t border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{email || 'User'}</p>
            <p className="text-[11px] text-slate-400">Roaster</p>
          </div>
          <button onClick={() => signOut()} className="p-1 text-slate-400 hover:text-white transition-colors" title="Sign out">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
