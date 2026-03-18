import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Shield, Loader2 } from 'lucide-react'

export default function VerifyPage() {
  const navigate = useNavigate()
  const [code, setCode] = useState<string[]>(Array(6).fill(''))
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState('')
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const newCode = [...code]
    newCode[index] = value.slice(-1)
    setCode(newCode)
    setError('')

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all digits entered
    if (newCode.every((d) => d !== '') && index === 5) {
      handleVerify(newCode)
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const newCode = [...code]
    pasted.split('').forEach((char, i) => {
      newCode[i] = char
    })
    setCode(newCode)
    if (pasted.length === 6) {
      handleVerify(newCode)
    } else {
      inputRefs.current[pasted.length]?.focus()
    }
  }

  const handleVerify = (codeArray?: string[]) => {
    const verifyCode = codeArray || code
    if (verifyCode.some((d) => d === '')) {
      setError('Please enter the complete 6-digit code')
      return
    }
    setIsVerifying(true)
    setTimeout(() => {
      navigate('/verified')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-10 text-center" style={{ animation: 'slideUp 0.4s ease-out' }}>
        {/* Logo */}
        <div className="inline-flex items-center gap-2 mb-10">
          <div className="w-9 h-9 bg-navy-900 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-extrabold tracking-tight text-navy-900 uppercase">
            RoastMaster Pro
          </span>
        </div>

        <h1 className="text-2xl font-bold text-navy-900">Verify Your Identity</h1>
        <p className="mt-3 text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
          We've sent a 6-digit verification code to your registered email address. Please enter it below to proceed.
        </p>

        {/* Code inputs */}
        <div className="flex justify-center gap-3 mt-8" onPaste={handlePaste}>
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className={`w-14 h-16 text-center text-2xl font-semibold border-2 rounded-xl transition-all focus:outline-none ${
                error
                  ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                  : digit
                    ? 'border-blue-400 bg-blue-50/50'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
              }`}
            />
          ))}
        </div>

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

        {/* Submit */}
        <button
          onClick={() => handleVerify()}
          disabled={isVerifying}
          className="w-full mt-8 py-3.5 bg-[#5C4033] text-white font-semibold rounded-xl text-[15px] hover:bg-[#4a3328] active:bg-[#3a2820] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Verifying...
            </>
          ) : (
            'Verify & Continue'
          )}
        </button>

        {/* Resend */}
        <p className="mt-5 text-sm text-slate-500">
          Didn't receive the code?{' '}
          <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
            Resend Code
          </button>
        </p>

        {/* Secure badge */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-400">
          <Shield className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-wider">Secure Session</span>
        </div>
      </div>
    </div>
  )
}
