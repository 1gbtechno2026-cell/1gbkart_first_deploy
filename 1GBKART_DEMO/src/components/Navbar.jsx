import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, ShoppingCart, Heart, Bell, User, ChevronDown, ChevronRight,
  MapPin, Package, Headphones, Menu, X, Zap,
  LayoutDashboard, Tag, Coins, LogOut, ShoppingBag,
  Shield, CreditCard, Wallet, FileText,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 select-none flex-shrink-0">
      <img src="/1gbkart logo .webp" alt="1GB KART" className="w-9 h-9 object-contain" />
      <span className="font-black text-lg tracking-tight hidden sm:block">
        <span className="text-[#B8BDC9]">1GB</span><span className="text-[#2D9DBB]">KART</span>
      </span>
    </Link>
  )
}

// ─── Account Dropdown ─────────────────────────────────────────────────────────
const PROFILE_SUB_ITEMS = [
  { label: 'Personal Info',              icon: <User size={13} />,        to: '/profile' },
  { label: 'PAN / TAN',                  icon: <FileText size={13} />,    to: '/profile' },
  { label: 'My Address & GST',           icon: <MapPin size={13} />,      to: '/profile' },
  { label: 'Security & Password',        icon: <Shield size={13} />,      to: '/profile' },
  { label: 'Bank Details',               icon: <Wallet size={13} />,      to: '/profile' },
]

