import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Upload, CreditCard, User, Building2, ArrowLeft, ArrowRight, Clock } from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Personal Info',    icon: <User size={14} /> },
  { id: 2, label: 'Business Info',    icon: <Building2 size={14} /> },
  { id: 3, label: 'Documents',        icon: <Upload size={14} /> },
  { id: 4, label: 'Security Deposit', icon: <CreditCard size={14} /> },
]

const BIZ_TYPES = ['Retailer', 'Wholesaler', 'Distributor', 'Others']
const PRODUCT_CATS = ['Mobile Phones', 'Laptops', 'Earphones', 'Neckbands', 'TV', 'Accessories', 'Tablets', 'Cameras']
const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan',
  'Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Delhi','Jammu & Kashmir','Ladakh','Puducherry','Chandigarh',
]

function StepBar({ current }) {
  return (
    <div className="flex items-center mb-8">
      {STEPS.map((s, i) => (
        <div key={s.id} className="flex items-center flex-1">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 transition-all ${
            s.id < current  ? 'bg-green-500 text-white' :
            s.id === current ? 'bg-[#2D9DBB] text-white ring-4 ring-[#2D9DBB]/20' :
            'bg-slate-100 text-slate-400'
          }`}>
            {s.id < current ? <Check size={12} /> : s.id}
          </div>
          {i < STEPS.length - 1 && (
            <div className={`flex-1 h-0.5 mx-1 transition-all ${s.id < current ? 'bg-green-400' : 'bg-slate-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

function Field({ label, type = 'text', placeholder, required, value, onChange }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
        {label}{required && <span className="text-red-400"> *</span>}
      </label>
      <input
        type={type} placeholder={placeholder} value={value || ''}
        onChange={e => onChange(e.target.value)} required={required}
        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/20 outline-none transition-all"
      />
    </div>
  )
}

export default function BuyerRegisterPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ categories: [], gender: 'Male' })
  const [step2Error, setStep2Error] = useState('')

  const set = key => val => setForm(f => ({ ...f, [key]: val }))
  const toggleCat = cat => setForm(f => ({
    ...f,
    categories: f.categories.includes(cat)
      ? f.categories.filter(c => c !== cat)
      : [...f.categories, cat],
  }))

  const next   = e => { e.preventDefault(); setStep(s => s + 1) }
  const back   = () => setStep(s => s - 1)
  const finish = e => { e.preventDefault(); navigate('/login') }

  const skipOptional = () => {
    if (!form.company?.trim()) { setStep2Error('Company / Trade Name is required'); return }
    if (!form.gst?.trim())     { setStep2Error('GST Number (GSTIN) is required'); return }
    setStep2Error('')
    setStep(3)
  }

  const inputCls = 'w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/20 outline-none transition-all text-slate-700'

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <header className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 select-none">
          <img src="/1gbkart logo .webp" alt="1GB KART" className="w-8 h-8 object-contain" />
          <span className="font-black text-base"><span className="text-slate-400">1GB</span><span className="text-[#2D9DBB]">KART</span></span>
        </Link>
        <Link to="/login" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#2D9DBB] transition-colors">
          <ArrowLeft size={14} /> Back to Login
        </Link>
      </header>

      <div className="max-w-xl mx-auto px-4 py-10">
        <div className="text-center mb-6">
          <span className="text-3xl">🛒</span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Register as Buyer</h1>
          <p className="text-sm text-slate-500 mt-1">Step {step} of {STEPS.length} — {STEPS[step - 1].label}</p>
        </div>

        <StepBar current={step} />

        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
          <AnimatePresence mode="wait">

            {/* ── STEP 1: Personal Info ── */}
            {step === 1 && (
              <motion.form key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={next} className="space-y-3">
                <h2 className="text-sm font-black text-slate-800 mb-4">Personal Information</h2>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="First Name" required value={form.fname} onChange={set('fname')} />
                  <Field label="Last Name"  required value={form.lname} onChange={set('lname')} />
                </div>
                <Field label="Email Address"  type="email"    required value={form.email}    onChange={set('email')} />
                <Field label="Mobile Number"  type="tel"      required placeholder="10-digit" value={form.phone}    onChange={set('phone')} />

                <div>
                  <p className="text-[11px] font-semibold text-slate-500 mb-2">Gender</p>
                  <div className="flex gap-5">
                    {['Male', 'Female', 'Other'].map(g => (
                      <label key={g} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="gender" value={g} checked={form.gender === g}
                          onChange={() => set('gender')(g)} className="accent-[#2D9DBB]" />
                        <span className="text-sm text-slate-700">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Field label="Password"         type="password" required placeholder="Min 8 characters" value={form.password}  onChange={set('password')} />
                <Field label="Confirm Password" type="password" required value={form.cpassword} onChange={set('cpassword')} />

                <button type="submit" className="w-full flex items-center justify-center gap-2 py-3 bg-[#2D9DBB] hover:bg-[#1e7a94] text-white font-bold rounded-xl transition-colors text-sm mt-2">
                  Continue <ArrowRight size={14} />
                </button>
              </motion.form>
            )}

            {/* ── STEP 2: Business Info ── */}
            {step === 2 && (
              <motion.form key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={next} className="space-y-4">
                <h2 className="text-sm font-black text-slate-800 mb-1">Business Information</h2>

                {/* Required fields */}
                <div className="space-y-3">
                  <Field label="Business / Company Name" required value={form.company} onChange={val => { set('company')(val); setStep2Error('') }} placeholder="e.g. RS Electronics Pvt Ltd" />
                  <Field label="GST Number (GSTIN)"       required value={form.gst}     onChange={val => { set('gst')(val); setStep2Error('') }}     placeholder="e.g. 22AAAAA0000A1Z5" />
                </div>

                {step2Error && (
                  <p className="text-xs text-red-500 font-semibold -mt-1">{step2Error}</p>
                )}

                {/* Optional divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-slate-100" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Optional — complete later in Profile</span>
                  <div className="flex-1 h-px bg-slate-100" />
                </div>

                {/* Optional block */}
                <div className="bg-slate-50 rounded-2xl p-4 space-y-4">
                  {/* Business Type */}
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 mb-2">Business Type</p>
                    <div className="flex flex-wrap gap-2">
                      {BIZ_TYPES.map(t => (
                        <button type="button" key={t} onClick={() => set('businessType')(t)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                            form.businessType === t
                              ? 'border-[#2D9DBB] bg-[#2D9DBB]/10 text-[#2D9DBB]'
                              : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white'
                          }`}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Field label="PAN Number" value={form.pan} onChange={set('pan')} />
                    <Field label="TAN Number" value={form.tan} onChange={set('tan')} />
                  </div>

                  <Field label="Registered Address" value={form.gstAddr} onChange={set('gstAddr')} placeholder="Office / Shop address" />

                  <div className="grid grid-cols-2 gap-3">
                    <Field label="City"     value={form.city} onChange={set('city')} />
                    <Field label="PIN Code" value={form.pin}  onChange={set('pin')} />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">State</label>
                    <select value={form.state || ''} onChange={e => set('state')(e.target.value)} className={inputCls}>
                      <option value="">-- Select State --</option>
                      {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  {/* Categories */}
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 mb-2">Product Categories of Interest</p>
                    <div className="flex flex-wrap gap-2">
                      {PRODUCT_CATS.map(cat => (
                        <button type="button" key={cat} onClick={() => toggleCat(cat)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                            form.categories.includes(cat)
                              ? 'border-[#2D9DBB] bg-[#2D9DBB]/10 text-[#2D9DBB]'
                              : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white'
                          }`}>
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={back}
                    className="flex items-center gap-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors shrink-0">
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button type="button" onClick={skipOptional}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-slate-200 text-slate-600 hover:border-[#2D9DBB] hover:text-[#2D9DBB] font-bold rounded-xl transition-all text-sm">
                    Skip optional <ArrowRight size={14} />
                  </button>
                  <button type="submit"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2D9DBB] hover:bg-[#1e7a94] text-white font-bold rounded-xl transition-colors text-sm">
                    Save all <ArrowRight size={14} />
                  </button>
                </div>
              </motion.form>
            )}

            {/* ── STEP 3: Documents ── */}
            {step === 3 && (
              <motion.form key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={next} className="space-y-4">
                <h2 className="text-sm font-black text-slate-800 mb-1">Upload Documents</h2>
                <p className="text-xs text-slate-500 bg-amber-50 border border-amber-100 rounded-xl p-3">
                  📋 Required for account verification. You can skip now and upload from your Profile anytime.
                </p>

                {[
                  { key: 'gstCert',         label: 'GST Certificate' },
                  { key: 'shopPhoto',       label: 'Shop / Office Photo' },
                  { key: 'electricityBill', label: 'Electricity Bill' },
                  { key: 'aadhaar',         label: 'Aadhaar Card' },
                ].map(doc => (
                  <div key={doc.key}>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">{doc.label}</label>
                    <label className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-[#2D9DBB] hover:bg-[#2D9DBB]/5 transition-all group">
                      <Upload size={16} className="text-slate-400 group-hover:text-[#2D9DBB] flex-shrink-0 transition-colors" />
                      <span className={`text-sm transition-colors ${form[doc.key] ? 'text-green-600 font-semibold' : 'text-slate-500 group-hover:text-[#2D9DBB]'}`}>
                        {form[doc.key] ? `✓ ${form[doc.key]}` : 'Click to upload PDF / JPG'}
                      </span>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden"
                        onChange={e => set(doc.key)(e.target.files[0]?.name)} />
                    </label>
                  </div>
                ))}

                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={back}
                    className="flex items-center gap-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors shrink-0">
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button type="button" onClick={() => setStep(4)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-slate-200 text-slate-600 hover:border-[#2D9DBB] hover:text-[#2D9DBB] font-bold rounded-xl transition-all text-sm">
                    Skip for now <ArrowRight size={14} />
                  </button>
                  <button type="submit"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2D9DBB] hover:bg-[#1e7a94] text-white font-bold rounded-xl transition-colors text-sm">
                    Upload & Continue <ArrowRight size={14} />
                  </button>
                </div>
              </motion.form>
            )}

            {/* ── STEP 4: Security Deposit ── */}
            {step === 4 && (
              <motion.form key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={finish} className="space-y-5">
                <h2 className="text-sm font-black text-slate-800 mb-2">Security Deposit</h2>

                <div className="bg-[#2D9DBB]/5 border border-[#2D9DBB]/20 rounded-2xl p-4">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-black text-[#2D9DBB]">₹10,000</span>
                    <span className="text-xs text-slate-500">one-time refundable deposit</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Activates your buyer account. Fully refundable if you close your account. You can also pay later from your Profile.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-3">Choose Payment Method</p>
                  {['UPI / QR Code', 'Net Banking', 'Credit / Debit Card', 'NEFT / RTGS'].map(m => (
                    <label key={m} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl mb-2 cursor-pointer hover:border-[#2D9DBB] transition-all">
                      <input type="radio" name="payMethod" value={m} className="accent-[#2D9DBB]" />
                      <span className="text-sm font-semibold text-slate-700">{m}</span>
                    </label>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={back}
                    className="flex items-center gap-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors shrink-0">
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button type="button" onClick={() => navigate('/login')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-slate-200 text-slate-600 hover:border-slate-400 font-bold rounded-xl transition-all text-sm">
                    <Clock size={14} /> Pay Later
                  </button>
                  <button type="submit"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2D9DBB] hover:bg-[#1e7a94] text-white font-bold rounded-xl transition-colors text-sm">
                    Pay ₹10,000 <ArrowRight size={14} />
                  </button>
                </div>
              </motion.form>
            )}

          </AnimatePresence>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#2D9DBB] hover:underline">Sign in →</Link>
        </p>
      </div>
    </div>
  )
}
