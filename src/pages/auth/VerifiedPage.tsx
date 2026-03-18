import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, CheckCircle2, Lock } from 'lucide-react'

export default function VerifiedPage() {
  const navigate = useNavigate()
  const [countdown, setCountdown] = useState(5)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          navigate('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [navigate])

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md" style={{ animation: 'slideUp 0.5s ease-out' }}>
        {/* Logo */}
        <div className="inline-flex items-center gap-2 mb-10">
          <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-extrabold tracking-tight text-navy-900 uppercase">
            RoastMaster Pro
          </span>
        </div>

        {/* Success icon */}
        <div className="relative w-28 h-28 mx-auto mb-8">
          <div className="absolute inset-0 bg-emerald-100 rounded-full" style={{ animation: 'fadeIn 0.3s ease-out' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <CheckCircle2 className="w-14 h-14 text-emerald-500" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-navy-900">Account Verified</h1>
        <p className="mt-4 text-slate-500 leading-relaxed">
          Your professional roasting account is now active. You have full access to the inventory, roast profiles, and analytics dashboard.
        </p>

        {/* CTA */}
        <button
          onClick={() => navigate('/')}
          className="w-full mt-8 py-4 bg-navy-900 text-white font-semibold rounded-xl text-[15px] hover:bg-navy-800 transition-all"
        >
          Continue to Dashboard
        </button>

        <p className="mt-4 text-sm text-slate-400">
          Redirecting automatically in {countdown} seconds...
        </p>

        {/* Secure badge */}
        <div className="mt-10 flex items-center justify-center gap-2 text-slate-400">
          <Lock className="w-4 h-4" />
          <span className="text-xs font-medium">Secure Enterprise Connection</span>
        </div>
      </div>
    </div>
  )
}
