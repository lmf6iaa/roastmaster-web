import { useState, useMemo } from 'react'
import { Plus, Search, MoreVertical, Trash2, Edit3, Eye, Copy, X, Sliders } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

// ── Data ───────────────────────────────────────────────────────────
type Profile = {
  id: string
  name: string
  origin: string
  machine: string
  chargeTemp: string
  dev: string
  targetTime: string
  updated: string
  color: string
  batches: number
  active: boolean
}

const initialProfiles: Profile[] = [
  { id: '1', name: 'Yirgacheffe Gedeb', origin: 'Ethiopia', machine: 'Giesen W15A', chargeTemp: '205°C', dev: '14.5%', targetTime: '10:45', updated: 'Oct 12, 2023', color: '#3b82f6', batches: 42, active: true },
  { id: '2', name: 'Huila Pink Bourbon', origin: 'Colombia', machine: 'Loring S15', chargeTemp: '212°C', dev: '16.2%', targetTime: '11:15', updated: 'Oct 08, 2023', color: '#f97316', batches: 38, active: true },
  { id: '3', name: 'Santos Dark Espresso', origin: 'Brazil', machine: 'Probat P12', chargeTemp: '220°C', dev: '22.0%', targetTime: '14:30', updated: 'Sep 29, 2023', color: '#ef4444', batches: 25, active: true },
  { id: '4', name: 'Kirinyaga AA', origin: 'Kenya', machine: 'Giesen W15A', chargeTemp: '202°C', dev: '13.8%', targetTime: '10:10', updated: 'Oct 15, 2023', color: '#3b82f6', batches: 18, active: true },
  { id: '5', name: 'Tarrazu Honey', origin: 'Costa Rica', machine: 'Giesen W15A', chargeTemp: '208°C', dev: '15.1%', targetTime: '11:05', updated: 'Oct 02, 2023', color: '#10b981', batches: 31, active: false },
  { id: '6', name: 'Nyeri Peaberry Light', origin: 'Kenya', machine: 'Loring S15', chargeTemp: '200°C', dev: '13.2%', targetTime: '09:45', updated: 'Sep 15, 2023', color: '#8b5cf6', batches: 12, active: false },
]

const machines = ['All Machines', 'Giesen W15A', 'Probat P12', 'Loring S15']
const originColors: Record<string, string> = {
  Ethiopia: 'bg-blue-100 text-blue-800',
  Colombia: 'bg-red-100 text-red-800',
  Brazil: 'bg-green-100 text-green-800',
  Kenya: 'bg-emerald-100 text-emerald-800',
  'Costa Rica': 'bg-amber-100 text-amber-800',
}

