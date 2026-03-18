import { useState } from 'react'
import { Settings2, Download, Search } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'

// Generate comparison data for 3 batches
const generateComparisonData = () => {
  const data = []
  for (let i = 0; i <= 130; i += 5) {
    const t = i / 10
    const base = 95 + t * 8.5 + Math.sin(t * 0.3) * 2
    data.push({
      time: `${Math.floor(i / 60)}:${String(i % 60).padStart(2, '0')}`,
      batch1042: Math.round((base + Math.random() * 3) * 10) / 10,
      batch1038: Math.round((base - 1.5 + Math.random() * 3) * 10) / 10,
      batch0992: Math.round((base - 0.5 + Math.random() * 2) * 10) / 10,
    })
  }
  return data
}

const comparisonData = generateComparisonData()

const batchList = [
  { id: '#1042', coffee: 'Ethiopia Yirgacheffe', date: 'Today', weight: '12.5kg', target: 'Light', selected: true, color: '#3b82f6' },
  { id: '#1038', coffee: 'Ethiopia Yirgacheffe', date: 'Yesterday', weight: '12.5kg', target: 'Light', selected: true, color: '#f97316' },
  { id: '#0992', coffee: 'Ethiopia Yirgacheffe', date: 'Oct 12', weight: '12.5kg', target: 'Master Ref', selected: true, color: '#8b5cf6' },
  { id: '#1035', coffee: 'Colombia Huila', date: 'Yesterday', weight: '15.0kg', target: '', selected: false, color: '#6b7280' },
  { id: '#1034', coffee: 'Colombia Huila', date: 'Oct 24', weight: '', target: '', selected: false, color: '#6b7280' },
]

const metricsComparison = [
  { id: '#1042', coffee: 'Ethiopia Yirgacheffe', chargeTemp: '210.5°C', fcTime: '08:42', fcTemp: '194.2°C', dev: '18.4%', totalTime: '11:15', endTemp: '204.8°C', color: '#3b82f6' },
  { id: '#1038', coffee: 'Ethiopia Yirgacheffe', chargeTemp: '208.2°C', fcTime: '08:55', fcTemp: '193.8°C', dev: '17.2%', totalTime: '10:48', endTemp: '203.1°C', color: '#f97316' },
  { id: '#0992', coffee: 'Ethiopia Yirgacheffe (Master)', chargeTemp: '210.0°C', fcTime: '08:45', fcTemp: '194.0°C', dev: '18.0%', totalTime: '11:00', endTemp: '204.5°C', color: '#8b5cf6' },
]

export default function BatchComparisonPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500 mb-1">Analytic Tools &rsaquo; <span className="text-blue-600 font-medium">Batch Comparison</span></div>
          <h1 className="text-2xl font-bold text-navy-900">Batch Comparison Analysis</h1>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <Settings2 className="w-4 h-4" /> Chart Settings
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" /> Export Comparison
          </button>
        </div>
      </div>

      {/* Chart + Batch selector */}
      <div className="grid grid-cols-4 gap-5">
        {/* Chart */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg">3 Batches Selected</span>
            <div className="flex gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-500 rounded" /> Bean Temp</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-orange-500 rounded" /> RoR</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-slate-400 rounded" /> Exhaust</span>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[80, 220]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Line type="monotone" dataKey="batch1042" stroke="#3b82f6" strokeWidth={2} dot={false} name="Batch #1042" />
                <Line type="monotone" dataKey="batch1038" stroke="#f97316" strokeWidth={2} dot={false} name="Batch #1038" />
                <Line type="monotone" dataKey="batch0992" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="6 3" dot={false} name="Batch #0992 (Master)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reference Batches */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-navy-900">Reference Batches</h3>
            <span className="text-xs text-slate-400">Max 5</span>
          </div>
          <div className="relative mb-3">
            <input placeholder="Filter list..." className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div className="space-y-2">
            {batchList.map((b) => (
              <div
                key={b.id}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  b.selected ? 'border-blue-300 bg-blue-50/50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                      b.selected ? 'border-blue-500 bg-blue-500' : 'border-slate-300'
                    }`}
                  >
                    {b.selected && <span className="text-white text-[10px]">✓</span>}
                  </div>
                  <span className="text-sm font-semibold text-navy-900">Batch {b.id}</span>
                  {b.selected && <span className="w-2 h-2 rounded-full ml-auto" style={{ backgroundColor: b.color }} />}
                </div>
                <p className="text-xs text-slate-500 mt-1 ml-6">
                  {b.date} &middot; {b.weight} {b.target && `· ${b.target}`}
                </p>
              </div>
            ))}
          </div>
          <button className="w-full mt-3 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            Load More Batches
          </button>
        </div>
      </div>

      {/* Key Metrics Comparison Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Key Metrics Comparison</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Batch Information', 'Charge Temp', 'First Crack Time', 'First Crack Temp', 'Development %', 'Total Time', 'End Temp'].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metricsComparison.map((m) => (
              <tr key={m.id} className="border-b border-slate-50">
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-8 rounded-full" style={{ backgroundColor: m.color }} />
                    <div>
                      <p className="text-sm font-semibold text-navy-800">Batch {m.id}</p>
                      <p className="text-xs text-slate-500">{m.coffee}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-sm text-slate-600">{m.chargeTemp}</td>
                <td className="py-3 text-sm text-slate-600">{m.fcTime}</td>
                <td className="py-3 text-sm text-slate-600">{m.fcTemp}</td>
                <td className="py-3">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-sm font-semibold">{m.dev}</span>
                </td>
                <td className="py-3 text-sm text-slate-600">{m.totalTime}</td>
                <td className="py-3 text-sm text-slate-600">{m.endTemp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Average Roast Velocity</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold text-navy-900">8.4°C/min</span>
            <span className="text-sm font-medium text-emerald-500">△ 0.2 from master</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Consistent heat application across current selection.</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Development Variance</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold text-navy-900">1.2%</span>
            <span className="text-sm font-medium text-red-500">▽ High deviation</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Batch #1038 finished earlier than standard profile.</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider">Master Alignment</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold text-navy-900">94%</span>
            <span className="text-sm text-slate-500">Compatibility Score</span>
          </div>
          <div className="mt-3 h-2 bg-blue-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: '94%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
