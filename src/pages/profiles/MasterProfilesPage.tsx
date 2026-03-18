import { useState } from 'react'
import { Plus, Search, MoreVertical } from 'lucide-react'
import { Link } from 'react-router-dom'

const machines = ['All Machines', 'Giesen W15A', 'Probat P12', 'Loring S15']

const profiles = [
  { id: '1', name: 'Yirgacheffe Gedeb', origin: 'Ethiopia', machine: 'Giesen W15A', chargeTemp: '205°C', dev: '14.5%', targetTime: '10:45', updated: 'Oct 12, 2023', color: '#3b82f6' },
  { id: '2', name: 'Huila Pink Bourbon', origin: 'Colombia', machine: 'Loring S15', chargeTemp: '212°C', dev: '16.2%', targetTime: '11:15', updated: 'Oct 08, 2023', color: '#f97316' },
  { id: '3', name: 'Santos Dark Espresso', origin: 'Brazil', machine: 'Probat P12', chargeTemp: '220°C', dev: '22.0%', targetTime: '14:30', updated: 'Sep 29, 2023', color: '#ef4444' },
  { id: '4', name: 'Kirinyaga AA', origin: 'Kenya', machine: 'Giesen W15A', chargeTemp: '202°C', dev: '13.8%', targetTime: '10:10', updated: 'Oct 15, 2023', color: '#3b82f6' },
  { id: '5', name: 'Tarrazu Honey', origin: 'Costa Rica', machine: 'Giesen W15A', chargeTemp: '208°C', dev: '15.1%', targetTime: '11:05', updated: 'Oct 02, 2023', color: '#10b981' },
]

const originColors: Record<string, string> = {
  Ethiopia: 'bg-blue-100 text-blue-800',
  Colombia: 'bg-red-100 text-red-800',
  Brazil: 'bg-green-100 text-green-800',
  Kenya: 'bg-emerald-100 text-emerald-800',
  'Costa Rica': 'bg-amber-100 text-amber-800',
}

export default function MasterProfilesPage() {
  const [activeMachine, setActiveMachine] = useState('All Machines')

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Target Roast Recipes</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and calibrate your benchmark profiles for consistent production.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
          <Plus className="w-4 h-4" /> Create Master Profile
        </button>
      </div>

      {/* Machine filter tabs */}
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
        <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors ml-auto">
          Filter by Origin ☰
        </button>
      </div>

      {/* Profile cards */}
      <div className="grid grid-cols-3 gap-5">
        {profiles.map((profile) => (
          <div key={profile.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${originColors[profile.origin] || 'bg-slate-100 text-slate-700'}`}>
                {profile.origin}
              </span>
              <button className="p-1 text-slate-400 hover:text-slate-600 rounded"><MoreVertical className="w-4 h-4" /></button>
            </div>
            <h3 className="text-lg font-bold text-navy-900">{profile.name}</h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Machine</p>
                <p className="text-sm text-navy-800">⚙ {profile.machine}</p>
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

            {/* Mini curve placeholder */}
            <div className="mt-4 h-16 bg-slate-50 rounded-lg overflow-hidden">
              <svg viewBox="0 0 200 60" className="w-full h-full">
                <path
                  d={`M 0 55 Q 30 50 50 40 T 100 25 T 150 15 T 200 ${10 + Math.random() * 10}`}
                  fill="none"
                  stroke={profile.color}
                  strokeWidth="2"
                />
                <path
                  d={`M 0 55 Q 30 50 50 40 T 100 25 T 150 15 T 200 ${10 + Math.random() * 10} L 200 60 L 0 60 Z`}
                  fill={profile.color}
                  fillOpacity="0.08"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-400">Last updated: {profile.updated}</span>
              <Link to={`/profiles/${profile.id}`} className="text-sm text-blue-600 font-medium hover:text-blue-700">
                View Details
              </Link>
            </div>
          </div>
        ))}

        {/* New Profile card */}
        <div className="bg-white rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[300px] cursor-pointer hover:border-blue-300 hover:bg-blue-50/30 transition-all group">
          <div className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-blue-400 transition-colors">
            <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
          </div>
          <p className="text-sm font-semibold text-slate-500 mt-3 group-hover:text-blue-600">New Master Profile</p>
          <p className="text-xs text-slate-400 mt-1">Start a new benchmark roast calibration</p>
        </div>
      </div>
    </div>
  )
}
