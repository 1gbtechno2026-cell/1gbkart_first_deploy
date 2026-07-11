import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Search, Download, Eye, ArrowLeft, Filter } from 'lucide-react'

const ORDERS = [
  { no: 1,  orderId: '1GBK-2026-00841', date: '2026-06-20', product: 'iPhone 16 128GB × 5',      imei: '352034117532981', status: 'Delivered',  amount: 379500 },
  { no: 2,  orderId: '1GBK-2026-00792', date: '2026-06-15', product: 'Samsung S25+ 256GB × 3',   imei: '490154203237518', status: 'Processing', amount: 268500 },
  { no: 3,  orderId: '1GBK-2026-00734', date: '2026-06-10', product: 'POCO X7 Pro 256GB × 10',  imei: '012345678901234', status: 'Shipped',    amount: 249900 },
  { no: 4,  orderId: '1GBK-2026-00681', date: '2026-06-04', product: 'Motorola Edge 50 × 2',     imei: '352678901234568', status: 'Delivered',  amount: 49800  },
  { no: 5,  orderId: '1GBK-2026-00620', date: '2026-05-28', product: 'iPhone 16 Plus × 2',       imei: '867543219012345', status: 'Cancelled',  amount: 199800 },
  { no: 6,  orderId: '1GBK-2026-00578', date: '2026-05-20', product: 'Samsung S25 256GB × 4',    imei: '357123490152678', status: 'Delivered',  amount: 299600 },
  { no: 7,  orderId: '1GBK-2026-00510', date: '2026-05-12', product: 'POCO M7 Pro 128GB × 8',   imei: '990000862471854', status: 'Returned',   amount: 135920 },
]

const STATUS_STYLE = {
  Delivered:  'bg-green-100 text-green-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped:    'bg-amber-100 text-amber-700',
  Cancelled:  'bg-red-100 text-red-700',
  Returned:   'bg-slate-100 text-slate-600',
}

const FILTERS = ['All', 'Delivered', 'Processing', 'Shipped', 'Cancelled', 'Returned']

export default function OrdersPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = ORDERS.filter(o => {
    const matchFilter = filter === 'All' || o.status === filter
    const matchSearch = !search || o.orderId.toLowerCase().includes(search.toLowerCase()) || o.product.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <img src="/1gbkart logo .webp" alt="1GB KART" className="w-7 h-7 object-contain" />
            <span className="font-black text-sm hidden sm:block"><span className="text-slate-400">1GB</span><span className="text-[#2D9DBB]">KART</span></span>
          </Link>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5"><ShoppingBag size={13} /> My Orders</span>
        </div>
        <Link to="/profile" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#2D9DBB] transition-colors">
          <ArrowLeft size={13} /> Back to Profile
        </Link>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Toolbar */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="relative flex-1 min-w-[180px]">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders, products…"
              className="w-full pl-8 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:border-[#2D9DBB] outline-none" />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 bg-white hover:border-[#2D9DBB] hover:text-[#2D9DBB] transition-colors">
            <Download size={12} /> PDF
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 bg-white hover:border-green-500 hover:text-green-600 transition-colors">
            <Download size={12} /> Excel
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-5">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                filter === f ? 'bg-[#2D9DBB] text-white border-[#2D9DBB]' : 'border-slate-200 text-slate-500 bg-white hover:border-slate-300'
              }`}>{f}</button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['#', 'Order ID', 'Date', 'Product', 'IMEI No.', 'Amount', 'Status', 'Action'].map(c => (
                    <th key={c} className="text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o, i) => (
                  <motion.tr key={o.orderId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-xs text-slate-400">{o.no}</td>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[#2D9DBB]">{o.orderId}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{o.date}</td>
                    <td className="px-4 py-3 text-xs text-slate-700 max-w-[180px] truncate">{o.product}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{o.imei}</td>
                    <td className="px-4 py-3 text-xs font-bold text-slate-800 whitespace-nowrap">₹{o.amount.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${STATUS_STYLE[o.status]}`}>{o.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-[10px] font-semibold text-[#2D9DBB] hover:underline flex items-center gap-1">
                        <Eye size={11} /> View
                      </button>
                    </td>
                  </motion.tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="text-center py-16 text-sm text-slate-400">No orders found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            { label: 'Total Orders', val: ORDERS.length, color: 'text-slate-900' },
            { label: 'Delivered',    val: ORDERS.filter(o => o.status === 'Delivered').length, color: 'text-green-600' },
            { label: 'In Progress',  val: ORDERS.filter(o => ['Processing','Shipped'].includes(o.status)).length, color: 'text-blue-600' },
            { label: 'Cancelled',    val: ORDERS.filter(o => o.status === 'Cancelled').length, color: 'text-red-500' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-slate-100 px-4 py-3 text-center min-w-[100px]">
              <p className={`text-xl font-black ${s.color}`}>{s.val}</p>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
