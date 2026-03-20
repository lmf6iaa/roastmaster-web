import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  TrendingUp,
  TrendingDown,
  Star,
  Warehouse,
  Calendar,
  BarChart3,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Wifi,
  WifiOff,
  ChevronRight,
  Clock,
  Coffee,
  Zap,
  Activity,
  UserPlus,
  Package,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Area,
} from 'recharts'
import { useRoasts } from '../../hooks/useRoasts'

// --- Mock Data ---

const weeklyData = [
  { day: 'MON', volume: 180, lastWeek: 160 },
  { day: 'TUE', volume: 220, lastWeek: 195 },
  { day: 'WED', volume: 195, lastWeek: 210 },
  { day: 'THU', volume: 240, lastWeek: 200 },
  { day: 'FRI', volume: 210, lastWeek: 230 },
  { day: 'SAT', volume: 160, lastWeek: 140 },
  { day: 'SUN', volume: 280, lastWeek: 250 },
]

const sparkData = {
  roasts: [40, 38, 45, 42, 50, 48, 55, 52, 60, 58, 62, 65],
  cupping: [85, 86, 85.5, 86.2, 86.8, 85.9, 86.5, 87, 86.3, 86.5, 86.8, 86.5],
  stock: [4800, 4700, 4650, 4500, 4400, 4350, 4300, 4250, 4280, 4250, 4220, 4250],
  today: [0, 0, 0, 12, 28, 45, 62, 78, 95, 110, 128, 142],
}

const schedule = [
  { time: '07:30', coffee: 'Ethiopia Yirgacheffe - G1', batch: '#2044', weight: '15kg', machine: 'Probat P25', profile: 'Light Filter v2', status: 'completed' as const },
  { time: '09:15', coffee: 'Colombia Huila - Pink Bourbon', batch: '#2045', weight: '12kg', machine: 'Loring S15', profile: 'Medium Espresso', status: 'in_progress' as const },
  { time: '11:00', coffee: 'Guatemala Antigua - Estate', batch: '#2046', weight: '20kg', machine: 'Probat P25', profile: 'Dark Roast B', status: 'upcoming' as const },
  { time: '13:30', coffee: 'Kenya Nyeri AA', batch: '#2047', weight: '15kg', machine: 'Giesen W15A', profile: 'Light Filter v2', status: 'upcoming' as const },
  { time: '15:00', coffee: 'Brazil Cerrado Mineiro', batch: '#2048', weight: '18kg', machine: 'Loring S15', profile: 'Medium Espresso', status: 'upcoming' as const },
]

const topRoasts = [
  { rank: 1, name: 'Ethiopia Gesha Village', process: 'Anaerobic Process', lot: 'Lot #42', score: 91.5 },
  { rank: 2, name: 'Panama Boquete - Geisha', process: 'Washed', lot: 'Lot #09', score: 89.2 },
  { rank: 3, name: 'Costa Rica Tarrazu', process: 'Honey Process', lot: 'Lot #11', score: 88.7 },
  { rank: 4, name: 'Colombia Pink Bourbon', process: 'Natural', lot: 'Lot #33', score: 87.9 },
]

const alerts = [
  { type: 'critical' as const, coffee: 'Kenya AA - Nyeri', message: 'Critical: 15kg remaining', icon: AlertCircle },
  { type: 'warning' as const, coffee: 'Brazil Santos - Natural', message: 'Low: 120kg remaining', icon: AlertTriangle },
  { type: 'success' as const, coffee: 'Sumatra Mandheling', message: 'Restocked: 450kg', icon: CheckCircle2 },
  { type: 'warning' as const, coffee: 'Panama Geisha Lot #7', message: 'Low: 8kg remaining', icon: AlertTriangle },
]

