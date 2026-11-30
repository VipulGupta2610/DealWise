import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Smartphone, ArrowRight, Share2, CheckCircle2, Zap, Sparkles } from 'lucide-react'
import {
  selectIsAndroidShareSheetModalOpen,
  setAndroidShareSheetModalOpen,
} from '../../app/watchlistSlice'

export default function AndroidShareSheetModal() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectIsAndroidShareSheetModalOpen)

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative max-w-md w-full my-6 bg-[#111216] border border-white/15 rounded-3xl p-6 shadow-2xl overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={() => dispatch(setAndroidShareSheetModalOpen(false))}
            className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Smartphone className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Android Share-Sheet Integration
              </h3>
              <p className="text-xs text-zinc-400">
                0 Copy-Pasting required inside e-commerce apps
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 mb-5 leading-relaxed">
            When you add DealWise as a PWA to your home screen, it registers an Android Intent Filter. You can audit any product in 1 second straight from Amazon or Flipkart.
          </p>

          {/* Step-by-Step Interactive Diagram */}
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-mono-numbers text-xs font-bold shrink-0 mt-0.5">
                1
              </span>
              <div>
                <h4 className="text-xs font-bold text-white">Tap "Share" in Amazon or Flipkart</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  While viewing any headphone, phone, or sneaker product page.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-mono-numbers text-xs font-bold shrink-0 mt-0.5">
                2
              </span>
              <div>
                <h4 className="text-xs font-bold text-white">Select "DealWise" from the Android Sheet</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  DealWise appears right next to WhatsApp and Instagram in the system picker.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-zinc-950 font-mono-numbers text-xs font-bold shrink-0 mt-0.5">
                3
              </span>
              <div>
                <h4 className="text-xs font-bold text-emerald-300">Instant Floating Verdict HUD</h4>
                <p className="text-[11px] text-emerald-200/80 mt-0.5">
                  DealWise opens immediately with the 90-day price audit & genuine deal score.
                </p>
              </div>
            </div>
          </div>

          {/* Mock Android Share Sheet UI preview */}
          <div className="bg-black/60 rounded-2xl p-4 border border-white/10 text-center mb-5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block mb-2">
              Native Android Share Sheet Simulation
            </span>
            <div className="flex items-center justify-center gap-4">
              <div className="flex flex-col items-center gap-1 opacity-40">
                <div className="w-10 h-10 rounded-2xl bg-zinc-800 flex items-center justify-center text-zinc-400 text-xs">
                  WA
                </div>
                <span className="text-[10px] text-zinc-500">WhatsApp</span>
              </div>

              {/* DealWise highlighted pill */}
              <div className="flex flex-col items-center gap-1 scale-105">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold text-emerald-300">DealWise</span>
              </div>

              <div className="flex flex-col items-center gap-1 opacity-40">
                <div className="w-10 h-10 rounded-2xl bg-zinc-800 flex items-center justify-center text-zinc-400 text-xs">
                  IG
                </div>
                <span className="text-[10px] text-zinc-500">Stories</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => dispatch(setAndroidShareSheetModalOpen(false))}
            className="w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Got it, thanks!
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

