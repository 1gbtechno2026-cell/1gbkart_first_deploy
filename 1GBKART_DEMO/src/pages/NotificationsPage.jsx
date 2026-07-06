import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bell, Package, Tag, ShieldCheck, ArrowLeft, CheckCheck } from 'lucide-react'
import Navbar from '../components/Navbar'

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: 'order',
    icon: <Package size={18} />,
    color: 'bg-blue-50 text-blue-500',
    title: 'Order Shipped',
    message: 'Your order #ORD-1234 has been shipped and is on its way.',
    time: '2 min ago',
    read: false,
  },
  {
    id: 2,
    type: 'offer',
    icon: <Tag size={18} />,
    color: 'bg-orange-50 text-orange-500',
    title: 'Flash Sale — Up to 70% Off',
    message: 'Electronics flash sale starts in 1 hour. Don\'t miss out!',
    time: '1 hr ago',
    read: false,
  },
  {
    id: 3,
    type: 'order',
    icon: <Package size={18} />,
    color: 'bg-green-50 text-green-500',
    title: 'Order Delivered',
    message: 'Your order #ORD-1230 has been delivered successfully.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 4,
    type: 'account',
    icon: <ShieldCheck size={18} />,
    color: 'bg-purple-50 text-purple-500',
    title: 'Profile Updated',
    message: 'Your profile information was updated successfully.',
    time: '2 days ago',
    read: true,
  },
  {
    id: 5,
    type: 'offer',
    icon: <Tag size={18} />,
    color: 'bg-orange-50 text-orange-500',
    title: 'New Coupon Available',
    message: 'Use code KART20 to get 20% off on your next order.',
    time: '3 days ago',
    read: true,
  },
  {
    id: 6,
    type: 'order',
    icon: <Package size={18} />,
    color: 'bg-blue-50 text-blue-500',
    title: 'Order Confirmed',
    message: 'Your order #ORD-1229 has been confirmed and is being processed.',
    time: '4 days ago',
    read: true,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 pt-[80px] lg:pt-[90px] pb-24 md:pb-10">

        {/* Header */}
        <div className="flex items-center justify-between py-5">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 rounded-xl hover:bg-white border border-slate-200 transition-colors md:hidden">
              <ArrowLeft size={18} className="text-slate-600" />
            </Link>
            <div>
              <h1 className="text-lg font-black text-slate-900">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-slate-400">{unreadCount} unread</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#2D9DBB] hover:text-[#1e7a94] transition-colors"
            >
              <CheckCheck size={14} />
              Mark all read
            </button>
          )}
        </div>

        {/* List */}
        <div className="space-y-2">
          {notifications.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
                <Bell size={28} className="text-slate-300" />
              </div>
              <p className="text-sm font-semibold text-slate-500">No notifications yet</p>
              <p className="text-xs text-slate-400 mt-1">We'll notify you about orders and offers</p>
            </div>
          ) : (
            notifications.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => markRead(n.id)}
                className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                  n.read
                    ? 'bg-white border-slate-100'
                    : 'bg-white border-[#2D9DBB]/20 shadow-[0_2px_12px_rgba(45,157,187,0.08)]'
                }`}
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${n.color}`}>
                  {n.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-bold ${n.read ? 'text-slate-700' : 'text-slate-900'}`}>
                      {n.title}
                    </p>
                    <span className="text-[10px] text-slate-400 shrink-0 mt-0.5">{n.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{n.message}</p>
                </div>

                {/* Unread dot */}
                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-[#2D9DBB] shrink-0 mt-1.5" />
                )}
              </motion.div>
            ))
          )}
        </div>

        {/* All read state */}
        {unreadCount === 0 && notifications.length > 0 && (
          <p className="text-center text-xs text-slate-400 mt-6">You're all caught up!</p>
        )}
      </main>
    </div>
  )
}
