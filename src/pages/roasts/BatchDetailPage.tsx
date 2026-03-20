import { useState, useEffect, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Share2, FileDown, Edit3, Trash2, BarChart3, Printer, Clock, Thermometer, Loader2 } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { useToast } from '../../components/ui/Toast'
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal'

// ── Types ────────────────────────────────────────────────────────
interface ProbeReading {
  timestamp: number
  beanTemp: number
  environmentTemp: number
  exhaustTemp?: number
}

interface RoastEvent {
  id: string
  timestamp: number
  type: string
  category: string
  title: string
  description?: string
}

interface HankookRoast {
  id: string
  batchId: string
  date: string
  coffee: string
  origin: string
  processMethod: string
  profile: string
  machine: string
  roaster: string
  weightIn: number
  chargeTemp: number
  fcTemp?: number
  endTemp?: number
  totalTime: number
  totalTimeFormatted: string
  fcTime?: number
  fcTimeFormatted?: string
  developmentTime?: number
  developmentRatio?: number
  readings: ProbeReading[]
  events: RoastEvent[]
  notes: string
  score: number | null
  status: string
}

interface ChartPoint {
  time: string
  seconds: number
  beanTemp: number
  ror: number
  exhaust: number | null
  envTemp: number | null
}

// ── Helpers ──────────────────────────────────────────────────────
function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

function formatDateFull(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function buildChartData(readings: ProbeReading[]): ChartPoint[] {
  if (!readings || readings.length === 0) return []

  const points: ChartPoint[] = []

  for (let i = 0; i < readings.length; i++) {
    const r = readings[i]
    // Calculate RoR (rate of rise) in °C/min using a window of ~30s
    let ror = 0
    if (i > 0) {
      // Look back ~15 seconds for a smoother RoR
      const lookback = Math.max(0, i - 8)
      const prev = readings[lookback]
      const dt = (r.timestamp - prev.timestamp) / 60 // minutes
      if (dt > 0) {
        ror = (r.beanTemp - prev.beanTemp) / dt
      }
    }

    points.push({
      time: formatTime(r.timestamp),
      seconds: r.timestamp,
      beanTemp: Math.round(r.beanTemp * 10) / 10,
      ror: Math.round(ror * 10) / 10,
      exhaust: r.exhaustTemp ? Math.round(r.exhaustTemp * 10) / 10 : null,
      envTemp: r.environmentTemp ? Math.round(r.environmentTemp * 10) / 10 : null,
    })
  }

  return points
}

// Generate simulated chart data for mock batches (no readings)
function generateSimulatedCurve(): ChartPoint[] {
  const data: ChartPoint[] = []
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
      envTemp: null,
    })
  }
  return data
}

