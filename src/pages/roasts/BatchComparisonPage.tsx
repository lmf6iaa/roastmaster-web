import { useState, useMemo } from 'react'
import { Settings2, Download, Search, Check, X, Eye, EyeOff, RotateCcw } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { useToast } from '../../components/ui/Toast'

// ── Data ───────────────────────────────────────────────────────────
type BatchRef = {
  id: string
  coffee: string
  date: string
  weight: string
  target: string
  color: string
}

const allRefBatches: BatchRef[] = [
  { id: '#1042', coffee: 'Ethiopia Yirgacheffe', date: 'Today', weight: '12.5kg', target: 'Light', color: '#3b82f6' },
  { id: '#1038', coffee: 'Ethiopia Yirgacheffe', date: 'Yesterday', weight: '12.5kg', target: 'Light', color: '#f97316' },
  { id: '#0992', coffee: 'Ethiopia Yirgacheffe', date: 'Oct 12', weight: '12.5kg', target: 'Master Ref', color: '#8b5cf6' },
  { id: '#1035', coffee: 'Colombia Huila', date: 'Yesterday', weight: '15.0kg', target: 'Medium', color: '#10b981' },
  { id: '#1034', coffee: 'Colombia Huila', date: 'Oct 24', weight: '15.0kg', target: 'Medium', color: '#f43f5e' },
  { id: '#1029', coffee: 'Kenya AA Nyeri', date: 'Oct 20', weight: '10.0kg', target: 'Light', color: '#06b6d4' },
  { id: '#1025', coffee: 'Brazil Cerrado', date: 'Oct 18', weight: '20.0kg', target: 'Dark', color: '#eab308' },
]

const batchColors = ['#3b82f6', '#f97316', '#8b5cf6', '#10b981', '#f43f5e']

// Generate deterministic curve data per batch (seeded)
function generateBatchCurve(seed: number) {
  const data = []
  for (let i = 0; i <= 130; i += 5) {
    const t = i / 10
    const offset = (seed * 7) % 5 - 2
    const base = 95 + t * 8.5 + Math.sin(t * 0.3 + seed) * 2
    data.push({
      time: `${Math.floor(i / 60)}:${String(i % 60).padStart(2, '0')}`,
      temp: Math.round((base + offset) * 10) / 10,
    })
  }
  return data
}

const metricsData: Record<string, { chargeTemp: string; fcTime: string; fcTemp: string; dev: string; totalTime: string; endTemp: string }> = {
  '#1042': { chargeTemp: '210.5°C', fcTime: '08:42', fcTemp: '194.2°C', dev: '18.4%', totalTime: '11:15', endTemp: '204.8°C' },
  '#1038': { chargeTemp: '208.2°C', fcTime: '08:55', fcTemp: '193.8°C', dev: '17.2%', totalTime: '10:48', endTemp: '203.1°C' },
  '#0992': { chargeTemp: '210.0°C', fcTime: '08:45', fcTemp: '194.0°C', dev: '18.0%', totalTime: '11:00', endTemp: '204.5°C' },
  '#1035': { chargeTemp: '211.0°C', fcTime: '09:10', fcTemp: '195.5°C', dev: '19.2%', totalTime: '11:30', endTemp: '208.0°C' },
  '#1034': { chargeTemp: '209.5°C', fcTime: '09:02', fcTemp: '194.8°C', dev: '18.8%', totalTime: '11:20', endTemp: '207.2°C' },
  '#1029': { chargeTemp: '205.0°C', fcTime: '08:30', fcTemp: '193.0°C', dev: '14.5%', totalTime: '10:30', endTemp: '201.0°C' },
  '#1025': { chargeTemp: '215.0°C', fcTime: '09:30', fcTemp: '196.0°C', dev: '21.0%', totalTime: '12:00', endTemp: '212.0°C' },
}

