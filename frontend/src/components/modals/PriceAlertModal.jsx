import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bell } from 'lucide-react'
import confetti from 'canvas-confetti'
import {
  selectIsAlertModalOpen,
  selectAlertModalProduct,
  closeAlertModal,
  addAlert,
  showToast,
} from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function PriceAlertModal() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectIsAlertModalOpen)
  const product = useSelector(selectAlertModalProduct)

  const currentPrice = product?.currentLowestNetPrice || 50000
  const minPrice = Math.round(currentPrice * 0.7)
  const [targetPrice, setTargetPrice] = useState(Math.round(currentPrice * 0.92))
  const [channels, setChannels] = useState(['WhatsApp', 'Push'])

  useEffect(() => {
    if (product) {
      setTargetPrice(Math.round(product.currentLowestNetPrice * 0.92))
    }
  }, [product])

  const toggleChannel = (ch) => {
    setChannels((prev) =>
      prev.includes(ch) ? (prev.length > 1 ? prev.filter((c) => c !== ch) : prev) : [...prev, ch]
    )
  }

  const handleSet = () => {
    if (!product) return
    dispatch(
      addAlert({
        productId: product.id,
        productTitle: product.title,
        targetPrice,
        currentLowest: product.currentLowestNetPrice,
        store: product.bestStore,
        activeChannel: channels.join(' + '),
      })
    )
    dispatch(closeAlertModal())
    dispatch(
      showToast({
        message: `Price alert set at ${formatINR(targetPrice)} via ${channels.join(' & ')}`,
        type: 'success',
      })
    )
    try {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } })
    } catch {
      // Ignore if canvas unavailable
    }
  }

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => dispatch(closeAlertModal())}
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
              onClick={() => dispatch(closeAlertModal())}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F6F2] hover:bg-[#EFECE6] flex items-center justify-center text-[#0B0B0F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#5046E5]/10 text-[#5046E5] flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-sans-display text-xl font-extrabold text-[#0B0B0F]">
                  Set Price Drop Alert
                </h2>
                <p className="text-xs text-[#787887] line-clamp-1">{product.title}</p>
              </div>
            </div>

            <div className="bg-[#F7F6F2] rounded-2xl p-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#787887]">Current Lowest</span>
              <span className="font-mono-numbers text-lg font-extrabold text-[#0B0B0F]">
                {formatINR(currentPrice)}
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#787887]">
                  Notify me at
                </span>
                <span className="font-mono-numbers text-2xl font-extrabold text-[#059669]">
                  {formatINR(targetPrice)}
                </span>
              </div>
              <input
                type="range"
                min={minPrice}
                max={currentPrice}
                step={500}
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="w-full accent-[#5046E5] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono-numbers text-[#787887] mt-1">
                <span>{formatINR(minPrice)}</span>
                <span>{formatINR(currentPrice)}</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#787887] mb-2.5">
                Notification Channels
              </div>
              <div className="flex gap-2">
                {['WhatsApp', 'Push', 'Email'].map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => toggleChannel(ch)}
                    className={cn(
                      'flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer',
                      channels.includes(ch)
                        ? 'bg-[#0B0B0F] text-white border-[#0B0B0F]'
                        : 'bg-[#F7F6F2] text-[#4A4A58] border-black/[0.06]'
                    )}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleSet} className="btn-primary w-full py-3.5 text-sm cursor-pointer">
              Activate Price Alert
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
