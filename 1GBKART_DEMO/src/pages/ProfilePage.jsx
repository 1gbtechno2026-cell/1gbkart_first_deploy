import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Building2, FileText, Landmark, CreditCard, Upload,
  Plus, Edit2, Check, X, ChevronRight, LogOut, ShoppingBag,
  ArrowLeft, Shield, MapPin, AlertCircle,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// ─── Constants ────────────────────────────────────────────────────────────────
const BIZ_TYPES = ['Retailer', 'Wholesaler', 'Distributor', 'Others']
const PRODUCT_CATS = ['Mobile Phones', 'Laptops', 'Earphones', 'Neckbands', 'TV', 'Accessories', 'Tablets', 'Cameras']
const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan',
  'Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Delhi','Jammu & Kashmir','Ladakh','Puducherry','Chandigarh',
]

// ─── Sidebar config ───────────────────────────────────────────────────────────
const SIDEBAR = [
  {
    group: 'MY ORDERS',
    items: [{ id: 'orders', label: 'My Orders', icon: <ShoppingBag size={15} />, link: '/orders' }],
  },
  {
    group: 'ACCOUNT SETTINGS',
    items: [
      { id: 'personal',  label: 'Personal Information', icon: <User size={15} />      },
      { id: 'business',  label: 'Business Information', icon: <Building2 size={15} /> },
      { id: 'pan',       label: 'PAN & TAN',            icon: <FileText size={15} />  },
      { id: 'gst',       label: 'GST & Address Info',   icon: <Building2 size={15} /> },
    ],
  },
  {
    group: 'DOCUMENTS',
    items: [{ id: 'documents', label: 'Uploaded Documents', icon: <Upload size={15} /> }],
  },
  {
    group: 'BANK DETAILS',
    items: [{ id: 'bank', label: 'Bank Accounts', icon: <Landmark size={15} /> }],
  },
  {
    group: 'SECURITY DEPOSIT',
    items: [{ id: 'deposit', label: 'Security Deposit', icon: <CreditCard size={15} /> }],
  },
]

// ─── Shared components ────────────────────────────────────────────────────────
function Field({ label, value, type = 'text', edit, onChange }) {
  return (
    <div>
      <p className="text-[11px] font-semibold text-slate-400 mb-1">{label}</p>
      {edit
        ? <input type={type} defaultValue={value} onChange={e => onChange?.(e.target.value)}
            className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/15 outline-none transition-all" />
        : <p className="text-sm font-semibold text-slate-800 py-2">{value || <span className="text-slate-300 font-normal">Not set</span>}</p>
      }
    </div>
  )
}

function SectionCard({ title, onEdit, editing, onSave, onCancel, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-4">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-black text-slate-900">{title}</h3>
        {!editing
          ? <button onClick={onEdit} className="flex items-center gap-1.5 text-xs font-semibold text-[#2D9DBB] hover:underline"><Edit2 size={12} /> Edit</button>
          : <div className="flex gap-2">
              <button onClick={onCancel} className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-slate-600"><X size={12} /> Cancel</button>
              <button onClick={onSave} className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#2D9DBB] px-3 py-1.5 rounded-lg hover:bg-[#1e7a94]"><Check size={12} /> Save</button>
            </div>
        }
      </div>
      {children}
    </div>
  )
}

