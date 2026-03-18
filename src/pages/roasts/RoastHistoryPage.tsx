import { useState } from 'react'
import { Search, RefreshCw, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react'

const batches = [
  { id: '#BT-8821', date: 'Oct 24, 09:15 AM', coffee: 'Ethiopia Yirgacheffe Gedeb', profile: 'Light Filter v2', chargeTemp: '205.5°C', dev: '14.2%', yield: '84.1%', score: 87.5, status: 'Synced' },
  { id: '#BT-8820', date: 'Oct 24, 08:30 AM', coffee: 'Colombia Huila - Pink Bourbon', profile: 'Medium Espresso', chargeTemp: '212.0°C', dev: '18.5%', yield: '83.8%', score: 86.2, status: 'Synced' },
  { id: '#BT-8819', date: 'Oct 23, 16:45 PM', coffee: 'Guatemala Antigua', profile: 'Dark Roast B', chargeTemp: '218.0°C', dev: '20.1%', yield: '82.9%', score: null, status: 'Draft' },
  { id: '#BT-8818', date: 'Oct 23, 14:20 PM', coffee: 'Kenya AA Nyeri', profile: 'Light Filter v2', chargeTemp: '204.8°C', dev: '13.8%', yield: '84.5%', score: 89.0, status: 'Synced' },
  { id: '#BT-8817', date: 'Oct 23, 11:00 AM', coffee: 'Brazil Cerrado Mineiro', profile: 'Medium Espresso', chargeTemp: '211.5°C', dev: '17.2%', yield: '83.5%', score: 84.5, status: 'Synced' },
  { id: '#BT-8816', date: 'Oct 22, 15:30 PM', coffee: 'Panama Geisha - Boquete', profile: 'Light Filter v2', chargeTemp: '203.0°C', dev: '13.5%', yield: '85.0%', score: 91.2, status: 'Synced' },
  { id: '#BT-8815', date: 'Oct 22, 10:15 AM', coffee: 'Costa Rica Tarrazu', profile: 'Medium Espresso', chargeTemp: '210.0°C', dev: '16.8%', yield: '83.2%', score: 85.8, status: 'Synced' },
  { id: '#BT-8814', date: 'Oct 22, 08:00 AM', coffee: 'Ethiopia Sidamo Natural', profile: 'Light Filter v2', chargeTemp: '206.0°C', dev: '14.5%', yield: '84.3%', score: 88.3, status: 'Synced' },
]

export default function RoastHistoryPage() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy-900">Roast History</h1>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors">
          <RefreshCw className="w-4 h-4" />
          Sync Now
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-4">
          <FilterSelect label="Coffee Name" options={['All Coffees', 'Ethiopia Yirgacheffe', 'Colombia Huila', 'Kenya AA']} />
          <FilterSelect label="Machine" options={['All Machines', 'Probat P25', 'Loring S15', 'Giesen W15A']} />
          <FilterSelect label="Profile" options={['All Profiles', 'Light Filter v2', 'Medium Espresso', 'Dark Roast B']} />
          <FilterSelect label="Date Range" options={['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'All Time']} />
          <FilterSelect label="Cupping Score" options={['Any Score', '90+', '85-89', '80-84', 'Below 80']} />
          <button className="text-sm text-slate-500 hover:text-red-500 whitespace-nowrap transition-colors">
            &times; Reset Filters
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200">
        {/* Search */}
        <div className="p-4 border-b border-slate-100">
          <div className="relative w-[360px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Batch ID or Coffee Name..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Batch ID', 'Date / Time', 'Coffee Name', 'Profile', 'Charge Temp', 'Dev %', 'Yield %', 'Score', 'Status', ''].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {batches.map((b) => (
              <tr key={b.id} className="border-b border-slate-50 hover:bg-slate-50/50 cursor-pointer transition-colors">
                <td className="px-5 py-4 text-sm font-medium text-blue-600">{b.id}</td>
                <td className="px-5 py-4 text-sm text-slate-600">{b.date}</td>
                <td className="px-5 py-4 text-sm font-medium text-navy-800">{b.coffee}</td>
                <td className="px-5 py-4 text-sm text-blue-600">{b.profile}</td>
                <td className="px-5 py-4 text-sm text-slate-600">{b.chargeTemp}</td>
                <td className="px-5 py-4 text-sm text-slate-600">{b.dev}</td>
                <td className="px-5 py-4 text-sm text-slate-600">{b.yield}</td>
                <td className="px-5 py-4">
                  {b.score ? (
                    <span className="text-sm font-bold text-red-500">{b.score}</span>
                  ) : (
                    <span className="text-sm text-slate-400">&mdash;</span>
                  )}
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                    b.status === 'Synced' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button className="p-1 text-slate-400 hover:text-slate-600 rounded transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">Showing 1 to 10 of 156 results</p>
          <div className="flex items-center gap-1">
            <button className="p-2 text-slate-400 hover:text-slate-600 rounded transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className={`w-9 h-9 text-sm font-medium rounded-lg transition-colors ${
                  p === 1 ? 'bg-navy-800 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ))}
            <button className="p-2 text-slate-400 hover:text-slate-600 rounded transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterSelect({ label, options }: { label: string; options: string[] }) {
  return (
    <div className="flex-1">
      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</p>
      <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}
