import { Activity, Wifi, WifiOff, RefreshCw, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const sensorData = Array.from({ length: 30 }, (_, i) => ({
  time: `${i}s`,
  bt: 180 + Math.sin(i * 0.3) * 8 + Math.random() * 2,
  et: 210 + Math.cos(i * 0.2) * 6 + Math.random() * 3,
  airflow: 4.2 + Math.sin(i * 0.15) * 0.4 + Math.random() * 0.1,
}))

const sensors = [
  {
    name: 'Bean Temperature (BT)',
    port: 'Port 0 / Type K Thermocouple',
    status: 'connected',
    reading: '194.2°C',
    signal: 98,
    lastUpdate: '< 1s ago',
    sampleRate: '10 Hz',
    noise: '±0.3°C',
  },
  {
    name: 'Exhaust Temperature (ET)',
    port: 'Port 1 / Type J Thermocouple',
    status: 'connected',
    reading: '215.8°C',
    signal: 95,
    lastUpdate: '< 1s ago',
    sampleRate: '10 Hz',
    noise: '±0.5°C',
  },
  {
    name: 'Airflow Sensor',
    port: 'Port 4 / Differential Pressure',
    status: 'connected',
    reading: '4.52 m/s',
    signal: 91,
    lastUpdate: '< 1s ago',
    sampleRate: '5 Hz',
    noise: '±0.08 m/s',
  },
  {
    name: 'Drum Speed Encoder',
    port: 'Port 2 / Rotary Encoder',
    status: 'warning',
    reading: '52 RPM',
    signal: 72,
    lastUpdate: '3s ago',
    sampleRate: '2 Hz',
    noise: '±1.2 RPM',
  },
  {
    name: 'Gas Pressure Sensor',
    port: 'Port 3 / Analog 0-5V',
    status: 'disconnected',
    reading: '—',
    signal: 0,
    lastUpdate: 'N/A',
    sampleRate: '—',
    noise: '—',
  },
]

const connectionLog = [
  { time: '14:32:15', event: 'BT sensor reading normal', level: 'info' },
  { time: '14:32:10', event: 'Drum speed encoder signal weak - check wiring', level: 'warning' },
  { time: '14:31:58', event: 'Gas pressure sensor disconnected', level: 'error' },
  { time: '14:31:45', event: 'ET sensor calibration verified', level: 'info' },
  { time: '14:31:30', event: 'Phidget Hub v2.1 firmware up to date', level: 'info' },
  { time: '14:31:15', event: 'Airflow sensor reading normal', level: 'info' },
  { time: '14:30:52', event: 'USB connection established (COM3)', level: 'info' },
]

export default function SensorDiagnosticsPage() {
  return (
    <div className="space-y-6" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 mb-1">Settings &rsaquo; Diagnostics</p>
          <h1 className="text-2xl font-bold text-navy-900">Sensor Diagnostics</h1>
          <p className="text-sm text-slate-500 mt-1">Live sensor streams, signal quality, and connection health monitoring.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Phidget Hub Connected
          </span>
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <RefreshCw className="w-4 h-4" /> Re-scan Sensors
          </button>
        </div>
      </div>

      {/* Connection Summary */}
      <div className="grid grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-navy-900">3</p>
            <p className="text-xs text-slate-500">Sensors Online</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-navy-900">1</p>
            <p className="text-xs text-slate-500">Weak Signal</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
            <WifiOff className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-navy-900">1</p>
            <p className="text-xs text-slate-500">Disconnected</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <p className="text-lg font-bold text-navy-900">14 ms</p>
            <p className="text-xs text-slate-500">Avg Latency</p>
          </div>
        </div>
      </div>

      {/* Live Sensor Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-500" />
            <h2 className="text-base font-semibold text-navy-900">Live Sensor Stream</h2>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded">Streaming</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-blue-500 rounded" /> BT</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 bg-orange-500 rounded" /> ET</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={sensorData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} domain={['auto', 'auto']} />
            <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
            <Line type="monotone" dataKey="bt" stroke="#3b82f6" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="et" stroke="#f97316" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Sensor Cards */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-base font-semibold text-navy-900 mb-4">Sensor Details</h2>
        <div className="space-y-3">
          {sensors.map((s) => (
            <div key={s.name} className={`flex items-center justify-between p-4 border rounded-lg ${
              s.status === 'disconnected' ? 'border-red-200 bg-red-50/50' :
              s.status === 'warning' ? 'border-amber-200 bg-amber-50/30' :
              'border-slate-200'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  s.status === 'connected' ? 'bg-emerald-50' :
                  s.status === 'warning' ? 'bg-amber-50' : 'bg-red-50'
                }`}>
                  {s.status === 'connected' ? <Wifi className="w-5 h-5 text-emerald-500" /> :
                   s.status === 'warning' ? <AlertTriangle className="w-5 h-5 text-amber-500" /> :
                   <WifiOff className="w-5 h-5 text-red-500" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-800">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.port}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Reading</p>
                  <p className="text-lg font-bold font-mono text-navy-900">{s.reading}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Signal</p>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-slate-100 rounded-full">
                      <div
                        className={`h-full rounded-full ${s.signal > 80 ? 'bg-emerald-500' : s.signal > 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${s.signal}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-navy-800">{s.signal}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Sample Rate</p>
                  <p className="text-sm font-mono text-navy-800">{s.sampleRate}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Noise</p>
                  <p className="text-sm font-mono text-navy-800">{s.noise}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Last Update</p>
                  <p className="text-sm text-slate-600">{s.lastUpdate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Connection Log */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-navy-900">Connection Log</h2>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">Export Log</button>
        </div>
        <div className="space-y-1 font-mono text-xs">
          {connectionLog.map((log, i) => (
            <div key={i} className={`flex items-start gap-3 py-1.5 px-3 rounded ${
              log.level === 'error' ? 'bg-red-50 text-red-700' :
              log.level === 'warning' ? 'bg-amber-50 text-amber-700' :
              'text-slate-600'
            }`}>
              <span className="text-slate-400 shrink-0">[{log.time}]</span>
              <span className={`shrink-0 uppercase font-bold ${
                log.level === 'error' ? 'text-red-500' :
                log.level === 'warning' ? 'text-amber-500' :
                'text-slate-400'
              }`}>{log.level.padEnd(7)}</span>
              <span>{log.event}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer info */}
      <div className="flex items-center gap-8 text-xs text-slate-400 border-t border-slate-100 pt-4">
        <span>Hub: <strong className="text-slate-600">Phidgets V2.1</strong></span>
        <span>USB: <strong className="text-emerald-500">Active (COM3)</strong></span>
        <span>Firmware: <strong className="text-slate-600">v4.2.1-stable</strong></span>
        <span>Modbus: <strong className="text-slate-600">192.168.1.45:502</strong></span>
      </div>
    </div>
  )
}