// ── Component ──────────────────────────────────────────────────────
export default function MasterProfilesPage() {
  const { toast } = useToast()

  const [profiles, setProfiles] = useState(initialProfiles)
  const [activeMachine, setActiveMachine] = useState('All Machines')
  const [search, setSearch] = useState('')
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Profile | null>(null)
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [showInactive, setShowInactive] = useState(true)

  const filtered = useMemo(() => {
    let data = [...profiles]

    if (activeMachine !== 'All Machines') {
      data = data.filter(p => p.machine === activeMachine)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.machine.toLowerCase().includes(q)
      )
    }

    if (!showInactive) {
      data = data.filter(p => p.active)
    }

    return data
  }, [profiles, activeMachine, search, showInactive])

  function handleDelete() {
    if (!deleteTarget) return
    setProfiles(prev => prev.filter(p => p.id !== deleteTarget.id))
    toast(`Profile "${deleteTarget.name}" deleted`, 'success')
    setDeleteTarget(null)
  }

  function handleDuplicate(profile: Profile) {
    const dupe: Profile = {
      ...profile,
      id: String(Date.now()),
      name: `${profile.name} (Copy)`,
      updated: 'Just now',
      batches: 0,
      active: false,
    }
    setProfiles(prev => [...prev, dupe])
    setOpenDropdown(null)
    toast(`Profile duplicated as "${dupe.name}"`, 'success')
  }

  function toggleActive(id: string) {
    setProfiles(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p))
    const p = profiles.find(p => p.id === id)
    toast(p?.active ? `"${p.name}" deactivated` : `"${p?.name}" activated`, 'success')
  }

  function handleCreate(data: { name: string; origin: string; machine: string; chargeTemp: string; targetTime: string }) {
    const newProfile: Profile = {
      id: String(Date.now()),
      name: data.name,
      origin: data.origin,
      machine: data.machine,
      chargeTemp: data.chargeTemp,
      dev: '15.0%',
      targetTime: data.targetTime,
      updated: 'Just now',
      color: '#3b82f6',
      batches: 0,
      active: true,
    }
    setProfiles(prev => [...prev, newProfile])
    setCreateModalOpen(false)
    toast(`Profile "${data.name}" created`, 'success')
  }

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* ─── Header ─── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Target Roast Recipes</h1>
          <p className="text-sm text-slate-500 mt-1">{filtered.length} profiles &middot; {profiles.filter(p => p.active).length} active</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search profiles..."
              className="w-[220px] pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>
          <button
            onClick={() => setCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Profile
          </button>
        </div>
      </div>

      {/* ─── Machine Tabs + Filters ─── */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {machines.map((m) => (
            <button
              key={m}
              onClick={() => setActiveMachine(m)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeMachine === m
                  ? 'bg-navy-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
          <input type="checkbox" checked={showInactive} onChange={() => setShowInactive(!showInactive)} className="rounded border-slate-300 text-navy-800 focus:ring-navy-800" />
          Show inactive
        </label>
      </div>

      {/* ─── Profile Cards ─── */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((profile) => (
          <div key={profile.id} className={`bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow relative ${!profile.active ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${originColors[profile.origin] || 'bg-slate-100 text-slate-700'}`}>
                  {profile.origin}
                </span>
                {!profile.active && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">Inactive</span>
                )}
              </div>
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === profile.id ? null : profile.id)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded transition-colors"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
                {openDropdown === profile.id && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-20" style={{ animation: 'fadeIn 0.1s ease-out' }}>
                    <Link to={`/profiles/${profile.id}`} onClick={() => setOpenDropdown(null)} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Eye className="w-4 h-4" /> View Details
                    </Link>
                    <button onClick={() => { setOpenDropdown(null); toast('Opening editor...', 'info') }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Edit3 className="w-4 h-4" /> Edit
                    </button>
                    <button onClick={() => handleDuplicate(profile)} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Copy className="w-4 h-4" /> Duplicate
                    </button>
                    <button onClick={() => { setOpenDropdown(null); toggleActive(profile.id) }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Sliders className="w-4 h-4" /> {profile.active ? 'Deactivate' : 'Activate'}
                    </button>
                    <div className="border-t border-slate-100 my-1" />
                    <button onClick={() => { setOpenDropdown(null); setDeleteTarget(profile) }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>

            <h3 className="text-lg font-bold text-navy-900">{profile.name}</h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Machine</p>
                <p className="text-sm text-navy-800">{profile.machine}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Charge Temp</p>
                <p className="text-sm font-semibold text-navy-800">{profile.chargeTemp}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Dev %</p>
                <p className="text-sm font-semibold text-emerald-600">{profile.dev}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Target Time</p>
                <p className="text-sm font-semibold text-navy-800">{profile.targetTime}</p>
              </div>
            </div>

            {/* Mini curve */}
            <div className="mt-4 h-16 bg-slate-50 rounded-lg overflow-hidden">
              <svg viewBox="0 0 200 60" className="w-full h-full">
                <path
                  d={`M 0 55 Q 30 50 50 40 T 100 25 T 150 15 T 200 ${8 + Number(profile.id) * 2}`}
                  fill="none"
                  stroke={profile.color}
                  strokeWidth="2"
                />
                <path
                  d={`M 0 55 Q 30 50 50 40 T 100 25 T 150 15 T 200 ${8 + Number(profile.id) * 2} L 200 60 L 0 60 Z`}
                  fill={profile.color}
                  fillOpacity="0.08"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
              <div>
                <span className="text-xs text-slate-400">Updated: {profile.updated}</span>
                <span className="text-xs text-slate-400 ml-2">&middot; {profile.batches} batches</span>
              </div>
              <Link to={`/profiles/${profile.id}`} className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors">
                View Details
              </Link>
            </div>
          </div>
        ))}

        {/* New profile card */}
        <div
          onClick={() => setCreateModalOpen(true)}
          className="bg-white rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[300px] cursor-pointer hover:border-blue-300 hover:bg-blue-50/30 transition-all group"
        >
          <div className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-blue-400 transition-colors">
            <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
          </div>
          <p className="text-sm font-semibold text-slate-500 mt-3 group-hover:text-blue-600">New Master Profile</p>
          <p className="text-xs text-slate-400 mt-1">Start a new benchmark roast calibration</p>
        </div>

        {filtered.length === 0 && (
          <div className="col-span-3 py-16 text-center">
            <Sliders className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="font-medium text-slate-500">No profiles found</p>
            <p className="text-sm text-slate-400 mt-1">Try changing your filters</p>
          </div>
        )}
      </div>

      {/* ─── Create Modal ─── */}
      {createModalOpen && <CreateProfileModal onClose={() => setCreateModalOpen(false)} onCreate={handleCreate} />}

      {/* ─── Delete Confirmation ─── */}
      <ConfirmDeleteModal
        open={!!deleteTarget}
        title="Delete Profile"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This will remove the master profile but won't affect existing batch records.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

// ── Create Profile Modal ───────────────────────────────────────────
function CreateProfileModal({ onClose, onCreate }: {
  onClose: () => void
  onCreate: (data: { name: string; origin: string; machine: string; chargeTemp: string; targetTime: string }) => void
}) {
  const [name, setName] = useState('')
  const [origin, setOrigin] = useState('')
  const [machine, setMachine] = useState('')
  const [chargeTemp, setChargeTemp] = useState('')
  const [targetTime, setTargetTime] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onCreate({ name, origin, machine, chargeTemp: chargeTemp + '°C', targetTime })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ animation: 'fadeIn 0.15s ease-out' }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] overflow-hidden" style={{ animation: 'slideUp 0.2s ease-out' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-navy-800 rounded-lg flex items-center justify-center">
              <Sliders className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy-900">Create Master Profile</h2>
              <p className="text-xs text-slate-500">Define a new benchmark roast recipe</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Profile Name</label>
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Yirgacheffe Light Filter" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Origin</label>
              <select required value={origin} onChange={e => setOrigin(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
                <option value="">Select...</option>
                <option>Ethiopia</option>
                <option>Colombia</option>
                <option>Brazil</option>
                <option>Kenya</option>
                <option>Costa Rica</option>
                <option>Guatemala</option>
                <option>Panama</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Machine</label>
              <select required value={machine} onChange={e => setMachine(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
                <option value="">Select...</option>
                <option>Giesen W15A</option>
                <option>Probat P12</option>
                <option>Loring S15</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Charge Temp (°C)</label>
              <input required type="number" min="180" max="240" value={chargeTemp} onChange={e => setChargeTemp(e.target.value)} placeholder="e.g. 205" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Target Time</label>
              <input required value={targetTime} onChange={e => setTargetTime(e.target.value)} placeholder="e.g. 11:00" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors inline-flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Create Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
