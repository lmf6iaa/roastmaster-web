import { useState } from 'react'
import { Zap, Eye, EyeOff, Loader2, Wifi } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function LoginPage() {
  const { signIn, signUp } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter your email and password')
      return
    }

    setIsLoading(true)

    const result = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password)

    if (result.error) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left - Login Form */}
      <div className="w-full lg:w-[52%] flex flex-col justify-between px-8 py-8 lg:px-16 xl:px-24">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-navy-900 uppercase">
            Hanko Roasting
          </span>
        </div>

        {/* Form section */}
        <div className="max-w-[420px] w-full mx-auto lg:mx-0">
          <h1 className="text-[32px] font-bold text-navy-900 tracking-tight leading-tight">
            {mode === 'login' ? 'Platform Access' : 'Create Account'}
          </h1>
          <p className="mt-2 text-slate-500 text-[15px] leading-relaxed">
            {mode === 'login'
              ? 'Enter your credentials to manage roasting profiles.'
              : 'Create your account to get started.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-navy-800 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@roastery.com"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg text-[15px] text-navy-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="text-sm font-semibold text-navy-800 block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg text-[15px] text-navy-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-navy-900 text-white font-semibold rounded-lg text-[15px] hover:bg-navy-800 active:bg-navy-950 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {mode === 'login' ? 'Signing In...' : 'Creating Account...'}
                </>
              ) : (
                mode === 'login' ? 'Sign In to Dashboard' : 'Create Account'
              )}
            </button>

            {/* Toggle mode */}
            <p className="text-center text-sm text-slate-500">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
                className="text-blue-600 font-medium hover:text-blue-700"
              >
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg">
            <Wifi className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Cloud Sync Active
            </span>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            &copy; 2025 Hanko Roasting Systems
          </p>
        </div>
      </div>

      {/* Right - Hero Panel */}
      <div className="hidden lg:flex lg:w-[48%] relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-700 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-slate-600 rounded-full blur-[80px]" />
        </div>

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] opacity-10">
          <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="180" stroke="white" strokeWidth="2" />
            <circle cx="200" cy="200" r="150" stroke="white" strokeWidth="1" />
            <circle cx="200" cy="200" r="8" fill="white" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 - 90) * (Math.PI / 180)
              const x1 = 200 + 165 * Math.cos(angle)
              const y1 = 200 + 165 * Math.sin(angle)
              const x2 = 200 + 180 * Math.cos(angle)
              const y2 = 200 + 180 * Math.sin(angle)
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="2" />
            })}
            <line x1="200" y1="200" x2="200" y2="60" stroke="white" strokeWidth="3" strokeLinecap="round" />
            <path d="M 80 280 A 150 150 0 0 1 320 280" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col justify-end p-12 pb-16 w-full">
          <div className="w-14 border-b-[3px] border-blue-500 mb-6" />
          <h2 className="text-[36px] font-light text-white leading-tight tracking-tight">
            Precision Control for Master Roasters.
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed max-w-md">
            Monitor heat curves, airflow, and drum speed with sub-second latency across your entire roasting facility.
          </p>

          <div className="flex gap-3 mt-8">
            <div className="px-4 py-2.5 bg-white/[0.07] backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Uptime</p>
              <p className="text-lg font-bold text-white">99.98%</p>
            </div>
            <div className="px-4 py-2.5 bg-white/[0.07] backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Latency</p>
              <p className="text-lg font-bold text-white">&lt;14ms</p>
            </div>
            <div className="px-4 py-2.5 bg-white/[0.07] backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Encryption</p>
              <p className="text-lg font-bold text-white">AES-256</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
