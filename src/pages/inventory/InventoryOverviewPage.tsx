import { useState } from 'react'
import { Warehouse, TrendingDown, TrendingUp, AlertTriangle, Package, ArrowRight, RefreshCw, Loader2 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../../components/ui/Toast'

const monthlyUsage = [
  { month: 'Aug', used: 320, received: 280 },
  { month: 'Sep', used: 410, received: 350 },
  { month: 'Oct', used: 380, received: 420 },
  { month: 'Nov', used: 450, received: 390 },
  { month: 'Dec', used: 520, received: 480 },
  { month: 'Jan', used: 470, received: 510 },
]

const originBreakdown = [
  { name: 'Ethiopia', value: 32, color: '#3b82f6' },
  { name: 'Colombia', value: 25, color: '#f59e0b' },
  { name: 'Guatemala', value: 18, color: '#10b981' },
  { name: 'Kenya', value: 12, color: '#ef4444' },
  { name: 'Brazil', value: 8, color: '#8b5cf6' },
  { name: 'Other', value: 5, color: '#94a3b8' },
]

const recentMovements = [
  { date: 'Jan 15', type: 'in' as const, lot: 'ETH-2024-042', origin: 'Ethiopia Yirgacheffe', qty: '150 kg', by: 'Marcus T.' },
  { date: 'Jan 14', type: 'out' as const, lot: 'COL-2024-019', origin: 'Colombia Huila', qty: '45 kg', by: 'Sarah J.' },
  { date: 'Jan 14', type: 'out' as const, lot: 'GTM-2024-008', origin: 'Guatemala Antigua', qty: '30 kg', by: 'Marcus T.' },
  { date: 'Jan 13', type: 'in' as const, lot: 'KEN-2024-015', origin: 'Kenya Nyeri AA', qty: '200 kg', by: 'Warehouse' },
  { date: 'Jan 12', type: 'out' as const, lot: 'ETH-2024-038', origin: 'Ethiopia Sidamo', qty: '60 kg', by: 'Sarah J.' },
]

const lowStockItems = [
  { name: 'Panama Geisha Lot #7', current: 8, min: 20, unit: 'kg' },
  { name: 'Yemen Mocca Mattari', current: 12, min: 25, unit: 'kg' },
  { name: 'Jamaica Blue Mountain', current: 15, min: 30, unit: 'kg' },
]

export default function InventoryOverviewPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [refreshing, setRefreshing] = useState(false)
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([])
  const [showAllMovements, setShowAllMovements] = useState(false)

  function handleRefresh() {
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      toast('Inventory data refreshed', 'success')
    }, 1200)
  }

  function dismissAlert(name: string) {
    setDismissedAlerts(prev => [...prev, name])
    toast(`Alert dismissed for ${name}`, 'info')
  }

  const activeAlerts = lowStockItems.filter(i => !dismissedAlerts.includes(i.name))
  const visibleMovements = showAllMovements ? recentMovements : recentMovements.slice(0, 3)

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Inventory Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time stock levels, usage trends, and inventory health.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-60"
          >
            {refreshing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
          <button
            onClick={() => navigate('/inventory/green')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors"
          >
            <Package className="w-4 h-4" /> Green Inventory
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/inventory/green')}>
          <div className="flex items-center justify-between mb-3">
            <Warehouse className="w-5 h-5 text-blue-500" />
            <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +8.2%
            </span>
          </div>
          <p className="text-2xl font-bold text-navy-900">4,250 <span className="text-sm font-normal text-slate-500">kg</span></p>
          <p className="text-xs text-slate-500 mt-1">Total Green Stock</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-5 h-5 text-amber-500" />
            <span className="text-xs font-medium text-red-500 flex items-center gap-1">
              <TrendingDown className="w-3 h-3" /> -3.1%
            </span>
          </div>
          <p className="text-2xl font-bold text-navy-900">1,820 <span className="text-sm font-normal text-slate-500">kg</span></p>
          <p className="text-xs text-slate-500 mt-1">Roasted Stock</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-navy-900">{activeAlerts.length}</p>
          <p className="text-xs text-slate-500 mt-1">Low Stock Alerts</p>
        </div>

        <div className="bg-navy-800 rounded-xl p-5 text-white">
          <p className="text-[10px] text-blue-300 uppercase tracking-wider mb-2">Estimated Runway</p>
          <p className="text-2xl font-bold">6.2 <span className="text-sm font-normal text-slate-300">weeks</span></p>
          <div className="w-full h-2 bg-navy-700 rounded-full mt-3">
            <div className="h-full bg-blue-500 rounded-full transition-all duration-700" style={{ width: '62%' }} />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Based on current consumption rate</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Monthly Usage Chart */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Monthly Usage vs. Received</h2>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-blue-500 rounded" /> Used</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-500 rounded" /> Received</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyUsage} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Bar dataKey="used" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="received" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Origin Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-semibold text-navy-900 mb-4">Stock by Origin</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={originBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" stroke="none">
                {originBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {originBreakdown.map((o) => (
              <div key={o.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: o.color }} />
                <span className="text-xs text-slate-600">{o.name}</span>
                <span className="text-xs font-semibold text-navy-800 ml-auto">{o.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Recent Movements */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Recent Stock Movements</h2>
            <button
              onClick={() => setShowAllMovements(!showAllMovements)}
              className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              {showAllMovements ? 'Show Less' : 'View All'}
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Date', 'Type', 'Lot ID', 'Origin', 'Quantity', 'By'].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleMovements.map((m, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 text-sm text-slate-500">{m.date}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${m.type === 'in' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                      {m.type === 'in' ? 'Received' : 'Used'}
                    </span>
                  </td>
                  <td className="py-3 text-sm font-mono text-slate-600">{m.lot}</td>
                  <td className="py-3 text-sm text-navy-800">{m.origin}</td>
                  <td className="py-3 text-sm font-semibold text-navy-800">{m.qty}</td>
                  <td className="py-3 text-sm text-slate-500">{m.by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h2 className="text-base font-semibold text-navy-900">Low Stock Alerts</h2>
          </div>
          <div className="space-y-4">
            {activeAlerts.length === 0 ? (
              <div className="text-center py-6 text-slate-400">
                <p className="text-sm">No active alerts</p>
              </div>
            ) : (
              activeAlerts.map((item) => (
                <div key={item.name} className="p-3 border border-red-100 bg-red-50/50 rounded-lg group">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-semibold text-navy-800">{item.name}</p>
                    <button
                      onClick={() => dismissAlert(item.name)}
                      className="text-xs text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Dismiss
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-slate-500">
                      {item.current} / {item.min} {item.unit} minimum
                    </span>
                    <span className="text-xs font-bold text-red-600">
                      {Math.round((item.current / item.min) * 100)}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-red-100 rounded-full mt-1.5">
                    <div
                      className="h-full bg-red-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((item.current / item.min) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
          <button
            onClick={() => navigate('/inventory/green')}
            className="w-full mt-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center justify-center gap-2 transition-colors"
          >
            Manage Green Inventory <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
