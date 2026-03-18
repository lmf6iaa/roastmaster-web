import { useState } from 'react'
import { Plus, Download, ChevronLeft, ChevronRight, Grid3X3, List, TrendingUp } from 'lucide-react'

const kpis = [
  { label: 'Total Active Stock', value: '12,450.2 kg', trend: '↑ 4.2%', trendUp: true },
  { label: 'Average Moisture', value: '10.8%', sub: 'Target: 10-12%' },
  { label: 'Low Stock Alerts', value: '3 Lots', alert: true },
]

const inventory = [
  { lot: 'BRZ-23-MOGI', origin: 'Fazenda Moinho', region: 'Mogiana, Brazil', process: 'Natural', moisture: '11.2%', aw: '0.58', density: '710 g/L', onHand: '2,450 kg', status: 'Active' },
  { lot: 'KEN-24-NYER', origin: 'Thunguri Factory', region: 'Nyeri, Kenya', process: 'Washed', moisture: '10.5%', aw: '0.61', density: '745 g/L', onHand: '180 kg', status: 'Low Stock' },
  { lot: 'GUA-23-HUE-02', origin: 'San Antonio Chaguite', region: 'Huehuetenango, Guatemala', process: 'Washed', moisture: '11.8%', aw: '0.59', density: '695 g/L', onHand: '4,200 kg', status: 'Active' },
  { lot: 'PAN-24-GES-01', origin: 'Finca Sophia Gesha', region: 'Volcan, Panama', process: 'Anaerobic', moisture: '10.1%', aw: '0.56', density: '702 g/L', onHand: '12 kg', status: 'Depleted' },
  { lot: 'ETH-23-GUJI-NAT', origin: 'Hambela Estate', region: 'Guji, Ethiopia', process: 'Natural', moisture: '11.0%', aw: '0.60', density: '730 g/L', onHand: '1,120 kg', status: 'Active' },
]

const incomingLots = [
  { id: 'ETH-2024-G1', name: 'Yirgacheffe Gedeb', eta: 'Oct 12', weight: '600kg' },
  { id: 'COL-2024-VILLA', name: 'Villa Betulia Caturra', eta: 'Nov 05', weight: '1,200kg' },
]

export default function GreenInventoryPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Green Coffee Inventory</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time stock management and usage analytics for your roasting operation.</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
            <Plus className="w-4 h-4" /> New Inventory Lot
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-5">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-sm text-slate-500 font-medium">{kpi.label}</p>
            <p className="text-2xl font-bold text-navy-900 mt-1">{kpi.value}</p>
            {kpi.trend && <span className={`text-sm font-semibold ${kpi.trendUp ? 'text-emerald-500' : 'text-red-500'}`}>{kpi.trend}</span>}
            {kpi.sub && <p className="text-xs text-slate-500 mt-1">{kpi.sub}</p>}
            {kpi.alert && <span className="text-amber-500">⚠</span>}
          </div>
        ))}
        {/* Usage forecast */}
        <div className="bg-navy-800 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-300">Usage Forecast</p>
            <TrendingUp className="w-4 h-4 text-blue-300" />
          </div>
          <p className="text-3xl font-bold mt-2">24 Days</p>
          <p className="text-xs text-slate-400 mt-1">Estimated runway based on last 30 days roast volume (450kg/week)</p>
          <div className="mt-3 flex gap-2 text-[10px] font-medium">
            <span className="text-slate-300">Stock Levels</span>
            <span className="text-red-400 ml-auto">Critical at 7 Days</span>
          </div>
          <div className="mt-1 h-1.5 bg-navy-700 rounded-full overflow-hidden flex">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }} />
            <div className="h-full bg-amber-500 rounded-full" style={{ width: '25%' }} />
            <div className="h-full bg-red-500 rounded-full" style={{ width: '15%' }} />
          </div>
        </div>
      </div>

      {/* Main content: Filters + Table */}
      <div className="grid grid-cols-5 gap-5">
        {/* Sidebar Filters */}
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-4">
              <span>☰</span> Filters
            </h3>
            <div className="space-y-4">
              <FilterGroup label="Region" options={['All Regions']} />
              <FilterGroup label="Variety" options={['All Varieties']} />
              <div>
                <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Process</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Washed', 'Natural', 'Honey', 'Anaerobic'].map((p) => (
                    <button key={p} className="px-2.5 py-1 border border-slate-200 rounded-lg text-xs text-slate-600 hover:bg-slate-50 transition-colors">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <FilterGroup label="Warehouse" options={['All Locations']} />
            </div>
            <button className="w-full mt-4 text-sm text-slate-500 hover:text-red-500 transition-colors">Clear All Filters</button>
          </div>

          {/* Incoming Lots */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-navy-900 flex items-center gap-2 mb-3">
              📦 Incoming Lots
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
            <button className="text-sm text-blue-600 font-medium mt-3 hover:text-blue-700">View All Contracts</button>
          </div>
        </div>

        {/* Table */}
        <div className="col-span-4 bg-white rounded-xl border border-slate-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-base font-semibold text-navy-900">Active Inventory</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">Showing <strong>12</strong> of 48 lots</span>
              <div className="flex border border-slate-200 rounded-lg overflow-hidden ml-2">
                <button className="p-2 bg-slate-100"><Grid3X3 className="w-4 h-4 text-slate-600" /></button>
                <button className="p-2 hover:bg-slate-50"><List className="w-4 h-4 text-slate-400" /></button>
              </div>
            </div>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Lot ID', 'Origin / Farm', 'Process', 'Moist %', 'AW', 'Density', 'On Hand', 'Status'].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.lot} className="border-b border-slate-50 hover:bg-slate-50/50 cursor-pointer transition-colors">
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
                      item.status === 'Low Stock' ? 'bg-red-50 text-red-600' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination */}
          <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100">
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-500">Previous</button>
            <div className="flex gap-1">
              {[1, 2, 3, '...', 8].map((p, i) => (
                <button key={i} className={`w-9 h-9 rounded-lg text-sm font-medium ${p === 1 ? 'bg-navy-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                  {p}
                </button>
              ))}
            </div>
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-600 font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterGroup({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</p>
      <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-white">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}