// ─── Personal Info ────────────────────────────────────────────────────────────
function PersonalSection() {
  const [edit, setEdit] = useState(false)
  return (
    <>
      <SectionCard title="Personal Information" editing={edit} onEdit={() => setEdit(true)} onSave={() => setEdit(false)} onCancel={() => setEdit(false)}>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="First Name"    value="Rahul"            edit={edit} />
          <Field label="Last Name"     value="Sharma"           edit={edit} />
          <Field label="Mobile Number" value="+91 98765 43210"  edit={edit} type="tel" />
          <div>
            <p className="text-[11px] font-semibold text-slate-400 mb-1">Gender</p>
            <div className="flex gap-4 py-2">
              {['Male', 'Female', 'Other'].map(g => (
                <label key={g} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" defaultChecked={g === 'Male'} disabled={!edit} className="accent-[#2D9DBB]" />
                  <span className="text-sm text-slate-700">{g}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Email Address" editing={edit} onEdit={() => setEdit(true)} onSave={() => setEdit(false)} onCancel={() => setEdit(false)}>
        <Field label="Email ID" value="rahul@rselectronics.in" edit={edit} type="email" />
      </SectionCard>
    </>
  )
}

// ─── Business Info ────────────────────────────────────────────────────────────
function BusinessSection() {
  const [edit, setEdit] = useState(false)
  const [bizType, setBizType] = useState('Wholesaler')
  const [cats, setCats] = useState(['Mobile Phones', 'Laptops'])
  const toggleCat = cat => setCats(c => c.includes(cat) ? c.filter(x => x !== cat) : [...c, cat])

  return (
    <SectionCard title="Business Information" editing={edit} onEdit={() => setEdit(true)} onSave={() => setEdit(false)} onCancel={() => setEdit(false)}>
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Company / Trade Name" value="RS Electronics Pvt Ltd" edit={edit} />
          <div>
            <p className="text-[11px] font-semibold text-slate-400 mb-1">Business Type</p>
            {edit ? (
              <div className="flex flex-wrap gap-2 py-1">
                {BIZ_TYPES.map(t => (
                  <button type="button" key={t} onClick={() => setBizType(t)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                      bizType === t ? 'border-[#2D9DBB] bg-[#2D9DBB]/10 text-[#2D9DBB]' : 'border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}>
                    {t}
                  </button>
                ))}
              </div>
            ) : (
              <p className="py-2">
                <span className="text-xs font-bold text-[#2D9DBB] bg-[#2D9DBB]/10 px-3 py-1 rounded-xl">{bizType}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Registered Address" value="Shop 14, Electronics Market" edit={edit} />
          <Field label="City"     value="Mumbai"      edit={edit} />
          <Field label="State"    value="Maharashtra" edit={edit} />
          <Field label="PIN Code" value="400007"      edit={edit} />
        </div>

        <div>
          <p className="text-[11px] font-semibold text-slate-400 mb-2">Product Categories of Interest</p>
          {edit ? (
            <div className="flex flex-wrap gap-2">
              {PRODUCT_CATS.map(cat => (
                <button type="button" key={cat} onClick={() => toggleCat(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                    cats.includes(cat) ? 'border-[#2D9DBB] bg-[#2D9DBB]/10 text-[#2D9DBB]' : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}>
                  {cat}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {cats.length > 0
                ? cats.map(cat => (
                    <span key={cat} className="text-xs font-bold text-[#2D9DBB] bg-[#2D9DBB]/10 px-3 py-1 rounded-xl">{cat}</span>
                  ))
                : <span className="text-sm text-slate-300">Not set</span>
              }
            </div>
          )}
        </div>
      </div>
    </SectionCard>
  )
}

// ─── PAN & TAN ────────────────────────────────────────────────────────────────
function PanSection() {
  const [edit, setEdit] = useState(false)
  return (
    <SectionCard title="PAN & TAN Information" editing={edit} onEdit={() => setEdit(true)} onSave={() => setEdit(false)} onCancel={() => setEdit(false)}>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="PAN Number"             value="AADCB2230M"   edit={edit} />
        <Field label="TAN Number"             value="MUMR12345B"   edit={edit} />
        <Field label="Date of Birth (on PAN)" value="01/01/1985"   edit={edit} />
        <Field label="Father's Name"          value="Suresh Sharma" edit={edit} />
      </div>
      <div className="mt-4 flex items-center gap-2 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
        <Shield size={14} className="text-green-600 shrink-0" />
        <p className="text-xs text-green-700 font-medium">PAN verified successfully</p>
      </div>
    </SectionCard>
  )
}

// ─── GST & Address Info ───────────────────────────────────────────────────────
const EMPTY_GST = { label: '', gstName: '', gstNo: '', pincode: '', locality: '', address: '', city: '', state: '', landmark: '', altPhone: '' }

function GstSection() {
  const [gstList, setGstList] = useState([
    {
      label: 'Office', gstName: 'RS Electronics Pvt Ltd', gstNo: '27AADCB2230M1ZR',
      pincode: '400007', locality: 'Grant Road', address: 'Shop 14, Electronics Market',
      city: 'Mumbai', state: 'Maharashtra', landmark: '', altPhone: '',
    },
  ])
  const [addOpen, setAddOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_GST)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.label || !form.gstName || !form.gstNo) return
    setGstList(l => [...l, form])
    setForm(EMPTY_GST)
    setAddOpen(false)
  }

  const inputCls = 'w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/15 outline-none transition-all'

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-4">
        <p className="text-sm font-black text-slate-900 mb-4">Saved GST</p>

        {gstList.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-4">No GST entries saved yet.</p>
        )}

        <div className="space-y-3">
          {gstList.map((g, i) => (
            <div key={i} className="flex items-start gap-3 border border-slate-200 rounded-xl p-4">
              <MapPin size={15} className="text-[#2D9DBB] mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-black text-[#2D9DBB] uppercase bg-[#2D9DBB]/10 px-2 py-0.5 rounded-lg">{g.label}</span>
                </div>
                <p className="text-sm font-bold text-slate-800 leading-tight">{g.gstName}</p>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{g.gstNo}</p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {[g.address, g.locality, g.city, g.state].filter(Boolean).join(', ')}{g.pincode ? ` - ${g.pincode}` : ''}
                </p>
              </div>
              <button onClick={() => setGstList(l => l.filter((_, idx) => idx !== i))} className="text-slate-300 hover:text-red-400 transition-colors shrink-0">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>

        <button onClick={() => setAddOpen(o => !o)}
          className="mt-3 flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-[#2D9DBB]/40 text-[#2D9DBB] text-sm font-bold rounded-xl hover:border-[#2D9DBB] hover:bg-[#2D9DBB]/5 transition-all w-full justify-center">
          <Plus size={14} /> Add GST
        </button>
      </div>

      <AnimatePresence>
        {addOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-4">
              <p className="text-sm font-black text-slate-900 mb-4">Add GST Details</p>
              <div className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">GST Label <span className="text-red-400">*</span></label>
                    <input placeholder="e.g. Office, Warehouse" value={form.label} onChange={e => set('label', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">GST Name <span className="text-red-400">*</span></label>
                    <input placeholder="Registered business name" value={form.gstName} onChange={e => set('gstName', e.target.value)} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">GST Number <span className="text-red-400">*</span></label>
                  <input placeholder="e.g. 27AADCB2230M1ZR" value={form.gstNo} onChange={e => set('gstNo', e.target.value)} className={`${inputCls} uppercase`} />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Pincode</label>
                    <input placeholder="Pincode" value={form.pincode} onChange={e => set('pincode', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Locality</label>
                    <input placeholder="Locality" value={form.locality} onChange={e => set('locality', e.target.value)} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Address (Area and Street)</label>
                  <textarea placeholder="Address (Area and Street)" value={form.address} onChange={e => set('address', e.target.value)} rows={2} className={`${inputCls} resize-none`} />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">City / District / Town</label>
                    <input placeholder="City" value={form.city} onChange={e => set('city', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">State</label>
                    <select value={form.state} onChange={e => set('state', e.target.value)} className={inputCls}>
                      <option value="">-- Select State --</option>
                      {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Landmark (Optional)</label>
                    <input placeholder="Landmark" value={form.landmark} onChange={e => set('landmark', e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Alternate Phone (Optional)</label>
                    <input placeholder="Alt Phone" value={form.altPhone} onChange={e => set('altPhone', e.target.value)} className={inputCls} />
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <button onClick={handleSave} className="px-6 py-2.5 bg-[#2D9DBB] hover:bg-[#1e7a94] text-white text-sm font-bold rounded-xl transition-colors">Save</button>
                  <button onClick={() => { setAddOpen(false); setForm(EMPTY_GST) }} className="px-4 py-2.5 text-sm font-semibold text-[#2D9DBB] hover:underline">Cancel</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ─── Documents ────────────────────────────────────────────────────────────────
const DOC_STATUS_STYLE = {
  verified:     { label: 'Verified',      cls: 'bg-green-100 text-green-700',  iconCls: 'bg-green-100 text-green-600'  },
  pending:      { label: 'Under Review',  cls: 'bg-amber-100 text-amber-700',  iconCls: 'bg-amber-100 text-amber-600'  },
  not_uploaded: { label: 'Not Uploaded',  cls: 'bg-slate-100 text-slate-500',  iconCls: 'bg-slate-100 text-slate-400'  },
  rejected:     { label: 'Rejected',      cls: 'bg-red-100 text-red-600',      iconCls: 'bg-red-100 text-red-500'      },
}

function DocumentsSection() {
  const [docs, setDocs] = useState([
    { key: 'gstCert',         label: 'GST Certificate',    status: 'verified',     fileName: 'gst_certificate.pdf' },
    { key: 'shopPhoto',       label: 'Shop / Office Photo', status: 'pending',      fileName: 'shop_photo.jpg' },
    { key: 'electricityBill', label: 'Electricity Bill',   status: 'not_uploaded', fileName: null },
    { key: 'aadhaar',         label: 'Aadhaar Card',       status: 'not_uploaded', fileName: null },
  ])

  const handleUpload = (key, fileName) => {
    setDocs(d => d.map(doc => doc.key === key ? { ...doc, fileName, status: 'pending' } : doc))
  }

  const pending = docs.filter(d => d.status === 'not_uploaded').length

  return (
    <div className="space-y-3">
      {pending > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
          <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-amber-800">{pending} document{pending > 1 ? 's' : ''} pending upload</p>
            <p className="text-xs text-amber-700 mt-0.5">Upload all documents to complete account verification and unlock higher purchase limits.</p>
          </div>
        </div>
      )}

      {docs.map(doc => {
        const s = DOC_STATUS_STYLE[doc.status]
        return (
          <div key={doc.key} className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.iconCls}`}>
              <FileText size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800">{doc.label}</p>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{doc.fileName || 'No file uploaded'}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap ${s.cls}`}>{s.label}</span>
              {doc.status !== 'verified' && (
                <label className="flex items-center gap-1 text-xs font-bold text-[#2D9DBB] hover:underline cursor-pointer whitespace-nowrap">
                  <Upload size={12} />
                  {doc.status === 'not_uploaded' ? 'Upload' : 'Re-upload'}
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden"
                    onChange={e => e.target.files[0] && handleUpload(doc.key, e.target.files[0].name)} />
                </label>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Bank Accounts ────────────────────────────────────────────────────────────
function BankSection() {
  const [addOpen, setAddOpen] = useState(false)
  const [banks, setBanks] = useState([
    { bank: 'HDFC Bank', acc: '••••••4521', ifsc: 'HDFC0001234', type: 'Savings', verified: true  },
    { bank: 'SBI',       acc: '••••••7890', ifsc: 'SBIN0005678', type: 'Current', verified: false },
  ])

  const inputCls = 'w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:border-[#2D9DBB] focus:ring-2 focus:ring-[#2D9DBB]/15 outline-none transition-all'

  return (
    <div>
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4 flex gap-3">
        <Shield size={16} className="text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-amber-800">Refund Account Verification</p>
          <p className="text-xs text-amber-700 mt-0.5">The account you add here will be used for order refunds. A penny amount (₹1–₹2) will be credited to verify ownership before activation.</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        {banks.map((b, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2D9DBB]/10 flex items-center justify-center shrink-0">
              <Landmark size={16} className="text-[#2D9DBB]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-black text-slate-800">{b.bank}</p>
              <p className="text-xs text-slate-500">{b.acc} · {b.type} · {b.ifsc}</p>
            </div>
            {b.verified
              ? <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-100 px-2 py-1 rounded-lg"><Check size={10} /> Verified</span>
              : <span className="text-[10px] font-bold text-amber-600 bg-amber-100 px-2 py-1 rounded-lg">Pending</span>
            }
          </div>
        ))}
      </div>

      <button onClick={() => setAddOpen(o => !o)}
        className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-[#2D9DBB]/40 text-[#2D9DBB] text-sm font-bold rounded-xl hover:border-[#2D9DBB] hover:bg-[#2D9DBB]/5 transition-all w-full justify-center">
        <Plus size={14} /> Add Bank Account
      </button>

      <AnimatePresence>
        {addOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mt-3">
            <div className="bg-white rounded-2xl border border-slate-100 p-5">
              <p className="text-sm font-black text-slate-800 mb-4">Add New Bank Account</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {['Account Holder Name', 'Account Number', 'Confirm Account Number', 'IFSC Code', 'Bank Name', 'Account Type'].map(f => (
                  <div key={f}>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">{f}</label>
                    <input className={inputCls} />
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-3">A penny amount of ₹1 will be credited to your account for verification. This may take 1–2 business days.</p>
              <button className="mt-4 px-5 py-2.5 bg-[#2D9DBB] text-white font-bold rounded-xl text-sm hover:bg-[#1e7a94] transition-colors">
                Submit for Verification
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Security Deposit ─────────────────────────────────────────────────────────
function DepositSection() {
  const [paid, setPaid] = useState(false)
  const [payMethod, setPayMethod] = useState('')

  if (paid) {
    return (
      <div className="space-y-4">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <Check size={18} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm font-black text-green-800">Deposit Paid</p>
              <p className="text-xs text-green-600 mt-0.5">Your account is fully activated</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-semibold text-slate-400 mb-0.5">Amount Paid</p>
              <p className="text-xl font-black text-[#2D9DBB]">₹10,000</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-400 mb-0.5">Payment Date</p>
              <p className="text-sm font-bold text-slate-800">15 Jan 2026</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-400 mb-0.5">Transaction ID</p>
              <p className="text-sm font-bold text-slate-800">TXN2026011598745</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-400 mb-0.5">Payment Method</p>
              <p className="text-sm font-bold text-slate-800">UPI / QR Code</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <p className="text-[11px] font-semibold text-slate-400 mb-1">Refund Policy</p>
          <p className="text-xs text-slate-500 leading-relaxed">This deposit is fully refundable upon account closure request. Refund is processed within 7–10 business days to your registered bank account.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle size={16} className="text-amber-600 shrink-0" />
          <p className="text-sm font-black text-amber-800">Security Deposit Pending</p>
        </div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-black text-amber-700">₹10,000</span>
          <span className="text-xs text-amber-600">one-time refundable deposit</span>
        </div>
        <p className="text-xs text-amber-700 leading-relaxed">
          Pay the security deposit to activate your buyer account and start placing orders on 1GBKART.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-3">Choose Payment Method</p>
        {['UPI / QR Code', 'Net Banking', 'Credit / Debit Card', 'NEFT / RTGS'].map(m => (
          <label key={m} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl mb-2 cursor-pointer hover:border-[#2D9DBB] transition-all">
            <input type="radio" name="payMethodProfile" value={m} checked={payMethod === m}
              onChange={() => setPayMethod(m)} className="accent-[#2D9DBB]" />
            <span className="text-sm font-semibold text-slate-700">{m}</span>
          </label>
        ))}
        <button
          onClick={() => payMethod && setPaid(true)}
          disabled={!payMethod}
          className="mt-2 w-full py-3 bg-[#2D9DBB] hover:bg-[#1e7a94] text-white font-bold rounded-xl text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          Pay ₹10,000 Now
        </button>
      </div>
    </div>
  )
}

// ─── Main Profile Page ────────────────────────────────────────────────────────
export default function ProfilePage() {
  const [active, setActive] = useState('personal')
  const [mobileShowContent, setMobileShowContent] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const handleSelect = id => {
    setActive(id)
    setMobileShowContent(true)
  }

  const CONTENT = {
    personal:  <PersonalSection />,
    business:  <BusinessSection />,
    pan:       <PanSection />,
    gst:       <GstSection />,
    documents: <DocumentsSection />,
    bank:      <BankSection />,
    deposit:   <DepositSection />,
  }

  const activeLabel = SIDEBAR.flatMap(g => g.items).find(i => i.id === active)?.label || ''

  const SidebarNav = ({ onSelect }) => (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
      {SIDEBAR.map((group, gi) => (
        <div key={gi} className={gi > 0 ? 'border-t border-slate-100' : ''}>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 pt-3 pb-1">{group.group}</p>
          {group.items.map(item =>
            item.link
              ? <Link key={item.id} to={item.link}
                  className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-600 hover:text-[#2D9DBB] hover:bg-[#2D9DBB]/5 transition-all">
                  <span className="flex items-center gap-2">{item.icon}{item.label}</span>
                  <ChevronRight size={13} className="text-slate-300" />
                </Link>
              : <button key={item.id} onClick={() => onSelect(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm font-semibold transition-all text-left ${
                    active === item.id && !mobileShowContent === false
                      ? 'text-[#2D9DBB] bg-[#2D9DBB]/8'
                      : active === item.id ? 'text-[#2D9DBB] bg-[#2D9DBB]/8' : 'text-slate-600 hover:text-[#2D9DBB] hover:bg-[#2D9DBB]/5'
                  }`}>
                  <span className="flex items-center gap-2">{item.icon}{item.label}</span>
                  <ChevronRight size={13} className={active === item.id ? 'text-[#2D9DBB]' : 'text-slate-300'} />
                </button>
          )}
        </div>
      ))}
    </div>
  )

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
          <span className="text-xs font-bold text-slate-500">My Account</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#2D9DBB] transition-colors">
            <ArrowLeft size={13} /> Home
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-500 transition-colors">
            <LogOut size={13} /> Logout
          </button>
        </div>
      </header>

      {/* ── Mobile: List view ── */}
      {!mobileShowContent && (
        <div className="md:hidden px-4 py-4 space-y-3">
          {/* User card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#2D9DBB]/15 flex items-center justify-center shrink-0">
              <User size={22} className="text-[#2D9DBB]" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Hello,</p>
              <p className="text-base font-black text-slate-900 leading-tight">{user?.name || 'Guest'}</p>
            </div>
          </div>
          <SidebarNav onSelect={handleSelect} />
        </div>
      )}

      {/* ── Mobile: Content view ── */}
      {mobileShowContent && (
        <div className="md:hidden px-4 py-4">
          <button onClick={() => setMobileShowContent(false)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#2D9DBB] transition-colors mb-4">
            <ArrowLeft size={14} /> Back to Account
          </button>
          <h2 className="text-base font-black text-slate-900 mb-4">{activeLabel}</h2>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              {CONTENT[active]}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* ── Desktop: Sidebar + Content ── */}
      <div className="hidden md:flex max-w-5xl mx-auto px-4 py-6 gap-5">
        <aside className="w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-3 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#2D9DBB]/15 flex items-center justify-center shrink-0">
              <User size={22} className="text-[#2D9DBB]" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Hello,</p>
              <p className="text-sm font-black text-slate-900 leading-tight">{user?.name || 'Guest'}</p>
            </div>
          </div>
          <SidebarNav onSelect={id => setActive(id)} />
        </aside>

        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              {CONTENT[active]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
