import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Trash2, ArrowLeft, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { trendingProducts, flashSaleProducts } from '../data/products'

const ALL_PRODUCTS = [...trendingProducts, ...flashSaleProducts].filter(
  (p, i, arr) => arr.findIndex(x => x.id === p.id) === i
)

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCart()

  const items = ALL_PRODUCTS.filter(p => wishlist.includes(p.id))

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
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Heart size={13} className="text-rose-500 fill-rose-500" /> Wishlist
            {items.length > 0 && <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">{items.length}</span>}
          </span>
        </div>
        <Link to="/" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#2D9DBB] transition-colors">
          <ArrowLeft size={13} /> Continue Shopping
        </Link>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {items.length === 0 ? (
          /* Empty state */
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center mb-4">
              <Heart size={36} className="text-rose-300" />
            </div>
            <p className="text-lg font-black text-slate-800 mb-1">Your wishlist is empty</p>
            <p className="text-sm text-slate-400 mb-6">Save items you love — they'll appear here</p>
            <Link to="/" className="flex items-center gap-2 px-6 py-3 bg-[#2D9DBB] text-white font-bold rounded-xl hover:bg-[#1e7a94] transition-colors text-sm">
              Explore Products <ArrowRight size={15} />
            </Link>
          </motion.div>
        ) : (
          <>
            <p className="text-sm font-bold text-slate-500 mb-4">{items.length} item{items.length !== 1 ? 's' : ''} saved</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              <AnimatePresence>
                {items.map(p => (
                  <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-2xl border border-slate-100 overflow-hidden group hover:shadow-md transition-all">
                    {/* Image */}
                    <Link to={`/product/${p.id}`} className="relative block aspect-square overflow-hidden bg-slate-50">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      {p.discount > 0 && (
                        <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-lg">
                          -{p.discount}% OFF
                        </span>
                      )}
                    </Link>

                    {/* Info */}
                    <div className="p-3">
                      <p className="text-[10px] font-bold text-[#2D9DBB] uppercase mb-0.5">{p.brand}</p>
                      <p className="text-xs font-semibold text-slate-800 line-clamp-2 leading-snug mb-2">{p.name}</p>
                      <div className="flex items-baseline gap-1.5 mb-3">
                        <span className="text-sm font-black text-slate-900">₹{p.price.toLocaleString()}</span>
                        {p.mrp > p.price && (
                          <span className="text-[10px] text-slate-400 line-through">₹{p.mrp.toLocaleString()}</span>
                        )}
                      </div>

                      {/* Actions */}
                      <button
                        onClick={() => addToCart(p)}
                        className="w-full flex items-center justify-center gap-1.5 py-2 bg-[#2D9DBB] text-white text-xs font-bold rounded-xl hover:bg-[#1e7a94] transition-colors mb-2">
                        <ShoppingCart size={12} /> Move to Cart
                      </button>
                      <button
                        onClick={() => toggleWishlist(p.id)}
                        className="w-full flex items-center justify-center gap-1.5 py-2 border border-red-200 text-red-400 text-xs font-semibold rounded-xl hover:bg-red-50 hover:border-red-300 transition-colors">
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
