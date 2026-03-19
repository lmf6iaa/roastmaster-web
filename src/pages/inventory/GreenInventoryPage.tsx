import { useState, useMemo } from 'react'
import { Plus, Download, ChevronLeft, ChevronRight, TrendingUp, Search, X, MoreVertical, Trash2, Edit3, Eye, Package } from 'lucide-react'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

// ── Data ───────────────────────────────────────────────────────────
type LotEntry = {
  id: number
  lot: string
  origin: string
  region: string
  process: string
  moisture: string
  aw: string
  density: string
  onHand: string
  onHandKg: number
  status: 'Active' | 'Low Stock' | 'Depleted'
}

const initialInventory: LotEntry[] = [
  { id: 1, lot: 'BRZ-23-MOGI', origin: 'Fazenda Moinho', region: 'Mogiana, Brazil', process: 'Natural', moisture: '11.2%', aw: '0.58', density: '710 g/L', onHand: '2,450 kg', onHandKg: 2450, status: 'Active' },
  { id: 2, lot: 'KEN-24-NYER', origin: 'Thunguri Factory', region: 'Nyeri, Kenya', process: 'Washed', moisture: '10.5%', aw: '0.61', density: '745 g/L', onHand: '180 kg', onHandKg: 180, status: 'Low Stock' },
  { id: 3, lot: 'GUA-23-HUE-02', origin: 'San Antonio Chaguite', region: 'Huehuetenango, Guatemala', process: 'Washed', moisture: '11.8%', aw: '0.59', density: '695 g/L', onHand: '4,200 kg', onHandKg: 4200, status: 'Active' },
  { id: 4, lot: 'PAN-24-GES-01', origin: 'Finca Sophia Gesha', region: 'Volcan, Panama', process: 'Anaerobic', moisture: '10.1%', aw: '0.56', density: '702 g/L', onHand: '12 kg', onHandKg: 12, status: 'Depleted' },
  { id: 5, lot: 'ETH-23-GUJI-NAT', origin: 'Hambela Estate', region: 'Guji, Ethiopia', process: 'Natural', moisture: '11.0%', aw: '0.60', density: '730 g/L', onHand: '1,120 kg', onHandKg: 1120, status: 'Active' },
  { id: 6, lot: 'COL-24-HUILA', origin: 'La Esmeralda', region: 'Huila, Colombia', process: 'Washed', moisture: '10.8%', aw: '0.58', density: '720 g/L', onHand: '890 kg', onHandKg: 890, status: 'Active' },
  { id: 7, lot: 'RWA-24-NYA', origin: 'Nyamasheke Station', region: 'Nyamasheke, Rwanda', process: 'Honey', moisture: '10.3%', aw: '0.57', density: '735 g/L', onHand: '350 kg', onHandKg: 350, status: 'Active' },
  { id: 8, lot: 'CRI-24-TAR', origin: 'Don Oscar Mill', region: 'Tarrazu, Costa Rica', process: 'Honey', moisture: '10.6%', aw: '0.59', density: '718 g/L', onHand: '520 kg', onHandKg: 520, status: 'Active' },
]

const processOptions = ['All Processes', 'Washed', 'Natural', 'Honey', 'Anaerobic']
const statusOptions = ['All Statuses', 'Active', 'Low Stock', 'Depleted']

const incomingLots = [
  { id: 'ETH-2024-G1', name: 'Yirgacheffe Gedeb', eta: 'Oct 12', weight: '600kg' },
  { id: 'COL-2024-VILLA', name: 'Villa Betulia Caturra', eta: 'Nov 05', weight: '1,200kg' },
]

