import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Share2, FileDown, CheckCircle2, Edit3, Trash2, BarChart3, Printer, Clock, Thermometer } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

// ── Simulated roast curve ──────────────────────────────────────────
const generateCurveData = () => {
  const data = []
  for (let i = 0; i <= 150; i += 5) {
    const t = i / 10
    let beanTemp: number
    if (t < 2) {
      beanTemp = 200 - (105 * Math.exp(-t * 0.8))
    } else {
      beanTemp = 95 + t * 8.5 + Math.sin(t * 0.3) * 2
    }
    beanTemp = Math.min(beanTemp, 210)
    const ror = t < 2 ? -15 + t * 12 : 12 - (t - 2) * 0.6 + Math.sin(t) * 0.5
    const exhaust = beanTemp + 30 + Math.sin(t * 0.5) * 5
    data.push({
      time: `${Math.floor(i / 60)}:${String(i % 60).padStart(2, '0')}`,
      seconds: i,
      beanTemp: Math.round(beanTemp * 10) / 10,
      ror: Math.round(ror * 10) / 10,
      exhaust: Math.round(Math.min(exhaust, 250) * 10) / 10,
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
  { name: 'Drying', duration: '5:12', pct: 40.8, endTemp: '150°C', avgRor: '10.6°C/min', color: 'bg-amber-400' },
  { name: 'Maillard', duration: '4:03', pct: 31.8, endTemp: '188°C', avgRor: '9.4°C/min', color: 'bg-orange-500' },
  { name: 'Development', duration: '3:30', pct: 27.4, endTemp: '204°C', avgRor: '4.6°C/min', color: 'bg-red-500' },
]

const notes = [
  { time: '0:00', text: 'Charged at 200°C. Beans looked uniform, good moisture.', author: 'Alex M.' },
  { time: '5:12', text: 'Yellow point reached. Even color change across sample.', author: 'Alex M.' },
  { time: '9:15', text: 'First crack started — clean, rolling sound. Reduced gas to 40%.', author: 'Alex M.' },
  { time: '12:45', text: 'Dropped at 204°C. Great aroma, no scorching visible.', author: 'Alex M.' },
]

// ── Component ──────────────────────────────────────────────────────
export default function BatchDetailPage() {
  const { batchId } = useParams()
  const id = batchId || 'BT-8821'
  const navigate = useNavigate()
  const { toast } = useToast()

  const [activeChart, setActiveChart] = useState<'temp' | 'ror'>('temp')
  const [showNotes, setShowNotes] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<number | null>(null)
  const [newNote, setNewNote] = useState('')

  const totalScore = cuppingScores.reduce((sum, s) => sum + s.score, 0)

  function handleExport() {
    toast('Exporting batch report as PDF...', 'info')
  }

  function handleShare() {
    toast('Share link copied to clipboard', 'success')
  }

  function handlePrint() {
    toast('Preparing print layout...', 'info')
  }

  function handleDelete() {
    setDeleteOpen(false)
    toast(`Batch #${id} deleted`, 'success')
    setTimeout(() => navigate('/roasts'), 500)
  }

  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* ─── Breadcrumb & Header ─── */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <Link to="/roasts" className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Batches
          </Link>
          <span>&rsaquo;</span>
          <span>2023-10-24</span>
          <span>&rsaquo;</span>
          <span className="text-navy-800 font-medium">Batch #{id}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Batch #{id}: Ethiopia Yirgacheffe</h1>
            <p className="text-sm text-slate-500 mt-1">
              Light-Medium Roast &middot; Gedeo Zone &middot; Probat G60 &middot; Roasted by Alex Miller
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Printer className="w-4 h-4" />
            </button>
            <button onClick={handleShare} className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button onClick={handleExport} className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
              <FileDown className="w-4 h-4" /> Export PDF
            </button>
            <button onClick={() => setDeleteOpen(true)} className="inline-flex items-center gap-2 px-3 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Chart + Sidebar ─── */}
      <div className="grid grid-cols-3 gap-5">
        {/* Chart */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Roast Profile Analysis</h2>
            <div className="flex bg-slate-100 rounded-lg p-0.5">
              <button
                onClick={() => setActiveChart('temp')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeChart === 'temp' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Thermometer className="w-3 h-3 inline mr-1" />
                Temperature
              </button>
              <button
                onClick={() => setActiveChart('ror')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeChart === 'ror' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <BarChart3 className="w-3 h-3 inline mr-1" />
                Rate of Rise
              </button>
            </div>
          </div>
          <div className="flex gap-4 text-xs text-slate-500 mb-3">
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-red-500 rounded" /> Bean Temp</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-slate-800 rounded" style={{ borderStyle: 'dashed' }} /> RoR</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-400 rounded" /> Exhaust</span>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={curveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="temp" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[80, 250]} />
                <YAxis yAxisId="ror" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[-20, 20]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <ReferenceLine yAxisId="temp" x="1:35" stroke="#f59e0b" strokeDasharray="4 4" label={{ value: 'FC', position: 'top', fontSize: 10, fill: '#f59e0b' }} />
                {activeChart === 'temp' ? (
                  <>
                    <Line yAxisId="temp" type="monotone" dataKey="beanTemp" stroke="#ef4444" strokeWidth={2} dot={false} name="Bean Temp (°C)" />
                    <Line yAxisId="temp" type="monotone" dataKey="exhaust" stroke="#60a5fa" strokeWidth={1.5} dot={false} name="Exhaust (°C)" opacity={0.6} />
                  </>
                ) : (
                  <Line yAxisId="ror" type="monotone" dataKey="ror" stroke="#1e293b" strokeWidth={2} dot={false} name="Rate of Rise (°C/min)" />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Final Analysis */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-lg font-bold text-emerald-600">A+</span>
              </div>
              <div className="flex-1">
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
              <span className="text-sm font-bold text-red-500">Total: {totalScore.toFixed(1)}</span>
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
                      className="h-full bg-navy-800 rounded-full transition-all duration-500"
                      style={{ width: `${(item.score / 10) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => toast('Opening cupping form...', 'info')}
              className="w-full mt-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Scores
            </button>
          </div>
        </div>
      </div>

      {/* ─── Metrics row ─── */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { label: 'Total Time', value: '12:45', sub: 'Target: 12:30', icon: Clock },
          { label: 'Development %', value: '15.2%', sub: 'Within range', color: 'text-blue-600' },
          { label: 'Weight Loss', value: '14.1%', sub: '20.0kg → 17.18kg' },
          { label: 'Agtron (Grd/Whl)', value: '64 / 78', sub: 'Light-Medium' },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{m.label}</p>
            <p className={`text-2xl font-bold mt-1 ${m.color || 'text-navy-900'}`}>{m.value}</p>
            <p className="text-xs text-slate-500 mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* ─── Phase Breakdown with visual bar ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Phase Breakdown</h2>

        {/* Visual phase bar */}
        <div className="flex h-3 rounded-full overflow-hidden mb-5">
          {phases.map((p) => (
            <div key={p.name} className={`${p.color} relative group`} style={{ width: `${p.pct}%` }}>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {p.name}: {p.pct}%
              </div>
            </div>
          ))}
        </div>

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
              <tr key={p.name} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
                    <span className="text-sm font-semibold text-navy-800">{p.name}</span>
                  </div>
                </td>
                <td className="py-3 text-sm text-slate-600">{p.duration}</td>
                <td className="py-3 text-sm text-slate-600">{p.pct}%</td>
                <td className="py-3 text-sm text-slate-600">{p.endTemp}</td>
                <td className="py-3 text-sm text-slate-600">{p.avgRor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ─── Milestones ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Milestone Specifics</h2>
        <div className="grid grid-cols-4 gap-8">
          {[
            { label: 'Charge', temp: '200°C', time: '@ 0:00', color: 'border-blue-500' },
            { label: 'Drying End', temp: '150°C', time: '@ 5:12', color: 'border-amber-500' },
            { label: 'First Crack', temp: '188°C', time: '@ 9:15', color: 'border-orange-500' },
            { label: 'Drop', temp: '204°C', time: '@ 12:45', color: 'border-red-500' },
          ].map((m) => (
            <div key={m.label} className={`border-l-2 ${m.color} pl-4`}>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{m.label}</p>
              <p className="text-2xl font-bold text-navy-900 mt-1">{m.temp}</p>
              <p className="text-xs text-slate-500 mt-0.5">{m.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Roast Notes ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Roast Notes</h2>
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            {showNotes ? 'Hide' : 'Show'} Notes
          </button>
        </div>
        {showNotes && (
          <div className="space-y-3" style={{ animation: 'fadeIn 0.2s ease-out' }}>
            {notes.map((note, i) => (
              <div key={i} className="flex gap-3 group">
                <div className="w-14 text-xs font-mono text-slate-500 pt-1 shrink-0">{note.time}</div>
                <div className="flex-1 bg-slate-50 rounded-lg p-3">
                  {editingNote === i ? (
                    <div className="flex gap-2">
                      <input
                        autoFocus
                        defaultValue={note.text}
                        className="flex-1 px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        onKeyDown={(e) => { if (e.key === 'Enter') { setEditingNote(null); toast('Note updated', 'success') } }}
                      />
                      <button onClick={() => { setEditingNote(null); toast('Note updated', 'success') }} className="text-xs text-blue-600 font-medium">Save</button>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-slate-700">{note.text}</p>
                      <p className="text-xs text-slate-400 mt-1">{note.author}</p>
                    </>
                  )}
                </div>
                {editingNote !== i && (
                  <button
                    onClick={() => setEditingNote(i)}
                    className="p-1.5 text-slate-300 hover:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}

            {/* Add note */}
            <div className="flex gap-3 pt-2 border-t border-slate-100">
              <div className="w-14" />
              <input
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && newNote.trim()) { setNewNote(''); toast('Note added', 'success') } }}
                placeholder="Add a note..."
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
              />
              <button
                onClick={() => { if (newNote.trim()) { setNewNote(''); toast('Note added', 'success') } }}
                disabled={!newNote.trim()}
                className="px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors disabled:opacity-40"
              >
                Add
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Compare link ─── */}
      <div className="flex justify-center pb-4">
        <Link
          to="/roasts/compare"
          className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
        >
          <BarChart3 className="w-4 h-4" /> Compare with Other Batches
        </Link>
      </div>

      {/* ─── Delete Modal ─── */}
      <ConfirmDeleteModal
        open={deleteOpen}
        title="Delete Batch"
        message={`Are you sure you want to delete batch #${id} (Ethiopia Yirgacheffe)? This will permanently remove all roast data, cupping scores, and notes.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  )
}
