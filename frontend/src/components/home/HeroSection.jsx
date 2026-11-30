import { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ArrowRight,
  Clipboard,
  X,
  CheckCircle2,
  ShieldCheck,
  TrendingDown,
  Loader2,
  Sparkles,
} from 'lucide-react'
import {
  selectScanStatus,
  selectScanStepIndex,
  selectScanSteps,
  selectCustomInputUrl,
  selectAllProducts,
  setCustomInputUrl,
  startScanning,
  incrementScanStep,
  finishScanning,
  resetScan,
  openProductDetails,
  executeSearch,
} from '../../app/comparisonSlice'
import { showToast } from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

const headlineWordsLine1 = ["Don't", 'pay', 'more.']
const headlineWordsLine2 = ['Know', 'what', "it's", 'worth.']

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function HeroSection() {
  const dispatch = useDispatch()
  const scanStatus = useSelector(selectScanStatus)
  const scanStepIndex = useSelector(selectScanStepIndex)
  const scanSteps = useSelector(selectScanSteps)
  const customInputUrl = useSelector(selectCustomInputUrl)
  const allProducts = useSelector(selectAllProducts)

  const [isFocused, setIsFocused] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef(null)
  const scanTimerRef = useRef(null)

  const productList = Object.values(allProducts)
  const suggestions = customInputUrl.trim()
    ? productList
        .filter(
          (p) =>
            p.title.toLowerCase().includes(customInputUrl.toLowerCase()) ||
            p.brand.toLowerCase().includes(customInputUrl.toLowerCase())
        )
        .slice(0, 4)
    : productList.slice(0, 3)

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) clearInterval(scanTimerRef.current)
    }
  }, [])

  const runScanPipeline = (targetProductId = 'iphone-16-pro') => {
    if (scanTimerRef.current) clearInterval(scanTimerRef.current)
    dispatch(startScanning())
    let step = 0
    scanTimerRef.current = setInterval(() => {
      step += 1
      if (step < scanSteps.length) {
        dispatch(incrementScanStep())
      } else {
        clearInterval(scanTimerRef.current)
        setTimeout(() => {
          dispatch(finishScanning(targetProductId))
          dispatch(resetScan())
        }, 450)
      }
    }, 850)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const val = customInputUrl.trim()
    setShowSuggestions(false)
    if (!val) {
      inputRef.current?.focus()
      return
    }
    if (val.startsWith('http') || val.includes('.in') || val.includes('.com')) {
      const lower = val.toLowerCase()
      const target = lower.includes('sony')
        ? 'sony-wh1000xm5'
        : lower.includes('macbook')
        ? 'macbook-air-m3'
        : 'iphone-16-pro'
      runScanPipeline(target)
    } else {
      dispatch(executeSearch(val))
    }
  }

  const handlePasteDemo = async () => {
    const sampleUrl = 'https://www.amazon.in/dp/B0DGHQ2345-iphone-16-pro'
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText()
        if (text && text.trim().length > 4) {
          dispatch(setCustomInputUrl(text.trim()))
          runScanPipeline('iphone-16-pro')
          return
        }
      }
    } catch {
      // Fallback to demo link
    }
    dispatch(setCustomInputUrl(sampleUrl))
    dispatch(showToast({ message: 'Pasted sample Amazon India link — auditing price...', type: 'info' }))
    runScanPipeline('iphone-16-pro')
  }

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-editorial-grid">
      {/* Soft radial paper wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 65% 35%, rgba(80, 70, 229, 0.08) 0%, rgba(5, 150, 105, 0.04) 45%, rgba(247, 246, 242, 0.96) 80%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Editorial Typography + Search Command */}
          <div className="lg:col-span-7 space-y-8">
            {/* Editorial Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-sm"
            >
              <span className="pulse-dot" />
              <span className="text-xs font-semibold tracking-wide text-[#0B0B0F]">
                India Shopping Intelligence
              </span>
              <span className="text-xs text-[#787887]">•</span>
              <span className="text-xs font-medium text-[#059669]">Zero Commission Bias</span>
            </motion.div>

            {/* Oversized Editorial Headline */}
            <h1 className="font-sans-display font-extrabold text-[2.65rem] sm:text-6xl lg:text-[4.5rem] xl:text-[5rem] leading-[0.98] tracking-[-0.04em] text-[#0B0B0F]">
              <span className="block">
                {headlineWordsLine1.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06 * idx, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block mr-[0.22em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block mt-1">
                {headlineWordsLine2.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.22 + 0.06 * idx,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      'inline-block mr-[0.22em]',
                      word === 'worth.' && 'text-[#5046E5]'
                    )}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="text-base sm:text-lg lg:text-xl text-[#4A4A58] max-w-xl leading-relaxed font-normal"
            >
              Compare true net prices after HDFC, ICICI & SBI card offers across Amazon, Flipkart, Croma & direct brand stores — and expose fake sale MRP hikes in seconds.
            </motion.p>

            {/* Premium Search & Paste Command Interface */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="relative max-w-2xl"
            >
              <form
                onSubmit={handleSubmit}
                className={cn(
                  'relative rounded-2xl sm:rounded-full bg-white p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 transition-all duration-300 border',
                  isFocused
                    ? 'border-[#5046E5] shadow-[0_18px_45px_-12px_rgba(80,70,229,0.25)] ring-4 ring-[#5046E5]/10'
                    : 'border-black/[0.1] shadow-[0_14px_38px_-12px_rgba(11,11,15,0.12)]'
                )}
              >
                <div className="flex items-center flex-1 pl-3 pr-2 gap-2.5 min-w-0">
                  <Search className="w-5 h-5 text-[#787887] shrink-0" strokeWidth={1.75} />
                  <input
                    ref={inputRef}
                    type="text"
                    value={customInputUrl}
                    onFocus={() => {
                      setIsFocused(true)
                      setShowSuggestions(true)
                    }}
                    onBlur={() => {
                      setIsFocused(false)
                      setTimeout(() => setShowSuggestions(false), 180)
                    }}
                    onChange={(e) => {
                      dispatch(setCustomInputUrl(e.target.value))
                      setShowSuggestions(true)
                    }}
                    placeholder="Paste Amazon / Flipkart URL or search iPhone, Sony, MacBook..."
                    className="w-full py-2.5 bg-transparent text-sm sm:text-base text-[#0B0B0F] placeholder:text-[#8E8E9E] focus:outline-none"
                  />
                  {customInputUrl && (
                    <button
                      type="button"
                      onClick={() => dispatch(setCustomInputUrl(''))}
                      aria-label="Clear search"
                      className="p-1 rounded-full hover:bg-black/[0.06] text-[#787887] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePasteDemo}
                    className="px-3.5 py-2.5 rounded-xl sm:rounded-full text-xs font-semibold text-[#4A4A58] bg-[#F7F6F2] hover:bg-[#EFECE6] border border-black/[0.06] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>Paste Link</span>
                  </button>

                  <button
                    type="submit"
                    className="flex-1 sm:flex-initial px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-[#0B0B0F] hover:bg-[#1E1E28] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  >
                    <span>Compare</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {showSuggestions && scanStatus === 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute left-0 right-0 mt-2 rounded-2xl bg-white border border-black/[0.08] shadow-2xl p-2 z-30"
                  >
                    <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#787887]">
                      {customInputUrl.trim() ? 'Matching Products' : 'Popular Comparisons'}
                    </div>
                    {suggestions.length > 0 ? (
                      suggestions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onMouseDown={() => dispatch(openProductDetails(item.id))}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F7F6F2] text-left transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.image}
                              alt=""
                              className="w-9 h-9 rounded-lg object-cover bg-[#EFECE6] shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#0B0B0F] truncate">
                                {item.title}
                              </div>
                              <div className="text-xs text-[#787887]">
                                Best: {item.bestStore} • {item.retailersCount} stores
                              </div>
                            </div>
                          </div>
                          <span className="font-mono-numbers text-sm font-bold text-[#059669] shrink-0">
                            {formatINR(item.currentLowestNetPrice)}
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="px-3 py-3 text-xs text-[#787887]">
                        Press Enter to search across all tracked products.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated Scan Pipeline Overlay */}
              <AnimatePresence>
                {scanStatus === 'scanning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 rounded-2xl bg-[#0B0B0F] text-white p-4 sm:p-5 shadow-2xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Live Price Audit</span>
                      </div>
                      <span className="font-mono-numbers text-xs text-white/50">
                        Step {scanStepIndex + 1}/{scanSteps.length}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-white/95">
                      {scanSteps[scanStepIndex]}
                    </p>
                    <div className="mt-3 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#5046E5] to-[#10B981]"
                        initial={{ width: '15%' }}
                        animate={{ width: `${((scanStepIndex + 1) / scanSteps.length) * 100}%` }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Quick Demo Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap items-center gap-2 pt-1"
            >
              <span className="text-xs font-semibold text-[#787887] mr-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#5046E5]" />
                Try Demo:
              </span>
              {[
                { id: 'iphone-16-pro', label: 'iPhone 16 Pro (90D Low)' },
                { id: 'sony-wh1000xm5', label: 'Sony XM5 (Fake Sale Alert)' },
                { id: 'macbook-air-m3', label: 'MacBook Air M3' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => dispatch(openProductDetails(pill.id))}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-[#0B0B0F] hover:text-white text-[#0B0B0F] border border-black/[0.08] shadow-xs transition-all cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Dominant 3D-Layered Product Composition with Floating Retailer Tags */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6 lg:py-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[440px]"
            >
              {/* Soft spotlight halo behind product */}
              <div
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#5046E5]/15 via-[#10B981]/10 to-transparent blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Central Floating Product Stage */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
                onClick={() => dispatch(openProductDetails('iphone-16-pro'))}
                className="relative rounded-[2.25rem] bg-white p-3.5 shadow-[0_32px_70px_-15px_rgba(11,11,15,0.22)] border border-black/[0.08] cursor-pointer group"
              >
                <div className="relative rounded-[1.65rem] overflow-hidden aspect-[4/5] bg-[#EFECE6]">
                  <img
                    src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85"
                    alt="Apple iPhone 16 Pro"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#0B0B0F]">
                      Illustrative Demo
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#10B981] text-[#0B0B0F] text-[11px] font-extrabold">
                      90-Day Low
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="text-[11px] uppercase tracking-widest text-white/70 font-semibold">
                      Apple • 128 GB
                    </div>
                    <div className="font-sans-display font-bold text-xl sm:text-2xl leading-tight mt-0.5">
                      iPhone 16 Pro
                    </div>
                    <div className="flex items-baseline gap-2.5 mt-2">
                      <span className="font-mono-numbers text-2xl font-extrabold text-[#10B981]">
                        ₹1,12,900
                      </span>
                      <span className="font-mono-numbers text-xs text-white/60 line-through">
                        ₹1,19,900
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Retailer Price Tag 1: Croma (Top Left) */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-3 sm:-left-10 top-12 glass-pill rounded-2xl px-4 py-3 flex items-center gap-3 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-[#059669]/12 text-[#059669] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    Lowest • Croma
                  </div>
                  <div className="font-mono-numbers text-sm sm:text-base font-extrabold text-[#0B0B0F]">
                    ₹1,12,900
                  </div>
                </div>
              </motion.div>

              {/* Floating Retailer Price Tag 2: Flipkart (Right Middle) */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -right-3 sm:-right-8 top-1/2 -translate-y-1/2 glass-pill rounded-2xl px-4 py-3 z-20"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#787887]">
                  Flipkart
                </div>
                <div className="font-mono-numbers text-sm sm:text-base font-bold text-[#0B0B0F]">
                  ₹1,14,900
                </div>
                <div className="text-[10px] font-semibold text-[#E11D48]">+₹2,000 more</div>
              </motion.div>

              {/* Floating Savings Pill: Amazon vs Best (Bottom Right) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-4 right-4 sm:right-6 bg-[#0B0B0F] text-white rounded-2xl px-4 py-3 shadow-2xl border border-white/10 flex items-center gap-3 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-[#5046E5] flex items-center justify-center shrink-0">
                  <TrendingDown className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-white/65">
                    vs Amazon ₹1,17,900
                  </div>
                  <div className="font-mono-numbers text-xs sm:text-sm font-bold text-[#10B981]">
                    Save ₹5,000 instantly
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="mt-14 pt-8 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-6 text-xs sm:text-sm text-[#4A4A58]"
        >
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#059669]" />
            <span>Tracks Amazon.in, Flipkart, Croma, Reliance Digital, Vijay Sales & Brand Stores</span>
          </div>
          <div className="flex items-center gap-6 font-mono-numbers text-xs font-semibold text-[#0B0B0F]">
            <span>9 Flagship SKUs (Demo)</span>
            <span>•</span>
            <span>90-Day MRP Audits</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
