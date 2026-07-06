import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home, Package, User, Grid3X3, ShoppingCart, Heart,
  Headphones, LayoutDashboard, ChevronDown, LogOut,
  Bell, MapPin, FileText, Shield, Wallet,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const PROFILE_SUB_ITEMS = [
  { label: 'Personal Info',       icon: <User size={15} />,     to: '/profile' },
  { label: 'PAN / TAN',           icon: <FileText size={15} />, to: '/profile' },
  { label: 'My Address & GST',    icon: <MapPin size={15} />,   to: '/profile' },
  { label: 'Security & Password', icon: <Shield size={15} />,   to: '/profile' },
  { label: 'Bank Details',        icon: <Wallet size={15} />,   to: '/profile' },
]

export default function BottomNav() {
  const { count, wishlist } = useCart()
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [accountOpen, setAccountOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileExpanded, setProfileExpanded] = useState(false)

  useEffect(() => {
    setAccountOpen(false)
    setMenuOpen(false)
    setProfileExpanded(false)
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  const closeAll = () => {
    setAccountOpen(false)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {(accountOpen || menuOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAll}
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Account Sheet */}
      <AnimatePresence>
        {accountOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-16 left-0 right-0 bg-white rounded-t-2xl shadow-[0_-4px_30px_rgba(0,0,0,0.15)] z-50 md:hidden overflow-hidden"
          >
            {/* Drag handle */}
            <div className="py-3 flex justify-center">
              <div className="w-10 h-1 bg-slate-200 rounded-full" />
            </div>

            {user ? (
              <>
                {/* User header */}
                <div className="px-5 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2D9DBB]/15 flex items-center justify-center shrink-0">
                      <User size={18} className="text-[#2D9DBB]" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">{user.name}</p>
                      <span className="text-[11px] font-bold text-[#2D9DBB] capitalize">{user.role}</span>
                    </div>
                  </div>
                </div>

                <div className="max-h-[55vh] overflow-y-auto">
                  {/* My Dashboard */}
                  <Link to={user.role === 'seller' ? '/dashboard/seller' : '/dashboard/buyer'}
                    className="flex items-center gap-3 px-5 py-4 text-sm text-slate-700 border-b border-slate-50 active:bg-slate-50">
                    <LayoutDashboard size={18} className="text-slate-400" />
                    <span className="font-semibold">My Dashboard</span>
                  </Link>

                  {/* My Profile accordion */}
                  <button
                    onClick={() => setProfileExpanded(o => !o)}
                    className="w-full flex items-center justify-between px-5 py-4 text-sm border-b border-slate-50"
                  >
                    <span className="flex items-center gap-3">
                      <User size={18} className="text-slate-400" />
                      <span className={`font-semibold ${profileExpanded ? 'text-[#2D9DBB]' : 'text-slate-700'}`}>My Profile</span>
                    </span>
                    <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${profileExpanded ? 'rotate-180 text-[#2D9DBB]' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {profileExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden bg-slate-50/70"
                      >
                        {PROFILE_SUB_ITEMS.map(item => (
                          <Link key={item.label} to={item.to}
                            className="flex items-center gap-3 pl-14 pr-5 py-3.5 text-sm text-slate-600 hover:text-[#2D9DBB] border-b border-slate-100 last:border-0 active:bg-slate-100">
                            <span className="text-slate-400">{item.icon}</span>
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Notification */}
                  <Link to="/notifications"
                    className="flex items-center gap-3 px-5 py-4 text-sm text-slate-700 border-b border-slate-50 active:bg-slate-50">
                    <Bell size={18} className="text-slate-400" />
                    <span className="font-semibold">Notification</span>
                  </Link>

                  {/* Logout */}
                  <button onClick={() => { logout(); navigate('/login') }}
                    className="w-full flex items-center gap-3 px-5 py-4 text-sm text-red-500 active:bg-red-50">
                    <LogOut size={18} />
                    <span className="font-semibold">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="px-5 pb-6 pt-2">
                <p className="text-sm text-slate-500 mb-4 text-center">Sign in to access your account</p>
                <Link to="/login"
                  className="block w-full py-3 bg-[#2D9DBB] text-white text-sm font-bold rounded-xl text-center">
                  Login / Register
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-16 left-0 right-0 bg-white rounded-t-2xl shadow-[0_-4px_30px_rgba(0,0,0,0.15)] z-50 md:hidden overflow-hidden"
          >
            {/* Drag handle */}
            <div className="py-3 flex justify-center">
              <div className="w-10 h-1 bg-slate-200 rounded-full" />
            </div>

            <div className="pb-2">
              {/* Cart */}
              <Link to="/cart"
                className="flex items-center justify-between px-5 py-4 text-sm text-slate-700 border-b border-slate-50 active:bg-slate-50">
                <span className="flex items-center gap-3">
                  <ShoppingCart size={18} className="text-slate-400" />
                  <span className="font-semibold">Cart</span>
                </span>
                {count > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#2D9DBB] text-white text-[10px] font-bold flex items-center justify-center">{count}</span>
                )}
              </Link>

              {/* Wishlist */}
              <Link to="/wishlist"
                className="flex items-center justify-between px-5 py-4 text-sm text-slate-700 border-b border-slate-50 active:bg-slate-50">
                <span className="flex items-center gap-3">
                  <Heart size={18} className="text-slate-400" />
                  <span className="font-semibold">Wishlist</span>
                </span>
                {wishlist.length > 0 && (
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">{wishlist.length}</span>
                )}
              </Link>

              {/* Support */}
              <Link to="/support"
                className="flex items-center gap-3 px-5 py-4 text-sm text-slate-700 active:bg-slate-50">
                <Headphones size={18} className="text-slate-400" />
                <span className="font-semibold">Support</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 z-50 md:hidden">
        <div className="flex items-stretch h-full">

          {/* Home */}
          <Link to="/"
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${isActive('/') ? 'text-[#2D9DBB]' : 'text-slate-400'}`}>
            <Home size={22} strokeWidth={isActive('/') ? 2.5 : 1.8} />
            <span className="text-[10px] font-semibold">Home</span>
          </Link>

          {/* Orders */}
          <Link to="/orders"
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${isActive('/orders') ? 'text-[#2D9DBB]' : 'text-slate-400'}`}>
            <Package size={22} strokeWidth={isActive('/orders') ? 2.5 : 1.8} />
            <span className="text-[10px] font-semibold">Orders</span>
          </Link>

          {/* Account */}
          <button
            onClick={() => { setMenuOpen(false); setAccountOpen(o => !o) }}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${accountOpen ? 'text-[#2D9DBB]' : 'text-slate-400'}`}>
            <User size={22} strokeWidth={accountOpen ? 2.5 : 1.8} />
            <span className="text-[10px] font-semibold">Account</span>
          </button>

          {/* Menu */}
          <button
            onClick={() => { setAccountOpen(false); setMenuOpen(o => !o) }}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors relative ${menuOpen ? 'text-[#2D9DBB]' : 'text-slate-400'}`}>
            <div className="relative">
              <Grid3X3 size={22} strokeWidth={menuOpen ? 2.5 : 1.8} />
              {(count > 0 || wishlist.length > 0) && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#2D9DBB] border-2 border-white" />
              )}
            </div>
            <span className="text-[10px] font-semibold">Menu</span>
          </button>

        </div>
      </nav>
    </>
  )
}