// ── Component ──────────────────────────────────────────────────────
export default function BatchDetailPage() {
  const { batchId } = useParams()
  const id = batchId || 'BT-8821'
  const navigate = useNavigate()
  const { toast } = useToast()

  const [roast, setRoast] = useState<HankookRoast | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeChart, setActiveChart] = useState<'temp' | 'ror'>('temp')
  const [showNotes, setShowNotes] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [newNote, setNewNote] = useState('')

  // Fetch roast data from API
  useEffect(() => {
    async function loadRoast() {
      try {
        const res = await fetch(`/api/roasts/${encodeURIComponent(id)}`)
        if (res.ok) {
          const data = await res.json()
          setRoast(data)
        }
      } catch {
        // Not a Hankook roast — will show mock data
      } finally {
        setLoading(false)
      }
    }
    loadRoast()
  }, [id])

  // Build chart data from readings or use simulated
  const chartData = useMemo(() => {
    if (roast && roast.readings && roast.readings.length > 0) {
      return buildChartData(roast.readings)
    }
    return generateSimulatedCurve()
  }, [roast])

  const hasRealData = roast && roast.readings && roast.readings.length > 0

  // Compute temp domain for Y axis
  const tempDomain = useMemo(() => {
    if (!hasRealData) return [80, 250]
    const temps = chartData.map(p => p.beanTemp)
    const min = Math.floor(Math.min(...temps) / 10) * 10 - 10
    const max = Math.ceil(Math.max(...temps) / 10) * 10 + 10
    return [Math.max(0, min), max]
  }, [chartData, hasRealData])

  // Compute RoR domain for Y axis
  const rorDomain = useMemo(() => {
    if (!hasRealData) return [-20, 20]
    const rors = chartData.map(p => p.ror)
    const min = Math.floor(Math.min(...rors) / 5) * 5 - 5
    const max = Math.ceil(Math.max(...rors) / 5) * 5 + 5
    return [min, max]
  }, [chartData, hasRealData])

  // Extract milestones from events
  const milestones = useMemo(() => {
    if (!roast?.events) return []
    const validTitles = ['Charge', 'Turning Point', 'First Crack', 'Second Crack', 'Drop']
    const seen = new Set<string>()
    return roast.events
      .filter(e => {
        const match = validTitles.some(t => e.title.includes(t))
        if (match && !seen.has(e.title)) {
          seen.add(e.title)
          return true
        }
        return false
      })
      .map(e => ({
        label: e.title,
        time: formatTime(e.timestamp),
        timestamp: e.timestamp,
        description: e.description || '',
        color: e.title.includes('Charge') ? 'border-blue-500'
          : e.title.includes('Turning') ? 'border-amber-500'
          : e.title.includes('First') ? 'border-orange-500'
          : e.title.includes('Second') ? 'border-purple-500'
          : 'border-red-500'
      }))
  }, [roast])

  // Find first crack time for reference line
  const fcTimeStr = useMemo(() => {
    if (roast?.fcTimeFormatted) return roast.fcTimeFormatted
    const fcEvent = roast?.events?.find(e => e.title.includes('First Crack'))
    if (fcEvent) return formatTime(fcEvent.timestamp)
    return null
  }, [roast])

  // Display data (use roast data or fallback to mock)
  const displayName = roast?.coffee || 'Ethiopia Yirgacheffe'
  const displayProfile = roast?.profile || 'Light Filter v2'
  const displayOrigin = roast?.origin || 'Unknown'
  const displayMachine = roast?.machine || 'Unknown'
  const displayRoaster = roast?.roaster || 'Unknown'
  const displayDate = roast ? formatDateFull(roast.date) : '2023-10-24'
  const displayTotalTime = roast?.totalTimeFormatted || '12:45'
  const displayDevRatio = roast?.developmentRatio ? `${roast.developmentRatio.toFixed(1)}%` : '15.2%'
  const displayChargeTemp = roast?.chargeTemp ? `${roast.chargeTemp.toFixed(0)}°C` : '200°C'
  const displayEndTemp = roast?.endTemp ? `${roast.endTemp.toFixed(0)}°C` : '204°C'
  const displayWeightIn = roast?.weightIn ? `${(roast.weightIn / 1000).toFixed(1)}kg` : '20.0kg'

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-slate-400 animate-spin" />
      </div>
    )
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
          <span>{displayDate}</span>
          <span>&rsaquo;</span>
          <span className="text-navy-800 font-medium">Batch #{id}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">
              Batch #{id}: {displayName}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {displayProfile} &middot; {displayOrigin} &middot; {displayMachine} &middot; Roasted by {displayRoaster}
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

      {/* ─── No readings banner ─── */}
      {roast && !hasRealData && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
          This roast was saved without temperature readings (older format). The chart below shows simulated data. Future roasts will include the full temperature curve.
        </div>
      )}

      {/* ─── Chart ─── */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-navy-900">Roast Profile Analysis</h2>
            {hasRealData && (
              <p className="text-xs text-slate-500 mt-0.5">{chartData.length} data points &middot; {displayTotalTime} total</p>
            )}
          </div>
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

        {/* Legend */}
        <div className="flex gap-4 text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-red-500 rounded" /> Bean Temp</span>
          {activeChart === 'temp' && (
            <>
              {chartData.some(p => p.envTemp !== null) && (
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-green-500 rounded" /> Environment</span>
              )}
              {chartData.some(p => p.exhaust !== null) && (
                <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-400 rounded" /> Exhaust</span>
              )}
            </>
          )}
          {activeChart === 'ror' && (
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-slate-800 rounded" /> RoR (°C/min)</span>
          )}
        </div>

        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                interval={hasRealData ? Math.max(1, Math.floor(chartData.length / 15)) : 'preserveStartEnd'}
              />
              <YAxis
                yAxisId="temp"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                domain={tempDomain}
                label={activeChart === 'temp' ? { value: '°C', position: 'insideTopLeft', offset: -5, style: { fontSize: 10, fill: '#94a3b8' } } : undefined}
              />
              {activeChart === 'ror' && (
                <YAxis
                  yAxisId="ror"
                  orientation="right"
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                  domain={rorDomain}
                  label={{ value: '°C/min', position: 'insideTopRight', offset: -5, style: { fontSize: 10, fill: '#94a3b8' } }}
                />
              )}
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
                formatter={(value: number, name: string) => {
                  if (name === 'ror') return [`${value.toFixed(1)} °C/min`, 'Rate of Rise']
                  return [`${value.toFixed(1)} °C`, name === 'beanTemp' ? 'Bean Temp' : name === 'envTemp' ? 'Environment' : 'Exhaust']
                }}
              />

              {/* First Crack reference line */}
              {fcTimeStr && (
                <ReferenceLine
                  yAxisId="temp"
                  x={fcTimeStr}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{ value: 'FC', position: 'top', fontSize: 10, fill: '#f59e0b' }}
                />
              )}

              {activeChart === 'temp' ? (
                <>
                  <Line yAxisId="temp" type="monotone" dataKey="beanTemp" stroke="#ef4444" strokeWidth={2} dot={false} name="beanTemp" />
                  {chartData.some(p => p.envTemp !== null) && (
                    <Line yAxisId="temp" type="monotone" dataKey="envTemp" stroke="#22c55e" strokeWidth={1.5} dot={false} name="envTemp" opacity={0.6} connectNulls />
                  )}
                  {chartData.some(p => p.exhaust !== null) && (
                    <Line yAxisId="temp" type="monotone" dataKey="exhaust" stroke="#60a5fa" strokeWidth={1.5} dot={false} name="exhaust" opacity={0.6} connectNulls />
                  )}
                </>
              ) : (
                <Line yAxisId="ror" type="monotone" dataKey="ror" stroke="#1e293b" strokeWidth={2} dot={false} name="ror" />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ─── Metrics row ─── */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { label: 'Total Time', value: displayTotalTime, sub: `${chartData.length} readings`, icon: Clock },
          { label: 'Development %', value: displayDevRatio, sub: roast?.developmentTime ? `Dev time: ${formatTime(roast.developmentTime)}` : 'Within range', color: 'text-blue-600' },
          { label: 'Charge Temp', value: displayChargeTemp, sub: `End: ${displayEndTemp}` },
          { label: 'Green Weight', value: displayWeightIn, sub: `Profile: ${displayProfile}` },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{m.label}</p>
            <p className={`text-2xl font-bold mt-1 ${m.color || 'text-navy-900'}`}>{m.value}</p>
            <p className="text-xs text-slate-500 mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* ─── Milestones ─── */}
      {milestones.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Milestones</h2>
          <div className={`grid grid-cols-${Math.min(milestones.length, 5)} gap-8`}>
            {milestones.map((m) => (
              <div key={m.label + m.timestamp} className={`border-l-2 ${m.color} pl-4`}>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{m.label}</p>
                <p className="text-2xl font-bold text-navy-900 mt-1">@ {m.time}</p>
                {m.description && <p className="text-xs text-slate-500 mt-0.5">{m.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── All Events Timeline ─── */}
      {roast?.events && roast.events.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy-900">Roast Events</h2>
            <button
              onClick={() => setShowNotes(!showNotes)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showNotes ? 'Hide' : 'Show'}
            </button>
          </div>
          {showNotes && (
            <div className="space-y-3" style={{ animation: 'fadeIn 0.2s ease-out' }}>
              {roast.events.map((event, i) => (
                <div key={event.id || i} className="flex gap-3 group">
                  <div className="w-14 text-xs font-mono text-slate-500 pt-1 shrink-0">{formatTime(event.timestamp)}</div>
                  <div className="flex-1 bg-slate-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-slate-700">{event.title}</p>
                    {event.description && <p className="text-xs text-slate-500 mt-0.5">{event.description}</p>}
                  </div>
                  <div className="flex items-center">
                    <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${
                      event.category === 'milestone' ? 'bg-blue-100 text-blue-700' :
                      event.category === 'adjustment' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {event.category}
                    </span>
                  </div>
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
      )}

      {/* ─── Compare link ─── */}
      <div className="flex justify-center pb-4">
        <Link
          to="/roasts"
          className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
        >
          <BarChart3 className="w-4 h-4" /> Back to Roast History
        </Link>
      </div>

      {/* ─── Delete Modal ─── */}
      <ConfirmDeleteModal
        open={deleteOpen}
        title="Delete Batch"
        message={`Are you sure you want to delete batch #${id} (${displayName})? This will permanently remove all roast data and notes.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  )
}
