import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Headphones, MessageCircle, Mail, Phone, ChevronDown,
  Search, ArrowLeft, Send, CheckCircle2,
} from 'lucide-react'

const FAQS = [
  { q: 'How do I place a bulk order?',                   a: 'Add products to your cart and proceed to checkout. For orders above 10 units, bulk pricing is automatically applied. Contact our B2B team for custom quotes above ₹5 lakh.' },
  { q: 'What is the minimum order quantity (MOQ)?',      a: 'MOQ varies by product. Most smartphones have an MOQ of 1 unit for retail buyers and 5 units for registered wholesale buyers. MOQ is clearly shown on each product page.' },
  { q: 'Are all products genuine and sealed?',           a: 'Yes. 1GBKART sources directly from authorized distributors and brand partners. All products come with original brand packaging and valid warranty.' },
  { q: 'How long does delivery take?',                   a: 'Metro cities: 1–2 business days. Tier 2/3 cities: 3–5 business days. Bulk orders above 50 units may take 5–7 business days depending on stock location.' },
  { q: 'What is the return and refund policy?',          a: 'DOA (Dead on Arrival) products can be returned within 48 hours of delivery. Refunds are processed to your 1GBKART wallet or registered bank account within 5–7 business days.' },
  { q: 'How do I become a verified seller on 1GBKART?', a: 'Register as a Seller, complete the 5-step verification (company details, documents, warehouse address, and security deposit). Approval takes 2–3 business days.' },
  { q: 'Can I get GST invoices for my orders?',         a: 'Yes. GST invoices are auto-generated for every order. Download them anytime from your Buyer Dashboard → Order Info → View Order.' },
]

const CHANNELS = [
  { icon: <MessageCircle size={20} />, label: 'WhatsApp Support', sub: 'Typically replies in < 5 min', action: 'Chat Now',     color: '#25D366', bg: 'bg-[#25D366]/10 border-[#25D366]/20' },
  { icon: <Mail size={20} />,          label: 'Email Us',          sub: 'support@1gbkart.com',         action: 'Send Email',   color: '#2D9DBB', bg: 'bg-[#2D9DBB]/10 border-[#2D9DBB]/20' },
  { icon: <Phone size={20} />,         label: 'Call Us',           sub: 'Mon–Sat, 9 AM – 7 PM',       action: 'Call Now',     color: '#8b5cf6', bg: 'bg-purple-50 border-purple-100'      },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white mb-2">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors">
        <p className="text-sm font-semibold text-slate-800 pr-4">{q}</p>
        <ChevronDown size={16} className={`text-slate-400 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <p className="px-5 pb-4 text-sm text-slate-500 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function SupportPage() {
  const [search, setSearch] = useState('')
  const [ticketSent, setTicketSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const filteredFaqs = FAQS.filter(f =>
    !search || f.q.toLowerCase().includes(search.toLowerCase())
  )

  const handleTicket = (e) => {
    e.preventDefault()
    setTicketSent(true)
  }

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
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5"><Headphones size={13} /> Support</span>
        </div>
        <Link to="/" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#2D9DBB] transition-colors">
          <ArrowLeft size={13} /> Back to Home
        </Link>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0d2f3f] via-[#0e4d63] to-[#2D9DBB] py-10 px-4 text-center">
        <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-3">
          <Headphones size={22} className="text-white" />
        </div>
        <h1 className="text-2xl font-black text-white mb-1">How can we help?</h1>
        <p className="text-sm text-white/60 mb-5">Search FAQs or reach our B2B support team</p>
        <div className="relative max-w-md mx-auto">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search help articles…"
            className="w-full pl-10 pr-4 py-3 rounded-2xl text-sm outline-none border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:bg-white/20" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Contact channels */}
        <div className="grid sm:grid-cols-3 gap-3 mb-10">
          {CHANNELS.map(c => (
            <div key={c.label} className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-2 ${c.bg}`}>
              <div style={{ color: c.color }}>{c.icon}</div>
              <p className="text-sm font-black text-slate-800">{c.label}</p>
              <p className="text-xs text-slate-500">{c.sub}</p>
              <button style={{ color: c.color }} className="text-xs font-bold hover:underline mt-1">{c.action} →</button>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <h2 className="text-base font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
        {filteredFaqs.length > 0
          ? filteredFaqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)
          : <p className="text-sm text-slate-400 text-center py-6">No FAQs match your search</p>
        }

        {/* Raise ticket */}
        <div className="mt-10 bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="text-base font-black text-slate-900 mb-1">Raise a Support Ticket</h2>
          <p className="text-xs text-slate-400 mb-5">Our team will respond within 4 business hours</p>

          {ticketSent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
              <CheckCircle2 size={40} className="text-green-500 mx-auto mb-3" />
              <p className="font-black text-slate-800 mb-1">Ticket submitted!</p>
              <p className="text-sm text-slate-500">We'll email you at <strong>{form.email}</strong> within 4 hours.</p>
              <button onClick={() => { setTicketSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                className="mt-4 text-xs font-semibold text-[#2D9DBB] hover:underline">Submit another ticket</button>
            </motion.div>
          ) : (
            <form onSubmit={handleTicket} className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                {[{ k: 'name', l: 'Your Name', t: 'text' }, { k: 'email', l: 'Email Address', t: 'email' }].map(f => (
                  <div key={f.k}>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">{f.l} *</label>
                    <input type={f.t} required value={form[f.k]} onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:border-[#2D9DBB] outline-none" />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Subject *</label>
                <input required value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  placeholder="e.g. Order not received, Refund query…"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:border-[#2D9DBB] outline-none" />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Message *</label>
                <textarea required rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Describe your issue in detail…"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:border-[#2D9DBB] outline-none resize-none" />
              </div>
              <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-[#2D9DBB] text-white font-bold rounded-xl text-sm hover:bg-[#1e7a94] transition-colors">
                <Send size={14} /> Submit Ticket
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
