import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Share2, FileDown, CheckCircle2 } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'

// Generate a simulated roast curve
const generateCurveData = () => {
  const data = []
  for (let i = 0; i <= 150; i += 5) {
    const t = i / 10
    let beanTemp, ror
    if (t < 2) {
      beanTemp = 200 - (200 - 95) * Math.exp(-t * 0.8) + 95
      beanTemp = 200 - (105 * Math.exp(-t * 0.8))
    } else {
      beanTemp = 95 + (t - 0) * 8.5 + Math.sin(t * 0.3) * 2
    }
    beanTemp = Math.min(beanTemp, 210)
    ror = t < 2 ? -15 + t * 12 : 12 - (t - 2) * 0.6 + Math.sin(t) * 0.5
    data.push({
      time: `${Math.floor(i / 60)}:${String(i % 60).padStart(2, '0')}`,
      beanTemp: Math.round(beanTemp * 10) / 10,
      ror: Math.round(ror * 10) / 10,
    })
  }
  return data
}

const curveData = generateCurveData()

const cuppingScores = [
  { label: 'Fragrance/Aroma', score: 8.75 },
  { label: 'Flavor', score: 9.00 },
  { label: 'Acidity', score: 8.50 },
  { label: 'Body', score: 8.25 },
  { label: 'Aftertaste', score: 8.50 },
]

const phases = [
  { name: 'Drying', duration: '5:12', pct: '40.8%', endTemp: '150°C', avgRor: '10.6°C/min' },
  { name: 'Maillard', duration: '4:03', pct: '31.8%', endTemp: '188°C', avgRor: '9.4°C/min' },
  { name: 'Development', duration: '3:30', pct: '27.4%', endTemp: '204°C', avgRor: '4.6°C/min' },
]

export default function BatchDetailPage() {
  const { id } = useParams()

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Breadcrumb & header */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <Link to="/roasts" className="hover:text-blue-600 transition-colors">Batches</Link>
          <span>&rsaquo;</span>
          <span>2023-10-24</span>
          <span>&rsaquo;</span>
          <span className="text-navy-800 font-medium">Batch #{id || '402'}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Batch #{id || '402'}: Ethiopia Yirgacheffe</h1>
            <p className="text-sm text-slate-500 mt-1">Light-Medium Roast &middot; Gedeo Zone &middot; Probat G60 &middot; Roasted by Alex Miller</p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Share2 className="w-4 h-4" /> Share Report
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
              <FileDown className="w-4 h-4" /> Export PDF
            </button>
          </div>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-3 gap-5">
        {/* Chart - takes 2 columns */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-base font-semibold text-navy-900 mb-4">Roast Profile Analysis</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={curveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="temp" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[80, 220]} />
                <YAxis yAxisId="ror" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[-20, 20]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Line yAxisId="temp" type="monotone" dataKey="beanTemp" stroke="#ef4444" strokeWidth={2} dot={false} name="Bean Temp (°C)" />
                <Line yAxisId="ror" type="monotone" dataKey="ror" stroke="#1e293b" strokeWidth={1.5} strokeDasharray="4 2" dot={false} name="Rate of Rise" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Final Analysis */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-lg font-bold text-emerald-600">A+</span>
              </div>
              <div>
                <h3 className="font-semibold text-navy-900">Exceptional Batch</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Roast followed profile curve with 98% accuracy. Excellent RoR management through First Crack.
                </p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            </div>
          </div>

          {/* Cupping Scorecard */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-navy-900">Cupping Scorecard</h3>
              <span className="text-sm font-bold text-red-500">Total: 88.5</span>
            </div>
            <div className="space-y-3">
              {cuppingScores.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="font-semibold text-navy-800">{item.score.toFixed(2)}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-navy-800 rounded-full"
                      style={{ width: `${(item.score / 10) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { label: 'Total Time', value: '12:45', sub: 'Target: 12:30' },
          { label: 'Development %', value: '15.2%', sub: 'Within range', color: 'text-blue-600' },
          { label: 'Weight Loss', value: '14.1%', sub: '20.0kg → 17.18kg' },
          { label: 'Agtron (Grd/Whl)', value: '64 / 78', sub: 'Light-Medium' },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{m.label}</p>
            <p className={`text-2xl font-bold mt-1 ${m.color || 'text-navy-900'}`}>{m.value}</p>
            <p className="text-xs text-slate-500 mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* Milestones */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Milestone Specifics</h2>
        <div className="grid grid-cols-4 gap-8">
          {[
            { label: 'Charge', temp: '200°C', time: '@ 0:00' },
            { label: 'Drying End', temp: '150°C', time: '@ 5:12' },
            { label: 'First Crack', temp: '188°C', time: '@ 9:15' },
            { label: 'Drop', temp: '204°C', time: '@ 12:45' },
          ].map((m) => (
            <div key={m.label}>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{m.label}</p>
              <p className="text-2xl font-bold text-navy-900 mt-1">{m.temp}</p>
              <p className="text-xs text-slate-500 mt-0.5">{m.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Phase Breakdown */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Phase Breakdown</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Phase', 'Duration', 'Percentage', 'End Temp', 'Avg RoR'].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {phases.map((p) => (
              <tr key={p.name} className="border-b border-slate-50">
                <td className="py-3 text-sm font-semibold text-navy-800">{p.name}</td>
                <td className="py-3 text-sm text-slate-600">{p.duration}</td>
                <td className="py-3 text-sm text-slate-600">{p.pct}</td>
                <td className="py-3 text-sm text-slate-600">{p.endTemp}</td>
                <td className="py-3 text-sm text-slate-600">{p.avgRor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
