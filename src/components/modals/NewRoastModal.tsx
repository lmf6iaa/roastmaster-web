import { useState } from 'react'
import { X, Flame, CheckCircle2 } from 'lucide-react'

interface NewRoastModalProps {
  open: boolean
  onClose: () => void
}

const coffees = [
  'Ethiopia Yirgacheffe - G1',
  'Colombia Huila - Pink Bourbon',
  'Guatemala Antigua - Estate',
  'Kenya Nyeri AA',
  'Brazil Cerrado Mineiro',
  'Panama Geisha - Boquete',
  'Costa Rica Tarrazu',
]

const machines = ['Probat P25', 'Loring S15', 'Giesen W15A']

const profiles = ['Light Filter v2', 'Medium Espresso', 'Dark Roast B', 'Espresso Classic', 'Nordic Light']

export default function NewRoastModal({ open, onClose }: NewRoastModalProps) {
  const [coffee, setCoffee] = useState('')
  const [machine, setMachine] = useState('')
  const [profile, setProfile] = useState('')
  const [weight, setWeight] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!open) return null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setCoffee('')
      setMachine('')
      setProfile('')
      setWeight('')
      onClose()
    }, 1800)
  }

  function handleClose() {
    setSubmitted(false)
    setCoffee('')
    setMachine('')
    setProfile('')
    setWeight('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ animation: 'fadeIn 0.15s ease-out' }}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] overflow-hidden" style={{ animation: 'slideUp 0.2s ease-out' }}>
        {submitted ? (
          <div className="p-10 text-center" style={{ animation: 'fadeIn 0.3s ease-out' }}>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-navy-900">Roast Queued</h2>
            <p className="text-sm text-slate-500 mt-2">
              {coffee} on {machine} has been added to the schedule.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-navy-800 rounded-lg flex items-center justify-center">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy-900">New Roast Batch</h2>
                  <p className="text-xs text-slate-500">Configure and queue a new roast</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Coffee</label>
                <select
                  required
                  value={coffee}
                  onChange={(e) => setCoffee(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                >
                  <option value="">Select coffee...</option>
                  {coffees.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Machine</label>
                  <select
                    required
                    value={machine}
                    onChange={(e) => setMachine(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  >
                    <option value="">Select machine...</option>
                    {machines.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Roast Profile</label>
                  <select
                    required
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  >
                    <option value="">Select profile...</option>
                    {profiles.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Charge Weight (kg)</label>
                <input
                  required
                  type="number"
                  min="1"
                  max="50"
                  step="0.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 15"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <button type="button" onClick={handleClose} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 bg-navy-800 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors inline-flex items-center justify-center gap-2">
                  <Flame className="w-4 h-4" /> Start Roast
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
