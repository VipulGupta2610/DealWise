import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Bell, Share2, Sparkles, Smartphone, Check, ArrowRight } from 'lucide-react'
import confetti from 'canvas-confetti'
import {
  addAlert,
  showToast,
  setShareModalOpen,
  setAndroidShareSheetModalOpen,
} from '../../app/watchlistSlice'

export default function RetentionActionBar({ product }) {
  const dispatch = useDispatch()
  const currentLowest = product.currentLowestNetPrice

  // Suggested target: 5% to 10% lower than current price
  const defaultTarget = Math.round((currentLowest * 0.95) / 100) * 100
  const [sliderValue, setSliderValue] = useState(defaultTarget)
  const [isSubscribed, setIsSubscribed] = useState(false)

  const minRange = Math.round((currentLowest * 0.7) / 100) * 100
  const maxRange = currentLowest

  const handleCreateAlert = () => {
    dispatch(
      addAlert({
        productId: product.id,
        productTitle: product.title,
        targetPrice: Number(sliderValue),
        currentLowest: currentLowest,
        store: product.bestStore,
        activeChannel: 'WhatsApp + App Push',
      })
    )

    setIsSubscribed(true)

    // Celebrate with luxury emerald confetti
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10B981', '#34D399', '#F59E0B'],
    })

    dispatch(
      showToast({
        message: `Price drop alert active for ₹${Number(sliderValue).toLocaleString(
          'en-IN'
        )}! We'll alert you on WhatsApp.`,
        type: 'success',
      })
    )

    setTimeout(() => setIsSubscribed(false), 3000)
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
      <div className="surface-card rounded-3xl p-5 sm:p-7 relative overflow-hidden border border-white/[0.09] bg-gradient-to-br from-[#12141a] via-[#101217] to-[#0d0e12]">
        {/* Specular highlight */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Target Price Slider (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Bell className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Never Overpay Again — Set Price-Drop Alert
                </h3>
                <p className="text-xs text-zinc-400">
                  We monitor all Indian stores hourly and ping you the second it drops.
                </p>
              </div>
            </div>

            {/* Slider Control */}
            <div className="bg-white/[0.03] p-4 rounded-2xl border border-white/[0.05]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-zinc-400 font-medium">Alert me when price drops to:</span>
                <span className="font-mono-numbers text-xl font-extrabold text-emerald-400">
                  ₹{Number(sliderValue).toLocaleString('en-IN')}
                </span>
              </div>

              <input
                type="range"
                min={minRange}
                max={maxRange}
                step={500}
                value={sliderValue}
                onChange={(e) => setSliderValue(e.target.value)}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
              />

              <div className="flex items-center justify-between text-[11px] font-mono-numbers text-zinc-500 mt-1.5">
                <span>Aggressive: ₹{minRange.toLocaleString('en-IN')}</span>
                <span>Current Low: ₹{currentLowest.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleCreateAlert}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm tracking-tight transition-all active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                {isSubscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Alert Saved!</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4" />
                    <span>Set Target Alert</span>
                  </>
                )}
              </button>

              <button
                onClick={() => dispatch(setAndroidShareSheetModalOpen(true))}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] text-zinc-300 hover:text-white text-xs font-semibold border border-white/[0.08] transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                <span>How 1-Tap Android Share Works</span>
              </button>
            </div>
          </div>

          {/* Viral Share Preview (Col 5) */}
          <div className="lg:col-span-5 bg-white/[0.02] p-5 rounded-2xl border border-white/[0.06] text-center lg:text-left flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-500/10 text-pink-300 border border-pink-500/20 text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Viral Price Proof</span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white mb-1.5">
                Expose Fake Discounts to Friends
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Generate an Instagram-Story & WhatsApp ready price verification card showing the real 90-day pricing and save your friends from inflated sales.
              </p>
            </div>

            <button
              onClick={() => dispatch(setShareModalOpen(true))}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-zinc-100 font-bold text-xs sm:text-sm border border-white/10 transition-all active:scale-[0.98] cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-emerald-400" />
              <span>Share Verdict Card</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-400 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