const activityFeed = [
  { icon: CheckCircle2, color: 'text-emerald-500 bg-emerald-50', text: 'Marcus completed Batch #2044 — Ethiopia Yirgacheffe scored 87.5', time: '2 min ago' },
  { icon: AlertCircle, color: 'text-red-500 bg-red-50', text: 'Low stock alert: Kenya AA Nyeri — only 15kg remaining', time: '18 min ago' },
  { icon: Wifi, color: 'text-blue-500 bg-blue-50', text: 'Loring S15 came online — ready for Batch #2045', time: '25 min ago' },
  { icon: Coffee, color: 'text-amber-500 bg-amber-50', text: 'Sarah started roasting Colombia Huila on Loring S15', time: '32 min ago' },
  { icon: UserPlus, color: 'text-violet-500 bg-violet-50', text: 'Lian Wei accepted the team invite — role: Production', time: '1 hour ago' },
  { icon: Package, color: 'text-blue-500 bg-blue-50', text: 'New shipment received: ETH-2024-042 — 150kg Ethiopia Yirgacheffe', time: '2 hours ago' },
]

function formatWeight(grams: number | null): string {
  if (!grams) return '--'
  return grams >= 1000 ? `${(grams / 1000).toFixed(1)}kg` : `${grams}g`
}

