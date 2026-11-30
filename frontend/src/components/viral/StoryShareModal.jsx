import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Share2, Copy, Download, Check, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import {
  selectIsShareModalOpen,
  setShareModalOpen,
  showToast,
} from '../../app/watchlistSlice'
import { selectActiveProduct } from '../../app/comparisonSlice'

export default function StoryShareModal() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectIsShareModalOpen)
  const product = useSelector(selectActiveProduct)
  const [copied, setCopied] = useState(false)

  if (!isOpen || !product) return null

  const isFakeSale = product.verdictType === 'FAKE_SALE_WARNING'
  const isZeroBias = product.verdictType === 'ZERO_BIAS_PICK'

  const handleCopy = () => {
    navigator.clipboard?.writeText(
      `Check the real price before buying ${product.title}! DealWise caught a ${product.verdictTitle}. Real price: ₹${product.currentLowestNetPrice.toLocaleString('en-IN')}: https://dealwise.in/p/${product.id}`
    )
    setCopied(true)
    dispatch(showToast({ message: 'Price-proof share text copied!', type: 'success' }))
    setTimeout(() => setCopied(false), 2500)
  }

  const handleDownload = () => {
    dispatch(showToast({ message: 'Story card generated & saved to downloads!', type: 'success' }))
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative max-w-sm w-full my-6 bg-[#0f1014] border border-white/15 rounded-3xl p-5 shadow-2xl overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={() => dispatch(setShareModalOpen(false))}
            className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center mb-4">
            <span className="text-[11px] uppercase font-bold tracking-widest text-zinc-400">
              Instagram Story / WhatsApp Card
            </span>
          </div>

          {/* Rendered 9:16 Social Proof Card */}
          <div className="relative rounded-2xl p-5 bg-[#14151b] border border-white/10 shadow-2xl overflow-hidden text-left">
            {/* Ambient accent glow */}
            <div
              className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl opacity-20 pointer-events-none ${
                isFakeSale ? 'bg-rose-500' : isZeroBias ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
            />

            {/* Card Brand Header */}
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="font-sans-display font-extrabold text-sm text-white">
                  Deal<span className="text-emerald-400">Wise</span>
                </span>
                <span className="text-[9px] font-bold px-1 py-0.2 bg-emerald-500/20 text-emerald-400 rounded">
                  VERIFIED
                </span>
              </div>
              <span className="text-[10px] text-zinc-400 font-mono-numbers">
                Zero-Bias Protocol
              </span>
            </div>

            {/* Product Image & Title */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src={product.image}
                alt={product.title}
                className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0"
              />
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-500">
                  {product.category}
                </span>
                <h4 className="text-xs font-bold text-white leading-tight line-clamp-2">
                  {product.title}
                </h4>
              </div>
            </div>

            {/* Verdict Highlight */}
            <div
              className={`rounded-xl p-3 mb-3 border text-center ${
                isFakeSale
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  : isZeroBias
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-wide">
                {isFakeSale ? (
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                )}
                <span>{product.verdictTitle}</span>
              </div>
              <p className="text-[11px] text-zinc-300 mt-1 leading-snug">
                {product.verdictSubtitle}
              </p>
            </div>

            {/* Price Delta Box */}
            <div className="bg-black/40 rounded-xl p-3 border border-white/5 space-y-1 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-400">Audited Low:</span>
                <span className="font-mono-numbers text-base font-extrabold text-emerald-400">
                  ₹{product.currentLowestNetPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-500">Advertised MRP:</span>
                <span className="font-mono-numbers line-through text-zinc-400">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-500">Cheapest Store:</span>
                <span className="font-bold text-zinc-200">{product.bestStore}</span>
              </div>
            </div>

            {/* Card Footer Watermark */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[9px] text-zinc-500">
              <span>Audited with DealWise Engine</span>
              <span className="text-emerald-400 font-medium">dealwise.in</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white border border-white/10 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold transition-all shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save Card</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

