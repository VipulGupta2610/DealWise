import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ClipboardCopy, ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react'
import {
  selectActiveProductId,
  selectScanStatus,
  selectScanStepIndex,
  selectScanSteps,
  selectCustomInputUrl,
  selectProduct,
  setCustomInputUrl,
  startScanning,
  incrementScanStep,
  finishScanning,
} from '../../app/comparisonSlice'
import { showToast } from '../../app/watchlistSlice'
import ScanPipelineStepper from './ScanPipelineStepper'

export default function HeroCommandBar() {
  const dispatch = useDispatch()
  const activeProductId = useSelector(selectActiveProductId)
  const scanStatus = useSelector(selectScanStatus)
  const scanStepIndex = useSelector(selectScanStepIndex)
  const scanSteps = useSelector(selectScanSteps)
  const customUrl = useSelector(selectCustomInputUrl)
  const [isFocused, setIsFocused] = useState(false)

  // Simulation of multi-step scan
  const triggerScan = (targetProductId = activeProductId) => {
    dispatch(startScanning())

    let current = 0
    const interval = setInterval(() => {
      current += 1
      if (current < scanSteps.length) {
        dispatch(incrementScanStep())
      } else {
        clearInterval(interval)
        dispatch(finishScanning(targetProductId))
        dispatch(
          showToast({
            message: 'Price audit & 90-day MRP verification complete!',
            type: 'success',
          })
        )
      }
    }, 450)
  }

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text && text.trim().length > 0) {
        dispatch(setCustomInputUrl(text))
        dispatch(showToast({ message: 'URL pasted from clipboard!', type: 'info' }))
        // If it looks like one of the products, route to it
        if (text.toLowerCase().includes('sony') || text.toLowerCase().includes('xm5')) {
          triggerScan('sony-xm5')
        } else if (text.toLowerCase().includes('nike') || text.toLowerCase().includes('shoe')) {
          triggerScan('nike-af1')
        } else {
          triggerScan('iphone-16')
        }
        return
      }
    } catch {
      // Fallback if clipboard permission is denied
    }
    // Fallback simulation
    dispatch(setCustomInputUrl('https://www.amazon.in/dp/B0DGJ9B86S?ref=dealwise_in'))
    dispatch(showToast({ message: 'Loaded Indian product link to audit', type: 'info' }))
    triggerScan('iphone-16')
  }

  const handleSelectPill = (id) => {
    dispatch(selectProduct(id))
    triggerScan(id)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    triggerScan(activeProductId)
  }

  return (
    <section className="relative pt-6 pb-6 sm:pt-10 sm:pb-8 px-4 sm:px-6">
      {/* Ambient radial spotlight halo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 radial-spotlight pointer-events-none opacity-80" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Anti-Affiliate Transparency Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>India’s First Zero-Bias Consumer Advocate</span>
        </motion.div>

        {/* Hero Title with tight letter-spacing */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-3">
          Paste any product link.{' '}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">
            Catch fake sales instantly.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto mb-7">
          We audit 90-day price history across Amazon, Flipkart, Croma, Myntra & Ajio, factoring in bank offers to expose artificially inflated MRPs.
        </p>

        {/* Hero Command Bar */}
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className={`relative rounded-2xl transition-all duration-300 p-1.5 ${
              isFocused
                ? 'bg-gradient-to-r from-emerald-500/40 via-teal-500/30 to-emerald-500/40 shadow-[0_0_35px_rgba(16,185,129,0.25)]'
                : 'bg-white/[0.08] hover:bg-white/[0.12] shadow-2xl'
            }`}
          >
            <div className="flex items-center bg-[#111216] rounded-xl px-3 sm:px-4 py-2 border border-white/[0.08] relative">
              <Search className="w-5 h-5 text-zinc-400 shrink-0 mr-2.5" strokeWidth={1.5} />
              
              <input
                type="text"
                value={customUrl}
                onChange={(e) => dispatch(setCustomInputUrl(e.target.value))}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Paste Amazon, Flipkart or Croma product URL..."
                className="w-full bg-transparent text-sm sm:text-base text-zinc-100 placeholder-zinc-500 focus:outline-none font-sans"
              />

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePasteClipboard}
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-zinc-300 border border-white/[0.06] transition-colors"
                  title="Paste from clipboard"
                >
                  <ClipboardCopy className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                  <span>Paste Link</span>
                </button>

                <button
                  type="submit"
                  disabled={scanStatus === 'scanning'}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-zinc-950 text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer disabled:opacity-50"
                >
                  <span>{scanStatus === 'scanning' ? 'Auditing...' : 'Check Deal'}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </form>

          {/* Quick Demo Switch Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-zinc-500 font-medium mr-1">Instant Demo Datasets:</span>
            
            {/* Pill 1: iPhone 16 */}
            <button
              onClick={() => handleSelectPill('iphone-16')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                activeProductId === 'iphone-16'
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08] text-zinc-300 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
              <span>iPhone 16 (128GB)</span>
              <span className="text-[10px] uppercase font-bold text-emerald-400 px-1 py-0.2 bg-emerald-500/20 rounded">
                90D Low
              </span>
            </button>

            {/* Pill 2: Sony WH-1000XM5 */}
            <button
              onClick={() => handleSelectPill('sony-xm5')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                activeProductId === 'sony-xm5'
                  ? 'bg-rose-500/15 border-rose-500/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.2)]'
                  : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08] text-zinc-300 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 group-hover:scale-125 transition-transform" />
              <span>Sony WH-1000XM5</span>
              <span className="text-[10px] uppercase font-bold text-rose-400 px-1 py-0.2 bg-rose-500/20 rounded">
                Fake Sale
              </span>
            </button>

            {/* Pill 3: Nike Air Force 1 */}
            <button
              onClick={() => handleSelectPill('nike-af1')}
              className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                activeProductId === 'nike-af1'
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                  : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08] text-zinc-300 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 group-hover:scale-125 transition-transform" />
              <span>Nike Air Force 1</span>
              <span className="text-[10px] uppercase font-bold text-amber-400 px-1 py-0.2 bg-amber-500/20 rounded">
                Zero-Bias
              </span>
            </button>
          </div>
        </div>

        {/* Animated Scanner Pipeline */}
        <AnimatePresence>
          {scanStatus === 'scanning' && (
            <ScanPipelineStepper currentStep={scanStepIndex} steps={scanSteps} />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