// ── Component ──────────────────────────────────────────────────────
export default function BatchComparisonPage() {
  const { toast } = useToast()

  const [selectedIds, setSelectedIds] = useState<string[]>(['#1042', '#1038', '#0992'])
  const [batchFilter, setBatchFilter] = useState('')
  const [showChart, setShowChart] = useState(true)
  const [chartMode, setChartMode] = useState<'bean' | 'overlay'>('bean')

  // Merge selected batch curves into one dataset
  const comparisonData = useMemo(() => {
    const curves = selectedIds.map((id, idx) => ({
      id,
      data: generateBatchCurve(idx + allRefBatches.findIndex(b => b.id === id)),
    }))
    if (curves.length === 0) return []

    return curves[0].data.map((point, i) => {
      const row: Record<string, string | number> = { time: point.time }
      curves.forEach(c => {
        row[c.id] = c.data[i]?.temp ?? 0
      })
      return row
    })
  }, [selectedIds])

  const filteredBatches = useMemo(() => {
    if (!batchFilter.trim()) return allRefBatches
    const q = batchFilter.toLowerCase()
    return allRefBatches.filter(b =>
      b.id.toLowerCase().includes(q) ||
      b.coffee.toLowerCase().includes(q)
    )
  }, [batchFilter])

  function toggleBatch(id: string) {
    setSelectedIds(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id)
      if (prev.length >= 5) {
        toast('Maximum 5 batches for comparison', 'error')
        return prev
      }
      return [...prev, id]
    })
  }

  function getColor(id: string) {
    const idx = selectedIds.indexOf(id)
    return idx >= 0 ? batchColors[idx] : '#6b7280'
  }

  function handleExport() {
    toast(`Exporting comparison of ${selectedIds.length} batches...`, 'info')
  }

  function handleReset() {
    setSelectedIds(['#1042', '#1038', '#0992'])
    setBatchFilter('')
    toast('Comparison reset to defaults', 'success')
  }

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* ─── Header ─── */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500 mb-1">
            Analytic Tools &rsaquo; <span className="text-blue-600 font-medium">Batch Comparison</span>
          </div>
          <h1 className="text-2xl font-bold text-navy-900">Batch Comparison Analysis</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={handleReset} className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
          <button
            onClick={() => setShowChart(!showChart)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {showChart ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showChart ? 'Hide Chart' : 'Show Chart'}
          </button>
          <button onClick={handleExport} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* ─── Chart + Batch Selector ─── */}
      <div className="grid grid-cols-4 gap-5">
        {/* Chart */}
        {showChart && (
          <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5" style={{ animation: 'fadeIn 0.2s ease-out' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg">
                  {selectedIds.length} Batch{selectedIds.length !== 1 ? 'es' : ''} Selected
                </span>
                <div className="flex gap-3 text-xs text-slate-500">
                  {selectedIds.map(id => {
                    const batch = allRefBatches.find(b => b.id === id)
                    return (
                      <span key={id} className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getColor(id) }} />
                        Batch {id} {batch?.target === 'Master Ref' ? '(Master)' : ''}
                      </span>
                    )
                  })}
                </div>
              </div>
              <div className="flex bg-slate-100 rounded-lg p-0.5">
                <button
                  onClick={() => setChartMode('bean')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    chartMode === 'bean' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Bean Temp
                </button>
                <button
                  onClick={() => setChartMode('overlay')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    chartMode === 'overlay' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Overlay
                </button>
              </div>
            </div>
            <div className="h-[350px]">
              {selectedIds.length === 0 ? (
                <div className="flex items-center justify-center h-full text-slate-400">
                  <p>Select batches from the panel to compare</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[80, 220]} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                    {selectedIds.map((id, idx) => {
                      const batch = allRefBatches.find(b => b.id === id)
                      const isMaster = batch?.target === 'Master Ref'
                      return (
                        <Line
                          key={id}
                          type="monotone"
                          dataKey={id}
                          stroke={getColor(id)}
                          strokeWidth={isMaster ? 2.5 : 2}
                          strokeDasharray={isMaster ? '6 3' : undefined}
                          dot={false}
                          name={`Batch ${id}${isMaster ? ' (Master)' : ''}`}
                        />
                      )
                    })}
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        )}

        {/* Reference Batches Panel */}
        <div className={`bg-white rounded-xl border border-slate-200 p-4 ${showChart ? '' : 'col-span-4'}`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-navy-900">Reference Batches</h3>
            <span className="text-xs text-slate-400">{selectedIds.length}/5</span>
          </div>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              placeholder="Filter list..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {batchFilter && (
              <button onClick={() => setBatchFilter('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {filteredBatches.map((b) => {
              const isSelected = selectedIds.includes(b.id)
              return (
                <div
                  key={b.id}
                  onClick={() => toggleBatch(b.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected ? 'border-blue-300 bg-blue-50/50' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm font-semibold text-navy-900">Batch {b.id}</span>
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full ml-auto" style={{ backgroundColor: getColor(b.id) }} />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 ml-6">
                    {b.coffee} &middot; {b.date} &middot; {b.weight}
                    {b.target && <span className="text-blue-600"> &middot; {b.target}</span>}
                  </p>
                </div>
              )
            })}
            {filteredBatches.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-4">No batches match your filter</p>
            )}
          </div>
        </div>
      </div>

      {/* ─── Key Metrics Comparison Table ─── */}
      {selectedIds.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5" style={{ animation: 'fadeIn 0.2s ease-out' }}>
          <h2 className="text-base font-semibold text-navy-900 mb-4">Key Metrics Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  {['Batch Information', 'Charge Temp', 'First Crack Time', 'First Crack Temp', 'Development %', 'Total Time', 'End Temp'].map((h) => (
                    <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selectedIds.map((id) => {
                  const batch = allRefBatches.find(b => b.id === id)
                  const m = metricsData[id]
                  if (!batch || !m) return null
                  return (
                    <tr key={id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-1 h-8 rounded-full" style={{ backgroundColor: getColor(id) }} />
                          <div>
                            <p className="text-sm font-semibold text-navy-800">Batch {id}</p>
                            <p className="text-xs text-slate-500">{batch.coffee}{batch.target === 'Master Ref' ? ' (Master)' : ''}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-sm text-slate-600">{m.chargeTemp}</td>
                      <td className="py-3 pr-4 text-sm text-slate-600">{m.fcTime}</td>
                      <td className="py-3 pr-4 text-sm text-slate-600">{m.fcTemp}</td>
                      <td className="py-3 pr-4">
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-sm font-semibold">{m.dev}</span>
                      </td>
                      <td className="py-3 pr-4 text-sm text-slate-600">{m.totalTime}</td>
                      <td className="py-3 pr-4 text-sm text-slate-600">{m.endTemp}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── Summary Cards ─── */}
      {selectedIds.length >= 2 && (
        <div className="grid grid-cols-3 gap-5" style={{ animation: 'fadeIn 0.2s ease-out' }}>
          <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Average Roast Velocity</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-navy-900">8.4°C/min</span>
              <span className="text-sm font-medium text-emerald-500">+0.2 from master</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Consistent heat application across current selection.</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Development Variance</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-navy-900">1.2%</span>
              <span className="text-sm font-medium text-red-500">High deviation</span>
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
              <div className="h-full bg-blue-600 rounded-full transition-all duration-700" style={{ width: '94%' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
