import {
  TrendingUp,
  TrendingDown,
  Star,
  Warehouse,
  Calendar,
  BarChart3,
  GripVertical,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Wifi,
  WifiOff,
  ChevronRight,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const weeklyData = [
  { day: 'MON', volume: 180 },
  { day: 'TUE', volume: 220 },
  { day: 'WED', volume: 195 },
  { day: 'THU', volume: 240 },
  { day: 'FRI', volume: 210 },
  { day: 'SAT', volume: 160 },
  { day: 'SUN', volume: 280 },
]

const schedule = [
  { coffee: 'Ethiopia Yirgacheffe - G1', batch: '#2044', weight: '15kg', roast: 'Light Roast' },
  { coffee: 'Colombia Huila - Decaf', batch: '#2045', weight: '12kg', roast: 'Medium Roast' },
  { coffee: 'Guatemala Antigua - Estate', batch: '#2046', weight: '20kg', roast: 'Espresso Roast' },
]

const topRoasts = [
  { rank: 1, name: 'Ethiopia Gesha Village', process: 'Anaerobic Process', lot: 'Lot #42', score: 91.5 },
  { rank: 2, name: 'Panama Boquete - Geisha', process: 'Washed', lot: 'Lot #09', score: 89.2 },
  { rank: 3, name: 'Costa Rica Tarrazu', process: 'Honey Process', lot: 'Lot #11', score: 88.7 },
]

const alerts = [
  { type: 'critical', coffee: 'Kenya AA - Nyeri', message: 'Critical: 15kg remaining', icon: AlertCircle },
  { type: 'warning', coffee: 'Brazil Santos - Natural', message: 'Low: 120kg remaining', icon: AlertTriangle },
  { type: 'success', coffee: 'Sumatra Mandheling', message: 'Restocked: 450kg', icon: CheckCircle2 },
]

const recentBatches = [
  { id: '#2044', coffee: 'Ethiopia Yirgacheffe', machine: 'Probat P25', weight: '15.0kg', time: '11:15', status: 'Completed' },
  { id: '#2043', coffee: 'Colombia Huila', machine: 'Loring S15', weight: '12.0kg', time: '10:48', status: 'Completed' },
  { id: '#2042', coffee: 'Brazil Santos', machine: 'Probat P25', weight: '20.0kg', time: '14:30', status: 'Synced' },
  { id: '#2041', coffee: 'Guatemala Antigua', machine: 'Giesen W15A', weight: '15.0kg', time: '11:00', status: 'Draft' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Welcome back, Head Roaster</h1>
        <p className="text-sm text-slate-500 mt-1">Monday, Oct 23, 2023</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5">
        <KpiCard
          label="Total Roasts"
          value="1,284"
          trend="+12%"
          trendUp={true}
          icon={<BarChart3 className="w-5 h-5 text-slate-400" />}
        />
        <KpiCard
          label="Avg Cupping Score"
          value="86.5"
          trend="+0.4%"
          trendUp={true}
          icon={<Star className="w-5 h-5 text-slate-400" />}
        />
        <KpiCard
          label="Green Stock (kg)"
          value="4,250"
          trend="-5%"
          trendUp={false}
          icon={<Warehouse className="w-5 h-5 text-slate-400" />}
        />
        <KpiCard
          label="Roasted Today"
          value="142"
          trend="+18%"
          trendUp={true}
          icon={<Calendar className="w-5 h-5 text-slate-400" />}
        />
      </div>

      {/* Middle row: Schedule, Machines, Alerts */}
      <div className="grid grid-cols-3 gap-5">
        {/* Today's Schedule */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-semibold text-navy-900 mb-4">Today's Schedule</h2>
          <div className="space-y-3">
            {schedule.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                <GripVertical className="w-4 h-4 text-slate-300 cursor-grab" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-800 truncate">{item.coffee}</p>
                  <p className="text-xs text-slate-500">Batch {item.batch} &middot; {item.weight} &middot; {item.roast}</p>
                </div>
                <button className="px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-semibold rounded-md hover:bg-blue-100 transition-colors">
                  START
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Machine Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="space-y-4">
            {/* Probat P25 */}
            <div className="p-4 rounded-lg border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-sm font-bold text-navy-900">Probat P25</span>
                </div>
                <span className="text-xs font-semibold text-red-500 uppercase">Connected</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Air Temp</p>
                  <p className="text-xl font-bold text-navy-900">204.5<span className="text-sm font-normal text-slate-500">&deg;C</span></p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Bean Temp</p>
                  <p className="text-xl font-bold text-navy-900">188.2<span className="text-sm font-normal text-slate-500">&deg;C</span></p>
                </div>
              </div>
            </div>
            {/* Loring S15 */}
            <div className="p-4 rounded-lg border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                  <span className="text-sm font-bold text-navy-900">Loring S15</span>
                </div>
                <span className="text-xs font-semibold text-slate-400 uppercase">Standby</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Air Temp</p>
                  <p className="text-xl font-bold text-slate-400">22.1<span className="text-sm font-normal">&deg;C</span></p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Bean Temp</p>
                  <p className="text-xl font-bold text-slate-400">21.8<span className="text-sm font-normal">&deg;C</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-semibold text-navy-900 mb-4">Inventory Alerts</h2>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div key={i} className="flex items-start gap-3">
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

      {/* Bottom row: Weekly Volume + Top Rated */}
      <div className="grid grid-cols-5 gap-5">
        {/* Weekly Volume Chart */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Weekly Volume (kg)</h2>
            <select className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 600, color: '#1e293b' }}
                />
                <Bar dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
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
                  roast.rank === 1 ? 'bg-blue-600' : 'bg-slate-300'
                }`}>
                  {roast.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy-800 truncate">{roast.name}</p>
                  <p className="text-xs text-slate-500">{roast.process} &middot; {roast.lot}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-navy-900">{roast.score}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider">Score</p>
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
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
            View All Batches <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">Batch ID</th>
              <th className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">Coffee Name</th>
              <th className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">Machine</th>
              <th className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">Charge Wt</th>
              <th className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">Roast Time</th>
              <th className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentBatches.map((batch) => (
              <tr key={batch.id} className="border-b border-slate-50 hover:bg-slate-50/50 cursor-pointer transition-colors">
                <td className="py-3 text-sm font-medium text-blue-600">{batch.id}</td>
                <td className="py-3 text-sm text-navy-800">{batch.coffee}</td>
                <td className="py-3 text-sm text-slate-600">{batch.machine}</td>
                <td className="py-3 text-sm text-slate-600">{batch.weight}</td>
                <td className="py-3 text-sm text-slate-600">{batch.time}</td>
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

function KpiCard({ label, value, trend, trendUp, icon }: {
  label: string
  value: string
  trend: string
  trendUp: boolean
  icon: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        {icon}
      </div>
      <div className="flex items-end gap-2">
        <p className="text-3xl font-bold text-navy-900 tracking-tight">{value}</p>
        <span className={`inline-flex items-center gap-0.5 text-sm font-semibold mb-1 ${trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
          {trendUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {trend}
        </span>
      </div>
    </div>
  )
}