function formatSeconds(sec: number | null | undefined): string {
  if (!sec) return '--:--'
  const m = Math.floor(sec / 60)
  const s = Math.round(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

// --- Helpers ---

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function getToday() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

const completedCount = schedule.filter(s => s.status === 'completed').length

// --- Sparkline Component ---
function Sparkline({ data, color, height = 32 }: { data: number[]; color: string; height?: number }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 80
  const points = data.map((v, i) =>
    `${(i / (data.length - 1)) * w},${height - ((v - min) / range) * (height - 4) - 2}`
  ).join(' ')

  return (
    <svg width={w} height={height} className="opacity-60">
      <polyline fill="none" stroke={color} strokeWidth="1.5" points={points} />
    </svg>
  )
}

// --- Main Dashboard ---

export default function DashboardPage() {
  const navigate = useNavigate()
  const { roasts, loading: roastsLoading } = useRoasts()

  const recentBatches = useMemo(() => {
    return roasts.slice(0, 8).map(r => ({
      id: `#${r.batch_id}`,
      coffee: r.coffee,
      machine: r.machine || 'Hanko',
      weight: formatWeight(r.weight_in),
      time: r.total_time_formatted || formatSeconds(r.total_time),
      score: r.score,
      status: r.sync_status === 'synced' ? 'Completed' : r.sync_status === 'error' ? 'Error' : 'Draft',
      routeId: r.batch_id,
    }))
  }, [roasts])

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Welcome header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">{getGreeting()}, Alex</h1>
          <p className="text-sm text-slate-500 mt-1">{getToday()}</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-500" />
            <strong className="text-navy-800">{schedule.length}</strong> roasts scheduled
          </span>
          <span className="flex items-center gap-1.5">
            <Wifi className="w-4 h-4 text-emerald-500" />
            <strong className="text-navy-800">2</strong> machines online
          </span>
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <strong className="text-navy-800">{alerts.filter(a => a.type === 'critical').length}</strong> critical alert
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5">
        <KpiCard
          label="Total Roasts"
          value={roasts.length.toLocaleString()}
          trend=""
          trendUp={true}
          sub="in cloud"
          icon={<BarChart3 className="w-5 h-5 text-blue-500" />}
          sparkData={sparkData.roasts}
          sparkColor="#3b82f6"
        />
        <KpiCard
          label="Avg Cupping Score"
          value={roasts.filter(r => r.score).length > 0
            ? (roasts.filter(r => r.score).reduce((s, r) => s + (r.score || 0), 0) / roasts.filter(r => r.score).length).toFixed(1)
            : '--'}
          trend=""
          trendUp={true}
          sub="scored roasts"
          icon={<Star className="w-5 h-5 text-amber-500" />}
          sparkData={sparkData.cupping}
          sparkColor="#f59e0b"
        />
        <KpiCard
          label="Green Stock (kg)"
          value="--"
          trend=""
          trendUp={false}
          sub="sync pending"
          icon={<Warehouse className="w-5 h-5 text-emerald-500" />}
          sparkData={sparkData.stock}
          sparkColor="#10b981"
        />
        <KpiCard
          label="Roasted Today"
          value={roasts.filter(r => new Date(r.date).toDateString() === new Date().toDateString()).length.toString()}
          trend=""
          trendUp={true}
          sub="batches today"
          icon={<Zap className="w-5 h-5 text-orange-500" />}
          sparkData={sparkData.today}
          sparkColor="#f97316"
        />
      </div>

      {/* Schedule + Machines */}
      <div className="grid grid-cols-5 gap-5">
        {/* Today's Schedule */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-navy-900">Today's Schedule</h2>
              <p className="text-xs text-slate-500 mt-0.5">{completedCount} of {schedule.length} completed</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 bg-slate-100 rounded-full">
                <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${(completedCount / schedule.length) * 100}%` }} />
              </div>
              <span className="text-xs font-semibold text-slate-500">{Math.round((completedCount / schedule.length) * 100)}%</span>
            </div>
          </div>
          <div className="space-y-2">
            {schedule.map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                  item.status === 'completed' ? 'bg-slate-50/70' :
                  item.status === 'in_progress' ? 'bg-blue-50/50 border border-blue-100' :
                  'hover:bg-slate-50'
                }`}
              >
                {/* Status indicator */}
                <div className="w-8 text-center shrink-0">
                  {item.status === 'completed' && <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />}
                  {item.status === 'in_progress' && <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto animate-pulse" />}
                  {item.status === 'upcoming' && <div className="w-3 h-3 border-2 border-slate-300 rounded-full mx-auto" />}
                </div>

                {/* Time */}
                <span className={`text-sm font-mono w-12 shrink-0 ${item.status === 'completed' ? 'text-slate-400' : 'text-navy-800 font-semibold'}`}>
                  {item.time}
                </span>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${item.status === 'completed' ? 'text-slate-400 line-through' : 'text-navy-800'}`}>
                    {item.coffee}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.machine} · {item.profile} · {item.weight}
                  </p>
                </div>

                {/* Action */}
                <div className="shrink-0">
                  {item.status === 'completed' && (
                    <span className="text-xs font-semibold text-emerald-600">Done</span>
                  )}
                  {item.status === 'in_progress' && (
                    <span className="px-3 py-1.5 bg-blue-500 text-white text-xs font-semibold rounded-md flex items-center gap-1">
                      <Activity className="w-3 h-3" /> Roasting
                    </span>
                  )}
                  {item.status === 'upcoming' && (
                    <button className="px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-semibold rounded-md hover:bg-blue-100 transition-colors">
                      START
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Machine Status */}
        <div className="col-span-2 space-y-5">
          {/* Probat P25 — Connected */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-sm font-bold text-navy-900">Probat P25</span>
              </div>
              <span className="text-xs font-semibold text-emerald-600 uppercase">Connected</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Air Temp</p>
                <p className="text-xl font-bold text-navy-900">204.5<span className="text-sm font-normal text-slate-400">°C</span></p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Bean Temp</p>
                <p className="text-xl font-bold text-navy-900">188.2<span className="text-sm font-normal text-slate-400">°C</span></p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Last roast: 23 min ago
            </p>
          </div>

          {/* Loring S15 — Standby */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-sm font-bold text-navy-900">Loring S15</span>
              </div>
              <span className="text-xs font-semibold text-amber-500 uppercase">Warming Up</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Air Temp</p>
                <p className="text-xl font-bold text-slate-500">142.3<span className="text-sm font-normal">°C</span></p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Bean Temp</p>
                <p className="text-xl font-bold text-slate-500">98.6<span className="text-sm font-normal">°C</span></p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Target: 210°C in ~8 min
            </p>
          </div>

          {/* Giesen W15A — Offline */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 opacity-60">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="text-sm font-bold text-navy-900">Giesen W15A</span>
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1">
                <WifiOff className="w-3 h-3" /> Offline
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Last seen: 2 days ago
            </p>
          </div>
        </div>
      </div>

      {/* Activity Feed + Inventory Alerts */}
      <div className="grid grid-cols-5 gap-5">
        {/* Live Activity Feed */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500" />
              <h2 className="text-base font-semibold text-navy-900">Live Activity</h2>
            </div>
            <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Live
            </span>
          </div>
          <div className="space-y-1">
            {activityFeed.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-2.5 px-2 rounded-lg hover:bg-slate-50 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.color.split(' ')[1]}`}>
                  <item.icon className={`w-4 h-4 ${item.color.split(' ')[0]}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-navy-800">{item.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Inventory Alerts</h2>
            <button
              onClick={() => navigate('/inventory')}
              className="text-xs text-blue-600 font-medium hover:text-blue-700 flex items-center gap-0.5"
            >
              View Inventory <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-lg border ${
                  alert.type === 'critical' ? 'border-red-200 bg-red-50/50' :
                  alert.type === 'warning' ? 'border-amber-200 bg-amber-50/30' :
                  'border-emerald-200 bg-emerald-50/30'
                }`}
              >
                <alert.icon
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    alert.type === 'critical' ? 'text-red-500' :
                    alert.type === 'warning' ? 'text-amber-500' : 'text-emerald-500'
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-navy-800">{alert.coffee}</p>
                  <p className={`text-xs font-medium ${
                    alert.type === 'critical' ? 'text-red-500' :
                    alert.type === 'warning' ? 'text-amber-500' : 'text-emerald-500'
                  }`}>
                    {alert.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Volume + Top Rated */}
      <div className="grid grid-cols-5 gap-5">
        {/* Weekly Volume Chart */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Weekly Volume (kg)</h2>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-blue-500 rounded" /> This Week</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-slate-200 rounded" /> Last Week</span>
            </div>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={weeklyData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', fontSize: 12 }}
                  labelStyle={{ fontWeight: 600, color: '#1e293b' }}
                />
                <Bar dataKey="lastWeek" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Last Week" />
                <Bar dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} name="This Week" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Rated Roasts */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-semibold text-navy-900 mb-4">Top Rated Roasts</h2>
          <div className="space-y-4">
            {topRoasts.map((roast) => (
              <div key={roast.rank} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white ${
                  roast.rank === 1 ? 'bg-amber-500' : roast.rank === 2 ? 'bg-slate-400' : roast.rank === 3 ? 'bg-orange-400' : 'bg-slate-300'
                }`}>
                  {roast.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy-800 truncate">{roast.name}</p>
                  <p className="text-xs text-slate-500">{roast.process} · {roast.lot}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                    <div
                      className={`h-full rounded-full ${roast.score >= 90 ? 'bg-emerald-500' : roast.score >= 87 ? 'bg-blue-500' : 'bg-amber-500'}`}
                      style={{ width: `${roast.score}%` }}
                    />
                  </div>
                  <span className="text-base font-bold text-navy-900 w-10 text-right">{roast.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Batches */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Recent Batches</h2>
          <button
            onClick={() => navigate('/roasts')}
            className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1"
          >
            View All Batches <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Batch ID', 'Coffee Name', 'Machine', 'Charge Wt', 'Roast Time', 'Score', 'Status'].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentBatches.map((batch) => (
              <tr
                key={batch.id}
                onClick={() => navigate(`/roasts/${batch.routeId}`)}
                className="border-b border-slate-50 hover:bg-blue-50/30 cursor-pointer transition-colors"
              >
                <td className="py-3 text-sm font-medium text-blue-600">{batch.id}</td>
                <td className="py-3 text-sm text-navy-800">{batch.coffee}</td>
                <td className="py-3 text-sm text-slate-600">{batch.machine}</td>
                <td className="py-3 text-sm text-slate-600">{batch.weight}</td>
                <td className="py-3 text-sm text-slate-600">{batch.time}</td>
                <td className="py-3">
                  {batch.score ? (
                    <span className={`text-sm font-bold ${batch.score >= 88 ? 'text-emerald-600' : batch.score >= 85 ? 'text-blue-600' : 'text-slate-600'}`}>
                      {batch.score}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">—</span>
                  )}
                </td>
                <td className="py-3">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                    batch.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                    batch.status === 'Synced' ? 'bg-blue-50 text-blue-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>
                    {batch.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// --- KPI Card Component ---

function KpiCard({ label, value, trend, trendUp, sub, icon, sparkData, sparkColor }: {
  label: string
  value: string
  trend: string
  trendUp: boolean
  sub: string
  icon: React.ReactNode
  sparkData: number[]
  sparkColor: string
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-slate-300 transition-all duration-200 group">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        {icon}
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-navy-900 tracking-tight">{value}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
              {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {trend}
            </span>
            <span className="text-xs text-slate-400">{sub}</span>
          </div>
        </div>
        <Sparkline data={sparkData} color={sparkColor} />
      </div>
    </div>
  )
}