// ── Component ──────────────────────────────────────────────────────
export default function GreenInventoryPage() {
  const { toast } = useToast()

  const [inventory, setInventory] = useState(initialInventory)
  const [search, setSearch] = useState('')
  const [filterProcess, setFilterProcess] = useState('All Processes')
  const [filterStatus, setFilterStatus] = useState('All Statuses')
  const [openDropdown, setOpenDropdown] = useState<number | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<LotEntry | null>(null)
  const [newLotOpen, setNewLotOpen] = useState(false)
  const [viewLot, setViewLot] = useState<LotEntry | null>(null)

  const filtered = useMemo(() => {
    let data = [...inventory]

    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter(i =>
        i.lot.toLowerCase().includes(q) ||
        i.origin.toLowerCase().includes(q) ||
        i.region.toLowerCase().includes(q)
      )
    }

    if (filterProcess !== 'All Processes') {
      data = data.filter(i => i.process === filterProcess)
    }

    if (filterStatus !== 'All Statuses') {
      data = data.filter(i => i.status === filterStatus)
    }

    return data
  }, [inventory, search, filterProcess, filterStatus])

  const totalStock = inventory.reduce((sum, i) => sum + i.onHandKg, 0)
  const avgMoisture = inventory.length > 0
    ? (inventory.reduce((sum, i) => sum + parseFloat(i.moisture), 0) / inventory.length).toFixed(1)
    : '0'
  const lowStockCount = inventory.filter(i => i.status === 'Low Stock' || i.status === 'Depleted').length

  function handleDelete() {
    if (!deleteTarget) return
    setInventory(prev => prev.filter(i => i.id !== deleteTarget.id))
    toast(`Lot ${deleteTarget.lot} removed`, 'success')
    setDeleteTarget(null)
  }

  function handleExport() {
    toast('Exporting inventory as CSV...', 'info')
  }

  function handleAddLot(data: { lot: string; origin: string; region: string; process: string; weight: string; moisture: string }) {
    const kg = parseFloat(data.weight) || 0
    const newLot: LotEntry = {
      id: Date.now(),
      lot: data.lot,
      origin: data.origin,
      region: data.region,
      process: data.process,
      moisture: data.moisture + '%',
      aw: '0.58',
      density: '720 g/L',
      onHand: `${kg.toLocaleString()} kg`,
      onHandKg: kg,
      status: 'Active',
    }
    setInventory(prev => [...prev, newLot])
    setNewLotOpen(false)
    toast(`Lot ${data.lot} added to inventory`, 'success')
  }

  function resetFilters() {
    setSearch('')
    setFilterProcess('All Processes')
    setFilterStatus('All Statuses')
  }

  const hasFilters = search || filterProcess !== 'All Processes' || filterStatus !== 'All Statuses'

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* ─── Header ─── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Green Coffee Inventory</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time stock management for your roasting operation.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button onClick={() => setNewLotOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
            <Plus className="w-4 h-4" /> New Lot
          </button>
        </div>
      </div>

      {/* ─── KPIs ─── */}
      <div className="grid grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 font-medium">Total Active Stock</p>
          <p className="text-2xl font-bold text-navy-900 mt-1">{totalStock.toLocaleString()} <span className="text-sm font-normal text-slate-500">kg</span></p>
          <span className="text-sm font-semibold text-emerald-500 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> +4.2%
          </span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 font-medium">Average Moisture</p>
          <p className="text-2xl font-bold text-navy-900 mt-1">{avgMoisture}%</p>
          <p className="text-xs text-slate-500 mt-1">Target: 10-12%</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-500 font-medium">Low Stock Alerts</p>
          <p className="text-2xl font-bold text-navy-900 mt-1">{lowStockCount} Lots</p>
          {lowStockCount > 0 && <span className="text-xs text-amber-600 font-medium">Needs attention</span>}
        </div>
        <div className="bg-navy-800 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-300">Usage Forecast</p>
            <TrendingUp className="w-4 h-4 text-blue-300" />
          </div>
          <p className="text-3xl font-bold mt-2">24 Days</p>
          <p className="text-xs text-slate-400 mt-1">Based on 450kg/week consumption</p>
          <div className="mt-3 h-1.5 bg-navy-700 rounded-full overflow-hidden flex">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }} />
            <div className="h-full bg-amber-500 rounded-full" style={{ width: '25%' }} />
            <div className="h-full bg-red-500 rounded-full" style={{ width: '15%' }} />
          </div>
        </div>
      </div>

      {/* ─── Main Content ─── */}
      <div className="grid grid-cols-5 gap-5">
        {/* Sidebar */}
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-navy-900 mb-4">Filters</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Process</p>
                <select value={filterProcess} onChange={e => setFilterProcess(e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${filterProcess !== 'All Processes' ? 'border-blue-300 text-blue-700' : 'border-slate-200 text-slate-700'}`}>
                  {processOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Status</p>
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${filterStatus !== 'All Statuses' ? 'border-blue-300 text-blue-700' : 'border-slate-200 text-slate-700'}`}>
                  {statusOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Quick Process</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Washed', 'Natural', 'Honey', 'Anaerobic'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setFilterProcess(filterProcess === p ? 'All Processes' : p)}
                      className={`px-2.5 py-1 border rounded-lg text-xs transition-colors ${
                        filterProcess === p
                          ? 'border-blue-400 bg-blue-50 text-blue-700 font-medium'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {hasFilters && (
              <button onClick={resetFilters} className="w-full mt-4 text-sm text-slate-500 hover:text-red-500 transition-colors">
                Clear All Filters
              </button>
            )}
          </div>

          {/* Incoming Lots */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-3">
              <Package className="w-4 h-4 text-blue-500" /> Incoming Lots
            </h3>
            <div className="space-y-3">
              {incomingLots.map((lot) => (
                <div key={lot.id} className="flex gap-2">
                  <div className="w-1 bg-blue-500 rounded-full shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-navy-800">{lot.id}</p>
                    <p className="text-xs text-slate-500">{lot.name}</p>
                    <p className="text-xs text-slate-400">ETA: {lot.eta} &middot; {lot.weight}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => toast('Opening contracts view...', 'info')} className="text-sm text-blue-600 font-medium mt-3 hover:text-blue-700 transition-colors">
              View All Contracts
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="col-span-4 bg-white rounded-xl border border-slate-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="relative w-[280px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search lots..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <span className="text-sm text-slate-500">
              Showing <strong>{filtered.length}</strong> of {inventory.length} lots
            </span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Lot ID', 'Origin / Farm', 'Process', 'Moist %', 'AW', 'Density', 'On Hand', 'Status', ''].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12">
                    <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="font-medium text-slate-500">No lots found</p>
                    <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/50 cursor-pointer transition-colors" onClick={() => setViewLot(item)}>
                    <td className="px-5 py-4 text-sm font-mono font-medium text-navy-800">{item.lot}</td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-navy-800">{item.origin}</p>
                      <p className="text-xs text-slate-500">{item.region}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-medium text-slate-700">{item.process}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{item.moisture}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{item.aw}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{item.density}</td>
                    <td className="px-5 py-4 text-sm font-bold text-navy-900">{item.onHand}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        item.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                        item.status === 'Low Stock' ? 'bg-amber-50 text-amber-700' :
                        'bg-red-50 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                      <div className="relative">
                        <button onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {openDropdown === item.id && (
                          <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-20" style={{ animation: 'fadeIn 0.1s ease-out' }}>
                            <button onClick={() => { setOpenDropdown(null); setViewLot(item) }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                              <Eye className="w-4 h-4" /> View
                            </button>
                            <button onClick={() => { setOpenDropdown(null); toast('Opening editor...', 'info') }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                              <Edit3 className="w-4 h-4" /> Edit
                            </button>
                            <div className="border-t border-slate-100 my-1" />
                            <button onClick={() => { setOpenDropdown(null); setDeleteTarget(item) }} className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50">
                              <Trash2 className="w-4 h-4" /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── View Detail Modal ─── */}
      {viewLot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ animation: 'fadeIn 0.15s ease-out' }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setViewLot(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] overflow-hidden" style={{ animation: 'slideUp 0.2s ease-out' }}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-navy-900">Lot: {viewLot.lot}</h2>
              <button onClick={() => setViewLot(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Origin', viewLot.origin],
                  ['Region', viewLot.region],
                  ['Process', viewLot.process],
                  ['Moisture', viewLot.moisture],
                  ['Water Activity', viewLot.aw],
                  ['Density', viewLot.density],
                  ['On Hand', viewLot.onHand],
                  ['Status', viewLot.status],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-semibold text-navy-800 mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setViewLot(null)} className="w-full py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── New Lot Modal ─── */}
      {newLotOpen && <NewLotModal onClose={() => setNewLotOpen(false)} onAdd={handleAddLot} />}

      {/* ─── Delete Confirmation ─── */}
      <ConfirmDeleteModal
        open={!!deleteTarget}
        title="Remove Lot"
        message={`Are you sure you want to remove lot "${deleteTarget?.lot}" (${deleteTarget?.origin}) from inventory?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

// ── New Lot Modal ──────────────────────────────────────────────────
function NewLotModal({ onClose, onAdd }: {
  onClose: () => void
  onAdd: (data: { lot: string; origin: string; region: string; process: string; weight: string; moisture: string }) => void
}) {
  const [lot, setLot] = useState('')
  const [origin, setOrigin] = useState('')
  const [region, setRegion] = useState('')
  const [process, setProcess] = useState('')
  const [weight, setWeight] = useState('')
  const [moisture, setMoisture] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAdd({ lot, origin, region, process, weight, moisture })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ animation: 'fadeIn 0.15s ease-out' }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] overflow-hidden" style={{ animation: 'slideUp 0.2s ease-out' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-navy-800 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy-900">New Inventory Lot</h2>
              <p className="text-xs text-slate-500">Register a new green coffee lot</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Lot ID</label>
            <input required value={lot} onChange={e => setLot(e.target.value)} placeholder="e.g. ETH-2024-042" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Origin / Farm</label>
              <input required value={origin} onChange={e => setOrigin(e.target.value)} placeholder="e.g. Hambela Estate" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Region</label>
              <input required value={region} onChange={e => setRegion(e.target.value)} placeholder="e.g. Guji, Ethiopia" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Process</label>
              <select required value={process} onChange={e => setProcess(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
                <option value="">Select...</option>
                <option>Washed</option>
                <option>Natural</option>
                <option>Honey</option>
                <option>Anaerobic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Weight (kg)</label>
              <input required type="number" min="1" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 500" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Moisture %</label>
              <input required type="number" min="5" max="20" step="0.1" value={moisture} onChange={e => setMoisture(e.target.value)} placeholder="e.g. 11.0" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors inline-flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Add Lot
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
