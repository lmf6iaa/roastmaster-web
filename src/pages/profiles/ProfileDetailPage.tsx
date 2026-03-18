import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, FileDown, GitCompare, Pencil } from 'lucide-react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
} from 'recharts'

const radarData = [
  { subject: 'Acidity', A: 9.2 },
  { subject: 'Body', A: 7.5 },
  { subject: 'Sweet', A: 8.8 },
  { subject: 'Bal.', A: 8.5 },
  { subject: 'Aroma', A: 9.0 },
]

const recentBatches = [
  { id: '#249', date: 'Today, 09:15 AM', weight: '12.0kg / 10.1kg', dev: '18.4%', devNormal: true, score: 89.2 },
  { id: '#248', date: 'Yesterday, 04:30 PM', weight: '12.0kg / 10.2kg', dev: '17.9%', devNormal: true, score: 88.5 },
  { id: '#247', date: 'Yesterday, 11:20 AM', weight: '12.0kg / 9.8kg', dev: '22.1%', devNormal: false, score: 84.0, quarantined: true },
  { id: '#246', date: 'Oct 22, 2023', weight: '12.0kg / 10.1kg', dev: '18.1%', devNormal: true, score: 88.8 },
]

export default function ProfileDetailPage() {
  const { id } = useParams()

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Back link & header */}
      <div>
        <Link to="/profiles" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 mb-3">
          <ArrowLeft className="w-4 h-4" /> Back to Profiles
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Ethiopia Yirgacheffe - Light Filter</h1>
            <p className="text-sm text-slate-500 mt-1">
              📅 Oct 24, 2023 &middot; 📍 Gedeo Zone, Ethiopia &middot;
              <span className="text-emerald-600 font-medium ml-1">Active Profile</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              <GitCompare className="w-4 h-4" /> Compare
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
              <FileDown className="w-4 h-4" /> Export PDF
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700">
              <Pencil className="w-4 h-4" /> Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Top cards */}
      <div className="grid grid-cols-3 gap-5">
        {/* Flavor Radar */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider">Flavor Profile (Radar)</h3>
            <span className="text-2xl font-bold text-navy-900">88.5</span>
          </div>
          <p className="text-xs text-emerald-500 font-medium mb-2">+2.4% vs target</p>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#64748b' }} />
                <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 10]} />
                <Radar name="Score" dataKey="A" stroke="#1e293b" fill="#1e293b" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2 text-xs text-slate-600">
            {radarData.map((d) => (
              <span key={d.subject}>{d.subject}: <strong>{d.A}</strong></span>
            ))}
          </div>
        </div>

        {/* Consistency Score */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">Consistency Score</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative w-20 h-20">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#1e293b" strokeWidth="3" strokeDasharray="92, 100" strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-navy-900">92%</span>
            </div>
            <div>
              <p className="text-base font-semibold text-navy-900">Excellent Performance</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Consistency has improved by 4% compared to the previous quarter.</p>
            </div>
          </div>

          {/* Roaster feedback */}
          <div className="bg-slate-50 rounded-lg p-4 mt-4">
            <h4 className="text-xs font-semibold text-navy-900 uppercase tracking-wider mb-2">Roaster's Performance Feedback</h4>
            <p className="text-xs text-slate-600 leading-relaxed italic">
              "The recent batch #249 showed exceptional clarity in the acidity profile. Recommendation: Maintain current gas pressure settings for the initial 3 minutes."
            </p>
            <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-wider">Analysis by <strong>AI Roast Assistant</strong></p>
          </div>
        </div>

        {/* Profile Milestones */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">Profile Milestones</h3>
          <div className="space-y-5">
            {[
              { label: 'First Crack Time', value: '08:42', delta: '(-03s)', deltaColor: 'text-emerald-500' },
              { label: 'Total Roast Time', value: '11:15', delta: '(Target)', deltaColor: 'text-slate-500' },
              { label: 'Drop Temperature', value: '204°C', delta: '(+0.5°)', deltaColor: 'text-emerald-500' },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between items-baseline">
                  <p className="text-sm text-slate-600">{m.label}</p>
                  <div className="text-right">
                    <span className="text-base font-bold text-navy-900">{m.value}</span>
                    <span className={`text-xs ml-1 ${m.deltaColor}`}>{m.delta}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '90%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Batches */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-navy-900 uppercase tracking-wider">Recent Batches</h2>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All 42 Batches</button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['Batch ID', 'Date', 'Weight (In/Out)', 'Development %', 'Cupping Score', 'Action'].map((h) => (
                <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentBatches.map((b) => (
              <tr key={b.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="py-3 text-sm font-medium text-blue-600">{b.id}</td>
                <td className="py-3 text-sm text-slate-600">{b.date}</td>
                <td className="py-3 text-sm text-slate-600">{b.weight}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${b.devNormal ? 'bg-navy-800' : 'bg-red-500'}`} style={{ width: `${(parseFloat(b.dev) / 25) * 100}%` }} />
                    </div>
                    <span className={`text-sm font-medium ${b.devNormal ? 'text-slate-600' : 'text-red-500'}`}>{b.dev}</span>
                  </div>
                </td>
                <td className="py-3">
                  <span className={`inline-flex px-2.5 py-1 rounded text-sm font-bold ${
                    b.score >= 88 ? 'bg-navy-800 text-white' : 'text-slate-500'
                  }`}>
                    {b.score}
                  </span>
                </td>
                <td className="py-3">
                  {b.quarantined ? (
                    <span className="text-xs font-semibold text-red-500 uppercase">Quarantined</span>
                  ) : (
                    <button className="p-1 text-slate-400 hover:text-slate-600">📊</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
