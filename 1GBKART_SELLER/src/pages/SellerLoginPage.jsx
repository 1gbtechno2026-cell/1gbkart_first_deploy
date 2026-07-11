import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function SellerLoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      login(email, password)
      navigate('/dashboard')
    }, 600)
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3">
        <img src="/1gbkart logo .webp" alt="1GB KART" className="w-8 h-8 object-contain" />
        <span className="font-black text-base">
          <span className="text-slate-400">1GB</span><span className="text-[#2D9DBB]">KART</span>
        </span>
        <span className="text-slate-300">|</span>
        <span className="text-xs font-bold text-[#2D9DBB]">Seller Portal</span>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#2D9DBB]/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🏪</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900">Seller Sign In</h1>
            <p className="text-sm text-slate-500 mt-1">Access your 1GBKART seller dashboard</p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="seller@company.com"
                    required
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/20 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/20 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button type="button" className="text-xs font-semibold text-[#2D9DBB] hover:underline">
                  Forgot password?
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#2D9DBB] text-white font-bold rounded-xl text-sm hover:bg-[#1e7a94] transition-colors disabled:opacity-70"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <LogIn size={15} />
                )}
                {loading ? 'Signing in…' : 'Sign In'}
              </motion.button>
            </form>

            <p className="text-center text-xs text-slate-500 mt-5">
              Not registered yet?{' '}
              <Link to="/register" className="font-bold text-[#2D9DBB] hover:underline">
                Apply as Seller →
              </Link>
            </p>
          </div>

          <p className="text-center text-[10px] text-slate-400 mt-6">
            Looking to shop?{' '}
            <a href="http://localhost:5173" className="font-semibold hover:underline">
              Visit 1GBKART Buyer Store →
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