function AccountDropdown({ user, wishlist, logout, navigate }) {
  const [open, setOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const dashboardPath = user?.role === 'seller' ? '/dashboard/seller' : '/dashboard/buyer'

  const close = () => { setOpen(false); setProfileOpen(false) }

  if (!user) {
    return (
      <Link to="/login" className="flex flex-col items-center px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors group">
        <User size={20} className="text-slate-600 group-hover:text-[#2D9DBB] transition-colors" />
        <span className="text-[10px] text-slate-500 mt-0.5 hidden lg:block">Login</span>
      </Link>
    )
  }

  return (
    <div ref={ref} className="relative">
      <button onClick={() => { setOpen(o => !o); setProfileOpen(false) }}
        className="flex flex-col items-center px-3 py-1.5 rounded-xl hover:bg-[#2D9DBB]/8 transition-colors group">
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 rounded-full bg-[#2D9DBB]/15 flex items-center justify-center">
            <User size={13} className="text-[#2D9DBB]" />
          </div>
          <ChevronDown size={12} className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </div>
        <span className="text-[10px] text-[#2D9DBB] font-semibold mt-0.5 hidden lg:block max-w-[80px] truncate">
          {user.name.split(' ')[0]}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="absolute right-0 top-full mt-2 flex items-start gap-0 z-[200]">

            {/* Profile sub-flyout (appears to the left) */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 10, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="w-52 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden mr-2"
                >
                  <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">My Profile</p>
                  </div>
                  <div className="py-1">
                    {PROFILE_SUB_ITEMS.map(item => (
                      <Link key={item.label} to={item.to} onClick={close}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-[#2D9DBB]/8 hover:text-[#2D9DBB] transition-colors">
                        <span className="text-slate-400">{item.icon}</span>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main dropdown */}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="w-52 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden"
            >
              {/* User info header */}
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                <p className="text-[10px] text-slate-400 font-medium">Signed in as</p>
                <p className="text-sm font-black text-slate-900 truncate">{user.name}</p>
                <span className="text-[10px] font-bold text-[#2D9DBB] capitalize">{user.role}</span>
              </div>

              <div className="py-1">
                {/* My Dashboard */}
                <Link to={dashboardPath} onClick={close}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-[#2D9DBB]/8 hover:text-[#2D9DBB] transition-colors">
                  <LayoutDashboard size={14} className="text-slate-400" />
                  My Dashboard
                </Link>

                {/* My Profile — triggers side flyout */}
                <button
                  onClick={() => setProfileOpen(o => !o)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${profileOpen ? 'bg-[#2D9DBB]/8 text-[#2D9DBB]' : 'text-slate-700 hover:bg-[#2D9DBB]/8 hover:text-[#2D9DBB]'}`}
                >
                  <span className="flex items-center gap-2.5">
                    <User size={14} className="text-slate-400" />
                    My Profile
                  </span>
                  <ChevronRight size={13} className={`transition-transform duration-200 ${profileOpen ? '-translate-x-0.5 text-[#2D9DBB]' : 'text-slate-300'}`} />
                </button>

                {/* Notification */}
                <Link to="/notifications" onClick={close}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-[#2D9DBB]/8 hover:text-[#2D9DBB] transition-colors">
                  <Bell size={14} className="text-slate-400" />
                  Notification
                </Link>
              </div>

              {/* Logout */}
              <div className="border-t border-slate-100 py-1">
                <button onClick={() => { logout(); navigate('/login'); close() }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar() {
  const { count, setCartOpen, wishlist } = useCart()
  const { user, logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [lastY, setLastY] = useState(0)
  const [visible, setVisible] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/category/all?q=${encodeURIComponent(query.trim())}`)
  }

  useEffect(() => {
    const fn = () => {
      const y = window.scrollY
      setScrolled(y > 10)
      setVisible(y < lastY || y < 60)
      setLastY(y)
    }
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [lastY])

  return (
    <motion.header
      animate={{ y: visible ? 0 : -120 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100' : 'bg-white'
      }`}
    >
      {/* Main bar */}
      <div className="px-3 sm:px-4 lg:px-8 py-2.5 sm:py-3">
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-5 max-w-[1400px] mx-auto">
          <Logo />

          {/* Deliver to */}
          <button className="hidden lg:flex items-start gap-1.5 text-left hover:text-[#2D9DBB] transition-colors group flex-shrink-0">
            <MapPin size={16} className="text-[#2D9DBB] mt-0.5" />
            <div>
              <p className="text-[10px] text-slate-400">Deliver to</p>
              <p className="text-xs font-bold text-slate-800 group-hover:text-[#2D9DBB] transition-colors">Mumbai 400001</p>
            </div>
          </button>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 relative">
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden hover:border-[#2D9DBB] focus-within:border-[#2D9DBB] focus-within:ring-2 focus-within:ring-[#2D9DBB]/20 transition-all">
              <Search size={16} className="ml-4 text-slate-400 flex-shrink-0" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search mobiles, laptops..."
                className="flex-1 px-2 sm:px-3 py-2 sm:py-2.5 text-sm bg-transparent outline-none text-slate-800 placeholder:text-slate-400" />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="p-2 text-slate-400 hover:text-slate-600">
                  <X size={14} />
                </button>
              )}
              <button type="submit" className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 bg-[#2D9DBB] text-white text-sm font-semibold hover:bg-[#1e7a94] transition-colors">
                <Search size={15} className="sm:hidden" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </form>

          {/* Desktop right icons */}
          <div className="hidden md:flex items-center gap-1">
            {/* Account dropdown */}
            <AccountDropdown user={user} wishlist={wishlist} logout={logout} navigate={navigate} />

            {/* Orders */}
            <Link to="/orders" className="flex flex-col items-center px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors group">
              <Package size={20} className="text-slate-600 group-hover:text-[#2D9DBB] transition-colors" />
              <span className="text-[10px] text-slate-500 mt-0.5 hidden lg:block">Orders</span>
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative flex flex-col items-center px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors group">
              <Heart size={20} className="text-slate-600 group-hover:text-rose-500 transition-colors" />
              <AnimatePresence>
                {wishlist.length > 0 && (
                  <motion.span key={wishlist.length} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute -top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="text-[10px] text-slate-500 mt-0.5 hidden lg:block">Wishlist</span>
            </Link>

            {/* Support */}
            {/* <Link to="/support" className="flex flex-col items-center px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors group">
              <Headphones size={20} className="text-slate-600 group-hover:text-[#2D9DBB] transition-colors" />
              <span className="text-[10px] text-slate-500 mt-0.5 hidden lg:block">Support</span>
            </Link> */}

            {/* Cart */}
            <Link to="/cart" className="relative flex flex-col items-center px-3 py-1.5 rounded-xl hover:bg-[#2D9DBB]/10 transition-colors group">
              <div className="relative">
                <ShoppingCart size={22} className="text-[#2D9DBB]" />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#2D9DBB] text-white text-[10px] font-bold flex items-center justify-center">
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <span className="text-[10px] text-[#2D9DBB] font-semibold mt-0.5 hidden lg:block">Cart</span>
            </Link>
          </div>

          {/* Mobile cart */}
          <Link to="/cart" className="md:hidden relative p-2 rounded-xl hover:bg-slate-50">
            <ShoppingCart size={22} className="text-[#2D9DBB]" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2D9DBB] text-white text-[9px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          <button onClick={() => setMobileOpen(o => !o)} className="md:hidden p-2 rounded-xl hover:bg-slate-50">
            {mobileOpen ? <X size={22} className="text-slate-600" /> : <Menu size={22} className="text-slate-600" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }} className="md:hidden bg-white border-t border-slate-100 overflow-hidden">
            <div className="px-4 py-3 flex flex-col gap-1">
              {user && (
                <div className="flex items-center gap-3 px-2 py-3 border-b border-slate-100 mb-1">
                  <div className="w-8 h-8 rounded-full bg-[#2D9DBB]/15 flex items-center justify-center shrink-0">
                    <User size={15} className="text-[#2D9DBB]" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900">{user.name}</p>
                    <p className="text-[10px] text-slate-400 capitalize">{user.role}</p>
                  </div>
                </div>
              )}
              {[
                { label: user ? 'My Profile' : 'Login / Register', icon: '👤', to: user ? '/profile' : '/login'  },
                { label: 'My Orders',  icon: '📦', to: '/orders'   },
                { label: 'Wishlist',   icon: '❤️', to: '/wishlist' },
                { label: 'Support',    icon: '🎧', to: '/support'  },
                ...(user ? [{ label: 'My Dashboard', icon: '📊', to: user.role === 'seller' ? '/dashboard/seller' : '/dashboard/buyer' }] : []),
              ].map(l => (
                <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700 px-2 py-3 border-b border-slate-50 hover:text-[#2D9DBB] transition-colors">
                  <span className="text-base">{l.icon}</span> {l.label}
                </Link>
              ))}
              {user && (
                <button onClick={() => { logout(); navigate('/login'); setMobileOpen(false) }}
                  className="flex items-center gap-3 text-sm font-medium text-red-500 px-2 py-3 hover:bg-red-50 transition-colors w-full text-left">
                  <LogOut size={16} /> Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
