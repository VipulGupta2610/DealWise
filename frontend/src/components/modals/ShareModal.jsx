import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Link as LinkIcon, MessageCircle, Mail, Share2 } from 'lucide-react'
import { selectActiveProduct } from '../../app/comparisonSlice'
import { selectIsShareModalOpen, setShareModalOpen, showToast } from '../../app/watchlistSlice'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function ShareModal() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectIsShareModalOpen)
  const product = useSelector(selectActiveProduct)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
    } catch {
      // fallback
    }
    dispatch(setShareModalOpen(false))
    dispatch(showToast({ message: 'Comparison link copied to clipboard!', type: 'success' }))
  }

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => dispatch(setShareModalOpen(false))}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-black/[0.08] shadow-2xl relative space-y-6"
          >
            <button
              onClick={() => dispatch(setShareModalOpen(false))}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F6F2] hover:bg-[#EFECE6] flex items-center justify-center text-[#0B0B0F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="font-sans-display text-xl font-extrabold text-[#0B0B0F]">
              Share Price Proof
            </h2>

            <div className="bg-[#F7F6F2] rounded-2xl p-4 flex items-center gap-4">
              <img
                src={product.image}
                alt={product.title}
                className="w-16 h-16 rounded-xl object-cover bg-white shrink-0"
              />
              <div className="min-w-0">
                <div className="font-sans-display font-bold text-sm text-[#0B0B0F] line-clamp-2">
                  {product.title}
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-mono-numbers text-base font-extrabold text-[#059669]">
                    {formatINR(product.currentLowestNetPrice)}
                  </span>
                  <span className="text-xs text-[#787887]">on {product.bestStore}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleCopy}
                className="p-4 rounded-2xl bg-[#F7F6F2] hover:bg-[#0B0B0F] hover:text-white transition-colors flex flex-col items-center gap-2 text-xs font-bold cursor-pointer"
              >
                <LinkIcon className="w-5 h-5" />
                <span>Copy Link</span>
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Check ${product.title} at ${formatINR(product.currentLowestNetPrice)} on ${product.bestStore} via DealWise`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#F7F6F2] hover:bg-[#059669] hover:text-white transition-colors flex flex-col items-center gap-2 text-xs font-bold"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  `Spotted ${product.title} at ${formatINR(product.currentLowestNetPrice)} on ${product.bestStore}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#F7F6F2] hover:bg-[#0B0B0F] hover:text-white transition-colors flex flex-col items-center gap-2 text-xs font-bold"
              >
                <Share2 className="w-5 h-5" />
                <span>Share on X</span>
              </a>

              <a
                href={`mailto:?subject=${encodeURIComponent(product.title)}&body=${encodeURIComponent(
                  `Lowest verified price: ${formatINR(product.currentLowestNetPrice)} on ${product.bestStore}`
                )}`}
                className="p-4 rounded-2xl bg-[#F7F6F2] hover:bg-[#5046E5] hover:text-white transition-colors flex flex-col items-center gap-2 text-xs font-bold"
              >
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
